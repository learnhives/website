// js/parent-lock.js — the grown-up lock around Kid Mode (decision D7).
//
// - Handing the device to a child needs a 4-digit parent PIN; the parent sets one the first time.
// - While the lock is on, parent pages send the child back to the kid Hive map.
// - Leaving Kid Mode asks for the PIN. After 5 wrong tries the pad rests for 5 minutes.
// - The PIN is never stored: only a salted PBKDF2 hash, on this device for now
//   (moves to parent_profiles in Supabase when that table exists; legal register Section 4).
// - "Forgot PIN" signs the parent out: they log in again with their password and set a new PIN.

const PIN_KEY   = 'lh_pin';        // { salt, hash }
const LOCK_KEY  = 'lh_kid_lock';   // '1' while a child has the device
const TRIES_KEY = 'lh_pin_tries';  // { n, until }
const MAX_TRIES = 5, REST_MS = 5 * 60 * 1000;

const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');

async function hashPin(pin, saltHex) {
  const salt = Uint8Array.from(saltHex.match(/../g).map(h => parseInt(h, 16)));
  const key  = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 150000 }, key, 256);
  return hex(bits);
}

const read  = (k) => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); } catch (e) {} };

export const hasPin   = () => !!read(PIN_KEY)?.hash;
export const isLocked = () => { try { return localStorage.getItem(LOCK_KEY) === '1'; } catch (e) { return false; } };
export const lock     = () => write(LOCK_KEY, '1');
const unlock          = () => { try { localStorage.removeItem(LOCK_KEY); } catch (e) {} };

export async function setPin(pin) {
  const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
  write(PIN_KEY, { salt, hash: await hashPin(pin, salt) });
  try { localStorage.removeItem(TRIES_KEY); } catch (e) {}
}

async function checkPin(pin) {
  const p = read(PIN_KEY);
  return !!p && (await hashPin(pin, p.salt)) === p.hash;
}

export function forgetPin() {
  try { localStorage.removeItem(PIN_KEY); localStorage.removeItem(TRIES_KEY); } catch (e) {}
  unlock();
}

/** Sign the parent out on this device. Works offline: the saved session is removed even if the server can't be reached. */
async function signOutHere() {
  try {
    if (window.supabase?.createClient) {
      const { SUPABASE_URL, SUPABASE_KEY } = await import('./supabase-config.js');
      const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
      await Promise.race([db.auth.signOut({ scope: 'local' }), new Promise(r => setTimeout(r, 2500))]);
    }
  } catch (e) {}
  try {
    for (const k of Object.keys(localStorage)) if (/^sb-.*-auth-token/.test(k)) localStorage.removeItem(k);
    sessionStorage.removeItem('lh_active_child');
  } catch (e) {}
}

/** "Forgot PIN?": the parent is signed out FIRST, so a child who taps it only reaches the log in page (D7). */
export async function forgotPin() {
  await signOutHere();
  forgetPin();
  location.href = '/app/login.html?pin=reset';
}

/** Parent pages call this first: a child holding the device is sent back to their own screen. */
export function guardParentPage() {
  if (isLocked()) { location.replace('/app/kid.html'); return false; }
  return true;
}

// ── Keypad overlay ──────────────────────────────────────────────
const CSS = `
.pl-ov{position:fixed;inset:0;z-index:20000;background:rgba(43,33,17,.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:'Nunito',system-ui,sans-serif}
.pl-box{background:#FFFBF2;color:#2B2111;border-radius:20px;padding:22px 20px 18px;width:min(340px,100%);box-shadow:0 20px 60px rgba(0,0,0,.25);text-align:center}
.pl-box h2{font-family:'Fredoka','Nunito',sans-serif;font-size:22px;margin:0 0 4px}
.pl-box p{margin:0 0 14px;color:#5C4A2E;font-size:15px;line-height:1.4}
.pl-dots{display:flex;gap:12px;justify-content:center;margin:6px 0 14px}
.pl-dots i{width:16px;height:16px;border-radius:50%;border:2px solid #B45309}
.pl-dots i.on{background:#B45309}
.pl-msg{min-height:22px;font-weight:700;color:#B42318;font-size:14px;margin-bottom:8px}
.pl-pad{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.pl-pad button{min-height:56px;border-radius:14px;border:1px solid #EADFC8;background:#fff;color:#2B2111;font:700 22px 'Nunito',system-ui,sans-serif;cursor:pointer}
.pl-pad button:active{background:#FFF1D6}
.pl-pad button:disabled{opacity:.4}
.pl-row{display:flex;justify-content:space-between;gap:10px;margin-top:14px}
.pl-link{background:none;border:none;color:#B45309;font:700 15px 'Nunito',system-ui,sans-serif;cursor:pointer;padding:8px}
@keyframes pl-shake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
.pl-shake{animation:pl-shake .35s}
@media (prefers-reduced-motion:reduce){.pl-shake{animation:none}}`;

