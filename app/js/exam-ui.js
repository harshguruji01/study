/**
 * GuruStudy - Examination UI & Revision Orchestration Controller
 * Script: `exam-ui.js`
 * URL: https://gurustudy.webguruji.online/app/
 * Developer: HarshGuruJi (contact@webguruji.online)
 * Academic Session: CBSE Class 10 (2026–2027)
 */

(function () {
  'use strict';

  class GuruExamUI {
    constructor() {
      this.currentSubTab = 'mock-tests';
      this.selectedSubject = 'all';
      this.selectedMode = 'sprint_45';
      this.currentFormulaFilter = 'all';
      this.currentDefFilter = 'all';

      if (typeof document !== 'undefined') {
        document.addEventListener('DOMContentLoaded', () => this.init());
      }
    }

    init() {
      this.bindSubTabs();
      this.bindExamControls();
      this.bindActiveExamEvents();
      this.checkResumeBanner();
      this.renderWeaknessHub();
      this.renderDailyRevision();
      this.renderFormulaVault();
      this.renderDefinitions();
      this.renderCheatSheets();
      this.renderRecentAttempts();

      // Listen for reactive updates
      if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
        window.addEventListener('gurustudy:weak-topics-updated', () => this.renderWeaknessHub());
        window.addEventListener('gurustudy:quiz-completed', () => {
          this.renderRecentAttempts();
          this.renderWeaknessHub();
        });
        window.addEventListener('gurustudy:revisions-updated', () => this.renderDailyRevision());
      }
    }

    /* =========================================================================
       1. SUB-TAB SWITCHER
       ========================================================================= */

    bindSubTabs() {
      const tabButtons = document.querySelectorAll('.exam-sub-tab-btn');
      tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          tabButtons.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');

          const target = btn.getAttribute('data-exam-subtab');
          this.currentSubTab = target;

          document.querySelectorAll('.exam-subview-panel').forEach(panel => {
            panel.style.display = 'none';
          });

          const activePanel = document.getElementById(`subview-${target}`);
          if (activePanel) {
            activePanel.style.display = 'block';
          }

          // Trigger specific renders
          if (target === 'weakness-hub') this.renderWeaknessHub();
          if (target === 'daily-revision') this.renderDailyRevision();
          if (target === 'formula-vault') this.renderFormulaVault();
          if (target === 'definitions-glossary') this.renderDefinitions();
          if (target === 'cheat-sheets') this.renderCheatSheets();
        });
      });
    }

    /* =========================================================================
       2. EXAM LAUNCHER & CONFIGURATION
       ========================================================================= */

    bindExamControls() {
      // Launch from header or button
      const btnLaunchMain = document.getElementById('btn-launch-main-exam');
      if (btnLaunchMain) {
        btnLaunchMain.addEventListener('click', () => {
          this.startNewExam(this.selectedSubject, this.selectedMode);
        });
      }

      const btnInstant = document.getElementById('btn-launch-instant-quiz');
      if (btnInstant) {
        btnInstant.addEventListener('click', () => {
          this.startNewExam('all', 'quick_15');
        });
      }

      // Subject Filter Chips
      const subjChips = document.querySelectorAll('.exam-subj-chip');
      subjChips.forEach(chip => {
        chip.addEventListener('click', () => {
          subjChips.forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          this.selectedSubject = chip.getAttribute('data-subject') || 'all';
        });
      });

      // Mode Filter Chips
      const modeChips = document.querySelectorAll('.exam-mode-chip');
      modeChips.forEach(chip => {
        chip.addEventListener('click', () => {
          modeChips.forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          this.selectedMode = chip.getAttribute('data-mode') || 'sprint_45';
        });
      });

      // Quick Subject Cards in Grid
      const quickCards = document.querySelectorAll('.test-suite-card');
      quickCards.forEach(card => {
        card.addEventListener('click', () => {
          const subj = card.getAttribute('data-quiz-subject') || 'maths';
          this.startNewExam(subj, 'sprint_45');
        });
      });

      // Simulator Action Buttons
      const btnSavePause = document.getElementById('btn-exam-sim-pause');
      if (btnSavePause) {
        btnSavePause.addEventListener('click', () => {
          if (window.GuruExamEngine) {
            window.GuruExamEngine.saveExamState();
          }
          this.closeSimulator();
          this.checkResumeBanner();
          if (window.showGuruToast) {
            window.showGuruToast("💾 Exam saved! You can resume anytime.");
          }
        });
      }

      const btnSubmit = document.getElementById('btn-exam-sim-submit');
      if (btnSubmit) {
        btnSubmit.addEventListener('click', () => {
          if (confirm("Are you sure you want to submit your examination paper?")) {
            this.finishAndShowResults();
          }
        });
      }

      // Palette Drawer Toggle
      const btnTogglePalette = document.getElementById('btn-exam-toggle-palette');
      const paletteDrawer = document.getElementById('exam-palette-drawer');
      if (btnTogglePalette && paletteDrawer) {
        btnTogglePalette.addEventListener('click', () => {
          const isHidden = paletteDrawer.style.display === 'none' || !paletteDrawer.style.display;
          paletteDrawer.style.display = isHidden ? 'block' : 'none';
        });
      }

      // Prev / Next / Review Buttons
      const btnPrev = document.getElementById('btn-exam-prev-q');
      if (btnPrev) {
        btnPrev.addEventListener('click', () => {
          const exam = window.GuruExamEngine ? window.GuruExamEngine.activeExam : null;
          if (exam && exam.currentQuestionIndex > 0) {
            window.GuruExamEngine.navigateToQuestion(exam.currentQuestionIndex - 1);
            this.renderSimulatorQuestion();
          }
        });
      }

      const btnNext = document.getElementById('btn-exam-next-q');
      if (btnNext) {
        btnNext.addEventListener('click', () => {
          const exam = window.GuruExamEngine ? window.GuruExamEngine.activeExam : null;
          if (exam && exam.currentQuestionIndex < exam.questions.length - 1) {
            window.GuruExamEngine.navigateToQuestion(exam.currentQuestionIndex + 1);
            this.renderSimulatorQuestion();
          }
        });
      }

      const btnReview = document.getElementById('btn-exam-mark-review');
      if (btnReview) {
        btnReview.addEventListener('click', () => {
          const exam = window.GuruExamEngine ? window.GuruExamEngine.activeExam : null;
          if (exam) {
            const isMarked = window.GuruExamEngine.toggleMarkForReview(exam.currentQuestionIndex);
            btnReview.textContent = isMarked ? '⭐ Marked for Review' : '☆ Mark for Review';
            this.renderPalette();
          }
        });
      }

      // Results Modal Close
      const btnCloseRes = document.getElementById('btn-close-exam-results');
      if (btnCloseRes) {
        btnCloseRes.addEventListener('click', () => {
          document.getElementById('modal-exam-results').classList.remove('active');
        });
      }
    }

    startNewExam(subject, mode) {
      if (!window.GuruExamEngine) return;

      const titles = {
        board_180: "CBSE Class 10 Board Mock Examination (180 Min • 80 Marks)",
        term_90: "CBSE Pre-Board Term Examination (90 Min • 40 Marks)",
        sprint_45: "Chapter Mastery Examination Sprint (45 Min • 20 Marks)",
        quick_15: "CBSE Diagnostic Quick Test (15 Min • 10 Marks)"
      };

      const title = titles[mode] || "CBSE Examination Sprint";
      const exam = window.GuruExamEngine.startExam({
        title,
        subject,
        mode
      });

      if (exam) {
        this.openSimulator();
      }
    }

    checkResumeBanner() {
      const banner = document.getElementById('exam-resume-banner');
      if (!banner) return;

      const active = window.GuruExamEngine ? window.GuruExamEngine.checkForActiveExam() : null;
      if (active) {
        banner.style.display = 'flex';
        const infoEl = document.getElementById('exam-resume-info');
        if (infoEl) {
          const timeFormatted = window.GuruExamEngine.formatTime(active.secondsRemaining);
          infoEl.innerHTML = `<strong>In-Progress Exam:</strong> ${active.title} (${timeFormatted} remaining)`;
        }

        const btnResume = document.getElementById('btn-resume-saved-exam');
        if (btnResume) {
          btnResume.onclick = () => {
            this.openSimulator();
          };
        }

        const btnDiscard = document.getElementById('btn-discard-saved-exam');
        if (btnDiscard) {
          btnDiscard.onclick = () => {
            if (confirm("Discard this exam attempt? Progress will not be recorded.")) {
              window.GuruExamEngine.clearExamState();
              banner.style.display = 'none';
            }
          };
        }
      } else {
        banner.style.display = 'none';
      }
    }

    bindActiveExamEvents() {
      if (typeof window === 'undefined') return;

      // Timer Tick
      window.addEventListener('gurustudy:exam-tick', (e) => {
        const timerEl = document.getElementById('exam-sim-timer');
        if (timerEl && e.detail) {
          timerEl.textContent = `⏱️ ${e.detail.formatted}`;
          if (e.detail.secondsRemaining <= 15 * 60) {
            timerEl.classList.add('exam-timer-warning');
          } else {
            timerEl.classList.remove('exam-timer-warning');
          }
        }
      });
    }

    /* =========================================================================
       3. SIMULATOR MODAL RENDERING
       ========================================================================= */

    openSimulator() {
      const modal = document.getElementById('modal-exam-simulator');
      if (modal) {
        modal.classList.add('active');
        this.renderSimulatorQuestion();
        this.renderPalette();
      }
    }

    closeSimulator() {
      const modal = document.getElementById('modal-exam-simulator');
      if (modal) {
        modal.classList.remove('active');
      }
    }

    renderSimulatorQuestion() {
      const exam = window.GuruExamEngine ? window.GuruExamEngine.activeExam : null;
      if (!exam) return;

      const q = exam.questions[exam.currentQuestionIndex];
      if (!q) return;

      // Update header info
      const titleEl = document.getElementById('exam-sim-title');
      if (titleEl) titleEl.textContent = exam.title;

      const qNumEl = document.getElementById('exam-sim-qnum');
      if (qNumEl) qNumEl.textContent = `Question ${exam.currentQuestionIndex + 1} of ${exam.questions.length}`;

      const secEl = document.getElementById('exam-sim-section');
      if (secEl) secEl.textContent = `${q.section || 'General'} • [${q.marks} Mark${q.marks > 1 ? 's' : ''}] • ${q.subject}`;

      const textEl = document.getElementById('exam-sim-qtext');
      if (textEl) {
        textEl.innerHTML = q.question.replace(/\n/g, '<br>');
      }

      // Review button state
      const btnReview = document.getElementById('btn-exam-mark-review');
      if (btnReview) {
        btnReview.textContent = q.isMarkedForReview ? '⭐ Marked for Review' : '☆ Mark for Review';
      }

      // Render Answer Options or Subjective Input
      const answerArea = document.getElementById('exam-sim-answer-area');
      if (!answerArea) return;

      if (q.type === 'mcq' && Array.isArray(q.options)) {
        // MCQ Options
        answerArea.innerHTML = `
          <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 12px;">
            ${q.options.map((opt, idx) => `
              <button class="btn-secondary exam-opt-btn ${q.userSelectedOption === idx ? 'active-opt' : ''}" data-opt-idx="${idx}" style="text-align: left; justify-content: flex-start; padding: 12px 14px; font-size: 0.88rem; border-radius: 10px; ${q.userSelectedOption === idx ? 'background: rgba(99, 102, 241, 0.25); border-color: #6366F1; color: #FFFFFF;' : ''}">
                <strong style="margin-right: 10px; width: 22px; height: 22px; border-radius: 50%; background: rgba(255, 255, 255, 0.1); display: inline-flex; align-items: center; justify-content: center; font-size: 0.76rem;">${String.fromCharCode(65 + idx)}</strong>
                <span>${opt}</span>
              </button>
            `).join('')}
          </div>
        `;

        answerArea.querySelectorAll('.exam-opt-btn').forEach(b => {
          b.addEventListener('click', (e) => {
            const chosen = parseInt(e.currentTarget.getAttribute('data-opt-idx'), 10);
            window.GuruExamEngine.recordAnswer(exam.currentQuestionIndex, chosen);
            this.renderSimulatorQuestion();
            this.renderPalette();
          });
        });
      } else {
        // Subjective (VSA, SA, LA, Case-based, Competency)
        answerArea.innerHTML = `
          <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 12px;">
            <div style="font-size: 0.78rem; color: #94A3B8;">✍️ Write your structured response, steps or formula working below:</div>
            <textarea id="exam-subjective-input" class="form-input" rows="5" placeholder="Enter your key steps, final numerical value, units, or point-wise points...">${q.userWrittenAnswer || ''}</textarea>
            
            <details style="background: rgba(15, 23, 42, 0.5); border: 1px dashed rgba(99, 102, 241, 0.4); border-radius: 10px; padding: 10px; margin-top: 6px;">
              <summary style="cursor: pointer; font-size: 0.78rem; font-weight: 700; color: #A5B4FC;">💡 View CBSE Marking Scheme Criteria (Self-Check)</summary>
              <div style="font-size: 0.76rem; color: #CBD5E1; margin-top: 8px; line-height: 1.5;">
                <strong>Official Marking Scheme:</strong>
                <ul style="padding-left: 18px; margin-top: 4px;">
                  ${(q.markingScheme || []).map(m => `<li>${m}</li>`).join('')}
                </ul>
              </div>
            </details>
          </div>
        `;

        const textarea = document.getElementById('exam-subjective-input');
        if (textarea) {
          textarea.addEventListener('input', (e) => {
            window.GuruExamEngine.recordAnswer(exam.currentQuestionIndex, null, e.target.value);
            this.renderPalette();
          });
        }
      }

      this.renderPalette();
    }

    renderPalette() {
      const exam = window.GuruExamEngine ? window.GuruExamEngine.activeExam : null;
      const container = document.getElementById('exam-palette-grid');
      if (!exam || !container) return;

      container.innerHTML = exam.questions.map((q, idx) => {
        let statusClass = 'palette-unvisited';
        const hasAnswer = (q.type === 'mcq' && q.userSelectedOption !== null) || (q.userWrittenAnswer && q.userWrittenAnswer.trim().length > 5);

        if (q.isMarkedForReview && hasAnswer) {
          statusClass = 'palette-answered-review';
        } else if (q.isMarkedForReview) {
          statusClass = 'palette-review';
        } else if (hasAnswer) {
          statusClass = 'palette-answered';
        } else if (q.isVisited) {
          statusClass = 'palette-unanswered';
        }

        const isCurrent = idx === exam.currentQuestionIndex;

        return `
          <div class="palette-badge ${statusClass} ${isCurrent ? 'palette-current' : ''}" data-q-idx="${idx}" title="Question ${idx + 1} (${q.subject})">
            ${idx + 1}
          </div>
        `;
      }).join('');

      container.querySelectorAll('.palette-badge').forEach(b => {
        b.addEventListener('click', (e) => {
          const targetIdx = parseInt(e.currentTarget.getAttribute('data-q-idx'), 10);
          window.GuruExamEngine.navigateToQuestion(targetIdx);
          this.renderSimulatorQuestion();
        });
      });
    }

    finishAndShowResults() {
      if (!window.GuruExamEngine) return;
      const report = window.GuruExamEngine.submitExam(false);
      this.closeSimulator();
      this.checkResumeBanner();
      if (report) {
        this.displayResultModal(report);
      }
    }

    /* =========================================================================
       4. COMPREHENSIVE RESULT MODAL
       ========================================================================= */

    displayResultModal(report) {
      const modal = document.getElementById('modal-exam-results');
      if (!modal) return;

      const gradeColors = {
        A1: '#10B981', A2: '#34D399', B1: '#60A5FA', B2: '#818CF8',
        C1: '#FBBF24', C2: '#F59E0B', D: '#FB923C', E: '#EF4444'
      };

      const gradeColor = gradeColors[report.grade] || '#60A5FA';

      modal.innerHTML = `
        <div class="exam-result-modal-box">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 14px;">
            <div>
              <div class="pill-badge" style="background: rgba(99, 102, 241, 0.2); color: #A5B4FC; margin-bottom: 4px;">CBSE Board Evaluation Blueprint</div>
              <h2 style="font-size: 1.25rem; font-weight: 800; color: #FFFFFF;">${report.title}</h2>
              <div style="font-size: 0.74rem; color: #94A3B8;">Exam Date: ${report.date} • Mode: ${report.mode}</div>
            </div>
            <button class="btn-secondary" id="btn-close-exam-results" style="padding: 4px 10px; font-size: 0.8rem;">✕ Close</button>
          </div>

          <!-- Score Card Banner -->
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 18px;">
            <div style="background: rgba(255, 255, 255, 0.04); border-radius: 12px; padding: 12px; text-align: center;">
              <div style="font-size: 0.72rem; color: #94A3B8; text-transform: uppercase;">Marks Obtained</div>
              <div style="font-size: 1.5rem; font-weight: 800; color: #FFFFFF;">${report.marksScored} <span style="font-size: 0.85rem; color: #64748B;">/ ${report.maxMarks}</span></div>
            </div>

            <div style="background: rgba(255, 255, 255, 0.04); border-radius: 12px; padding: 12px; text-align: center;">
              <div style="font-size: 0.72rem; color: #94A3B8; text-transform: uppercase;">Percentage</div>
              <div style="font-size: 1.5rem; font-weight: 800; color: #60A5FA;">${report.percentage}%</div>
            </div>

            <div style="background: rgba(255, 255, 255, 0.04); border-radius: 12px; padding: 12px; text-align: center;">
              <div style="font-size: 0.72rem; color: #94A3B8; text-transform: uppercase;">CBSE Grade</div>
              <div style="font-size: 1.5rem; font-weight: 800; color: ${gradeColor};">${report.grade}</div>
            </div>

            <div style="background: rgba(255, 255, 255, 0.04); border-radius: 12px; padding: 12px; text-align: center;">
              <div style="font-size: 0.72rem; color: #94A3B8; text-transform: uppercase;">Time Taken</div>
              <div style="font-size: 1.2rem; font-weight: 800; color: #FBBF24; margin-top: 3px;">${Math.round(report.timeTakenSeconds / 60)} mins</div>
            </div>
          </div>

          <!-- Section Breakdown -->
          <div style="margin-bottom: 18px;">
            <div style="font-size: 0.86rem; font-weight: 700; color: #FFFFFF; margin-bottom: 8px;">📊 Section-by-Section Performance</div>
            <div style="display: flex; flex-direction: column; gap: 6px;">
              ${Object.keys(report.sectionBreakdown).map(sec => {
                const s = report.sectionBreakdown[sec];
                const pct = s.maxMarks > 0 ? Math.round((s.scored / s.maxMarks) * 100) : 0;
                return `
                  <div style="background: rgba(255, 255, 255, 0.02); border-radius: 8px; padding: 8px 12px; display: flex; justify-content: space-between; align-items: center; font-size: 0.76rem;">
                    <div>
                      <span style="font-weight: 700; color: #E2E8F0;">${sec}</span>
                      <span style="color: #64748B; margin-left: 6px;">(${s.count} Qs)</span>
                    </div>
                    <div style="display: flex; align-items: center; gap: 8px;">
                      <span style="font-weight: 700; color: #FFFFFF;">${s.scored} / ${s.maxMarks} M</span>
                      <span class="pill-badge" style="font-size: 0.68rem; background: ${pct >= 75 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}; color: ${pct >= 75 ? '#34D399' : '#F87171'};">${pct}%</span>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Weakness Detection Trigger Alert -->
          ${report.percentage < 70 ? `
            <div style="background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.35); border-radius: 12px; padding: 12px; margin-bottom: 18px; display: flex; align-items: center; gap: 12px;">
              <div style="font-size: 1.8rem;">🧠</div>
              <div style="flex: 1;">
                <div style="font-size: 0.85rem; font-weight: 700; color: #FCA5A5;">Weakness Identified (${report.percentage}%)</div>
                <div style="font-size: 0.74rem; color: #CBD5E1; margin-top: 2px;">Your struggling topics have been queued in the <strong>Weakness Remediation Hub</strong>. Review the chapter notes and watch verified teacher lectures before taking the remedial test.</div>
              </div>
            </div>
          ` : `
            <div style="background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.35); border-radius: 12px; padding: 12px; margin-bottom: 18px; display: flex; align-items: center; gap: 12px;">
              <div style="font-size: 1.8rem;">🌟</div>
              <div>
                <div style="font-size: 0.85rem; font-weight: 700; color: #6EE7B7;">Distinction Grade Mastered (${report.percentage}%)</div>
                <div style="font-size: 0.74rem; color: #CBD5E1; margin-top: 2px;">Excellent conceptual retention and presentation! Keep practicing 3-hour sample papers to lock in 95%+ in the Board Exam.</div>
              </div>
            </div>
          `}

          <!-- Detailed Step-by-Step Question Solutions Review -->
          <div>
            <div style="font-size: 0.86rem; font-weight: 700; color: #FFFFFF; margin-bottom: 10px;">📝 Question-by-Question Marking Scheme &amp; Solutions</div>
            <div style="display: flex; flex-direction: column; gap: 10px;">
              ${report.questions.map((q, idx) => {
                const isMcq = q.type === 'mcq';
                const isCorrect = isMcq && q.userSelectedOption === q.correctIndex;

                return `
                  <div class="marking-scheme-accordion">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
                      <div>
                        <span class="pill-badge" style="font-size: 0.68rem; margin-right: 6px;">Q${idx + 1} • ${q.section || 'Question'}</span>
                        <span style="font-size: 0.74rem; color: #94A3B8;">${q.subject} • ${q.chapter}</span>
                      </div>
                      <span class="pill-badge" style="font-size: 0.68rem; background: ${isCorrect ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}; color: ${isCorrect ? '#34D399' : '#F87171'};">
                        ${isMcq ? (isCorrect ? '✓ Correct (1/1 M)' : '✗ Incorrect (0/1 M)') : `${q.marks} Marks`}
                      </span>
                    </div>

                    <div style="font-size: 0.82rem; font-weight: 600; color: #FFFFFF; line-height: 1.45; margin-bottom: 8px;">
                      ${q.question}
                    </div>

                    ${isMcq ? `
                      <div style="background: rgba(0, 0, 0, 0.25); border-radius: 6px; padding: 6px 10px; font-size: 0.74rem; margin-bottom: 6px;">
                        <span style="color: #94A3B8;">Your Answer:</span> <strong style="color: ${isCorrect ? '#34D399' : '#F87171'};">${q.userSelectedOption !== null ? `${String.fromCharCode(65 + q.userSelectedOption)}. ${q.options[q.userSelectedOption]}` : 'Unattempted'}</strong><br>
                        <span style="color: #94A3B8;">Correct Answer:</span> <strong style="color: #34D399;">${String.fromCharCode(65 + q.correctIndex)}. ${q.options[q.correctIndex]}</strong>
                      </div>
                    ` : `
                      <div style="background: rgba(0, 0, 0, 0.25); border-radius: 6px; padding: 6px 10px; font-size: 0.74rem; margin-bottom: 6px;">
                        <span style="color: #94A3B8;">Your Written Response:</span><br>
                        <div style="color: #E2E8F0; font-style: italic; margin-top: 2px;">${q.userWrittenAnswer ? q.userWrittenAnswer : 'No answer entered'}</div>
                      </div>
                      ${q.modelAnswer ? `
                        <div style="background: rgba(99, 102, 241, 0.08); border-left: 3px solid #6366F1; border-radius: 6px; padding: 8px 10px; font-size: 0.74rem; color: #E2E8F0; margin-bottom: 6px;">
                          <strong style="color: #A5B4FC;">CBSE Standard Model Answer:</strong><br>
                          <div style="white-space: pre-wrap; margin-top: 4px;">${q.modelAnswer}</div>
                        </div>
                      ` : ''}
                    `}

                    <!-- Step-by-Step Marking Breakdown -->
                    <div style="font-size: 0.72rem; color: #CBD5E1; margin-top: 6px;">
                      <strong style="color: #FBBF24;">📋 Step-by-Step Marking Scheme Breakdown:</strong>
                      <ul style="padding-left: 18px; margin-top: 2px;">
                        ${(q.markingScheme || []).map(m => `<li>${m}</li>`).join('')}
                      </ul>
                    </div>

                    <!-- Conceptual Explanation -->
                    <div style="font-size: 0.72rem; color: #94A3B8; margin-top: 6px; border-top: 1px dashed rgba(255, 255, 255, 0.08); padding-top: 6px;">
                      <strong style="color: #60A5FA;">💡 NCERT Explanation:</strong> ${q.explanation}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;

      modal.classList.add('active');

      const btnClose = modal.querySelector('#btn-close-exam-results');
      if (btnClose) {
        btnClose.addEventListener('click', () => {
          modal.classList.remove('active');
        });
      }
    }

    /* =========================================================================
       5. INTELLIGENT WEAKNESS REMEDIATION HUB
       ========================================================================= */

    renderWeaknessHub() {
      const container = document.getElementById('weakness-cards-list');
      const badgeCount = document.getElementById('weakness-count-badge');
      if (!container || !window.GuruExamEngine) return;

      const weakTopics = window.GuruExamEngine.getWeakTopics();
      if (badgeCount) {
        badgeCount.textContent = weakTopics.length;
        badgeCount.style.display = weakTopics.length > 0 ? 'inline-block' : 'none';
      }

      if (weakTopics.length === 0) {
        container.innerHTML = `
          <div style="text-align: center; padding: 40px 20px; color: #94A3B8;">
            <div style="font-size: 2.2rem; margin-bottom: 8px;">🎉</div>
            <div style="font-size: 0.95rem; font-weight: 700; color: #FFFFFF;">Zero Weaknesses Detected!</div>
            <div style="font-size: 0.76rem; margin-top: 4px;">You have achieved distinction scores across all tested chapters. Continue taking 3-hour mock exams to maintain peak retention!</div>
          </div>
        `;
        return;
      }

      container.innerHTML = weakTopics.map(w => `
        <div class="weakness-card">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
            <div>
              <span class="pill-badge" style="background: rgba(239, 68, 68, 0.2); color: #F87171; margin-bottom: 4px;">Needs Practice (${w.scorePct}% Accuracy)</span>
              <h3 style="font-size: 0.96rem; font-weight: 700; color: #FFFFFF;">${w.topic || w.chapter}</h3>
              <div style="font-size: 0.72rem; color: #94A3B8;">${w.subject} • ${w.chapter} • Flagged on: ${w.dateLogged}</div>
            </div>
          </div>

          <p style="font-size: 0.76rem; color: #CBD5E1; line-height: 1.5; margin-bottom: 12px;">
            Diagnostic analysis flagged repeated errors on this topic. Follow the recommended 3-step remediation cycle below:
          </p>

          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button class="btn-secondary btn-remedy-notes" data-ch-id="${w.chapterId}" data-subj="${w.subject}" style="font-size: 0.76rem; padding: 6px 12px;">
              📖 Read Notes
            </button>
            <button class="btn-secondary btn-remedy-video" data-ch-id="${w.chapterId}" data-subj="${w.subject}" style="font-size: 0.76rem; padding: 6px 12px;">
              ▶️ Watch Teacher Video
            </button>
            <button class="btn-primary btn-remedy-retry" data-topic="${w.topic || w.chapter}" data-id="${w.id}" style="font-size: 0.76rem; padding: 6px 14px;">
              🎯 Take Remedial Test
            </button>
          </div>
        </div>
      `).join('');

      // Bind Read Notes
      container.querySelectorAll('.btn-remedy-notes').forEach(b => {
        b.addEventListener('click', () => {
          const chId = b.getAttribute('data-ch-id');
          const tabNotes = document.querySelector('.nav-item[data-tab="tab-notes"]');
          if (tabNotes) {
            tabNotes.click();
            if (window.cbseNotesEngine && typeof window.cbseNotesEngine.openChapterNotes === 'function') {
              window.cbseNotesEngine.openChapterNotes(chId);
            }
          }
        });
      });

      // Bind Watch Video
      container.querySelectorAll('.btn-remedy-video').forEach(b => {
        b.addEventListener('click', () => {
          const chId = b.getAttribute('data-ch-id');
          const subj = b.getAttribute('data-subj');
          if (window.GURUSTUDY_LECTURES) {
            const vids = window.GURUSTUDY_LECTURES.resolveChapterVideos(subj, chId);
            if (vids && vids.length > 0) {
              if (window.GuruYouTubeLauncher && typeof window.GuruYouTubeLauncher.launch === 'function') {
                window.GuruYouTubeLauncher.launch(vids[0].embedUrl);
              }
            } else {
              window.showGuruToast?.(`Opening video lectures for ${subj}`);
            }
          }
        });
      });

      // Bind Remedial Retry
      container.querySelectorAll('.btn-remedy-retry').forEach(b => {
        b.addEventListener('click', () => {
          const topic = b.getAttribute('data-topic');
          const topicId = b.getAttribute('data-id');
          const drill = window.GuruExamEngine.getRemedialDrill(topic);
          const exam = window.GuruExamEngine.startExam({
            title: `Remedial Drill: ${topic}`,
            subject: 'all',
            mode: 'quick_15',
            customQuestions: drill
          });
          if (exam) {
            this.openSimulator();
          }
        });
      });
    }

    /* =========================================================================
       6. 7-PILLAR REVISION SYSTEM: DAILY, FORMULAS, DEFINITIONS & CHEATS
       ========================================================================= */

    renderDailyRevision() {
      const dailyList = document.getElementById('daily-revision-list');
      const weeklyList = document.getElementById('weekly-revision-list');
      if (!window.GuruExamEngine) return;

      // Daily items
      if (dailyList) {
        const queue = window.GuruExamEngine.getDailyRevisionQueue();
        if (queue.length === 0) {
          dailyList.innerHTML = `<div style="font-size:0.76rem; color:#94A3B8;">No study slots active today. Add topics in the Planner to populate daily flashcards.</div>`;
        } else {
          dailyList.innerHTML = queue.map(item => `
            <div style="background: rgba(255, 255, 255, 0.03); border-radius: 10px; padding: 10px 12px; border-left: 3px solid #6366F1;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                <span style="font-weight: 700; font-size: 0.82rem; color: #FFFFFF;">${item.subject} • ${item.chapter}</span>
                <span class="pill-badge" style="font-size: 0.68rem; background: rgba(99, 102, 241, 0.2); color: #A5B4FC;">15 Min Drill</span>
              </div>
              <div style="font-size: 0.74rem; color: #CBD5E1; line-height: 1.4;">${item.flashcard}</div>
            </div>
          `).join('');
        }
      }

      // Weekly Spaced Repetition items
      if (weeklyList) {
        const weekly = window.GuruExamEngine.getWeeklyRevisionQueue();
        if (weekly.length === 0) {
          weeklyList.innerHTML = `<div style="font-size:0.76rem; color:#94A3B8;">Sunday revision queue is clear! All scheduled checkpoints are up to date.</div>`;
        } else {
          weeklyList.innerHTML = weekly.slice(0, 5).map(item => `
            <div style="background: rgba(255, 255, 255, 0.03); border-radius: 10px; padding: 10px 12px; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <div style="font-weight: 700; font-size: 0.82rem; color: #FFFFFF;">${item.chapter}</div>
                <div style="font-size: 0.72rem; color: #94A3B8;">${item.subject} • Interval: ${item.checkpoint} • Due: ${item.dueDate}</div>
              </div>
              <button class="btn-secondary btn-complete-spaced-rev" data-id="${item.id}" style="font-size: 0.74rem; padding: 4px 10px;">Mark Done ✓</button>
            </div>
          `).join('');

          weeklyList.querySelectorAll('.btn-complete-spaced-rev').forEach(b => {
            b.addEventListener('click', () => {
              const id = b.getAttribute('data-id');
              if (window.guruSpacedRevision) {
                window.guruSpacedRevision.markCompleted(id);
                this.renderDailyRevision();
              }
            });
          });
        }
      }
    }

    renderFormulaVault() {
      const container = document.getElementById('formula-cards-list');
      const searchInput = document.getElementById('formula-search-input');
      if (!container || !window.GuruExamEngine) return;

      const query = searchInput ? searchInput.value : '';
      const list = window.GuruExamEngine.getFormulas(this.currentFormulaFilter, query);

      container.innerHTML = list.map(f => `
        <div class="formula-card">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
            <div>
              <span class="pill-badge" style="font-size: 0.68rem; margin-bottom: 3px;">${f.subject}</span>
              <h4 style="font-size: 0.9rem; font-weight: 700; color: #FFFFFF;">${f.title}</h4>
            </div>
            <div style="display: flex; gap: 6px;">
              <button class="btn-secondary btn-copy-formula" data-formula="${encodeURIComponent(f.formula)}" title="Copy Formula" style="padding: 4px 8px; font-size: 0.76rem;">📋</button>
              <button class="btn-secondary btn-speak-formula" data-text="${encodeURIComponent(f.title + '. ' + f.formula)}" title="Read Aloud" style="padding: 4px 8px; font-size: 0.76rem;">🔊</button>
            </div>
          </div>
          <div style="background: rgba(0, 0, 0, 0.35); border-radius: 8px; padding: 10px; font-family: monospace; font-size: 0.8rem; color: #93C5FD; white-space: pre-wrap; margin-bottom: 8px;">
${f.formula}
          </div>
          <div style="font-size: 0.72rem; color: #94A3B8; font-style: italic;">💡 ${f.notes}</div>
        </div>
      `).join('');

      // Copy & Speech synthesis
      container.querySelectorAll('.btn-copy-formula').forEach(b => {
        b.addEventListener('click', () => {
          const text = decodeURIComponent(b.getAttribute('data-formula'));
          navigator.clipboard?.writeText(text);
          window.showGuruToast?.("📋 Formula copied to clipboard!");
        });
      });

      container.querySelectorAll('.btn-speak-formula').forEach(b => {
        b.addEventListener('click', () => {
          const text = decodeURIComponent(b.getAttribute('data-text'));
          this.speakText(text);
        });
      });

      // Filter Chips
      document.querySelectorAll('.formula-filter-chip').forEach(c => {
        c.addEventListener('click', () => {
          document.querySelectorAll('.formula-filter-chip').forEach(x => x.classList.remove('active'));
          c.classList.add('active');
          this.currentFormulaFilter = c.getAttribute('data-filter') || 'all';
          this.renderFormulaVault();
        });
      });

      if (searchInput && !searchInput.dataset.bound) {
        searchInput.dataset.bound = 'true';
        searchInput.addEventListener('input', () => this.renderFormulaVault());
      }
    }

    renderDefinitions() {
      const container = document.getElementById('definitions-cards-list');
      const searchInput = document.getElementById('def-search-input');
      if (!container || !window.GuruExamEngine) return;

      const query = searchInput ? searchInput.value : '';
      const list = window.GuruExamEngine.getDefinitions(this.currentDefFilter, query);

      container.innerHTML = list.map(d => `
        <div class="definition-card">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
            <div>
              <span class="pill-badge" style="font-size: 0.68rem; margin-right: 6px;">${d.subject} • ${d.category}</span>
              <h4 style="font-size: 0.92rem; font-weight: 700; color: #FFFFFF; display: inline-block;">${d.term}</h4>
            </div>
            <button class="btn-secondary btn-speak-def" data-text="${encodeURIComponent(d.term + ': ' + d.definition)}" title="Read Aloud" style="padding: 4px 8px; font-size: 0.76rem;">🔊</button>
          </div>
          <div style="font-size: 0.78rem; color: #CBD5E1; line-height: 1.5;">${d.definition}</div>
        </div>
      `).join('');

      container.querySelectorAll('.btn-speak-def').forEach(b => {
        b.addEventListener('click', () => {
          const text = decodeURIComponent(b.getAttribute('data-text'));
          this.speakText(text);
        });
      });

      document.querySelectorAll('.def-filter-chip').forEach(c => {
        c.addEventListener('click', () => {
          document.querySelectorAll('.def-filter-chip').forEach(x => x.classList.remove('active'));
          c.classList.add('active');
          this.currentDefFilter = c.getAttribute('data-filter') || 'all';
          this.renderDefinitions();
        });
      });

      if (searchInput && !searchInput.dataset.bound) {
        searchInput.dataset.bound = 'true';
        searchInput.addEventListener('input', () => this.renderDefinitions());
      }
    }

    renderCheatSheets() {
      const container = document.getElementById('cheat-sheets-list');
      if (!container || !window.GuruExamEngine) return;

      const sheets = window.GuruExamEngine.getCheatSheets();
      container.innerHTML = sheets.map(s => `
        <div class="cheat-sheet-card">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 10px;">
            <span class="pill-badge" style="background: rgba(245, 158, 11, 0.2); color: #FBBF24;">${s.category}</span>
            <h3 style="font-size: 0.95rem; font-weight: 700; color: #FFFFFF;">${s.title}</h3>
          </div>
          <div style="display: flex; flex-direction: column; gap: 6px;">
            ${s.items.map(it => `
              <div style="background: rgba(0, 0, 0, 0.25); border-radius: 6px; padding: 8px 12px; font-size: 0.76rem; color: #E2E8F0; line-height: 1.45;">
                ${it}
              </div>
            `).join('')}
          </div>
        </div>
      `).join('');
    }

    renderRecentAttempts() {
      const container = document.getElementById('recent-tests-history');
      if (!container) return;

      let list = [];
      try {
        const raw = localStorage.getItem('gurustudy_quiz_results_v1');
        if (raw) list = JSON.parse(raw);
      } catch (_) {}

      if (list.length === 0) {
        container.innerHTML = `<div style="color: #94A3B8;">No recent mock examinations taken yet. Select a mode above and click Launch to record your first exam attempt!</div>`;
        return;
      }

      container.innerHTML = list.slice(0, 5).map(item => `
        <div style="background: rgba(255, 255, 255, 0.02); border-radius: 8px; padding: 10px 12px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <div>
            <div style="font-weight: 700; color: #FFFFFF; font-size: 0.82rem;">${item.title}</div>
            <div style="font-size: 0.72rem; color: #94A3B8;">${item.date} • ${item.subject}</div>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-weight: 700; color: #FFFFFF; font-size: 0.85rem;">${item.marksScored}/${item.maxMarks}</span>
            <span class="pill-badge" style="font-size: 0.7rem; background: rgba(99, 102, 241, 0.2); color: #A5B4FC;">Grade ${item.grade || 'A1'} (${item.percentage}%)</span>
          </div>
        </div>
      `).join('');
    }

    speakText(text) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.rate = 1.0;
        utter.pitch = 1.0;
        window.speechSynthesis.speak(utter);
      } else {
        window.showGuruToast?.("Speech synthesis not supported in this browser");
      }
    }
  }

  // Instantiate
  const guruExamUI = new GuruExamUI();
  if (typeof window !== 'undefined') {
    window.GuruExamUI = guruExamUI;
  }
})();
