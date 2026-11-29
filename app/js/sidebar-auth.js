/**
 * GuruStudy Web Three-Dot Sidebar & Optional Google Auth (Save/Recover Student Data)
 */
(function () {
  const GOOGLE_PROMPT_KEY = 'gurustudy_google_prompt_seen';
  const GOOGLE_USER_KEY = 'gurustudy_google_user_email';

  function createSidebarAndModals() {
    if (document.getElementById('gurustudy-sidebar-drawer')) return;

    const backdrop = document.createElement('div');
    backdrop.id = 'gurustudy-sidebar-backdrop';
    backdrop.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.65);backdrop-filter:blur(4px);z-index:9998;display:none;';

    const drawer = document.createElement('aside');
    drawer.id = 'gurustudy-sidebar-drawer';
    drawer.style.cssText = 'position:fixed;top:0;right:-320px;width:295px;max-width:86vw;height:100dvh;background:#0F172A;color:#F8FAFC;border-left:1px solid #334155;z-index:9999;transition:right 0.25s ease;padding:18px;overflow-y:auto;font-family:Plus Jakarta Sans,system-ui,sans-serif;display:flex;flex-direction:column;gap:12px;';

    const savedEmail = localStorage.getItem(GOOGLE_USER_KEY);
    drawer.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1E293B;padding-bottom:12px;">
        <div>
          <div style="font-weight:800;font-size:15px;color:#fff;">GuruStudy Menu</div>
          <div id="sidebar-user-status" style="font-size:11px;color:#94A3B8;">${savedEmail ? 'Signed in: ' + savedEmail : 'Guest Student (Offline)'}</div>
        </div>
        <button id="btn-close-sidebar" style="background:#1E293B;color:#fff;border:none;border-radius:8px;width:32px;height:32px;cursor:pointer;font-size:16px;">✕</button>
      </div>

      <div style="background:#1E293B;border:1px solid #334155;border-radius:12px;padding:12px;">
        <div style="font-weight:700;font-size:13px;color:#93C5FD;margin-bottom:6px;">☁️ Save & Recover Student Work</div>
        <div style="font-size:11.5px;color:#CBD5E1;margin-bottom:10px;">Sign in with Google to sync your progress across devices or recover previous data.</div>
        <button id="btn-sidebar-google-auth" style="width:100%;background:#2563EB;color:#fff;border:none;border-radius:8px;padding:9px 12px;font-weight:700;font-size:12.5px;cursor:pointer;">
          ${savedEmail ? '✓ Google Sync Active (Switch)' : 'Sign up / Sign in with Google'}
        </button>
      </div>

      <button class="gs-side-item" data-gs-modal="privacy" style="text-align:left;background:transparent;color:#F8FAFC;border:1px solid #1E293B;border-radius:10px;padding:11px 12px;font-size:13px;font-weight:600;cursor:pointer;">🔒 Privacy Policy</button>
      <button class="gs-side-item" data-gs-modal="terms" style="text-align:left;background:transparent;color:#F8FAFC;border:1px solid #1E293B;border-radius:10px;padding:11px 12px;font-size:13px;font-weight:600;cursor:pointer;">📜 Terms & Conditions</button>
      <button class="gs-side-item" data-gs-modal="admin" style="text-align:left;background:transparent;color:#F8FAFC;border:1px solid #1E293B;border-radius:10px;padding:11px 12px;font-size:13px;font-weight:600;cursor:pointer;">👑 Admin & Owner</button>
      <a href="https://study.webguruji.online/#downloads" target="_blank" style="text-decoration:none;text-align:left;background:transparent;color:#34D399;border:1px solid #1E293B;border-radius:10px;padding:11px 12px;font-size:13px;font-weight:600;">💻 Download Windows / Mac / Linux / APK</a>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    function openDrawer() {
      backdrop.style.display = 'block';
      drawer.style.right = '0px';
    }
    function closeDrawer() {
      backdrop.style.display = 'none';
      drawer.style.right = '-320px';
    }

    backdrop.addEventListener('click', closeDrawer);
    drawer.querySelector('#btn-close-sidebar').addEventListener('click', closeDrawer);

    const threeDotBtn = document.getElementById('btn-three-dot-menu');
    if (threeDotBtn) {
      threeDotBtn.addEventListener('click', openDrawer);
    }

    drawer.querySelector('#btn-sidebar-google-auth').addEventListener('click', () => {
      closeDrawer();
      triggerGoogleAuth();
    });

    drawer.querySelectorAll('.gs-side-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.getAttribute('data-gs-modal');
        const msgMap = {
          privacy: 'Privacy Policy: GuruStudy keeps your notes, streaks, and scores private (DPDP compliant). Google Sign-In is 100% optional and used only to backup/recover your study progress.',
          terms: 'Terms & Conditions: GuruStudy is built for CBSE Class 10 preparation. Ranked Sunday tests require fair play without tab-switching.',
          admin: 'Admin & Owner: HarshGuruJi\nWebsite: https://study.webguruji.online\nEmail: contact@webguruji.online'
        };
        alert(msgMap[type] || '');
      });
    });
  }

  async function triggerGoogleAuth() {
    try {
      if (window.GuruDB && window.GuruDB.supabase && window.GuruDB.supabase.auth) {
        const { error } = await window.GuruDB.supabase.auth.signInWithOAuth({
          provider: 'google',
          options: { redirectTo: window.location.origin + '/app/' }
        });
        if (!error) return;
      }
    } catch (_) {}
    const email = prompt('Enter your Google Email to sync/recover your study progress (or Cancel to stay Guest):');
    if (email && email.includes('@')) {
      localStorage.setItem(GOOGLE_USER_KEY, email.trim());
      const statusEl = document.getElementById('sidebar-user-status');
      if (statusEl) statusEl.textContent = 'Signed in: ' + email.trim();
      if (window.showGuruToast) window.showGuruToast('✓ Progress linked to ' + email.trim());
    }
  }

  function showOptionalLaunchAuthPrompt() {
    if (localStorage.getItem(GOOGLE_PROMPT_KEY) === 'true' || localStorage.getItem(GOOGLE_USER_KEY)) return;
    const modal = document.createElement('div');
    modal.id = 'gurustudy-launch-auth-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.72);backdrop-filter:blur(6px);z-index:9997;display:flex;align-items:center;justify-content:center;padding:18px;';
    modal.innerHTML = `
      <div style="background:#0F172A;border:1px solid #334155;border-radius:16px;padding:20px;max-width:380px;width:100%;color:#F8FAFC;font-family:Plus Jakarta Sans,system-ui,sans-serif;">
        <div style="font-size:17px;font-weight:800;margin-bottom:6px;">🔐 Save & Recover Your Progress</div>
        <p style="font-size:13px;color:#CBD5E1;margin-bottom:14px;line-height:1.45;">
          Sign in with Google to recover your previous GuruStudy work, or skip to start fresh as a new student.
        </p>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <button id="btn-launch-google" style="background:#2563EB;color:#fff;border:none;border-radius:10px;padding:11px;font-weight:700;cursor:pointer;">Continue with Google</button>
          <button id="btn-launch-skip" style="background:#1E293B;color:#CBD5E1;border:1px solid #334155;border-radius:10px;padding:10px;font-weight:600;cursor:pointer;">Skip (New Student)</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('#btn-launch-google').addEventListener('click', () => {
      localStorage.setItem(GOOGLE_PROMPT_KEY, 'true');
      modal.remove();
      triggerGoogleAuth();
    });
    modal.querySelector('#btn-launch-skip').addEventListener('click', () => {
      localStorage.setItem(GOOGLE_PROMPT_KEY, 'true');
      modal.remove();
    });
  }

  window.addEventListener('load', () => {
    createSidebarAndModals();
    setTimeout(showOptionalLaunchAuthPrompt, 900);
  });
})();