function overlay({ title, text, onPin, cancel = true, forgot = false }) {
  if (!document.getElementById('pl-css')) {
    const st = document.createElement('style'); st.id = 'pl-css'; st.textContent = CSS; document.head.appendChild(st);
  }
  const ov = document.createElement('div'); ov.className = 'pl-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
  const box = document.createElement('div'); box.className = 'pl-box'; ov.appendChild(box);
  const h = document.createElement('h2'); h.textContent = title; box.appendChild(h);
  const p = document.createElement('p'); p.textContent = text; box.appendChild(p);
  const dots = document.createElement('div'); dots.className = 'pl-dots'; dots.innerHTML = '<i></i><i></i><i></i><i></i>'; box.appendChild(dots);
  const msg = document.createElement('div'); msg.className = 'pl-msg'; msg.setAttribute('aria-live', 'polite'); box.appendChild(msg);
  const pad = document.createElement('div'); pad.className = 'pl-pad'; box.appendChild(pad);
  let entry = '';
  const show = () => dots.querySelectorAll('i').forEach((d, i) => d.classList.toggle('on', i < entry.length));
  const api = {
    close: () => { ov.remove(); document.removeEventListener('keydown', onKey); },
    fail: (m) => { msg.textContent = m; entry = ''; show(); box.classList.remove('pl-shake'); void box.offsetWidth; box.classList.add('pl-shake'); },
    setText: (t) => { p.textContent = t; },
    disable: (on) => pad.querySelectorAll('button').forEach(b => { b.disabled = on; }),
  };
  const press = async (d) => {
    if (d === 'del') { entry = entry.slice(0, -1); show(); return; }
    if (entry.length >= 4) return;
    entry += d; show();
    if (entry.length === 4) { const e = entry; entry = ''; setTimeout(show, 150); await onPin(e, api); }
  };
  ['1','2','3','4','5','6','7','8','9','', '0','del'].forEach(d => {
    const b = document.createElement('button'); b.type = 'button';
    if (!d) { b.style.visibility = 'hidden'; b.tabIndex = -1; }
    b.textContent = d === 'del' ? '⌫' : d; b.setAttribute('aria-label', d === 'del' ? 'Delete' : d);
    b.addEventListener('click', () => press(d)); pad.appendChild(b);
  });
  const row = document.createElement('div'); row.className = 'pl-row'; box.appendChild(row);
  if (cancel) { const c = document.createElement('button'); c.className = 'pl-link'; c.type = 'button'; c.textContent = 'Cancel'; c.onclick = api.close; row.appendChild(c); }
  if (forgot) {
    const f = document.createElement('button'); f.className = 'pl-link'; f.type = 'button'; f.textContent = 'Forgot PIN?';
    f.onclick = () => { f.disabled = true; forgotPin(); };
    row.appendChild(f);
  }
  const onKey = (e) => { if (/^\d$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('del'); else if (e.key === 'Escape' && cancel) api.close(); };
  document.addEventListener('keydown', onKey);
  document.body.appendChild(ov);
  return api;
}

/** Parent side: make sure a PIN exists (set it the first time), then resolve true. */
export function ensurePin() {
  if (hasPin()) return Promise.resolve(true);
  return new Promise((resolve) => {
    let first = null;
    const ui = overlay({
      title: 'Set a grown-up PIN',
      text: 'Choose 4 numbers. You will need them to leave the child’s screen.',
      onPin: async (pin, api) => {
        if (!first) { first = pin; api.setText('Type the same 4 numbers again.'); return; }
        if (pin !== first) { first = null; api.setText('Choose 4 numbers.'); api.fail('Those didn’t match. Try again.'); return; }
        await setPin(pin); resolve(true); api.close();
      },
    });
    const origClose = ui.close; ui.close = () => { origClose(); resolve(false); };
  });
}

/** Child side: ask for the PIN; resolves true only when it is right. */
export function askPin() {
  return new Promise((resolve) => {
    if (!hasPin()) { resolve(true); return; }
    const restLeft = () => { const t = read(TRIES_KEY); return t?.until && t.until > Date.now() ? t.until - Date.now() : 0; };
    const ui = overlay({
      title: 'Grown-ups only',
      text: 'Enter your 4-number PIN.',
      forgot: true,
      onPin: async (pin, api) => {
        if (restLeft()) return;
        if (await checkPin(pin)) {
          try { localStorage.removeItem(TRIES_KEY); } catch (e) {}
          unlock(); resolve(true); api.close(); return;
        }
        const t = read(TRIES_KEY) || { n: 0 };
        t.n = (t.n || 0) + 1;
        if (t.n >= MAX_TRIES) { t.n = 0; t.until = Date.now() + REST_MS; }
        write(TRIES_KEY, t);
        if (restLeft()) { api.fail('Too many tries. Please wait 5 minutes.'); api.disable(true); setTimeout(() => api.disable(false), restLeft()); }
        else api.fail(`That’s not it. ${MAX_TRIES - t.n} tries left.`);
      },
    });
    const origClose = ui.close; ui.close = () => { origClose(); resolve(false); };
    if (restLeft()) { ui.fail('Too many tries. Please wait 5 minutes.'); ui.disable(true); setTimeout(() => ui.disable(false), restLeft()); }
  });
}
