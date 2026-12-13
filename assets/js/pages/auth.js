/* ==========================================================================
   Authentication pages: sign in, register, password recovery
   ========================================================================== */

(function () {
  'use strict';

  if (window.A && window.A.ready) setTimeout(init, 0); else document.addEventListener('aurelle:ready', init, { once: true });

  function init() {
    if (!window.A) return;
    const A = window.A;
    const page = A.page();
    if (!['login', 'register', 'forgot'].includes(page)) return;

    const setField = (input, ok, message) => {
      const field = input.closest('.field');
      if (!field) return ok;
      field.classList.toggle('is-invalid', !ok);
      field.classList.toggle('is-valid', ok && input.value.trim() !== '');
      const error = field.querySelector('.field-error');
      if (error && message) error.textContent = message;
      return ok;
    };

    A.$$('[data-toggle-password]', document).forEach((btn) => btn.addEventListener('click', () => {
      const input = btn.closest('.input-group').querySelector('input');
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.innerHTML = A.icon(show ? 'eye-off' : 'eye');
      btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    }));

    const strength = (value) => {
      let score = 0;
      if (value.length >= 8) score++;
      if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
      if (/\d/.test(value)) score++;
      if (/[^A-Za-z0-9]/.test(value)) score++;
      return Math.min(4, score);
    };

    A.$$('input[type="password"][data-strength]').forEach((input) => {
      const meter = input.closest('.field').querySelector('[data-password-meter]');
      input.addEventListener('input', () => { if (meter) meter.dataset.score = strength(input.value); });
    });

    const loginForm = A.$('[data-auth-form="login"]');
    if (loginForm) loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = loginForm.querySelector('[name="email"]');
      const password = loginForm.querySelector('[name="password"]');
      const okEmail = setField(email, A.isEmail(email.value), 'Enter a valid email address.');
      const okPass = setField(password, password.value.length >= 8, 'Password must be at least 8 characters.');
      if (!okEmail || !okPass) return;
      const local = email.value.split('@')[0].replace(/[._-]+/g, ' ').trim();
      const name = local.replace(/\b\w/g, (c) => c.toUpperCase()) || 'Aurelle customer';
      A.user.set({ name, email: email.value.trim(), joined: '2026' });
      A.toast('Welcome back, ' + name.split(' ')[0] + '.');
      const next = A.params().get('next');
      setTimeout(() => { A.go(next || 'account/'); }, 350);
    });

    const registerForm = A.$('[data-auth-form="register"]');
    if (registerForm) registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = registerForm.querySelector('[name="name"]');
      const email = registerForm.querySelector('[name="email"]');
      const password = registerForm.querySelector('[name="password"]');
      const confirm = registerForm.querySelector('[name="confirm"]');
      const terms = registerForm.querySelector('[name="terms"]');
      const checks = [
        setField(name, name.value.trim().length > 1, 'Please enter your full name.'),
        setField(email, A.isEmail(email.value), 'Enter a valid email address.'),
        setField(password, password.value.length >= 8, 'Use at least 8 characters.'),
        setField(confirm, confirm.value === password.value && confirm.value.length >= 8, 'Passwords do not match.')
      ];
      if (!terms.checked) { A.toast('Please agree to the terms to continue', { type: 'error' }); terms.focus(); return; }
      if (checks.includes(false)) return;
      A.user.set({ name: name.value.trim(), email: email.value.trim(), joined: '2026' });
      A.toast('Your account is ready. Welcome to Aurelle.');
      setTimeout(() => { A.go('account/'); }, 350);
    });

    const forgotForm = A.$('[data-auth-form="forgot-email"]');
    if (forgotForm) {
      let code = '';
      forgotForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = forgotForm.querySelector('[name="email"]');
        if (!setField(email, A.isEmail(email.value), 'Enter a valid email address.')) return;
        code = String(Math.floor(100000 + Math.random() * 899999));
        const codeEl = A.$('[data-reset-code]');
        if (codeEl) codeEl.textContent = code;
        A.$('[data-auth-panel="email"]').classList.remove('is-active');
        A.$('[data-auth-panel="reset"]').classList.add('is-active');
        A.$$('[data-auth-step]').forEach((s, i) => s.classList.toggle('is-active', i < 2));
        A.toast('Reset code sent to ' + email.value.trim(), { text: 'For this demo, the code is shown on the next step.' });
      });

      const resetForm = A.$('[data-auth-form="forgot-reset"]');
      resetForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = resetForm.querySelector('[name="code"]');
        const pass = resetForm.querySelector('[name="password"]');
        const confirm = resetForm.querySelector('[name="confirm"]');
        const okCode = setField(input, input.value.trim() === code, 'That code does not match.');
        const okPass = setField(pass, pass.value.length >= 8, 'Use at least 8 characters.');
        const okConfirm = setField(confirm, confirm.value === pass.value && pass.value.length >= 8, 'Passwords do not match.');
        if (!okCode || !okPass || !okConfirm) return;
        A.$('[data-auth-panel="reset"]').classList.remove('is-active');
        A.$('[data-auth-panel="done"]').classList.add('is-active');
        A.$$('[data-auth-step]').forEach((s) => s.classList.add('is-active'));
        A.toast('Password updated. You can sign in now.');
      });
    }
  }
})();
