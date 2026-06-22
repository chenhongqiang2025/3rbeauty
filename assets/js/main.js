/* ==========================================================================
   3RBeauty · main
   UI wiring: header scroll state, mobile nav, modal, auth forms,
   reveal-on-scroll observer, smooth-scroll for hash links.
   ========================================================================== */
(function () {
  'use strict';

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* ---------- Header scrolled state ---------- */
  const header = $('#header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  const hamburger = $('#hamburger');
  const nav = $('.nav');
  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      nav.classList.toggle('is-open');
      document.body.style.overflow = nav.classList.contains('is-open') ? 'hidden' : '';
    });
    nav.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const candidates = [
    '.section__head',
    '.philosophy-grid__text > *',
    '.visual-card',
    '.r-card',
    '.system-ratio',
    '.column-card',
    '.journal-card',
    '.founder',
    '.membership',
  ];
  $$(candidates.join(',')).forEach((el, i) => {
    el.setAttribute('data-reveal', '');
    if (i % 3 === 1) el.setAttribute('data-reveal-delay', '1');
    if (i % 3 === 2) el.setAttribute('data-reveal-delay', '2');
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    $$('[data-reveal]').forEach((el) => io.observe(el));
  } else {
    $$('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Modal (auth) ---------- */
  const modal = $('#authModal');

  function openModal(tab) {
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    switchTab(tab || 'login');
    refreshAccountView();
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function switchTab(name) {
    $$('.modal__tab').forEach((t) => t.classList.toggle('is-active', t.dataset.tab === name));
    $$('.auth-form').forEach((f) => f.classList.toggle('is-active', f.dataset.form === name));
    const tabs = $('.modal__tabs');
    if (tabs) tabs.style.display = name === 'account' ? 'none' : '';
  }

  // Triggers
  ['#openLogin', '#openLogin2'].forEach((id) => {
    const el = $(id); if (el) el.addEventListener('click', () => openModal(tabForCurrentState('login')));
  });
  ['#openRegister', '#openRegister2'].forEach((id) => {
    const el = $(id); if (el) el.addEventListener('click', () => openModal(tabForCurrentState('register')));
  });

  function tabForCurrentState(requested) {
    return window.AUTH && window.AUTH.currentUser() ? 'account' : requested;
  }

  // Close handlers
  $$('[data-close]').forEach((el) => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // Tab switching
  $$('.modal__tab').forEach((tab) => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  /* ---------- Auth form handlers ---------- */
  const tt = (k) => (window.I18N ? window.I18N.t(k) : k);

  function setMsg(form, key, ok) {
    const msg = form.querySelector('[data-msg]');
    if (!msg) return;
    msg.textContent = key ? tt(key) : '';
    msg.classList.toggle('is-success', !!ok);
  }

  const loginForm = $('#loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(loginForm);
      const r = await window.AUTH.signInUser({
        email: fd.get('email'),
        password: fd.get('password'),
      });
      if (r.ok) {
        setMsg(loginForm, 'msg.login.ok', true);
        setTimeout(() => { refreshAccountView(); switchTab('account'); }, 600);
      } else if (r.code === 'missing') {
        setMsg(loginForm, 'msg.login.missing');
      } else {
        setMsg(loginForm, 'msg.login.fail');
      }
    });
  }

  const registerForm = $('#registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(registerForm);
      if (!fd.get('terms')) { setMsg(registerForm, 'msg.register.terms'); return; }
      const r = await window.AUTH.registerUser({
        name: fd.get('name'),
        email: fd.get('email'),
        password: fd.get('password'),
      });
      if (r.ok) {
        setMsg(registerForm, 'msg.register.ok', true);
        setTimeout(() => { refreshAccountView(); switchTab('account'); }, 700);
      } else if (r.code === 'exists') {
        setMsg(registerForm, 'msg.register.exists');
      } else if (r.code === 'password.short') {
        setMsg(registerForm, 'msg.password.short');
      } else {
        setMsg(registerForm, 'msg.register.missing');
      }
    });
  }

  const logoutBtn = $('#logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      window.AUTH.signOutUser();
      refreshHeaderButtons();
      switchTab('login');
    });
  }

  function refreshAccountView() {
    const user = window.AUTH && window.AUTH.currentUser();
    refreshHeaderButtons();
    if (!user) return;
    const email = $('#accountEmail');
    const since = $('#accountSince');
    if (email) email.textContent = user.name ? `${user.name} · ${user.email}` : user.email;
    if (since) {
      const d = new Date(user.since);
      since.textContent = isNaN(d) ? '—' : d.toLocaleDateString(window.I18N && window.I18N.current === 'zh' ? 'zh-CN' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    }
    switchTab('account');
  }

  function refreshHeaderButtons() {
    const user = window.AUTH && window.AUTH.currentUser();
    const signin = $('#openLogin');
    const join = $('#openRegister');
    if (!signin || !join) return;
    if (user) {
      signin.textContent = user.name ? user.name.split(' ')[0] : tt('cta.signin');
      signin.setAttribute('data-i18n', '');
      join.style.display = 'none';
    } else {
      signin.setAttribute('data-i18n', 'cta.signin');
      signin.textContent = tt('cta.signin');
      join.style.display = '';
    }
  }

  document.addEventListener('i18n:changed', () => {
    refreshHeaderButtons();
    if (modal && modal.classList.contains('is-open')) refreshAccountView();
  });

  // Initial state on load
  document.addEventListener('DOMContentLoaded', () => {
    refreshHeaderButtons();
  });
  if (document.readyState !== 'loading') refreshHeaderButtons();

  /* ---------- Smooth scroll for in-page anchors (closes nav) ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  });
})();
