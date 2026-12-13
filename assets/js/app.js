/* ==========================================================================
   Aurelle · Application shell, state and shared UI
   ========================================================================== */

(function () {
  'use strict';

  const D = window.AURELLE_DATA;
  const ART = window.AURELLE_ART;
  const A = window.A = {};
  A.data = D;
  A.art = ART;

  /* --- Tiny helpers -------------------------------------------------------- */

  A.$ = (sel, ctx) => (ctx || document).querySelector(sel);
  A.$$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  A.escape = (str) => String(str == null ? '' : str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  A.PKR_RATE = 278;
  const pkrFormat = new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 });
  A.pkr = (n) => 'Rs ' + pkrFormat.format(Math.round(Number(n) || 0));
  A.money = (usd) => A.pkr(Number(usd) * A.PKR_RATE);
  A.product = (idOrSlug) => D.products.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
  A.category = (id) => D.categories.find((c) => c.id === id);
  A.collection = (id) => D.collections.find((c) => c.id === id);
  A.productArt = (p, colorIndex, scene) => (p && p.images && p.images[scene]) || ART.render(p, colorIndex || 0, scene || 0);

  A.imageSet = (src) => {
    if (!src || !/^assets\/img\/products\/.*\.webp$/.test(src)) return { src, srcset: '' };
    const small = src.replace(/\.webp$/, '-360.webp');
    return { src: small, srcset: small + ' 360w, ' + src + ' 720w' };
  };
  A.params = () => new URLSearchParams(window.location.search);
  A.page = () => document.body.dataset.page || '';
  A.debounce = (fn, wait) => { let t; return function (...args) { clearTimeout(t); t = setTimeout(() => fn.apply(this, args), wait); }; };
  A.formatDate = (iso, style) => {
    const date = new Date(String(iso).length === 10 ? iso + 'T12:00:00' : iso);
    if (isNaN(date)) return iso;
    return date.toLocaleDateString('en-US', style === 'short' ? { month: 'short', day: 'numeric' } : { month: 'short', day: 'numeric', year: 'numeric' });
  };
  A.uid = (prefix) => (prefix || 'ID') + '-' + Math.random().toString(36).slice(2, 7).toUpperCase();
  A.isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim());
  A.paramColor = (hex) => hex;

  A.setParams = (updates) => {
    const url = new URL(window.location.href);
    Object.keys(updates).forEach((key) => {
      const value = updates[key];
      if (value === null || value === undefined || value === '' || (Array.isArray(value) && !value.length)) url.searchParams.delete(key);
      else url.searchParams.set(key, Array.isArray(value) ? value.join(',') : value);
    });
    try { history.replaceState(null, '', url.pathname.split('/').pop() + url.search + url.hash); } catch (e) { /* file:// */ }
  };

  A.setCanonical = (href) => {
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.href = href;
  };

  /* --- Persistence & events ------------------------------------------------ */

  const PREFIX = 'aurelle.';
  A.storage = {
    get(key, fallback) {
      try { const raw = localStorage.getItem(PREFIX + key); return raw === null ? fallback : JSON.parse(raw); } catch (e) { return fallback; }
    },
    set(key, value) { try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) { /* unavailable */ } },
    remove(key) { try { localStorage.removeItem(PREFIX + key); } catch (e) { /* unavailable */ } }
  };

  const bus = new EventTarget();
  A.on = (name, fn) => bus.addEventListener(name, (e) => fn(e.detail));
  A.emit = (name, detail) => bus.dispatchEvent(new CustomEvent(name, { detail: detail }));

  /* --- Icons --------------------------------------------------------------- */

  const ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    heart: '<path d="M12 20.5s-7.5-4.6-7.5-9.8A4.2 4.2 0 0 1 12 7.8a4.2 4.2 0 0 1 7.5 2.9c0 5.2-7.5 9.8-7.5 9.8Z"/>',
    bag: '<path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-up': '<path d="m6 15 6-6 6 6"/>',
    'chevron-left': '<path d="m15 6-6 6 6 6"/>',
    'chevron-right': '<path d="m9 6 6 6-6 6"/>',
    'arrow-right': '<path d="M4 12h16M14 6l6 6-6 6"/>',
    'arrow-left': '<path d="M20 12H4M10 6l-6 6 6 6"/>',
    'arrow-up': '<path d="M12 20V4M6 10l6-6 6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
    play: '<path d="m8 5 11 7-11 7V5Z"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    truck: '<path d="M3 6h11v11H3zM14 10h4l3 3v4h-7"/><circle cx="7" cy="19" r="1.6"/><circle cx="18" cy="19" r="1.6"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 3 8.4 7 10 4-1.6 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.5-4L3 10M3 5v5h5M4 13a8 8 0 0 0 14.5 4L21 14M21 19v-5h-5"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8S9 3 6.5 4.5 8 8 12 8ZM12 8s3-5 5.5-3.5S16 8 12 8Z"/>',
    pin: '<path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<path d="M5 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
    'eye-off': '<path d="M3 3l18 18M10.6 6.2A10 10 0 0 1 12 6c6.5 0 10 6 10 6a17 17 0 0 1-3.2 3.8M6.2 6.2A17 17 0 0 0 2 12s3.5 6 10 6a10 10 0 0 0 4.1-.9"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/>',
    compare: '<path d="M7 7h12M15 3l4 4-4 4M17 17H5M9 13l-4 4 4 4"/>',
    package: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    'credit-card': '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    sparkles: '<path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3ZM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
    leaf: '<path d="M20 4C10 4 4 9 4 16c0 2 1 4 1 4s8-1 12-6c3-4 3-10 3-10ZM5 20c2-6 7-10 12-12"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    'alert-circle': '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    external: '<path d="M14 4h6v6M20 4 10 14M18 14v5H5V6h5"/>',
    quote: '<path d="M9 6H5v6h4c0 3-1 4-4 5M20 6h-4v6h4c0 3-1 4-4 5"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    home: '<path d="m3 11 9-8 9 8M5 10v10h14V10"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4v-.2a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.7-.9 1.4v.3M12 17h.01"/>',
    'map-pin': '<path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    'rotate-ccw': '<path d="M3 3v6h6"/><path d="M3.5 9a9 9 0 1 1 2 6.7"/>',
    wallet: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 14h2"/>'
  };

  A.icon = (name, cls) => `<svg class="icon ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;

  A.stars = (rating, cls) => {
    const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
    const row = A.icon('star').repeat(5);
    return `<span class="stars ${cls || ''}" role="img" aria-label="${rating} out of 5 stars"><span class="stars-base">${row}</span><span class="stars-fill" style="width:${pct}%">${row}</span></span>`;
  };

  /* --- Commerce state ------------------------------------------------------ */

  const FREE_SHIPPING = 150;
  A.FREE_SHIPPING = FREE_SHIPPING;

  let cart = A.storage.get('cart', []);
  let wishlist = A.storage.get('wishlist', []);
  let compare = A.storage.get('compare', []);
  let recent = A.storage.get('recent', []);
  let user = A.storage.get('user', null);
  let couponCode = A.storage.get('coupon', null);

  const lineKey = (id, color, size) => [id, color || '-', size || '-'].join('::');

  const unitPrice = (product, colorName) => {
    const color = product.colors.find((c) => c.name === colorName);
    return product.price + ((color && color.priceDelta) || 0);
  };
  A.unitPrice = unitPrice;

  const saveCart = () => A.storage.set('cart', cart);
  const saveWish = () => A.storage.set('wishlist', wishlist);
  const saveCompare = () => A.storage.set('compare', compare);

  A.cart = {
    raw: () => cart.slice(),
    lines() {
      return cart.map((line) => {
        const product = A.product(line.id);
        if (!product) return null;
        const unit = unitPrice(product, line.color);
        return Object.assign({}, line, { product, unit, total: unit * line.qty });
      }).filter(Boolean);
    },
    count() { return cart.reduce((sum, l) => sum + l.qty, 0); },
    subtotal() { return A.cart.lines().reduce((sum, l) => sum + l.total, 0); },
    has(id) { return cart.some((l) => l.id === id); },
    add(id, opts) {
      const product = A.product(id);
      if (!product) return;
      const o = opts || {};
      const color = o.color || product.colors[0].name;
      const size = o.size || (product.sizes.length ? product.sizes.find((s) => !(product.oosSizes || []).includes(s)) : '');
      const qty = Math.max(1, o.qty || 1);
      const key = lineKey(id, color, size);
      const existing = cart.find((l) => l.key === key);
      if (existing) existing.qty = Math.min(10, existing.qty + qty);
      else cart.push({ key, id, color, size, qty });
      saveCart();
      A.emit('cart:change', { count: A.cart.count() });
      A.toast(product.name + ' added to your bag', { action: { label: 'View bag', onClick: () => A.openLayer('cart') } });
    },
    setQty(key, qty) {
      const line = cart.find((l) => l.key === key);
      if (!line) return;
      if (qty <= 0) { cart = cart.filter((l) => l.key !== key); }
      else line.qty = Math.min(10, qty);
      saveCart();
      A.emit('cart:change', { count: A.cart.count() });
    },
    remove(key) {
      cart = cart.filter((l) => l.key !== key);
      saveCart();
      A.emit('cart:change', { count: A.cart.count() });
      A.toast('Removed from your bag', { type: 'info' });
    },
    clear() {
      cart = [];
      saveCart();
      A.emit('cart:change', { count: 0 });
    }
  };

  A.wishlist = {
    ids: () => wishlist.slice(),
    items() { return wishlist.map(A.product).filter(Boolean); },
    has(id) { return wishlist.includes(id); },
    count() { return wishlist.length; },
    toggle(id) {
      const product = A.product(id);
      if (!product) return;
      if (wishlist.includes(id)) {
        wishlist = wishlist.filter((x) => x !== id);
        A.toast(product.name + ' removed from your wishlist', { type: 'info' });
      } else {
        wishlist.push(id);
        A.toast(product.name + ' saved to your wishlist', { action: { label: 'View wishlist', onClick: () => { window.location.href = 'wishlist.html'; } } });
      }
      saveWish();
      A.emit('wishlist:change', { count: wishlist.length });
    },
    remove(id) {
      wishlist = wishlist.filter((x) => x !== id);
      saveWish();
      A.emit('wishlist:change', { count: wishlist.length });
    }
  };

  A.compare = {
    ids: () => compare.slice(),
    items() { return compare.map(A.product).filter(Boolean); },
    has(id) { return compare.includes(id); },
    toggle(id) {
      const product = A.product(id);
      if (!product) return;
      if (compare.includes(id)) {
        compare = compare.filter((x) => x !== id);
        A.toast(product.name + ' removed from comparison', { type: 'info' });
      } else {
        if (compare.length >= 4) { A.toast('You can compare up to four objects at a time', { type: 'error' }); return; }
        compare.push(id);
        A.toast(product.name + ' added to comparison', { action: { label: 'Compare', onClick: () => { window.location.href = 'compare.html'; } } });
      }
      saveCompare();
      A.emit('compare:change', { count: compare.length });
    },
    remove(id) {
      compare = compare.filter((x) => x !== id);
      saveCompare();
      A.emit('compare:change', { count: compare.length });
    }
  };

  A.recent = {
    ids: () => recent.slice(),
    items() { return recent.map(A.product).filter(Boolean); },
    add(id) {
      if (!A.product(id)) return;
      recent = [id].concat(recent.filter((x) => x !== id)).slice(0, 8);
      A.storage.set('recent', recent);
    },
    clear() { recent = []; A.storage.set('recent', recent); }
  };

  A.user = {
    get: () => user,
    set(u) { user = u; A.storage.set('user', user); A.emit('user:change', user); },
    clear() { user = null; A.storage.remove('user'); A.emit('user:change', null); },
    initials() { return user ? user.name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase() : ''; }
  };

  const COUPONS = {
    AURELLE10: { type: 'percent', value: 10, label: '10% off your order' },
    WELCOME15: { type: 'percent', value: 15, label: '15% off your first order' },
    FREESHIP: { type: 'shipping', value: 0, label: 'Complimentary shipping' }
  };

  A.coupon = {
    get() { return couponCode && COUPONS[couponCode] ? Object.assign({ code: couponCode }, COUPONS[couponCode]) : null; },
    apply(code) {
      const normalized = String(code || '').trim().toUpperCase();
      if (!normalized) return { ok: false, message: 'Enter a discount code.' };
      if (!COUPONS[normalized]) return { ok: false, message: 'That code is not valid.' };
      if (couponCode === normalized) return { ok: false, message: 'That code is already applied.' };
      couponCode = normalized;
      A.storage.set('coupon', couponCode);
      A.emit('coupon:change', A.coupon.get());
      return { ok: true, message: COUPONS[normalized].label + ' applied.' };
    },
    clear() { couponCode = null; A.storage.remove('coupon'); A.emit('coupon:change', null); }
  };

  A.totals = (opts) => {
    const o = opts || {};
    const subtotal = A.cart.subtotal();
    const coupon = A.coupon.get();
    let discount = 0;
    if (coupon && coupon.type === 'percent') discount = Math.round(subtotal * coupon.value) / 100;
    let shipping = o.shippingPrice !== undefined ? o.shippingPrice : (subtotal >= FREE_SHIPPING || subtotal === 0 ? 0 : 12);
    if (coupon && coupon.type === 'shipping') shipping = 0;
    const tax = Math.round((subtotal - discount + shipping) * 0.18 * 100) / 100;
    return { subtotal, discount, shipping, tax, total: Math.round((subtotal - discount + shipping + tax) * 100) / 100, coupon };
  };

  A.orders = {
    all() {
      const custom = A.storage.get('orders', []);
      return custom.concat(D.orders);
    },
    find(id) { return A.orders.all().find((o) => o.id === String(id).trim().toUpperCase()); },
    add(order) {
      const custom = A.storage.get('orders', []);
      custom.unshift(order);
      A.storage.set('orders', custom);
    }
  };

  A.addressLine = (a) => a ? [a.name, a.line1, a.line2, a.city + ', ' + a.region + ' ' + a.postal, a.country].filter(Boolean).join('<br>') : '';

  /* --- Toast --------------------------------------------------------------- */

  A.toast = (message, opts) => {
    const o = opts || {};
    let region = A.$('#toast-region');
    if (!region) { region = document.createElement('div'); region.id = 'toast-region'; region.className = 'toast-region'; document.body.appendChild(region); }
    const el = document.createElement('div');
    el.className = 'toast' + (o.type ? ' toast--' + o.type : '');
    el.setAttribute('role', 'status');
    const iconName = o.type === 'error' ? 'alert-circle' : o.type === 'info' ? 'info' : 'check';
    el.innerHTML = `<span class="toast-icon">${A.icon(iconName)}</span>
      <div class="toast-body"><p class="toast-title">${A.escape(message)}</p>${o.text ? `<p class="toast-msg">${A.escape(o.text)}</p>` : ''}${o.action ? `<button class="toast-action" type="button">${A.escape(o.action.label)}</button>` : ''}</div>
      <button class="toast-close" type="button" aria-label="Dismiss notification">${A.icon('close', 'icon--sm')}</button>`;
    region.appendChild(el);
    document.body.classList.add('has-toast');
    const dismiss = () => {
      if (!el.isConnected) return;
      el.classList.add('is-leaving');
      setTimeout(() => { el.remove(); if (!region.children.length) document.body.classList.remove('has-toast'); }, 300);
    };
    const timer = setTimeout(dismiss, o.duration || 4600);
    el.querySelector('.toast-close').addEventListener('click', () => { clearTimeout(timer); dismiss(); });
    if (o.action) el.querySelector('.toast-action').addEventListener('click', () => { clearTimeout(timer); o.action.onClick(); dismiss(); });
    el.addEventListener('mouseenter', () => clearTimeout(timer));
  };

  /* --- Layers (drawers, modals, search) ------------------------------------ */

  const layers = [];

  const syncInert = () => {
    const activeEl = layers.length ? layers[layers.length - 1].el : null;
    Array.from(document.body.children).forEach((el) => {
      if (el.id === 'app-overlays' || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
      if (activeEl) el.setAttribute('inert', '');
      else el.removeAttribute('inert');
    });
    A.$$('#app-overlays > *').forEach((el) => {
      const keep = !activeEl || el === activeEl || el.id === 'site-overlay' || el.id === 'toast-region';
      if (keep) el.removeAttribute('inert');
      else el.setAttribute('inert', '');
    });
  };

  A.openLayer = (name, trigger) => {
    const el = document.querySelector(`[data-layer="${name}"]`);
    if (!el || layers.some((l) => l.name === name)) return;
    const triggerEl = trigger || document.activeElement;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    const overlay = A.$('#site-overlay');
    if (overlay && name !== 'search') overlay.classList.add('is-open');
    document.body.classList.add('no-scroll');
    layers.push({ name, el, trigger: triggerEl });
    syncInert();
    if (name === 'cart') A.renderCartDrawer();
    if (name === 'wishlist') A.renderWishlistDrawer();
    if (name === 'compare') A.renderCompareDrawer();
    setTimeout(() => {
      const target = el.querySelector('[autofocus]') || el.querySelector('input:not([type="hidden"]), button, a[href]');
      if (target) target.focus({ preventScroll: true });
    }, 80);
  };

  A.closeLayer = (name) => {
    const idx = layers.findIndex((l) => l.name === name);
    if (idx < 0) return;
    const layer = layers.splice(idx, 1)[0];
    layer.el.classList.remove('is-open');
    layer.el.setAttribute('aria-hidden', 'true');
    if (!layers.length) {
      const overlay = A.$('#site-overlay');
      if (overlay) overlay.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
    }
    syncInert();
    if (layer.trigger && document.contains(layer.trigger)) layer.trigger.focus({ preventScroll: true });
  };

  A.closeTopLayer = () => { if (layers.length) A.closeLayer(layers[layers.length - 1].name); };

  /* --- Theme --------------------------------------------------------------- */

  A.theme = () => document.documentElement.dataset.theme || 'light';
  A.setTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    A.storage.set('theme', theme);
    A.$$('[data-theme-toggle]').forEach((btn) => {
      btn.innerHTML = A.icon(theme === 'dark' ? 'sun' : 'moon');
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('title', theme === 'dark' ? 'Light mode' : 'Dark mode');
    });
    A.$$('[data-theme-choice]').forEach((btn) => btn.classList.toggle('is-active', btn.dataset.themeChoice === theme));
    A.emit('theme:change', theme);
  };

  /* --- Header & footer ----------------------------------------------------- */

  const categoryLinks = () => D.categories.map((c) => `<div>
      <h3 class="mega-cat-title"><a href="category/?category=${c.id}">${c.name}</a></h3>
      <div class="mega-list">${c.subcategories.map((s) => `<a href="shop.html?category=${c.id}&sub=${encodeURIComponent(s)}">${s}</a>`).join('')}</div>
    </div>`).join('');

  A.renderHeader = () => {
    const host = A.$('#app-header');
    if (!host) return;
    const featured = A.product('p08');
    if (!host.querySelector('.site-header')) {
    host.innerHTML = `
      <div class="announcement" id="announcement">
        <div class="announcement-inner container">
          <div class="announcement-arrows">
            <button class="announcement-btn" type="button" data-announcement-prev aria-label="Previous announcement">${A.icon('chevron-left')}</button>
            <button class="announcement-btn" type="button" data-announcement-next aria-label="Next announcement">${A.icon('chevron-right')}</button>
          </div>
          <div class="announcement-messages" aria-live="polite">
            <p class="announcement-msg is-active">Complimentary shipping on orders over Rs 41,700</p>
            <p class="announcement-msg">The holiday edit is here &mdash; <a href="shop.html?tag=new">discover new objects</a></p>
            <p class="announcement-msg">Take 10% off with code <strong>AURELLE10</strong></p>
          </div>
          <button class="announcement-btn announcement-close" type="button" data-announcement-close aria-label="Dismiss announcement">${A.icon('close')}</button>
        </div>
      </div>
      <header class="site-header" id="site-header">
        <div class="container header-inner">
          <div class="header-left">
            <button class="icon-btn header-menu" type="button" data-open-layer="mobile" aria-label="Open menu">${A.icon('menu')}</button>
            <nav class="header-nav" aria-label="Primary">
              <button class="nav-link" type="button" data-mega-trigger aria-expanded="false" aria-controls="mega-menu">Shop ${A.icon('chevron-down')}</button>
              <a class="nav-link" href="about.html">About</a>
              <a class="nav-link" href="contact.html">Contact</a>
              <a class="nav-link" href="blog.html">Blog</a>
            </nav>
          </div>
          <a class="logo" href="index.html" aria-label="Aurelle home">Aurelle<span class="logo-dot">.</span></a>
          <div class="header-right">
            <button class="icon-btn" type="button" data-open-layer="search" aria-label="Search">
              <span class="header-search-label">${A.icon('search')}</span>
            </button>
            <a class="icon-btn header-action" href="account.html" aria-label="Account">${A.icon('user')}</a>
            <a class="icon-btn header-action" href="wishlist.html" aria-label="Wishlist">
              ${A.icon('heart')}<span class="header-count" data-wishlist-count data-count="0">0</span>
            </a>
            <button class="icon-btn header-action" type="button" data-open-layer="cart" aria-label="Open shopping bag">
              ${A.icon('bag')}<span class="header-count" data-cart-count data-count="0">0</span>
            </button>
            <button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-label="Switch theme">${A.icon('moon')}</button>
          </div>
        </div>
        <div class="mega" id="mega-menu" data-mega aria-hidden="true">
          <div class="container mega-inner">
            <div class="mega-cats">${categoryLinks()}</div>
            <a class="mega-feature" href="product.html?slug=${featured.slug}">
              <div class="mega-feature-media"><img src="${A.productArt(featured, 0, 0)}" alt="${A.escape(featured.name)}" loading="lazy"></div>
              <span class="eyebrow">Featured object</span>
              <span class="mega-feature-title">${featured.name}</span>
              <span class="mega-feature-text">${featured.tagline}</span>
              <span class="text-btn">Discover ${A.icon('arrow-right', 'icon--sm')}</span>
            </a>
            <div class="mega-promo">
              <div>
                <span class="eyebrow">The holiday edit</span>
                <h3 class="mega-promo-title">Presents with a point of view.</h3>
              </div>
              <div>
                <p class="mega-promo-code">Aurelle10 &middot; 10% off</p>
                <a href="shop.html?tag=deal" class="text-btn">Shop the edit ${A.icon('arrow-right', 'icon--sm')}</a>
              </div>
            </div>
          </div>
        </div>
      </header>`;
    }

    initAnnouncement();
    initMega();
    markActiveNav();
  };

  const markActiveNav = () => {
    const page = A.page();
    const current = window.location.pathname.split('/').pop() || 'index.html';
    A.$$('.header-nav .nav-link').forEach((link) => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('http')) return;
      if (href.split('?')[0].split('#')[0] === current) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      }
    });
    if (['shop', 'category', 'product', 'search'].includes(page)) {
      const catBtn = A.$('[data-mega-trigger="category"]');
      const shopBtn = A.$('[data-mega-trigger="shop"]');
      if (catBtn && page === 'category') catBtn.classList.add('is-active');
      if (shopBtn && ['shop', 'product', 'search'].includes(page)) shopBtn.classList.add('is-active');
    }
  };

  const initAnnouncement = () => {
    const bar = A.$('#announcement');
    if (!bar) return;
    const msgs = A.$$('.announcement-msg', bar);
    let idx = 0;
    const show = (n) => {
      idx = (n + msgs.length) % msgs.length;
      msgs.forEach((m, i) => m.classList.toggle('is-active', i === idx));
    };
    const prev = bar.querySelector('[data-announcement-prev]');
    const next = bar.querySelector('[data-announcement-next]');
    if (prev) prev.addEventListener('click', () => show(idx - 1));
    if (next) next.addEventListener('click', () => show(idx + 1));
    const close = bar.querySelector('[data-announcement-close]');
    if (close) close.addEventListener('click', () => { bar.remove(); });
  };

  const initMega = () => {
    const triggers = A.$$('[data-mega-trigger]');
    const panels = A.$$('[data-mega]');
    if (!triggers.length || !panels.length) return;
    let closeTimer;
    const closeAll = () => {
      panels.forEach((p) => { p.classList.remove('is-open'); p.setAttribute('aria-hidden', 'true'); });
      triggers.forEach((t) => t.setAttribute('aria-expanded', 'false'));
    };
    const open = (trigger) => {
      clearTimeout(closeTimer);
      const name = trigger.dataset.megaTrigger;
      panels.forEach((p) => {
        const on = p.dataset.mega === name;
        p.classList.toggle('is-open', on);
        p.setAttribute('aria-hidden', String(!on));
      });
      triggers.forEach((t) => t.setAttribute('aria-expanded', String(t === trigger)));
    };
    triggers.forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        if (trigger.getAttribute('aria-expanded') === 'true') closeAll();
        else open(trigger);
      });
      trigger.addEventListener('mouseenter', () => open(trigger));
      trigger.addEventListener('mouseleave', () => { closeTimer = setTimeout(closeAll, 220); });
    });
    panels.forEach((panel) => {
      panel.addEventListener('mouseenter', () => clearTimeout(closeTimer));
      panel.addEventListener('mouseleave', () => { closeTimer = setTimeout(closeAll, 180); });
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('[data-mega]') && !e.target.closest('[data-mega-trigger]')) closeAll(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
  };

  A.renderFooter = () => {
    const host = A.$('#app-footer');
    if (!host) return;
    if (host.querySelector('.site-footer')) return;
    host.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-news">
            <div>
              <h2 class="footer-news-title">Keep in <em>good</em> company.</h2>
              <p class="footer-news-text">New objects, quiet stories and the occasional early access. One thoughtful letter, twice a month.</p>
            </div>
            <form class="newsletter" data-newsletter novalidate>
              <div class="newsletter-row">
                <input class="newsletter-input" type="email" name="email" placeholder="Your email address" aria-label="Email address" autocomplete="email">
                <button class="newsletter-submit" type="submit" aria-label="Subscribe">${A.icon('arrow-right')}</button>
              </div>
              <p class="newsletter-hint">By subscribing you agree to our <a href="privacy.html">Privacy Policy</a>. Unsubscribe any time.</p>
            </form>
          </div>
          <div class="footer-main">
            <div class="footer-brand">
              <a class="logo" href="index.html">Aurelle<span class="logo-dot">.</span></a>
              <p class="footer-brand-text">Considered objects for the everyday. Designed in Copenhagen, made with people who care about the details.</p>
              <div class="footer-badges">
                <span class="footer-badge">${A.icon('leaf', 'icon--sm')} Carbon neutral delivery</span>
                <span class="footer-badge">${A.icon('shield', 'icon--sm')} Lifetime repairs</span>
              </div>
            </div>
            <div>
              <h3 class="footer-col-title">Shop</h3>
              <div class="footer-links">
                <a href="shop.html">All objects</a>
                <a href="shop.html?tag=new">New arrivals</a>
                <a href="shop.html?tag=bestseller">Bestsellers</a>
                <a href="shop.html?tag=deal">The holiday edit</a>
                <a href="category/home/">Home &amp; living</a>
              </div>
            </div>
            <div>
              <h3 class="footer-col-title">Help</h3>
              <div class="footer-links">
                <a href="faq.html">FAQ</a>
                <a href="shipping.html">Shipping</a>
                <a href="returns.html">Returns</a>
                <a href="order-tracking.html">Track an order</a>
                <a href="contact.html">Contact us</a>
              </div>
            </div>
            <div>
              <h3 class="footer-col-title">About</h3>
              <div class="footer-links">
                <a href="about.html">Our story</a>
                <a href="blog.html">The blog</a>
                <a href="account.html">Your account</a>
                <a href="privacy.html">Privacy policy</a>
                <a href="terms.html">Terms of service</a>
              </div>
            </div>
          </div>
          <div class="footer-bottom">
            <p>&copy; 2026 Aurelle Objects. All rights reserved.</p>
            <div class="footer-bottom-links">
              <a href="privacy.html">Privacy</a>
              <a href="terms.html">Terms</a>
              <a href="shipping.html">Shipping</a>
              <a href="returns.html">Returns</a>
            </div>
            <div class="payment-marks" aria-label="Accepted payment methods">
              <span class="payment-mark">VISA</span>
              <span class="payment-mark">MC</span>
              <span class="payment-mark">AMEX</span>
              <span class="payment-mark">APPLE PAY</span>
              <span class="payment-mark">PAYPAL</span>
            </div>
          </div>
        </div>
      </footer>`;
  };

  /* --- Overlays ------------------------------------------------------------ */

  A.mountOverlays = () => {
    const host = A.$('#app-overlays') || document.body;
    if (!A.$('#site-overlay')) {
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="overlay" id="site-overlay"></div>

      <div class="search-overlay" data-layer="search" role="dialog" aria-modal="true" aria-label="Search Aurelle" aria-hidden="true">
        <div class="search-overlay-inner">
          <form class="search-overlay-head" data-search-form role="search">
            ${A.icon('search', 'icon--lg')}
            <input class="search-overlay-input" id="site-search-input" type="search" placeholder="Search objects, collections&hellip;" autocomplete="off" aria-label="Search objects">
            <button class="icon-btn search-overlay-close" type="button" data-close-layer="search" aria-label="Close search">${A.icon('close')}</button>
          </form>
          <div class="search-suggest" data-search-suggest></div>
          <div class="search-footer"><span>Press <kbd>Enter</kbd> for all results</span><span><kbd>Esc</kbd> to close</span></div>
        </div>
      </div>

      <div class="drawer" data-layer="cart" role="dialog" aria-modal="true" aria-label="Shopping bag" aria-hidden="true">
        <div class="drawer-head">
          <h2 class="drawer-title">Your bag <span class="muted small" data-cart-drawer-count></span></h2>
          <button class="icon-btn" type="button" data-close-layer="cart" aria-label="Close bag">${A.icon('close')}</button>
        </div>
        <div class="drawer-body" data-cart-drawer-body></div>
        <div class="drawer-foot" data-cart-drawer-foot></div>
      </div>

      <div class="drawer drawer--left" data-layer="mobile" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden="true">
        <div class="drawer-head">
          <a class="logo" href="index.html">Aurelle<span class="logo-dot">.</span></a>
          <button class="icon-btn" type="button" data-close-layer="mobile" aria-label="Close menu">${A.icon('close')}</button>
        </div>
        <div class="drawer-body">
          <nav class="mobile-nav" aria-label="Mobile">
            ${D.categories.map((c) => `
              <div>
                <button class="mobile-nav-link" type="button" data-mobile-group="${c.id}">${c.name} ${A.icon('chevron-down', 'icon--sm')}</button>
                <div class="mobile-nav-sub mobile-nav-group" data-mobile-group-panel="${c.id}">
                  <a href="category/?category=${c.id}">All ${c.name.toLowerCase()}</a>
                  ${c.subcategories.map((s) => `<a href="shop.html?category=${c.id}&sub=${encodeURIComponent(s)}">${s}</a>`).join('')}
                </div>
              </div>`).join('')}
            <a class="mobile-nav-link" href="shop.html?tag=new">New in ${A.icon('arrow-right', 'icon--sm')}</a>
            <a class="mobile-nav-link" href="shop.html?collection=quiet-hours">Collections ${A.icon('arrow-right', 'icon--sm')}</a>
            <a class="mobile-nav-link" href="blog.html">Blog ${A.icon('arrow-right', 'icon--sm')}</a>
            <a class="mobile-nav-link" href="about.html">Our story ${A.icon('arrow-right', 'icon--sm')}</a>
          </nav>
          <div class="mobile-nav-meta">
            <a href="account.html">${A.icon('user', 'icon--sm')} Account</a>
            <a href="wishlist.html">${A.icon('heart', 'icon--sm')} Wishlist</a>
            <a href="order-tracking.html">${A.icon('package', 'icon--sm')} Track an order</a>
            <a href="contact.html">${A.icon('help', 'icon--sm')} Help &amp; contact</a>
          </div>
          <div class="mobile-nav-footer">
            <div class="row">
              <span class="small muted">Appearance</span>
              <button class="icon-btn icon-btn--bordered" type="button" data-theme-toggle aria-label="Switch theme">${A.icon('moon')}</button>
            </div>
            <p class="tiny muted">Complimentary shipping over Rs 41,700 &middot; 30-day returns</p>
          </div>
        </div>
      </div>

      <div class="modal" data-layer="quickview" role="dialog" aria-modal="true" aria-label="Quick view" aria-hidden="true">
        <div class="modal-panel" data-quickview-panel></div>
      </div>

      <div class="toast-region" id="toast-region" aria-live="polite" aria-atomic="false"></div>
      <button class="scroll-top" type="button" data-back-to-top aria-label="Back to top">${A.icon('arrow-up')}</button>`;
    while (wrap.firstChild) host.appendChild(wrap.firstChild);
    }

    const overlay = A.$('#site-overlay');
    if (overlay) overlay.addEventListener('click', A.closeTopLayer);
    A.$$('.modal').forEach((modal) => modal.addEventListener('click', (e) => { if (e.target === modal) A.closeLayer(modal.dataset.layer); }));
    const scrollTop = A.$('[data-back-to-top]');
    if (scrollTop) scrollTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    const searchInput = A.$('#site-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', A.debounce(() => renderSearchSuggest(searchInput.value), 100));
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          const first = A.$('[data-search-result]');
          if (first) { e.preventDefault(); first.focus(); }
        }
      });
    }
    const searchForm = A.$('[data-search-form]');
    if (searchForm) searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = searchInput ? searchInput.value.trim() : '';
      if (q) window.location.href = 'search.html?q=' + encodeURIComponent(q);
    });
    A.$$('[data-mobile-group]').forEach((btn) => btn.addEventListener('click', () => {
      const panel = A.$(`[data-mobile-group-panel="${btn.dataset.mobileGroup}"]`);
      if (panel) panel.classList.toggle('is-open');
    }));
    renderSearchSuggest('');
  };

  /* --- Search suggestions -------------------------------------------------- */

  const getHistory = () => A.storage.get('searchHistory', []);
  const pushHistory = (q) => {
    const term = String(q || '').trim();
    if (!term) return;
    const next = [term].concat(getHistory().filter((t) => t.toLowerCase() !== term.toLowerCase())).slice(0, 5);
    A.storage.set('searchHistory', next);
  };
  A.pushSearchHistory = pushHistory;

  const renderSearchSuggest = (query) => {
    const host = A.$('[data-search-suggest]');
    if (!host) return;
    const q = String(query || '').trim().toLowerCase();
    if (!q) {
      const history = getHistory();
      host.innerHTML = `
        ${history.length ? `<div><div class="search-block-title"><span class="eyebrow">Recent searches</span><button class="text-btn tiny" type="button" data-clear-search-history>Clear</button></div><div class="search-chips">${history.map((h) => `<a class="pill" href="search.html?q=${encodeURIComponent(h)}">${A.icon('clock', 'icon--sm')}${A.escape(h)}</a>`).join('')}</div></div>` : ''}
        <div><div class="search-block-title"><span class="eyebrow">Trending now</span></div><div class="search-chips">${D.searchTrends.map((t) => `<a class="pill" href="search.html?q=${encodeURIComponent(t)}">${A.escape(t)}</a>`).join('')}</div></div>
        <div><div class="search-block-title"><span class="eyebrow">Browse categories</span></div><div class="search-cats">${D.categories.map((c) => `<a class="search-cat" href="category/?category=${c.id}"><span>${c.name}</span>${A.icon('arrow-right', 'icon--sm')}</a>`).join('')}</div></div>`;
      const clear = host.querySelector('[data-clear-search-history]');
      if (clear) clear.addEventListener('click', () => { A.storage.remove('searchHistory'); renderSearchSuggest(''); });
      return;
    }
    const products = D.products.filter((p) => {
      const cat = A.category(p.category);
      return [p.name, p.tagline, p.subcategory, cat.name].join(' ').toLowerCase().includes(q);
    }).slice(0, 5);
    const cats = D.categories.filter((c) => [c.name, c.tagline].join(' ').toLowerCase().includes(q)).slice(0, 4);
    host.innerHTML = `
      ${products.length ? `<div><div class="search-block-title"><span class="eyebrow">Objects</span><span class="tiny muted">${products.length} suggestion${products.length > 1 ? 's' : ''}</span></div><div class="search-results">${products.map((p) => `
        <a class="search-result" href="product.html?slug=${p.slug}" data-search-result>
          <span class="search-result-media"><img src="${A.productArt(p, 0, 0)}" alt="" loading="lazy"></span>
          <span class="search-result-body"><span class="search-result-name">${A.escape(p.name)}</span><span class="search-result-meta">${A.category(p.category).name} &middot; ${p.subcategory}</span></span>
          <span class="search-result-price">${A.money(p.price)}</span>
          ${A.icon('arrow-right', 'icon--sm search-result-arrow')}
        </a>`).join('')}</div></div>` : ''}
      ${cats.length ? `<div><div class="search-block-title"><span class="eyebrow">Categories</span></div><div class="search-cats">${cats.map((c) => `<a class="search-cat" href="category/?category=${c.id}"><span>${c.name}</span>${A.icon('arrow-right', 'icon--sm')}</a>`).join('')}</div></div>` : ''}
      ${!products.length && !cats.length ? `<div class="search-empty">No objects match &ldquo;${A.escape(query)}&rdquo;. Try a material, a colour or a category.</div>` : ''}
      <a class="text-btn" href="search.html?q=${encodeURIComponent(query)}">See all results for &ldquo;${A.escape(query)}&rdquo; ${A.icon('arrow-right', 'icon--sm')}</a>`;
    A.$$('[data-search-result]', host).forEach((link) => link.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const items = A.$$('[data-search-result]');
        const i = items.indexOf(link);
        const next = e.key === 'ArrowDown' ? items[i + 1] : items[i - 1];
        if (next) next.focus();
        else A.$('#site-search-input').focus();
      }
    }));
  };
  A.renderSearchSuggest = renderSearchSuggest;

  /* --- Cart drawer --------------------------------------------------------- */

  A.renderCartDrawer = () => {
    const body = A.$('[data-cart-drawer-body]');
    const foot = A.$('[data-cart-drawer-foot]');
    const count = A.$('[data-cart-drawer-count]');
    if (!body || !foot) return;
    const lines = A.cart.lines();
    if (count) count.textContent = '(' + A.cart.count() + ')';
    if (!lines.length) {
      body.innerHTML = `<div class="empty" style="border:0;background:transparent;padding:40px 0">
        <span class="empty-icon">${A.icon('bag', 'icon--xl')}</span>
        <h3 class="empty-title">Your bag is quiet.</h3>
        <p class="empty-text">Good things take a little looking. Start with the pieces everyone comes back for.</p>
        <div class="empty-actions"><a class="btn btn--primary btn--sm" href="shop.html">Explore the shop ${A.icon('arrow-right', 'icon--sm')}</a></div>
      </div>`;
      foot.innerHTML = `<div class="cart-totals"><div class="cart-totals-row"><span>Subtotal</span><span>${A.money(0)}</span></div></div><a class="btn btn--outline btn--block" href="wishlist.html">View your wishlist</a>`;
      return;
    }
    const remaining = Math.max(0, FREE_SHIPPING - A.cart.subtotal());
    const progress = Math.min(100, (A.cart.subtotal() / FREE_SHIPPING) * 100);
    body.innerHTML = `
      <div class="freeship">
        <div class="freeship-text"><span>${remaining > 0 ? `You are <strong>${A.money(remaining)}</strong> from complimentary shipping` : 'Complimentary shipping unlocked'}</span><span>${Math.round(progress)}%</span></div>
        <div class="freeship-bar"><div class="freeship-fill" style="width:${progress}%"></div></div>
      </div>
      <div>${lines.map((l) => `
        <div class="cart-line">
          <a class="cart-line-media" href="product.html?slug=${l.product.slug}"><img src="${A.productArt(l.product, Math.max(0, l.product.colors.findIndex((c) => c.name === l.color)), 0)}" alt="${A.escape(l.product.name)}"></a>
          <div>
            <p class="cart-line-name"><a href="product.html?slug=${l.product.slug}">${A.escape(l.product.name)}</a></p>
            <p class="cart-line-variant">${A.escape(l.color)}${l.size ? ' &middot; Size ' + A.escape(l.size) : ''}</p>
            <div class="cart-line-bottom">
              <div class="qty">
                <button class="qty-btn" type="button" data-cart-qty="${l.key}" data-delta="-1" aria-label="Decrease quantity">${A.icon('minus', 'icon--sm')}</button>
                <span class="qty-value">${l.qty}</span>
                <button class="qty-btn" type="button" data-cart-qty="${l.key}" data-delta="1" aria-label="Increase quantity">${A.icon('plus', 'icon--sm')}</button>
              </div>
              <span class="cart-line-price">${A.money(l.total)}</span>
            </div>
          </div>
          <button class="cart-line-remove" type="button" data-cart-remove="${l.key}" aria-label="Remove ${A.escape(l.product.name)}">${A.icon('close', 'icon--sm')}</button>
        </div>`).join('')}
      </div>
      <div class="cart-upsell">
        <p class="cart-upsell-title">Often added together</p>
        ${[A.product('p14'), A.product('p10')].map((p) => `
          <div class="cart-upsell-item">
            <a class="cart-upsell-media" href="product.html?slug=${p.slug}"><img src="${A.productArt(p, 0, 0)}" alt="" loading="lazy"></a>
            <div><p class="cart-upsell-name">${p.name}</p><p class="cart-upsell-price">${A.money(p.price)}</p></div>
            <button class="btn btn--outline btn--sm cart-upsell-add" type="button" data-cart-quick-add="${p.id}">Add</button>
          </div>`).join('')}
      </div>`;
    const totals = A.totals();
    foot.innerHTML = `
      <div class="cart-totals">
        <div class="cart-totals-row"><span>Subtotal</span><span>${A.money(totals.subtotal)}</span></div>
        ${totals.coupon ? `<div class="cart-totals-row" style="color:var(--success)"><span>${totals.coupon.code}</span><span>&minus;${A.money(totals.discount)}</span></div>` : ''}
        <div class="cart-totals-row"><span>Shipping</span><span>${totals.shipping === 0 ? 'Complimentary' : A.money(totals.shipping)}</span></div>
        <div class="cart-totals-row cart-totals-row--total"><span>Estimated total</span><span>${A.money(totals.total)}</span></div>
      </div>
      <a class="btn btn--primary btn--block" href="checkout.html">Checkout ${A.icon('arrow-right', 'icon--sm')}</a>
      <a class="btn btn--ghost btn--block" href="cart.html" style="margin-top:6px">View bag</a>
      <p class="cart-drawer-note">Taxes calculated at checkout &middot; Secure payment</p>`;
  };

  /* --- Wishlist & compare drawers ------------------------------------------ */

  A.renderWishlistDrawer = () => {
    const body = A.$('[data-wishlist-drawer-body]');
    const foot = A.$('[data-wishlist-drawer-foot]');
    const count = A.$('[data-wishlist-drawer-count]');
    if (!body || !foot) return;
    const items = A.wishlist.items();
    if (count) count.textContent = '(' + items.length + ')';
    if (!items.length) {
      body.innerHTML = `<div class="drawer-empty">${A.icon('heart', 'icon--xl')}<p class="drawer-empty-title">Nothing saved yet.</p><p class="drawer-empty-text">Tap the heart on an object and it will wait here.</p></div>`;
      foot.innerHTML = `<a class="btn btn--outline btn--block" href="shop.html">Explore objects</a>`;
      return;
    }
    body.innerHTML = items.map((p) => `<div class="drawer-line">
      <a class="drawer-line-media" href="product.html?slug=${p.slug}"><img src="${A.productArt(p, 0, 0)}" alt="${A.escape(p.name)}" loading="lazy"></a>
      <div class="drawer-line-body">
        <p class="drawer-line-name"><a href="product.html?slug=${p.slug}">${A.escape(p.name)}</a></p>
        <p class="drawer-line-meta">${A.category(p.category).name} &middot; ${A.money(p.price)}</p>
        <div class="row gap-2"><button class="btn btn--outline btn--sm" type="button" data-cart-quick-add="${p.id}">Add to bag</button><a class="text-btn tiny" href="product.html?slug=${p.slug}">View</a></div>
      </div>
      <button class="drawer-line-remove" type="button" data-wishlist="${p.id}" aria-label="Remove ${A.escape(p.name)} from wishlist">${A.icon('close', 'icon--sm')}</button>
    </div>`).join('');
    foot.innerHTML = `<a class="btn btn--primary btn--block" href="wishlist.html">View full wishlist</a>`;
  };

  A.renderCompareDrawer = () => {
    const body = A.$('[data-compare-drawer-body]');
    const foot = A.$('[data-compare-drawer-foot]');
    const count = A.$('[data-compare-drawer-count]');
    if (!body || !foot) return;
    const items = A.compare.items();
    if (count) count.textContent = '(' + items.length + '/4)';
    if (!items.length) {
      body.innerHTML = `<div class="drawer-empty">${A.icon('compare', 'icon--xl')}<p class="drawer-empty-title">Nothing to compare yet.</p><p class="drawer-empty-text">Add two or more objects and we will lay the details side by side.</p></div>`;
      foot.innerHTML = `<a class="btn btn--outline btn--block" href="shop.html">Explore objects</a>`;
      return;
    }
    body.innerHTML = items.map((p) => `<div class="drawer-line">
      <a class="drawer-line-media" href="product.html?slug=${p.slug}"><img src="${A.productArt(p, 0, 0)}" alt="${A.escape(p.name)}" loading="lazy"></a>
      <div class="drawer-line-body">
        <p class="drawer-line-name"><a href="product.html?slug=${p.slug}">${A.escape(p.name)}</a></p>
        <p class="drawer-line-meta">${A.category(p.category).name} &middot; ${A.money(p.price)}</p>
        <div class="row gap-2"><a class="text-btn tiny" href="product.html?slug=${p.slug}">View</a></div>
      </div>
      <button class="drawer-line-remove" type="button" data-compare="${p.id}" aria-label="Remove ${A.escape(p.name)} from comparison">${A.icon('close', 'icon--sm')}</button>
    </div>`).join('');
    foot.innerHTML = `<a class="btn btn--primary btn--block" href="compare.html">Compare objects</a>`;
  };

  /* --- Quick view ---------------------------------------------------------- */

  const qvState = { id: null, color: 0, size: '', qty: 1 };

  A.quickView = (id) => {
    const p = A.product(id);
    if (!p) return;
    qvState.id = id;
    qvState.color = 0;
    qvState.size = p.sizes.length ? p.sizes.find((s) => !(p.oosSizes || []).includes(s)) || '' : '';
    qvState.qty = 1;
    renderQuickView();
    A.openLayer('quickview');
  };

  const renderQuickView = () => {
    const p = A.product(qvState.id);
    const panel = A.$('[data-quickview-panel]');
    if (!p || !panel) return;
    const color = p.colors[qvState.color];
    const price = p.price + (color.priceDelta || 0);
    panel.innerHTML = `
      <button class="icon-btn modal-close" type="button" data-close-layer="quickview" aria-label="Close quick view">${A.icon('close')}</button>
      <div class="quickview">
        <div class="quickview-media"><img src="${A.productArt(p, qvState.color, 0)}" alt="${A.escape(p.name)}"></div>
        <div class="quickview-body">
          <span class="eyebrow">${A.category(p.category).name} &middot; ${p.subcategory}</span>
          <h2 class="quickview-title">${A.escape(p.name)}</h2>
          <div class="pdp-rating">${A.stars(p.rating)} <span>${p.rating} &middot; ${p.reviewCount} reviews</span></div>
          <div class="quickview-price">${A.money(price)} ${p.compareAt ? `<s>${A.money(p.compareAt)}</s>` : ''}</div>
          <p class="quickview-desc">${A.escape(p.tagline)} ${A.escape(p.description.split('. ')[0])}.</p>
          <div class="pdp-option">
            <div class="pdp-option-head"><span class="pdp-option-label">Colour</span><span class="pdp-option-value">${color.name}</span></div>
            <div class="swatches">${p.colors.map((c, i) => `<button class="swatch ${i === qvState.color ? 'is-active' : ''}" type="button" style="background:${c.hex}" data-qv-color="${i}" aria-label="${c.name}" aria-pressed="${i === qvState.color}"></button>`).join('')}</div>
          </div>
          ${p.sizes.length ? `<div class="pdp-option"><div class="pdp-option-head"><span class="pdp-option-label">Size</span></div><div class="size-options">${p.sizes.map((s) => `<button class="size-option ${s === qvState.size ? 'is-active' : ''} ${(p.oosSizes || []).includes(s) ? 'is-oos' : ''}" type="button" data-qv-size="${s}">${s}</button>`).join('')}</div></div>` : ''}
          <div class="quickview-actions">
            <div class="qty"><button class="qty-btn" type="button" data-qv-qty="-1" aria-label="Decrease quantity">${A.icon('minus', 'icon--sm')}</button><span class="qty-value">${qvState.qty}</span><button class="qty-btn" type="button" data-qv-qty="1" aria-label="Increase quantity">${A.icon('plus', 'icon--sm')}</button></div>
            <button class="btn btn--primary" type="button" data-qv-add>Add</button>
          </div>
          <a class="text-btn" href="product.html?slug=${p.slug}">View full details ${A.icon('arrow-right', 'icon--sm')}</a>
        </div>
      </div>`;
  };

  /* --- Product card -------------------------------------------------------- */

  A.productCard = (p, opts) => {
    const o = opts || {};
    const cat = A.category(p.category);
    const saved = A.wishlist.has(p.id);
    const mainImg = A.imageSet(A.productArt(p, 0, 0));
    const altImg = A.imageSet(A.productArt(p, 0, 1));
    const saleBadge = p.compareAt ? `<span class="badge badge--sale">Save ${Math.round((1 - p.price / p.compareAt) * 100)}%</span>` : '';
    return `<article class="product-card ${o.list ? 'product-card--list' : ''} ${o.reveal ? 'reveal' : ''}" data-product-card="${p.id}">
      <div class="product-card-media">
        <a class="product-card-link" href="product.html?slug=${p.slug}" aria-label="View ${A.escape(p.name)}"></a>
        <img class="product-card-img product-card-img--main" src="${mainImg.src}" ${mainImg.srcset ? `srcset="${mainImg.srcset}" sizes="(max-width: 760px) 46vw, (max-width: 1024px) 30vw, 22vw"` : ''} alt="${A.escape(p.name)}" width="720" height="900" loading="lazy" decoding="async">
        <img class="product-card-img product-card-img--alt" src="${altImg.src}" ${altImg.srcset ? `srcset="${altImg.srcset}" sizes="(max-width: 760px) 46vw, (max-width: 1024px) 30vw, 22vw"` : ''} alt="" aria-hidden="true" width="720" height="900" loading="lazy" decoding="async">
        <div class="product-card-badges">${p.badge ? `<span class="badge ${p.compareAt ? 'badge--sale' : p.tags.includes('new') ? 'badge--new' : ''}">${A.escape(p.badge)}</span>` : ''}${saleBadge}</div>
        <button class="product-card-wish ${saved ? 'is-active' : ''}" type="button" data-wishlist="${p.id}" aria-label="${saved ? 'Remove' : 'Save'} ${A.escape(p.name)} ${saved ? 'from' : 'to'} wishlist" aria-pressed="${saved}">${A.icon('heart')}</button>
        <button class="product-card-compare ${A.compare.has(p.id) ? 'is-active' : ''}" type="button" data-compare="${p.id}" aria-label="Compare ${A.escape(p.name)}" aria-pressed="${A.compare.has(p.id)}">${A.icon('compare')}</button>
        <div class="product-card-actions">
          <button class="product-card-action" type="button" data-quickview="${p.id}">${A.icon('eye', 'icon--sm')}<span>View</span></button>
          <button class="product-card-action product-card-action--add" type="button" data-add-to-cart data-id="${p.id}">${A.icon('bag', 'icon--sm')}<span>Add</span></button>
        </div>
      </div>
      <div class="product-card-body">
        <div class="product-card-meta"><span>${cat.name}</span><span class="rating">${A.icon('star', 'icon--sm')} ${p.rating}</span></div>
        <h3 class="product-card-name"><a href="product.html?slug=${p.slug}">${A.escape(p.name)}</a></h3>
        ${o.list ? `<p class="product-card-desc">${A.escape(p.description)}</p>` : ''}
        <div class="product-card-bottom">
          <div class="product-card-price ${p.compareAt ? 'product-card-price--sale' : ''}"><span>${A.money(p.price)}</span>${p.compareAt ? `<s>${A.money(p.compareAt)}</s>` : ''}</div>
          <div class="product-card-colors" aria-label="Available colours">${p.colors.map((c) => `<span class="color-dot" style="background:${c.hex}" title="${c.name}"></span>`).join('')}</div>
        </div>
      </div>
    </article>`;
  };

  A.skeletonCards = (n) => Array.from({ length: n }).map(() => '<div class="skeleton-card"><div class="skeleton skeleton-card-media"></div><div class="skeleton skeleton-card-line"></div><div class="skeleton skeleton-card-line skeleton-card-line--short"></div></div>').join('');

  A.qtyControl = (key, qty, large) => `<div class="qty ${large ? 'qty--lg' : ''}">
      <button class="qty-btn" type="button" data-cart-qty="${key}" data-delta="-1" aria-label="Decrease quantity">${A.icon('minus', 'icon--sm')}</button>
      <span class="qty-value">${qty}</span>
      <button class="qty-btn" type="button" data-cart-qty="${key}" data-delta="1" aria-label="Increase quantity">${A.icon('plus', 'icon--sm')}</button>
    </div>`;

  A.emptyState = (opts) => `<div class="empty">
      <span class="empty-icon">${A.icon(opts.icon || 'package', 'icon--xl')}</span>
      <h3 class="empty-title">${A.escape(opts.title)}</h3>
      <p class="empty-text">${opts.text || ''}</p>
      ${opts.actions ? `<div class="empty-actions">${opts.actions}</div>` : ''}
    </div>`;

  /* --- Reveal animations --------------------------------------------------- */

  A.observeReveal = (root) => {
    const els = A.$$('.reveal:not(.is-visible)', root || document);
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-visible')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px' });
    els.forEach((el) => io.observe(el));
  };

  /* --- Counts & toggles ---------------------------------------------------- */

  const refreshCounts = () => {
    const cartCount = A.cart.count();
    const wishCount = A.wishlist.count();
    A.$$('[data-cart-count]').forEach((el) => {
      el.textContent = cartCount;
      el.dataset.count = cartCount;
      el.classList.remove('is-bumped');
      if (cartCount) { void el.offsetWidth; el.classList.add('is-bumped'); }
    });
    A.$$('[data-wishlist-count]').forEach((el) => { el.textContent = wishCount; el.dataset.count = wishCount; });
    A.$$('[data-compare-count]').forEach((el) => { el.textContent = A.compare.ids().length; el.dataset.count = A.compare.ids().length; });
  };

  const syncToggles = () => {
    A.$$('[data-wishlist]').forEach((btn) => {
      const id = btn.dataset.wishlist;
      const active = A.wishlist.has(id);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    A.$$('[data-compare]').forEach((btn) => {
      const active = A.compare.has(btn.dataset.compare);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  };

  A.refreshState = () => { refreshCounts(); syncToggles(); A.renderCartDrawer(); };

  A.on('cart:change', () => { refreshCounts(); const cartLayer = A.$('[data-layer="cart"]'); if (cartLayer && cartLayer.classList.contains('is-open')) A.renderCartDrawer(); });
  A.on('wishlist:change', () => { refreshCounts(); syncToggles(); const el = A.$('[data-layer="wishlist"]'); if (el && el.classList.contains('is-open')) A.renderWishlistDrawer(); });
  A.on('compare:change', () => { refreshCounts(); syncToggles(); const el = A.$('[data-layer="compare"]'); if (el && el.classList.contains('is-open')) A.renderCompareDrawer(); });

  /* --- Global interactions ------------------------------------------------- */

  const bindGlobal = () => {
    document.addEventListener('click', (e) => {
      const target = e.target;

      const closeBtn = target.closest('[data-close-layer]');
      if (closeBtn) { A.closeLayer(closeBtn.dataset.closeLayer); return; }

      const opener = target.closest('[data-open-layer]');
      if (opener) { A.openLayer(opener.dataset.openLayer, opener); return; }

      const themeBtn = target.closest('[data-theme-toggle]');
      if (themeBtn) { A.setTheme(A.theme() === 'dark' ? 'light' : 'dark'); return; }

      const themeChoice = target.closest('[data-theme-choice]');
      if (themeChoice) { A.setTheme(themeChoice.dataset.themeChoice); return; }

      const wishBtn = target.closest('[data-wishlist]');
      if (wishBtn) { A.wishlist.toggle(wishBtn.dataset.wishlist); return; }

      const compareBtn = target.closest('[data-compare]');
      if (compareBtn) { A.compare.toggle(compareBtn.dataset.compare); return; }

      const qvBtn = target.closest('[data-quickview]');
      if (qvBtn) { A.quickView(qvBtn.dataset.quickview); return; }

      const qvColor = target.closest('[data-qv-color]');
      if (qvColor) { qvState.color = Number(qvColor.dataset.qvColor); renderQuickView(); return; }

      const qvSize = target.closest('[data-qv-size]');
      if (qvSize) { qvState.size = qvSize.dataset.qvSize; renderQuickView(); return; }

      const qvQty = target.closest('[data-qv-qty]');
      if (qvQty) { qvState.qty = Math.min(10, Math.max(1, qvState.qty + Number(qvQty.dataset.qvQty))); renderQuickView(); return; }

      const qvAdd = target.closest('[data-qv-add]');
      if (qvAdd) {
        const p = A.product(qvState.id);
        if (p) A.cart.add(p.id, { color: p.colors[qvState.color].name, size: qvState.size, qty: qvState.qty });
        return;
      }

      const addBtn = target.closest('[data-add-to-cart]');
      if (addBtn) {
        const p = A.product(addBtn.dataset.id);
        if (!p) return;
        if (p.sizes.length) { A.quickView(p.id); return; }
        A.cart.add(p.id);
        return;
      }

      const quickAdd = target.closest('[data-cart-quick-add]');
      if (quickAdd) { A.cart.add(quickAdd.dataset.cartQuickAdd); return; }

      const qtyBtn = target.closest('[data-cart-qty]');
      if (qtyBtn) {
        const key = qtyBtn.dataset.cartQty;
        const line = A.cart.raw().find((l) => l.key === key);
        if (line) A.cart.setQty(key, line.qty + Number(qtyBtn.dataset.delta));
        return;
      }

      const removeBtn = target.closest('[data-cart-remove]');
      if (removeBtn) { A.cart.remove(removeBtn.dataset.cartRemove); return; }

      const copyBtn = target.closest('[data-copy]');
      if (copyBtn) {
        const value = copyBtn.dataset.copy;
        if (navigator.clipboard) navigator.clipboard.writeText(value).then(() => A.toast('Copied to clipboard')).catch(() => A.toast('Could not copy', { type: 'error' }));
        return;
      }

      const shareBtn = target.closest('[data-share]');
      if (shareBtn) {
        const data = { title: document.title, url: window.location.href };
        if (navigator.share) navigator.share(data).catch(() => {});
        else if (navigator.clipboard) navigator.clipboard.writeText(window.location.href).then(() => A.toast('Link copied to clipboard')).catch(() => {});
        return;
      }

      const railBtn = target.closest('[data-rail]');
      if (railBtn) {
        const rail = A.$(railBtn.dataset.rail);
        if (rail) rail.scrollBy({ left: (railBtn.dataset.dir === 'next' ? 1 : -1) * Math.min(rail.clientWidth * 0.8, 700), behavior: 'smooth' });
        return;
      }

      const accBtn = target.closest('[data-accordion-trigger]');
      if (accBtn) {
        const item = accBtn.closest('.accordion-item');
        if (item) {
          const open = item.classList.toggle('is-open');
          accBtn.setAttribute('aria-expanded', String(open));
        }
        return;
      }

      const tabBtn = target.closest('[data-tab-target]');
      if (tabBtn) {
        const group = tabBtn.closest('[data-tabs]');
        if (group) {
          A.$$('[data-tab-target]', group).forEach((b) => { b.classList.toggle('is-active', b === tabBtn); b.setAttribute('aria-selected', String(b === tabBtn)); });
          A.$$('[data-tab-panel]', group).forEach((panel) => panel.classList.toggle('is-active', panel.dataset.tabPanel === tabBtn.dataset.tabTarget));
        }
        return;
      }

      const filterToggle = target.closest('[data-filter-toggle]');
      if (filterToggle) {
        const group = filterToggle.closest('.filter-group');
        if (group) group.classList.toggle('is-collapsed');
        return;
      }
    });

    document.addEventListener('submit', (e) => {
      const form = e.target;
      if (form.matches('[data-newsletter]')) {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        const value = input ? input.value.trim() : '';
        if (!A.isEmail(value)) {
          form.classList.add('is-invalid');
          if (input) { input.setAttribute('aria-invalid', 'true'); input.focus(); }
          A.toast('Please enter a valid email address', { type: 'error' });
          return;
        }
        form.classList.remove('is-invalid');
        A.storage.set('subscriber', value);
        A.toast('You are on the list. Welcome to Aurelle.', { text: 'Look out for a note from us twice a month.' });
        const previous = form.querySelector('.newsletter-success');
        if (previous) previous.remove();
        const success = document.createElement('p');
        success.className = 'newsletter-success';
        success.innerHTML = A.icon('check', 'icon--sm') + ' You are on the list. Welcome to Aurelle.';
        form.appendChild(success);
        setTimeout(() => success.remove(), 7000);
        form.reset();
        if (input) input.removeAttribute('aria-invalid');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (layers.length) { A.closeTopLayer(); }
      }
      if (e.key === '/' && !layers.length && !/input|textarea|select/i.test(document.activeElement.tagName)) {
        e.preventDefault();
        A.openLayer('search');
      }
      if (e.key === 'Tab' && layers.length) {
        const el = layers[layers.length - 1].el;
        const focusables = A.$$('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', el).filter((x) => x.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const header = A.$('#site-header');
      if (header) header.classList.toggle('is-stuck', y > 8);
      const scrollTop = A.$('[data-back-to-top]');
      if (scrollTop) scrollTop.classList.toggle('is-visible', y > 600);
      lastScroll = y;
    }, { passive: true });
  };

  /* --- Boot ---------------------------------------------------------------- */

  A.init = () => {
    const savedTheme = A.storage.get('theme', null);
    const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    A.setTheme(savedTheme || (systemDark ? 'dark' : 'light'));
    A.renderHeader();
    A.renderFooter();
    A.mountOverlays();
    A.setTheme(document.documentElement.dataset.theme || 'light');
    bindGlobal();
    A.refreshState();
    A.observeReveal(document);
    A.ready = true;
    const readyDetail = { page: A.page() };
    A.emit('ready', readyDetail);
    document.dispatchEvent(new CustomEvent('aurelle:ready', { detail: readyDetail }));
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', A.init);
  else setTimeout(A.init, 0);
})();
