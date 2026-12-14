// js/preview-mode.js: PREVIEW ONLY. Delete before launch (STATUS.md, Before launch).
// Switches itself on only on Vercel branch previews (*-git-<branch>-*.vercel.app, never git-main) and on
// localhost. Never on learnhives.com or any production URL. While on, login is skipped by default: parent
// pages use a pretend family kept in this browser (js/demo-supabase.js). "Test real sign-up" (or using the
// real log in / sign up forms) switches this browser to the real Supabase account (flag lh_real).
(function () {
  var h = location.hostname;
  var on = h === 'localhost' || h === '127.0.0.1' ||
    (/\.vercel\.app$/.test(h) && /-git-/.test(h) && !/-git-main-/.test(h));
  window.LH_PREVIEW = on;
  if (!on) return;
  // Two ways to walk the preview:
  //   pretend family (default): login skipped, js/demo-supabase.js stands in for the account
  //   real account: after "Test real sign-up" (or using the log in / sign up forms), the real Supabase project is used
  var path = location.pathname;
  var home = path === '/' || path === '/index.html';
  var auth = /\/app\/(login|signup|reset|update-password)\.html$/.test(path);
  var setReal = function (on) { try { if (on) localStorage.setItem('lh_real', '1'); else localStorage.removeItem('lh_real'); } catch (e) {} };
  // Arriving from the confirmation email (or a reset link) means a real account is in use.
  if (auth && /access_token=|[?&]code=|type=(signup|recovery)/.test(location.hash + location.search)) setReal(true);
  var real = false; try { real = localStorage.getItem('lh_real') === '1'; } catch (e) {}
  try { if (real) sessionStorage.removeItem('lh_demo'); else sessionStorage.setItem('lh_demo', '1'); } catch (e) {}
  if (auth) {
    // Using the real form switches this browser to the real account.
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('#signupBtn,#loginBtn,button[type="submit"]') : null;
      if (b) { setReal(true); try { sessionStorage.removeItem('lh_demo'); } catch (err) {} }
    }, true);
  }
  if (!home && !auth) return;
  var css = '#lh-pv{position:relative;z-index:2147483000;background:#2B2111;color:#FFFBF2;font:600 15px/1.4 Nunito,system-ui,sans-serif;' +
    'padding:12px 16px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;text-align:center}' +
    '#lh-pv a,#lh-pv button{font:700 15px Nunito,system-ui,sans-serif;border:0;border-radius:999px;padding:10px 18px;cursor:pointer;text-decoration:none;min-height:44px;display:inline-flex;align-items:center}' +
    '#lh-pv .go{background:#F5A623;color:#2B2111}#lh-pv .go:hover{background:#FFC24D}#lh-pv .re{background:transparent;color:#FFFBF2;border:1px solid #FFFBF2}' +
    '#lh-pv.auth{position:fixed;left:0;right:0;bottom:0}';
  function btn(tag, cls, text, fn) {
    var el = document.createElement(tag); el.className = cls; el.textContent = text;
    if (tag === 'button') el.type = 'button';
    el.addEventListener('click', fn); return el;
  }
  function add() {
    if (document.getElementById('lh-pv')) return;
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    var bar = document.createElement('div'); bar.id = 'lh-pv';
    var msg = document.createElement('span'); bar.appendChild(msg);
    var explore = function () { setReal(false); try { sessionStorage.setItem('lh_demo', '1'); } catch (e) {} location.href = '/app/dashboard.html'; };
    if (home) {
      if (real) {
        msg.textContent = 'Preview: you are using a real account.';
        bar.appendChild(btn('button', 'go', 'My dashboard →', function () { location.href = '/app/dashboard.html'; }));
        bar.appendChild(btn('button', 're', 'Sign up', function () { location.href = '/app/signup.html'; }));
        bar.appendChild(btn('button', 're', 'Back to the pretend family', explore));
      } else {
        msg.textContent = 'Preview: login is skipped. You are a pretend parent with 4 children (ages 2 to 5).';
        bar.appendChild(btn('button', 'go', 'Explore as a parent →', explore));
        bar.appendChild(btn('button', 're', 'Test real sign-up', function () { setReal(true); location.href = '/app/signup.html'; }));
        var re = btn('button', 're', 'Start fresh', function () {
          Object.keys(localStorage).filter(function (k) { return k.indexOf('lh_') === 0; }).forEach(function (k) { localStorage.removeItem(k); });
          try { sessionStorage.removeItem('lh_active_child'); } catch (e) {}
          re.textContent = 'Cleared ✓';
        });
        bar.appendChild(re);
      }
      document.body.insertBefore(bar, document.body.firstChild);
    } else {
      bar.className = 'auth';
      msg.textContent = 'Preview: this form uses the real account.';
      bar.appendChild(btn('button', 'go', 'Skip login (pretend family) →', explore));
      document.body.appendChild(bar);
    }
  }
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
