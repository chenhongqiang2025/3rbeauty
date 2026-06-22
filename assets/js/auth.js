/* ==========================================================================
   3RBeauty · Auth (v1.0 — static / localStorage)
   ---------------------------------------------------------------------------
   This is a v1 client-side membership layer for a static GitHub Pages site.
   Accounts live in localStorage. Passwords are stored as SHA-256 hashes via
   the WebCrypto API so plaintext is never written to disk.

   When the site moves off pure static hosting, swap the four functions
   (registerUser / signInUser / signOutUser / currentUser) for API calls.
   Everything else in the UI stays the same.
   ========================================================================== */
(function (global) {
  'use strict';

  const USERS_KEY = '3rb_users';
  const SESSION_KEY = '3rb_session';

  function loadUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY) || '{}'); }
    catch (e) { return {}; }
  }
  function saveUsers(u) { localStorage.setItem(USERS_KEY, JSON.stringify(u)); }

  function loadSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); }
    catch (e) { return null; }
  }
  function saveSession(s) {
    if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    else localStorage.removeItem(SESSION_KEY);
  }

  async function hash(text) {
    if (global.crypto && global.crypto.subtle) {
      const buf = new TextEncoder().encode(text);
      const out = await global.crypto.subtle.digest('SHA-256', buf);
      return Array.from(new Uint8Array(out)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    // Fallback (very weak, but never written without WebCrypto on modern browsers)
    let h = 0; for (let i = 0; i < text.length; i++) { h = (h << 5) - h + text.charCodeAt(i); h |= 0; }
    return 'fb_' + h.toString(16);
  }

  async function registerUser({ name, email, password }) {
    email = (email || '').trim().toLowerCase();
    if (!name || !email || !password) return { ok: false, code: 'missing' };
    if (password.length < 6) return { ok: false, code: 'password.short' };
    const users = loadUsers();
    if (users[email]) return { ok: false, code: 'exists' };
    users[email] = {
      name: name.trim(),
      email,
      pw: await hash(password),
      createdAt: new Date().toISOString(),
    };
    saveUsers(users);
    saveSession({ email, since: users[email].createdAt, name: users[email].name });
    return { ok: true, user: { email, name: users[email].name, since: users[email].createdAt } };
  }

  async function signInUser({ email, password }) {
    email = (email || '').trim().toLowerCase();
    if (!email || !password) return { ok: false, code: 'missing' };
    const users = loadUsers();
    const u = users[email];
    if (!u) return { ok: false, code: 'fail' };
    if ((await hash(password)) !== u.pw) return { ok: false, code: 'fail' };
    saveSession({ email, since: u.createdAt, name: u.name });
    return { ok: true, user: { email, name: u.name, since: u.createdAt } };
  }

  function signOutUser() { saveSession(null); }

  function currentUser() { return loadSession(); }

  global.AUTH = { registerUser, signInUser, signOutUser, currentUser };
})(window);
