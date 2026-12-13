// js/preview-mode.js: PREVIEW ONLY. Delete before launch (STATUS.md, Before launch).
// Switches itself on only on Vercel branch previews (*-git-<branch>-*.vercel.app, never git-main) and on
// localhost. Never on learnhives.com or any production URL. Adds a floating "Preview menu" button on
// grown-up pages. Hidden on the child's screens so a child can't use it to leave Kid Mode.
(function () {
  var h = location.hostname;
  var on = h === 'localhost' || h === '127.0.0.1' ||
    (/\.vercel\.app$/.test(h) && /-git-/.test(h) && !/-git-main-/.test(h));
  window.LH_PREVIEW = on;
  if (!on) return;
  try { sessionStorage.setItem('lh_demo', '1'); } catch (e) {}
  if (/\/app\/(kid|preview)\.html$/.test(location.pathname)) return;
  function add() {
    if (document.getElementById('lh-pv')) return;
    var s = document.createElement('style');
    s.textContent = '#lh-pv{position:fixed;right:14px;bottom:14px;z-index:2147483000;background:#2B2111;color:#FFFBF2;' +
      'font:700 14px/1 Nunito,system-ui,sans-serif;padding:12px 16px;border-radius:999px;text-decoration:none;' +
      'box-shadow:0 4px 14px rgba(0,0,0,.25)}#lh-pv:hover{background:#B45309}' +
      'body.kid-active #lh-pv{display:none!important}';
    document.head.appendChild(s);
    var a = document.createElement('a');
    a.id = 'lh-pv'; a.href = '/app/preview.html'; a.textContent = '🧭 Preview menu';
    document.body.appendChild(a);
  }
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
