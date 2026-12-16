// Auto-update.
// Web version: a service worker always fetches the newest game when online.
// Android and Windows apps: on launch they ask GitHub for the newest release; if it is
// newer than this build, a bar offers the new APK or EXE.
(function () {
  const REPO = 'perion2023/rollout-releases';
  const native = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const desk = window.ROLLOUT_DESKTOP;
  if (!native && !desk && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  if (!native && !desk) return;
  const ext = desk ? /\.exe$/i : /\.apk$/i;
  const bar = (build, url) => {
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:50%;top:max(12px,env(safe-area-inset-top));transform:translateX(-50%);z-index:99;display:flex;gap:10px;align-items:center;padding:10px 12px 10px 16px;border-radius:14px;background:rgba(10,20,14,.92);border:1px solid #2bff74;color:#e8fff0;font:600 15px "Chakra Petch",sans-serif;box-shadow:0 0 24px rgba(43,255,116,.35)';
    d.innerHTML = '<span>Update ready</span>';
    const go = document.createElement('a'); go.textContent = 'Install'; go.href = url;
    go.style.cssText = 'background:#2bff74;color:#000;padding:8px 14px;border-radius:10px;text-decoration:none';
    const x = document.createElement('button'); x.textContent = 'Later'; x.style.cssText = 'background:none;border:0;color:#9ab;font:inherit;padding:8px';
    x.onclick = () => d.remove(); d.append(go, x); document.body.appendChild(d);
  };
  Promise.all([
    desk ? Promise.resolve({ build: desk.build }) : fetch('version.json', { cache: 'no-store' }).then(r => r.json()).catch(() => ({ build: 0 })),
    fetch('https://api.github.com/repos/' + REPO + '/releases/latest', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null)
  ]).then(([mine, rel]) => {
    if (!rel) return;
    const latest = parseInt(String(rel.tag_name || '').replace(/\D/g, ''), 10) || 0;
    const file = (rel.assets || []).find(a => ext.test(a.name));
    if (file && latest > (mine.build || 0)) bar(latest, file.browser_download_url);
  });
})();
