/**
 * GuruStudy Cross-Platform Auto-Updater (Linux, Windows, macOS, Android Web/PWA)
 * Polls /data/manifest.json on load and periodically, showing a small popup when a new repo version is live.
 */
(function () {
  const STORAGE_KEY = 'gurustudy_installed_version_code';
  const MANIFEST_URL = '/data/manifest.json';
  const CHECK_INTERVAL_MS = 3 * 60 * 1000;

  function isAndroidBrowser() {
    return /Android/i.test(navigator.userAgent || '');
  }

  function showUpdatePopup(manifest) {
    if (document.getElementById('gurustudy-ota-popup')) return;

    const popup = document.createElement('div');
    popup.id = 'gurustudy-ota-popup';
    popup.style.cssText = [
      'position:fixed',
      'bottom:18px',
      'right:18px',
      'z-index:99999',
      'max-width:340px',
      'background:#0F172A',
      'color:#F8FAFC',
      'border:1px solid #3B82F6',
      'border-radius:14px',
      'padding:14px 16px',
      'box-shadow:0 12px 30px rgba(0,0,0,0.45)',
      'font-family:Plus Jakarta Sans, system-ui, sans-serif',
      'font-size:13px',
      'line-height:1.45'
    ].join(';');

    const title = document.createElement('div');
    title.style.cssText = 'font-weight:700;font-size:14px;margin-bottom:4px;color:#93C5FD;';
    title.textContent = `🚀 New Update Available (v${manifest.versionName || manifest.versionCode})`;

    const desc = document.createElement('div');
    desc.style.cssText = 'color:#CBD5E1;margin-bottom:10px;';
    desc.textContent = manifest.announcement || 'A newer version of GuruStudy is ready.';

    const actions = document.createElement('div');
    actions.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';

    const updateBtn = document.createElement('button');
    updateBtn.textContent = 'Download & Update Now';
    updateBtn.style.cssText = 'flex:1;background:#10B981;color:#fff;border:none;border-radius:8px;padding:8px 12px;font-weight:700;cursor:pointer;font-size:12px;';
    updateBtn.onclick = async () => {
      updateBtn.textContent = 'Updating...';
      updateBtn.disabled = true;
      localStorage.setItem(STORAGE_KEY, String(manifest.versionCode));
      try {
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          for (const reg of regs) {
            if (reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
            await reg.update();
          }
        }
      } catch (_) {}
      window.location.reload(true);
    };

    actions.appendChild(updateBtn);

    if (isAndroidBrowser() && manifest.apkUrl) {
      const apkBtn = document.createElement('a');
      apkBtn.href = manifest.apkUrl;
      apkBtn.textContent = 'APK';
      apkBtn.style.cssText = 'background:#2563EB;color:#fff;text-decoration:none;border-radius:8px;padding:8px 10px;font-weight:700;font-size:12px;display:inline-flex;align-items:center;';
      actions.appendChild(apkBtn);
    }

    const closeBtn = document.createElement('button');
    closeBtn.textContent = 'Later';
    closeBtn.style.cssText = 'background:transparent;color:#94A3B8;border:1px solid #334155;border-radius:8px;padding:8px 10px;cursor:pointer;font-size:12px;';
    closeBtn.onclick = () => popup.remove();
    actions.appendChild(closeBtn);

    popup.appendChild(title);
    popup.appendChild(desc);
    popup.appendChild(actions);
    document.body.appendChild(popup);
  }

  async function checkManifestUpdate() {
    try {
      const res = await fetch(`${MANIFEST_URL}?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const manifest = await res.json();
      const remoteCode = Number(manifest.versionCode || 0);
      const localCode = Number(localStorage.getItem(STORAGE_KEY) || 0);
      if (localCode === 0) {
        localStorage.setItem(STORAGE_KEY, String(remoteCode));
        return;
      }
      if (remoteCode > localCode) {
        showUpdatePopup(manifest);
      }
    } catch (_) {}
  }

  window.addEventListener('load', () => {
    checkManifestUpdate();
    setInterval(checkManifestUpdate, CHECK_INTERVAL_MS);
  });
})();
