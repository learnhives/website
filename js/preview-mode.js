// js/preview-mode.js: PREVIEW ONLY. Delete before launch (STATUS.md, Before launch).
// Switches itself on only on Vercel branch previews (*-git-<branch>-*.vercel.app, never git-main) and on
// localhost. Never on learnhives.com or any production URL. While on, login is skipped: parent pages use a
// pretend family kept in this browser (js/demo-supabase.js). Adds an "Explore" bar on the home page and a
// "Skip login" button on the log in and sign up pages.
(function () {
  var h = location.hostname;
  var on = h === 'localhost' || h === '127.0.0.1' ||
    (/\.vercel\.app$/.test(h) && /-git-/.test(h) && !/-git-main-/.test(h));
  window.LH_PREVIEW = on;
  if (!on) return;
  try { sessionStorage.setItem('lh_demo', '1'); } catch (e) {}
  var path = location.pathname;
  var home = path === '/' || path === '/index.html';
  var auth = /\/app\/(login|signup)\.html$/.test(path);
  if (!home && !auth) return;
  var css = '#lh-pv{position:relative;z-index:2147483000;background:#2B2111;color:#FFFBF2;font:600 15px/1.4 Nunito,system-ui,sans-serif;' +
    'padding:12px 16px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;text-align:center}' +
    '#lh-pv a,#lh-pv button{font:700 15px Nunito,system-ui,sans-serif;border:0;border-radius:999px;padding:10px 18px;cursor:pointer;text-decoration:none;min-height:44px;display:inline-flex;align-items:center}' +
    '#lh-pv .go{background:#F5A623;color:#2B2111}#lh-pv .go:hover{background:#FFC24D}#lh-pv .re{background:transparent;color:#FFFBF2;border:1px solid #FFFBF2}' +
    '#lh-pv.auth{position:fixed;left:0;right:0;bottom:0}';
  function add() {
    if (document.getElementById('lh-pv')) return;
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    var bar = document.createElement('div'); bar.id = 'lh-pv';
    var msg = document.createElement('span');
    var go = document.createElement('a'); go.className = 'go'; go.href = '/app/dashboard.html';
    bar.appendChild(msg); bar.appendChild(go);
    if (home) {
      msg.textContent = 'Preview: login is skipped. You are a pretend parent with 4 children (ages 2 to 5).';
      go.textContent = 'Explore as a parent →';
      var re = document.createElement('button'); re.type = 'button'; re.className = 're'; re.textContent = 'Start fresh';
      re.onclick = function () {
        Object.keys(localStorage).filter(function (k) { return k.indexOf('lh_') === 0; }).forEach(function (k) { localStorage.removeItem(k); });
        try { sessionStorage.removeItem('lh_active_child'); } catch (e) {}
        re.textContent = 'Cleared ✓';
      };
      bar.appendChild(re);
      document.body.insertBefore(bar, document.body.firstChild);
    } else {
      bar.className = 'auth';
      msg.textContent = 'Preview:';
      go.textContent = 'Skip login →';
      document.body.appendChild(bar);
    }
  }
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
