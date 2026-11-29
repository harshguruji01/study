/**
 * GuruStudy - Core Foundation, Onboarding, 8-Tab Navigation & Study Engines (`gurustudy-core.js`)
 * Academic Session: 2026–2027 (CBSE Class 10th)
 * Developer: HarshGuruJi (contact@webguruji.online)
 * URL: https://gurustudy.webguruji.online
 */

(function () {
  'use strict';

  // ==========================================================================
  // 1. WELCOME SCREEN & CANVAS ANIMATION ENGINE
  // ==========================================================================
  const WelcomeEngine = {
    canvas: null,
    ctx: null,
    particles: [],
    animId: null,

    init() {
      const welcomeScreen = document.getElementById('welcome-screen');
      const letsGoBtn = document.getElementById('btn-welcome-lets-go');
      if (!welcomeScreen) return;

      this.canvas = document.getElementById('welcome-canvas');
      if (this.canvas) {
        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();
        this.createParticles();
        this.animate();
        window.addEventListener('resize', () => this.resizeCanvas());
      }

      // Check if user already saw welcome or onboarded
      const welcomeSeen = localStorage.getItem('gurustudy_welcome_seen');
      const onboardingCompleted = localStorage.getItem('gurustudy_onboarding_completed');

      if (welcomeSeen === 'true' && onboardingCompleted === 'true') {
        welcomeScreen.classList.add('hidden');
      } else {
        welcomeScreen.classList.remove('hidden');
      }

      if (letsGoBtn) {
        letsGoBtn.addEventListener('click', () => {
          this.dismissWelcome();
        });
      }
    },

    resizeCanvas() {
      if (!this.canvas) return;
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    },

    createParticles() {
      const count = Math.min(45, Math.floor(window.innerWidth / 20));
      this.particles = [];
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          radius: Math.random() * 2 + 1,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          color: ['#6366F1', '#38BDF8', '#F59E0B', '#10B981'][Math.floor(Math.random() * 4)],
          alpha: Math.random() * 0.6 + 0.2
        });
      }
    },

    animate() {
      if (!this.ctx || !this.canvas) return;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      // Draw constellation connections
      for (let i = 0; i < this.particles.length; i++) {
        for (let j = i + 1; j < this.particles.length; j++) {
          const dx = this.particles[i].x - this.particles[j].x;
          const dy = this.particles[i].y - this.particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            this.ctx.beginPath();
            this.ctx.strokeStyle = `rgba(99, 102, 241, ${0.18 * (1 - dist / 110)})`;
            this.ctx.lineWidth = 0.8;
            this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
            this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
            this.ctx.stroke();
          }
        }
      }

      // Draw particles
      this.particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = this.canvas.width;
        if (p.x > this.canvas.width) p.x = 0;
        if (p.y < 0) p.y = this.canvas.height;
        if (p.y > this.canvas.height) p.y = 0;

        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        this.ctx.fillStyle = p.color;
        this.ctx.globalAlpha = p.alpha;
        this.ctx.shadowBlur = 8;
        this.ctx.shadowColor = p.color;
        this.ctx.fill();
        this.ctx.shadowBlur = 0;
        this.ctx.globalAlpha = 1.0;
      });

      this.animId = requestAnimationFrame(() => this.animate());
    },

    dismissWelcome() {
      const welcomeScreen = document.getElementById('welcome-screen');
      if (welcomeScreen) {
        welcomeScreen.classList.add('hidden');
        localStorage.setItem('gurustudy_welcome_seen', 'true');
      }

      const onboardingCompleted = localStorage.getItem('gurustudy_onboarding_completed');
      if (onboardingCompleted !== 'true') {
        const onboardModal = document.getElementById('modal-onboarding');
        if (onboardModal) onboardModal.classList.add('active');
      }
    },

    replayWelcome() {
      const welcomeScreen = document.getElementById('welcome-screen');
      if (welcomeScreen) {
        welcomeScreen.classList.remove('hidden');
        this.resizeCanvas();
      }
    }
  };

  // ==========================================================================
  // 2. STUDENT ONBOARDING & ACCOUNT SYSTEM ENGINE
  // ==========================================================================
  const OnboardingEngine = {
    selectedAvatar: '🎓',
    selectedAccountMode: 'guest', // 'guest' or 'account'

    init() {
      // Step 1: Avatar Selector
      const avatarBtns = document.querySelectorAll('.avatar-choice-btn');
      avatarBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          avatarBtns.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          this.selectedAvatar = btn.getAttribute('data-avatar') || '🎓';
        });
      });

      // Step 1 -> Step 2
      const btnNext1 = document.getElementById('btn-onboard-next-1');
      if (btnNext1) {
        btnNext1.addEventListener('click', () => {
          const step1 = document.getElementById('onboarding-step-1');
          const step2 = document.getElementById('onboarding-step-2');
          if (step1 && step2) {
            step1.style.display = 'none';
            step2.style.display = 'block';
          }
        });
      }

      // Step 2: Account Mode Cards
      const cardGuest = document.getElementById('card-mode-guest');
      const cardAccount = document.getElementById('card-mode-account');
      const authFields = document.getElementById('onboard-auth-fields');

      if (cardGuest && cardAccount) {
        cardGuest.addEventListener('click', () => {
          cardGuest.classList.add('active');
          cardAccount.classList.remove('active');
          this.selectedAccountMode = 'guest';
          if (authFields) authFields.style.display = 'none';
        });

        cardAccount.addEventListener('click', () => {
          cardAccount.classList.add('active');
          cardGuest.classList.remove('active');
          this.selectedAccountMode = 'account';
          if (authFields) authFields.style.display = 'block';
        });
      }

      // Step 2 Navigation
      const btnBack2 = document.getElementById('btn-onboard-back-2');
      if (btnBack2) {
        btnBack2.addEventListener('click', () => {
          document.getElementById('onboarding-step-2').style.display = 'none';
          document.getElementById('onboarding-step-1').style.display = 'block';
        });
      }

      const btnNext2 = document.getElementById('btn-onboard-next-2');
      if (btnNext2) {
        btnNext2.addEventListener('click', () => {
          document.getElementById('onboarding-step-2').style.display = 'none';
          document.getElementById('onboarding-step-3').style.display = 'block';
        });
      }

      // Step 3 Navigation
      const btnBack3 = document.getElementById('btn-onboard-back-3');
      if (btnBack3) {
        btnBack3.addEventListener('click', () => {
          document.getElementById('onboarding-step-3').style.display = 'none';
          document.getElementById('onboarding-step-2').style.display = 'block';
        });
      }

      // Step 3: Finish Onboarding
      const btnFinish = document.getElementById('btn-onboard-finish');
      if (btnFinish) {
        btnFinish.addEventListener('click', async () => {
          await this.completeOnboarding();
        });
      }
    },

    async completeOnboarding() {
      const name = (document.getElementById('onboard-student-name')?.value || 'Class 10 Student').trim();
      const lang = document.getElementById('onboard-language')?.value || 'English';
      const target = document.getElementById('onboard-study-target')?.value || '95%+ Board Topper';
      const startTime = document.getElementById('onboard-start-time')?.value || '16:00';
      const tone = document.getElementById('onboard-alarm-tone')?.value || 'morning_bell';

      const email = document.getElementById('onboard-auth-email')?.value?.trim() || null;
      const pass = document.getElementById('onboard-auth-password')?.value || null;

      const profilePayload = {
        student_name: name,
        fullName: name,
        class: 'Class 10',
        board: 'CBSE',
        session: '2026–2027',
        language: lang,
        language_stream: lang,
        avatar: this.selectedAvatar,
        study_target: target,
        target_score: target,
        isGuest: this.selectedAccountMode === 'guest',
        accountEmail: (this.selectedAccountMode === 'account' && email) ? email : null,
        dailyStartTime: startTime,
        alarmTone: tone
      };

      if (window.GuruDB) {
        await window.GuruDB.saveProfile(profilePayload);
        await window.GuruDB.saveAlarmSettings({
          daily_start_time: startTime,
          alarm_tone: tone,
          voice_tts_enabled: true
        });

        if (this.selectedAccountMode === 'account' && email && pass) {
          try {
            await window.GuruDB.signUpWithEmail(email, pass, { full_name: name, target });
          } catch (err) {
            console.warn('[Onboarding] Sign up queued locally:', err.message);
          }
        } else {
          await window.GuruDB.continueAsGuest();
        }
      }

      localStorage.setItem('gurustudy_onboarding_completed', 'true');
      localStorage.setItem('gurustudy_user_profile', JSON.stringify(profilePayload));

      const modal = document.getElementById('modal-onboarding');
      if (modal) modal.classList.remove('active');

      if (typeof window.applyProfileToUI === 'function') {
        window.applyProfileToUI(profilePayload);
      }
      if (typeof window.renderDashboard === 'function') {
        await window.renderDashboard();
      }

      if (window.showGuruToast) {
        window.showGuruToast(`Welcome to GuruStudy, ${name}! 🎯`);
      }
    }
  };

  // ==========================================================================
  // 3. STANDALONE AUTH & CLOUD SYNC SYSTEM
  // ==========================================================================
  const AuthSyncEngine = {
    init() {
      const modal = document.getElementById('modal-auth-sync');
      const btnClose = document.getElementById('btn-close-auth-sync');

      // Header and Settings triggers
      const btnSyncPill = document.getElementById('sync-status-pill');
      if (btnSyncPill) {
        btnSyncPill.style.cursor = 'pointer';
        btnSyncPill.addEventListener('click', () => this.open());
      }

      const btnSettingsAuth = document.getElementById('btn-settings-open-auth');
      if (btnSettingsAuth) btnSettingsAuth.addEventListener('click', () => this.open());

      const btnSettingsSync = document.getElementById('btn-settings-sync-now');
      if (btnSettingsSync) btnSettingsSync.addEventListener('click', () => this.triggerSync());

      if (btnClose && modal) {
        btnClose.addEventListener('click', () => modal.classList.remove('active'));
      }

      // Tab switching inside auth modal
      const tabSync = document.getElementById('btn-auth-tab-sync');
      const tabLogin = document.getElementById('btn-auth-tab-login');
      const tabSignup = document.getElementById('btn-auth-tab-signup');

      const panelSync = document.getElementById('auth-panel-sync');
      const panelLogin = document.getElementById('auth-panel-login');
      const panelSignup = document.getElementById('auth-panel-signup');

      const switchPanel = (activeBtn, activePanel) => {
        [tabSync, tabLogin, tabSignup].forEach(b => b?.classList.remove('active'));
        [panelSync, panelLogin, panelSignup].forEach(p => { if (p) p.style.display = 'none'; });
        activeBtn?.classList.add('active');
        if (activePanel) activePanel.style.display = 'block';
      };

      if (tabSync) tabSync.addEventListener('click', () => switchPanel(tabSync, panelSync));
      if (tabLogin) tabLogin.addEventListener('click', () => switchPanel(tabLogin, panelLogin));
      if (tabSignup) tabSignup.addEventListener('click', () => switchPanel(tabSignup, panelSignup));

      // Actions
      const btnActionSync = document.getElementById('btn-auth-action-sync');
      if (btnActionSync) btnActionSync.addEventListener('click', () => this.triggerSync());

      const btnActionLogin = document.getElementById('btn-auth-action-login');
      if (btnActionLogin) {
        btnActionLogin.addEventListener('click', async () => {
          const email = document.getElementById('auth-login-email')?.value.trim();
          const pass = document.getElementById('auth-login-password')?.value;
          if (!email || !pass) return alert('Please enter both email and password.');
          if (window.GuruDB) {
            try {
              btnActionLogin.textContent = 'Signing in...';
              await window.GuruDB.signInWithEmail(email, pass);
              this.updateUI();
              modal.classList.remove('active');
              if (window.showGuruToast) window.showGuruToast('✓ Logged in & synced successfully!');
            } catch (err) {
              alert('Sign In Error: ' + err.message);
            } finally {
              btnActionLogin.textContent = 'Sign In';
            }
          }
        });
      }

      const btnActionSignup = document.getElementById('btn-auth-action-signup');
      if (btnActionSignup) {
        btnActionSignup.addEventListener('click', async () => {
          const email = document.getElementById('auth-signup-email')?.value.trim();
          const pass = document.getElementById('auth-signup-password')?.value;
          if (!email || !pass) return alert('Please provide email and password.');
          if (pass.length < 6) return alert('Password must be at least 6 characters.');
          if (window.GuruDB) {
            try {
              btnActionSignup.textContent = 'Creating account...';
              await window.GuruDB.signUpWithEmail(email, pass);
              this.updateUI();
              modal.classList.remove('active');
              if (window.showGuruToast) window.showGuruToast('✓ Account created & study data synced!');
            } catch (err) {
              alert('Sign Up Error: ' + err.message);
            } finally {
              btnActionSignup.textContent = 'Create Free Account';
            }
          }
        });
      }
    },

    open() {
      const modal = document.getElementById('modal-auth-sync');
      if (modal) {
        this.updateUI();
        modal.classList.add('active');
      }
    },

    async triggerSync() {
      if (window.GuruDB) {
        const syncPill = document.getElementById('sync-status-pill');
        const settingsBadge = document.getElementById('settings-account-badge');

        if (syncPill) syncPill.textContent = '☁️ Syncing...';
        try {
          await window.GuruDB.saveMyProgress();
          if (syncPill) syncPill.textContent = 'Cloud Synced ✓';
          if (settingsBadge) settingsBadge.textContent = 'Cloud Synced ✓';
          if (window.showGuruToast) window.showGuruToast('✓ All 6 study dimensions synced to cloud!');
        } catch (err) {
          if (syncPill) syncPill.textContent = 'Saved Locally';
        }
      }
    },

    updateUI() {
      const statusEl = document.getElementById('auth-status-info');
      const accountBadge = document.getElementById('settings-account-badge');
      if (!window.GuruDB) return;

      const status = window.GuruDB.getAccountStatus();
      const txt = status.isGuest
        ? `Status: Guest Mode Active • All study features offline-ready. (No account created yet)`
        : `Status: Connected as ${status.accountEmail || 'Student'} • Cloud Sync Active`;

      if (statusEl) statusEl.textContent = txt;
      if (accountBadge) accountBadge.textContent = status.isGuest ? 'Guest Mode' : 'Account Synced';
    }
  };


  // ==========================================================================
  // PROMPT 2: SYLLABUS MANAGEMENT & AUDIT ENGINE
  // ==========================================================================
  const SyllabusEngine = {
    mathsMode: 'standard', // 'standard' or 'basic'
    hindiCourse: 'Course A', // 'Course A' or 'Course B'
    aiElective: true,

    init() {
      // Load saved preferences
      try {
        const savedMaths = localStorage.getItem('gurustudy_maths_mode');
        if (savedMaths) this.mathsMode = savedMaths;

        const profile = JSON.parse(localStorage.getItem('gurustudy_user_profile') || '{}');
        if (profile.language && profile.language.includes('Course B')) {
          this.hindiCourse = 'Course B';
        }

        const savedAI = localStorage.getItem('gurustudy_ai_elective');
        if (savedAI !== null) this.aiElective = savedAI === 'true';
      } catch (_) {}

      this.updateStreamButtons();
      this.refreshMetrics();

      // Maths stream toggle (Standard 041 vs Basic 241)
      const btnMaths = document.getElementById('btn-toggle-maths-stream');
      if (btnMaths) {
        btnMaths.addEventListener('click', () => {
          this.mathsMode = this.mathsMode === 'standard' ? 'basic' : 'standard';
          localStorage.setItem('gurustudy_maths_mode', this.mathsMode);
          this.updateStreamButtons();
          if (typeof window.renderSyllabusUI === 'function') window.renderSyllabusUI();
          this.refreshMetrics();
          if (window.showGuruToast) {
            window.showGuruToast(`Switched to Maths ${this.mathsMode === 'standard' ? 'Standard (041)' : 'Basic (241)'}`);
          }
        });
      }

      // Hindi stream toggle (Course A vs Course B)
      const btnHindi = document.getElementById('btn-toggle-hindi-course');
      if (btnHindi) {
        btnHindi.addEventListener('click', () => {
          this.hindiCourse = this.hindiCourse === 'Course A' ? 'Course B' : 'Course A';
          this.updateStreamButtons();
          if (typeof window.renderSyllabusUI === 'function') window.renderSyllabusUI();
          this.refreshMetrics();
          if (window.showGuruToast) {
            window.showGuruToast(`Switched to Hindi ${this.hindiCourse}`);
          }
        });
      }

      // AI Elective toggle
      const btnAI = document.getElementById('btn-toggle-ai-elective');
      if (btnAI) {
        btnAI.addEventListener('click', () => {
          this.aiElective = !this.aiElective;
          localStorage.setItem('gurustudy_ai_elective', String(this.aiElective));
          this.updateStreamButtons();
          if (typeof window.renderSyllabusUI === 'function') window.renderSyllabusUI();
          this.refreshMetrics();
          if (window.showGuruToast) {
            window.showGuruToast(`AI Code 417 ${this.aiElective ? 'Included in Syllabus' : 'Excluded'}`);
          }
        });
      }

      // Syllabus Audit Modal
      const btnAudit = document.getElementById('btn-open-syllabus-audit');
      const modalAudit = document.getElementById('modal-syllabus-audit');
      const btnCloseAudit = document.getElementById('btn-close-syllabus-audit');

      if (btnAudit && modalAudit) {
        btnAudit.addEventListener('click', () => {
          this.openAuditModal();
        });
      }

      if (btnCloseAudit && modalAudit) {
        btnCloseAudit.addEventListener('click', () => {
          modalAudit.classList.remove('active');
        });
      }

      // Admin Syllabus Editor Modal
      const btnAdmin = document.getElementById('btn-open-syllabus-admin');
      const modalAdmin = document.getElementById('modal-syllabus-admin');
      const btnCloseAdmin = document.getElementById('btn-close-syllabus-admin');
      const btnSaveAdmin = document.getElementById('btn-admin-save-chapter-update');
      const btnExportAdmin = document.getElementById('btn-admin-export-syllabus');

      if (btnAdmin && modalAdmin) {
        btnAdmin.addEventListener('click', () => {
          modalAdmin.classList.add('active');
        });
      }

      if (btnCloseAdmin && modalAdmin) {
        btnCloseAdmin.addEventListener('click', () => {
          modalAdmin.classList.remove('active');
        });
      }

      if (btnSaveAdmin) {
        btnSaveAdmin.addEventListener('click', () => {
          const subj = document.getElementById('admin-syllabus-subject')?.value || 'maths';
          const chNo = parseInt(document.getElementById('admin-syllabus-chapter-no')?.value, 10) || 1;
          const rawTopics = document.getElementById('admin-syllabus-topics')?.value.trim();
          const duration = parseInt(document.getElementById('admin-syllabus-duration')?.value, 10) || 180;

          if (window.GURU_SYLLABUS && rawTopics) {
            const topicsArr = rawTopics.split(',').map(t => t.trim()).filter(Boolean);
            window.GURU_SYLLABUS.updateChapter(subj, chNo, {
              topics: topicsArr,
              keyTopics: topicsArr,
              estimatedMinutes: duration,
              estimatedStudyDuration: `${duration} min`
            });
            if (modalAdmin) modalAdmin.classList.remove('active');
            if (typeof window.renderSyllabusUI === 'function') window.renderSyllabusUI();
            this.refreshMetrics();
            if (window.showGuruToast) window.showGuruToast('✓ Official CBSE chapter update applied!');
          }
        });
      }

      if (btnExportAdmin) {
        btnExportAdmin.addEventListener('click', () => {
          if (window.GURU_SYLLABUS) {
            const jsonStr = window.GURU_SYLLABUS.exportSyllabusJSON();
            const blob = new Blob([jsonStr], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'GuruStudy_CBSE_Class10_Syllabus_2026-27.json';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            if (window.showGuruToast) window.showGuruToast('✓ Syllabus JSON exported!');
          }
        });
      }
    },

    updateStreamButtons() {
      const btnMaths = document.getElementById('btn-toggle-maths-stream');
      const btnHindi = document.getElementById('btn-toggle-hindi-course');
      const btnAI = document.getElementById('btn-toggle-ai-elective');

      if (btnMaths) {
        btnMaths.textContent = this.mathsMode === 'standard' ? '📐 Maths: Standard (041)' : '📐 Maths: Basic (241)';
        btnMaths.setAttribute('data-maths-mode', this.mathsMode);
      }
      if (btnHindi) {
        btnHindi.textContent = this.hindiCourse === 'Course A' ? '🪔 Hindi: Course A (क्षितिज/कृतिका)' : '🪔 Hindi: Course B (स्पर्श/संचयन)';
        btnHindi.setAttribute('data-hindi-course', this.hindiCourse);
      }
      if (btnAI) {
        btnAI.textContent = this.aiElective ? '🤖 AI 417: Included' : '🤖 AI 417: Excluded';
        btnAI.setAttribute('data-ai-status', this.aiElective ? 'on' : 'off');
      }
    },

    openAuditModal() {
      const modal = document.getElementById('modal-syllabus-audit');
      const container = document.getElementById('syllabus-audit-checklist');
      if (!modal || !container || !window.GURU_SYLLABUS) return;

      const audit = window.GURU_SYLLABUS.runAudit();
      container.innerHTML = audit.checks.map(c => `
        <div style="background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border-glass); border-radius: 10px; padding: 10px 12px; display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
          <div>
            <div style="font-size: 0.84rem; font-weight: 700; color: #FFFFFF;">${c.title}</div>
            <div style="font-size: 0.72rem; color: #94A3B8; margin-top: 2px;">${c.detail}</div>
          </div>
          <span class="pill-badge" style="background: rgba(16, 185, 129, 0.2); color: #34D399; font-size: 0.65rem; flex-shrink: 0;">${c.status}</span>
        </div>
      `).join('');

      modal.classList.add('active');
    },

    refreshMetrics() {
      if (!window.GuruCompletion || !window.GURU_SYLLABUS) return;
      const chapters = window.GURU_SYLLABUS.getAllChapters({
        secondLanguageType: this.hindiCourse,
        includeAI: this.aiElective,
        mathsMode: this.mathsMode
      });

      const stats = window.GuruCompletion.getOverallSyllabusStats(chapters);

      const elTotal = document.getElementById('metric-total-chapters');
      const elCompleted = document.getElementById('metric-completed-chapters');
      const elPending = document.getElementById('metric-pending-chapters');
      const elNotes = document.getElementById('metric-notes-completed');
      const elPct = document.getElementById('metric-overall-pct');
      const elBar = document.getElementById('metric-progress-bar-fill');
      const elBadge = document.getElementById('syllabus-overall-badge');

      if (elTotal) elTotal.textContent = stats.totalCount;
      if (elCompleted) elCompleted.textContent = stats.completedCount;
      if (elPending) elPending.textContent = stats.pendingCount;
      if (elNotes) elNotes.textContent = stats.notesCompletedCount;
      if (elPct) elPct.textContent = `${stats.overallPct}%`;
      if (elBar) elBar.style.width = `${stats.overallPct}%`;
      if (elBadge) elBadge.textContent = `${stats.completedCount}/${stats.totalCount} Done (${stats.overallPct}%)`;
    }
  };

  // ==========================================================================
  // 4. NOTES TAB & FORMULA SHEETS ENGINE
  // ==========================================================================
  const NotesEngine = {
    customNotes: [],

    formulaDatabase: [
      {
        id: 'maths_real_numbers',
        subject: 'maths',
        subjectLabel: 'Mathematics',
        title: 'Real Numbers & Fundamental Theorem of Arithmetic',
        badge: 'High-Yield Formula',
        content: `• <strong>Fundamental Theorem of Arithmetic (FTA)</strong>: Every composite number can be expressed (factorised) as a product of primes, uniquely except for the order of factors.<br>
• <strong>HCF & LCM Relationship</strong>: For any two positive integers $a$ and $b$:<br>
<code style="background: rgba(0,0,0,0.3); padding: 4px 8px; border-radius: 6px; display: inline-block; margin: 4px 0;">HCF(a, b) × LCM(a, b) = a × b</code><br>
• <strong>Proof of Irrationality</strong>: If $p$ is a prime and $p$ divides $a^2$, then $p$ divides $a$ (where $a$ is positive). Used to prove $\\sqrt{2}, \\sqrt{3}, \\sqrt{5}$ irrational.`
      },
      {
        id: 'maths_quadratics',
        subject: 'maths',
        subjectLabel: 'Mathematics',
        title: 'Quadratic Equations & Discriminant Rules',
        badge: 'Standard 4-Mark Core',
        content: `• Standard Form: $ax^2 + bx + c = 0$ ($a \\neq 0$)<br>
• <strong>Quadratic Formula</strong>: $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$<br>
• <strong>Discriminant ($D = b^2 - 4ac$) Nature of Roots</strong>:<br>
  - $D > 0$: Two distinct real roots.<br>
  - $D = 0$: Two equal (coincident) real roots ($x = -b/2a$).<br>
  - $D < 0$: No real roots.`
      },
      {
        id: 'maths_trigonometry',
        subject: 'maths',
        subjectLabel: 'Mathematics',
        title: 'Trigonometric Identities & Standard Values Table',
        badge: 'CBSE Board Essential',
        content: `• <strong>Fundamental Identities</strong>:<br>
  1. $\\sin^2\\theta + \\cos^2\\theta = 1$<br>
  2. $1 + \\tan^2\\theta = \\sec^2\\theta$<br>
  3. $1 + \\cot^2\\theta = \\text{cosec}^2\\theta$<br>
• <strong>Key Angle Values</strong>:<br>
  - $\\sin 30^\\circ = 1/2$, $\\sin 45^\\circ = 1/\\sqrt{2}$, $\\sin 60^\\circ = \\sqrt{3}/2$<br>
  - $\\tan 30^\\circ = 1/\\sqrt{3}$, $\\tan 45^\\circ = 1$, $\\tan 60^\\circ = \\sqrt{3}$`
      },
      {
        id: 'science_electricity',
        subject: 'science',
        subjectLabel: 'Science (Physics)',
        title: 'Electricity, Ohm\'s Law & Heating Equations',
        badge: 'Guaranteed Numericals',
        content: `• <strong>Ohm\'s Law</strong>: $V = IR$ (At constant temperature, current is directly proportional to potential difference).<br>
• <strong>Resistance Factors</strong>: $R = \\rho \\frac{l}{A}$ ($\\rho$ = resistivity in $\\Omega \\cdot \\text{m}$).<br>
• <strong>Resistors in Combination</strong>:<br>
  - Series: $R_s = R_1 + R_2 + R_3$<br>
  - Parallel: $\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}$<br>
• <strong>Joule\'s Law of Heating</strong>: $H = I^2Rt = VIt = \\frac{V^2}{R}t$<br>
• <strong>Electric Power</strong>: $P = VI = I^2R = \\frac{V^2}{R}$ (1 $\\text{kWh} = 3.6 \\times 10^6 \\text{ J}$).`
      },
      {
        id: 'science_acids_bases',
        subject: 'science',
        subjectLabel: 'Science (Chemistry)',
        title: 'Important Salts & Chemical Formula Sheet',
        badge: 'CBSE 3-Mark Equations',
        content: `• <strong>Bleaching Powder</strong>: $\\text{Ca(OH)}_2 + \\text{Cl}_2 \\rightarrow \\text{CaOCl}_2 + \\text{H}_2\\text{O}$<br>
• <strong>Baking Soda</strong>: $\\text{NaCl} + \\text{H}_2\\text{O} + \\text{CO}_2 + \\text{NH}_3 \\rightarrow \\text{NH}_4\\text{Cl} + \\text{NaHCO}_3$<br>
• <strong>Washing Soda</strong>: $\\text{Na}_2\\text{CO}_3 + 10\\text{H}_2\\text{O} \\rightarrow \\text{Na}_2\\text{CO}_3 \\cdot 10\\text{H}_2\\text{O}$<br>
• <strong>Plaster of Paris (POP)</strong>: $\\text{CaSO}_4 \\cdot 2\\text{H}_2\\text{O} \\xrightarrow{373\\text{K}} \\text{CaSO}_4 \\cdot \\frac{1}{2}\\text{H}_2\\text{O} + 1\\frac{1}{2}\\text{H}_2\\text{O}$`
      },
      {
        id: 'sst_nationalism_india',
        subject: 'sst',
        subjectLabel: 'Social Science (History)',
        title: 'Nationalism in India — Timeline & Movement Checkpoints',
        badge: 'Board Map & Long Answer',
        content: `• <strong>1915</strong>: Mahatma Gandhi returns to India from South Africa.<br>
• <strong>1919</strong>: Rowlatt Act passed & Jallianwala Bagh Massacre (13 April).<br>
• <strong>1920–1922</strong>: Non-Cooperation Movement launched; called off after Chauri Chaura incident.<br>
• <strong>1929</strong>: Lahore Congress declares <em>Purna Swaraj</em> under Pt. Jawaharlal Nehru.<br>
• <strong>1930</strong>: Dandi Salt March (12 March to 6 April) inaugurates Civil Disobedience Movement.`
      },
      {
        id: 'english_letter_god',
        subject: 'english',
        subjectLabel: 'English First Flight',
        title: 'A Letter to God (G.L. Fuentes) — Central Theme & Vocabulary',
        badge: 'Key Questions',
        content: `• <strong>Theme</strong>: Unwavering faith in God versus ironical irony of human nature.<br>
• <strong>Protagonist</strong>: Lencho (hardworking farmer like an ox of a man).<br>
• <strong>Conflict</strong>: Hailstorm destroys ripe corn field; Lencho demands 100 pesos; Postmaster collects 70 pesos.<br>
• <strong>Twist</strong>: Lencho calls post office employees "a bunch of crooks" due to extreme naivety.`
      }
    ],

    init() {
      this.loadCustomNotes();
      this.renderNotes('all');

      // Filter pills
      const filterPills = document.querySelectorAll('#notes-filter-pills .filter-pill');
      filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
          filterPills.forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          const filter = pill.getAttribute('data-notes-filter') || 'all';
          this.renderNotes(filter);
        });
      });

      // Add Custom Note Toggle
      const btnAdd = document.getElementById('btn-add-custom-note');
      const cardInput = document.getElementById('card-new-custom-note');
      const btnCancel = document.getElementById('btn-cancel-custom-note');
      const btnSave = document.getElementById('btn-save-custom-note');

      if (btnAdd && cardInput) {
        btnAdd.addEventListener('click', () => {
          cardInput.style.display = cardInput.style.display === 'none' ? 'block' : 'none';
        });
      }

      if (btnCancel && cardInput) {
        btnCancel.addEventListener('click', () => { cardInput.style.display = 'none'; });
      }

      if (btnSave) {
        btnSave.addEventListener('click', () => {
          const title = document.getElementById('custom-note-title')?.value.trim();
          const subj = document.getElementById('custom-note-subject')?.value || 'maths';
          const body = document.getElementById('custom-note-body')?.value.trim();

          if (!title || !body) return alert('Please enter both note title and body content.');

          const newNote = {
            id: 'custom_' + Date.now(),
            subject: subj,
            subjectLabel: 'My Notebook',
            title,
            badge: 'Personal Note',
            content: body.replace(/\n/g, '<br>'),
            createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
          };

          this.customNotes.unshift(newNote);
          this.saveCustomNotes();
          if (cardInput) cardInput.style.display = 'none';

          // Reset inputs
          document.getElementById('custom-note-title').value = '';
          document.getElementById('custom-note-body').value = '';

          this.renderNotes('all');
          if (window.showGuruToast) window.showGuruToast('✓ Personal study note saved!');
        });
      }
    },

    loadCustomNotes() {
      try {
        const stored = localStorage.getItem('gurustudy_user_notes');
        this.customNotes = stored ? JSON.parse(stored) : [];
      } catch (_) {
        this.customNotes = [];
      }
    },

    saveCustomNotes() {
      try {
        localStorage.setItem('gurustudy_user_notes', JSON.stringify(this.customNotes));
      } catch (_) {}
    },

    deleteCustomNote(id) {
      this.customNotes = this.customNotes.filter(n => n.id !== id);
      this.saveCustomNotes();
      this.renderNotes('all');
      if (window.showGuruToast) window.showGuruToast('Note removed from notebook.');
    },

    renderNotes(filter) {
      if (filter !== 'custom' && window.GuruNotesEngine) {
        window.GuruNotesEngine.activeSubject = filter;
        window.GuruNotesEngine.renderNotesTab();
        return;
      }

      const listContainer = document.getElementById('notes-cards-list');
      if (!listContainer) return;

      let allNotes = [...this.customNotes];

      if (allNotes.length === 0) {
        listContainer.innerHTML = `
          <div class="glass-card" style="text-align: center; padding: 28px; color: var(--text-muted);">
            ✍️ Your Personal Notebook is empty. Tap <strong>+ My Notebook</strong> above to write and save your personal study notes, tricky board formulas, or questions!
          </div>
        `;
        return;
      }

      listContainer.innerHTML = allNotes.map(n => {
        const isCustom = n.id.startsWith('custom_');
        return `
          <article class="note-card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; flex-wrap: wrap; gap: 6px;">
              <div>
                <span class="pill-badge" style="background: rgba(99, 102, 241, 0.15); color: #818CF8; font-size: 0.68rem;">${n.badge}</span>
                <h3 style="font-size: 1rem; font-weight: 800; color: var(--text-primary); margin-top: 6px;">${n.title}</h3>
              </div>
              ${isCustom ? `<button class="btn-icon btn-delete-note" data-note-id="${n.id}" title="Delete Note" style="width: 28px; height: 28px; font-size: 0.8rem;">✕</button>` : ''}
            </div>
            <div style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.6; margin-top: 6px;">
              ${n.content}
            </div>
          </article>
        `;
      }).join('');

      // Wire delete buttons
      document.querySelectorAll('.btn-delete-note').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const id = e.currentTarget.getAttribute('data-note-id');
          if (confirm('Delete this note from your notebook?')) {
            this.deleteCustomNote(id);
          }
        });
      });
    }
  };

  // ==========================================================================
  // 5. TESTS TAB & PRACTICE QUIZ ENGINE
  // ==========================================================================
  const TestsEngine = {
    quizBank: {
      maths: [
        {
          q: 'If two positive integers a and b are written as a = x³y² and b = xy³, where x, y are prime numbers, then HCF(a, b) is:',
          options: ['xy', 'xy²', 'x³y³', 'x²y²'],
          answer: 1,
          explanation: 'HCF is the product of the smallest power of each common prime factor: x¹ · y² = xy².'
        },
        {
          q: 'The discriminant of the quadratic equation 2x² - 4x + 3 = 0 is:',
          options: ['-8', '10', '-16', '8'],
          answer: 0,
          explanation: 'D = b² - 4ac = (-4)² - 4(2)(3) = 16 - 24 = -8. Since D < 0, no real roots.'
        },
        {
          q: 'If sin θ + cos θ = √2 cos θ, then the value of (cos θ - sin θ) is:',
          options: ['√2 sin θ', '√2 cos θ', 'sin θ', '1/√2'],
          answer: 0,
          explanation: 'Squaring and using sin²θ + cos²θ = 1 gives (cos θ - sin θ) = √2 sin θ.'
        },
        {
          q: 'The distance of the point P(-6, 8) from the origin (0, 0) is:',
          options: ['8', '2√7', '10', '6'],
          answer: 2,
          explanation: 'Distance = √((-6)² + 8²) = √(36 + 64) = √100 = 10 units.'
        },
        {
          q: 'For an A.P., if a = 3.5, d = 0, n = 101, then a_n will be:',
          options: ['0', '3.5', '103.5', '104.5'],
          answer: 1,
          explanation: 'a_n = a + (n-1)d = 3.5 + (100)(0) = 3.5.'
        }
      ],
      science: [
        {
          q: 'Which of the following is an endothermic reaction?',
          options: ['Burning of coal', 'Decomposition of calcium carbonate', 'Respiration', 'Reaction of quicklime with water'],
          answer: 1,
          explanation: 'Thermal decomposition of CaCO₃ requires continuous heat absorption.'
        },
        {
          q: 'A ray of light goes from water into glass. It will:',
          options: ['Bend away from the normal', 'Bend towards the normal', 'Go straight without bending', 'Reflect completely back'],
          answer: 1,
          explanation: 'Glass is optically denser than water; ray bends towards the normal.'
        },
        {
          q: 'The functional unit of human kidney is called:',
          options: ['Neuron', 'Nephron', 'Alveoli', 'Glomerulus'],
          answer: 1,
          explanation: 'Nephrons perform selective filtration and reabsorption in human kidneys.'
        },
        {
          q: 'What is the commercial unit of electrical energy?',
          options: ['Joule', 'Watt-hour', 'Kilowatt-hour (kWh)', 'Volt-ampere'],
          answer: 2,
          explanation: '1 Kilowatt-hour (kWh) = 1 Board of Trade Unit = 3.6 × 10⁶ Joules.'
        },
        {
          q: 'Which metal is preserved inside kerosene oil to prevent accidental fire?',
          options: ['Sodium and Potassium', 'Magnesium', 'Copper', 'Iron'],
          answer: 0,
          explanation: 'Sodium (Na) and Potassium (K) react vigorously with moisture and oxygen.'
        }
      ],
      sst: [
        {
          q: 'The Civil Code of 1804 in France is also commonly known as:',
          options: ['French Constitution', 'Napoleonic Code', 'Declaration of Rights', 'Vienna Treaty'],
          answer: 1,
          explanation: 'Napoleonic Code abolished birth-based privileges and established equality before law.'
        },
        {
          q: 'In which Indian state was the Chipko Movement first launched?',
          options: ['Uttarakhand', 'Madhya Pradesh', 'Rajasthan', 'Kerala'],
          answer: 0,
          explanation: 'Chipko movement started in Chamoli district of Uttarakhand in the 1970s.'
        },
        {
          q: 'Which of the following is an example of horizontal power sharing?',
          options: ['Union and State Govts', 'Legislature, Executive and Judiciary', 'Political parties and Pressure groups', 'Community Govts'],
          answer: 1,
          explanation: 'Horizontal sharing occurs between different organs of govt at the same level.'
        },
        {
          q: 'Which sector contributes the maximum share to India\'s Gross Domestic Product (GDP)?',
          options: ['Primary Sector', 'Secondary Sector', 'Tertiary (Services) Sector', 'Quaternary Sector'],
          answer: 2,
          explanation: 'Tertiary sector generates the largest share of Indian national GDP.'
        },
        {
          q: 'Mahatma Gandhi started the Salt March from his ashram at:',
          options: ['Sabarmati', 'Wardha', 'Sevagram', 'Dandi'],
          answer: 0,
          explanation: 'From Sabarmati Ashram to the coastal town of Dandi (240 miles).'
        }
      ],
      ai: [
        {
          q: 'In the AI Project Cycle, what is the first stage?',
          options: ['Data Acquisition', 'Problem Scoping', 'Data Exploration', 'Modelling'],
          answer: 1,
          explanation: 'Problem Scoping sets the 4Ws (Who, What, Where, Why) of an AI problem.'
        },
        {
          q: 'Which algorithm type learns from reward and punishment feedback?',
          options: ['Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning', 'Clustering'],
          answer: 2,
          explanation: 'Reinforcement learning trains agents through an action-reward environment.'
        },
        {
          q: 'What is the full form of NLP in Artificial Intelligence?',
          options: ['Natural Logic Processing', 'Natural Language Processing', 'Neural Language Program', 'Network Layer Protocol'],
          answer: 1,
          explanation: 'Natural Language Processing deals with human language comprehension.'
        }
      ]
    },

    currentSubject: 'maths',
    currentIndex: 0,
    currentScore: 0,
    activeQuestions: [],

    init() {
      // Wire subject quiz cards
      const testCards = document.querySelectorAll('.test-suite-card');
      testCards.forEach(card => {
        card.addEventListener('click', () => {
          const subj = card.getAttribute('data-quiz-subject') || 'maths';
          this.startQuiz(subj);
        });
      });

      const btnInstant = document.getElementById('btn-launch-instant-quiz');
      if (btnInstant) {
        btnInstant.addEventListener('click', () => this.startQuiz('maths'));
      }

      const btnNext = document.getElementById('btn-next-quiz-question');
      if (btnNext) {
        btnNext.addEventListener('click', () => this.nextQuestion());
      }

      const btnQuit = document.getElementById('btn-quit-quiz');
      if (btnQuit) {
        btnQuit.addEventListener('click', () => {
          document.getElementById('active-quiz-panel').style.display = 'none';
        });
      }

      this.renderRecentAttempts();
    },

    startQuiz(subj) {
      this.currentSubject = subj;
      this.activeQuestions = this.quizBank[subj] || this.quizBank.maths;
      this.currentIndex = 0;
      this.currentScore = 0;

      const panel = document.getElementById('active-quiz-panel');
      if (panel) {
        panel.style.display = 'block';
        panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      this.renderCurrentQuestion();
    },

    renderCurrentQuestion() {
      const q = this.activeQuestions[this.currentIndex];
      if (!q) return;

      const counterEl = document.getElementById('quiz-question-counter');
      const textEl = document.getElementById('quiz-question-text');
      const optionsContainer = document.getElementById('quiz-options-container');
      const btnNext = document.getElementById('btn-next-quiz-question');

      if (counterEl) counterEl.textContent = `Question ${this.currentIndex + 1} / ${this.activeQuestions.length}`;
      if (textEl) textEl.textContent = q.q;
      if (btnNext) btnNext.style.display = 'none';

      if (optionsContainer) {
        optionsContainer.innerHTML = q.options.map((opt, idx) => `
          <button class="btn-secondary quiz-opt-btn" data-opt-idx="${idx}" style="text-align: left; justify-content: flex-start; padding: 10px 14px; font-size: 0.86rem; border-radius: 10px;">
            <strong style="margin-right: 8px;">${String.fromCharCode(65 + idx)}.</strong> ${opt}
          </button>
        `).join('');

        optionsContainer.querySelectorAll('.quiz-opt-btn').forEach(btn => {
          btn.addEventListener('click', (e) => this.selectOption(parseInt(e.currentTarget.getAttribute('data-opt-idx'), 10)));
        });
      }
    },

    selectOption(selectedIndex) {
      const q = this.activeQuestions[this.currentIndex];
      const optBtns = document.querySelectorAll('.quiz-opt-btn');
      const btnNext = document.getElementById('btn-next-quiz-question');

      optBtns.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === q.answer) {
          btn.style.background = 'rgba(16, 185, 129, 0.25)';
          btn.style.borderColor = '#10B981';
          btn.style.color = '#34D399';
        } else if (idx === selectedIndex) {
          btn.style.background = 'rgba(239, 68, 68, 0.25)';
          btn.style.borderColor = '#EF4444';
          btn.style.color = '#F87171';
        }
      });

      if (selectedIndex === q.answer) {
        this.currentScore++;
      }

      // Show explanation
      const expDiv = document.createElement('div');
      expDiv.style.cssText = 'background: rgba(0,0,0,0.3); border-left: 3px solid #6366F1; padding: 8px 12px; border-radius: 6px; font-size: 0.78rem; color: #CBD5E1; margin-top: 8px;';
      expDiv.innerHTML = `<strong>Explanation:</strong> ${q.explanation}`;
      document.getElementById('quiz-options-container')?.appendChild(expDiv);

      if (btnNext) btnNext.style.display = 'inline-flex';
    },

    nextQuestion() {
      this.currentIndex++;
      if (this.currentIndex < this.activeQuestions.length) {
        this.renderCurrentQuestion();
      } else {
        this.finishQuiz();
      }
    },

    async finishQuiz() {
      const panel = document.getElementById('active-quiz-panel');
      const total = this.activeQuestions.length;
      const pct = Math.round((this.currentScore / total) * 100);

      const record = {
        subject: this.currentSubject.toUpperCase(),
        score: this.currentScore,
        total,
        percentage: pct,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
      };

      try {
        const history = JSON.parse(localStorage.getItem('gurustudy_quiz_history') || '[]');
        history.unshift(record);
        localStorage.setItem('gurustudy_quiz_history', JSON.stringify(history.slice(0, 10)));
      } catch (_) {}

      if (panel) {
        panel.innerHTML = `
          <div style="text-align: center; padding: 20px;">
            <div style="font-size: 2.5rem; margin-bottom: 8px;">${pct >= 80 ? '🏆' : '📚'}</div>
            <h3 style="font-size: 1.25rem; font-weight: 800; color: #FFFFFF; margin-bottom: 4px;">Quiz Completed!</h3>
            <div style="font-size: 1.8rem; font-weight: 800; color: ${pct >= 75 ? '#34D399' : '#FBBF24'}; margin: 10px 0;">
              ${this.currentScore} / ${total} (${pct}%)
            </div>
            <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 16px;">
              ${pct >= 80 ? 'Outstanding! Your concept clarity is on track for 95%+ in Boards!' : 'Good effort! Review the notes tab for weak points and retry.'}
            </p>
            <button class="btn-primary" id="btn-close-quiz-panel" style="padding: 10px 24px;">Back to Tests Overview</button>
          </div>
        `;

        document.getElementById('btn-close-quiz-panel')?.addEventListener('click', () => {
          panel.style.display = 'none';
          this.renderRecentAttempts();
        });
      }

      this.renderRecentAttempts();
    },

    renderRecentAttempts() {
      const container = document.getElementById('recent-tests-history');
      if (!container) return;

      try {
        const history = JSON.parse(localStorage.getItem('gurustudy_quiz_history') || '[]');
        if (history.length === 0) {
          container.innerHTML = 'No recent test records. Tap a subject quiz above to start your practice session!';
          return;
        }

        container.innerHTML = history.map(h => `
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid var(--border-glass);">
            <div>
              <strong style="color: #FFFFFF;">${h.subject} Practice Quiz</strong>
              <div style="font-size: 0.72rem; color: var(--text-muted);">${h.date}</div>
            </div>
            <div style="text-align: right;">
              <span class="pill-badge" style="background: ${h.percentage >= 75 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)'}; color: ${h.percentage >= 75 ? '#34D399' : '#FBBF24'};">
                ${h.score}/${h.total} (${h.percentage}%)
              </span>
            </div>
          </div>
        `).join('');
      } catch (_) {}
    }
  };

  // ==========================================================================
  // 6. AI STUDY ASSISTANT (GuruAI by HarshGuruJi)
  // ==========================================================================
  const AiAssistantEngine = {
    knowledgeBase: {
      'snell': '<strong>Snell\'s Law of Refraction:</strong><br>The ratio of the sine of the angle of incidence ($i$) to the sine of the angle of refraction ($r$) is a constant for a given pair of media:<br><br><code>sin i / sin r = Constant = n₂₁</code> (Refractive index of medium 2 with respect to medium 1).',
      'irrational': '<strong>Step-by-step proof that √5 is irrational:</strong><br>1. Assume √5 is rational: √5 = a/b (where a and b are co-prime integers, b ≠ 0).<br>2. Squaring both sides: 5 = a²/b² => 5b² = a².<br>3. This means 5 divides a², hence 5 divides a.<br>4. Let a = 5c. Substituting: 5b² = (5c)² = 25c² => b² = 5c².<br>5. Hence 5 divides b² and 5 divides b.<br>6. This contradicts our assumption that a and b are co-prime. Therefore, <strong>√5 is irrational</strong>.',
      'pyq': '<strong>Top 5-Mark Science Board Questions (Class 10 2026–2027):</strong><br>1. Human Heart double circulation schematic diagram & explanation.<br>2. Refraction through glass prism & spectrum formation dispersion.<br>3. Solvay process for Baking Soda & chlor-alkali process.<br>4. Ohm\'s law verification circuit with V-I graph slope = R.<br>5. Magnetic field pattern around solenoid & Fleming\'s Left-Hand Rule.',
      'belgium': '<strong>Power Sharing: Belgium vs Sri Lanka:</strong><br>• <strong>Belgium (Accommodation Model)</strong>: Equal Dutch & French ministers in central govt; Brussels separate govt with equal representation; Community Govt for cultural & linguistic affairs. Result: Peace & unity.<br>• <strong>Sri Lanka (Majoritarianism)</strong>: 1956 Act made Sinhala sole official language; preferential policies for Sinhala in jobs; Buddhism promoted. Result: Alienation of Sri Lankan Tamils & Civil War.',
      'revision': '<strong>30-Minute High-Yield Study Sprint:</strong><br>1. <strong>0–5 min</strong>: Active recall of key formulas on a blank paper.<br>2. <strong>5–25 min</strong>: Solve 3 NCERT Exemplar questions or 2 Board PYQs without looking at solutions.<br>3. <strong>25–30 min</strong>: Mark any mistakes into your GuruStudy Mistake Notebook & celebrate focus victory!'
    },

    init() {
      const sendBtn = document.getElementById('btn-send-ai-query');
      const inputEl = document.getElementById('ai-user-input');

      if (sendBtn && inputEl) {
        sendBtn.addEventListener('click', () => this.handleQuery(inputEl.value));
        inputEl.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') this.handleQuery(inputEl.value);
        });
      }

      // Prompt chips
      document.querySelectorAll('.ai-prompt-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          const prompt = chip.getAttribute('data-ai-prompt');
          if (prompt) this.handleQuery(prompt);
        });
      });
    },

    handleQuery(queryText) {
      const q = (queryText || '').trim();
      if (!q) return;

      const thread = document.getElementById('ai-chat-thread');
      const inputEl = document.getElementById('ai-user-input');
      if (inputEl) inputEl.value = '';

      if (thread) {
        // Append User Message
        const userMsg = document.createElement('div');
        userMsg.className = 'ai-msg ai-msg-user';
        userMsg.textContent = q;
        thread.appendChild(userMsg);
        thread.scrollTop = thread.scrollHeight;

        // Typing placeholder
        const typingMsg = document.createElement('div');
        typingMsg.className = 'ai-msg ai-msg-guru';
        typingMsg.textContent = 'Thinking...';
        thread.appendChild(typingMsg);
        thread.scrollTop = thread.scrollHeight;

        setTimeout(() => {
          typingMsg.innerHTML = this.generateResponse(q);
          thread.scrollTop = thread.scrollHeight;
        }, 450);
      }
    },

    generateResponse(query) {
      const lower = query.toLowerCase();
      for (const [key, answer] of Object.entries(this.knowledgeBase)) {
        if (lower.includes(key)) {
          return `${answer}<br><br><span style="font-size: 0.72rem; color: #94A3B8;">— GuruAI Study Engine (HarshGuruJi)</span>`;
        }
      }

      return `Great question on <strong>"${query}"</strong>!<br><br>
For CBSE Class 10 Board preparation:
1. Refer strictly to rationalized NCERT 2026–2027 concepts.
2. Write step-by-step answers with standard formula units ($m/s, \\Omega, J$).
3. Draw neat labelled pencil diagrams for maximum score.<br><br>
<em>Need live discussion? You can also trigger the Botpress assistant or ask another formula question!</em><br><br>
<span style="font-size: 0.72rem; color: #94A3B8;">— GuruAI Study Engine (HarshGuruJi)</span>`;
    }
  };

  // ==========================================================================
  // 7. SETTINGS & APP PREFERENCES ENGINE
  // ==========================================================================
  const SettingsEngine = {
    init() {
      const btnEditProfile = document.getElementById('btn-settings-edit-profile');
      if (btnEditProfile) {
        btnEditProfile.addEventListener('click', () => {
          const onboardModal = document.getElementById('modal-onboarding');
          if (onboardModal) onboardModal.classList.add('active');
        });
      }

      const btnTheme = document.getElementById('btn-settings-theme-toggle');
      if (btnTheme) {
        btnTheme.addEventListener('click', () => {
          const current = document.documentElement.getAttribute('data-theme') || 'dark';
          const next = current === 'dark' ? 'light' : 'dark';
          document.documentElement.setAttribute('data-theme', next);
          btnTheme.textContent = next === 'dark' ? '🌙 Dark Mode' : '☀️ Light Mode';

          const headerThemeBtn = document.getElementById('btn-theme-toggle');
          if (headerThemeBtn) headerThemeBtn.textContent = next === 'dark' ? '🌙' : '☀️';
        });
      }

      const btnAlarm = document.getElementById('btn-settings-alarm-setup');
      if (btnAlarm) {
        btnAlarm.addEventListener('click', () => {
          if (window.GuruAlarmCenter) window.GuruAlarmCenter.open();
        });
      }

      const btnReplay = document.getElementById('btn-settings-replay-welcome');
      if (btnReplay) {
        btnReplay.addEventListener('click', () => {
          WelcomeEngine.replayWelcome();
        });
      }
    },

    updateSettingsUI(profile) {
      if (!profile) return;
      const nameEl = document.getElementById('settings-display-name');
      const avatarEl = document.getElementById('settings-avatar-badge');
      if (nameEl) nameEl.textContent = profile.student_name || profile.fullName || 'Class 10 Student';
      if (avatarEl) avatarEl.textContent = profile.avatar || '🎓';
    }
  };

  // ==========================================================================
  // 8. GLOBAL INITIALIZATION ORCHESTRATOR
  // ==========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    WelcomeEngine.init();
    OnboardingEngine.init();
    AuthSyncEngine.init();
    SyllabusEngine.init();
    NotesEngine.init();
    TestsEngine.init();
    AiAssistantEngine.init();
    SettingsEngine.init();

    // Hook existing applyProfileToUI
    const originalApply = window.applyProfileToUI;
    window.applyProfileToUI = function (profile) {
      if (originalApply) originalApply(profile);
      SettingsEngine.updateSettingsUI(profile);
      AuthSyncEngine.updateUI();

      // Update avatar badge in header if available
      const brandLogo = document.querySelector('.brand-logo-img');
      if (brandLogo && profile?.avatar) {
        // Can optionally set title
        brandLogo.title = `Student: ${profile.student_name || 'Class 10'} (${profile.avatar})`;
      }
    };
  });

  // Expose global module
  window.GuruCore = {
    WelcomeEngine,
    OnboardingEngine,
    AuthSyncEngine,
    SyllabusEngine,
    NotesEngine,
    TestsEngine,
    AiAssistantEngine,
    SettingsEngine
  };
})();
