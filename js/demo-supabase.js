// js/demo-supabase.js — DEMO ONLY (full-build preview). Delete before launch (STATUS.md, Before launch).
// When the demo flag is on (set on preview hosts by js/preview-mode.js or /app/preview.html), parent pages talk to a pretend account kept in this
// browser instead of Supabase, so the site can be explored while Supabase is paused. Never runs on learnhives.com or production.
(function () {
  // Same host rule as js/preview-mode.js: only Vercel branch previews (not git-main) and localhost.
  var h = location.hostname;
  var preview = h === 'localhost' || h === '127.0.0.1' ||
    (/\.vercel\.app$/.test(h) && /-git-/.test(h) && !/-git-main-/.test(h));
  var on = false; try { on = sessionStorage.getItem('lh_demo') === '1'; } catch (e) {}
  if (!preview || !on || !window.supabase) return;
  var KEY = 'lh_demo_kids';
  var seed = [
    { id: 'demo-zara',  name: 'Zara',  age: 2, character: 'buzz', created_at: '1' },
    { id: 'demo-mia',   name: 'Mia',   age: 3, character: 'buzz', created_at: '2' },
    { id: 'demo-aarav', name: 'Aarav', age: 4, character: 'buzz', created_at: '3' },
    { id: 'demo-kabir', name: 'Kabir', age: 5, character: 'buzz', created_at: '4' }
  ];
  function kids() { try { return JSON.parse(localStorage.getItem(KEY)) || seed; } catch (e) { return seed; } }
  function save(k) { try { localStorage.setItem(KEY, JSON.stringify(k)); } catch (e) {} }
  var user = { id: 'demo-parent', email: 'demo@example.com', user_metadata: { full_name: 'Demo Parent' }, app_metadata: { welcome_email_sent_at: 'demo' } };
  function query() {
    var filt = null;
    var q = {
      select: function () { return q; },
      order: function () { return Promise.resolve({ data: kids(), error: null }); },
      eq: function (col, val) { filt = [col, String(val)]; return q; },
      single: function () { var k = kids().filter(function (c) { return !filt || String(c[filt[0]]) === filt[1]; })[0] || null; return Promise.resolve({ data: k, error: k ? null : { message: 'not found' } }); },
      insert: function (row) { var k = kids(); k.push(Object.assign({ id: 'demo-' + Date.now(), created_at: String(Date.now()) }, row)); save(k); return Promise.resolve({ error: null }); },
      then: function (r, j) { return Promise.resolve({ data: kids(), error: null }).then(r, j); }
    };
    return q;
  }
  window.supabase = { createClient: function () { return {
    auth: {
      getSession: function () { return Promise.resolve({ data: { session: { user: user, access_token: 'demo' } } }); },
      getUser: function () { return Promise.resolve({ data: { user: user } }); },
      onAuthStateChange: function () { return { data: { subscription: { unsubscribe: function () {} } } }; },
      signOut: function () { return Promise.resolve({}); }
    },
    from: function () { return query(); }
  }; } };
})();
