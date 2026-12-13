/* ==========================================================================
   Order tracking & order details
   ========================================================================== */

(function () {
  'use strict';

  if (window.A && window.A.ready) setTimeout(init, 0); else document.addEventListener('aurelle:ready', init, { once: true });

  function init() {
    const A = window.A;
    if (!A) return;
    if (A.page() === 'tracking') initTracking(A);
    if (A.page() === 'order-details') initOrderDetails(A);
  }

  const statusClass = (status) => status === 'Delivered' ? 'status--delivered' : status === 'Shipped' ? 'status--shipped' : status === 'Cancelled' ? 'status--cancelled' : 'status--processing';

  const timeline = (order) => `<div class="timeline">
    ${(order.timeline || []).map((step) => `<div class="timeline-item ${step.done ? 'is-done' : ''} ${step.current ? 'is-current' : ''} ${!step.done && !step.current ? 'is-pending' : ''}">
      <span class="timeline-item-dot"></span>
      <p class="timeline-item-title">${A.escape(step.title)}</p>
      <p class="timeline-item-date">${A.escape(step.date || '')}</p>
    </div>`).join('')}
  </div>`;

  const items = (order) => `<div class="order-items">
    ${order.items.map((it) => {
      const p = A.product(it.productId);
      if (!p) return '';
      return `<div class="order-item">
        <a class="order-item-media" href="product.html?slug=${p.slug}"><img src="${A.productArt(p, 0, 0)}" alt="${A.escape(p.name)}"></a>
        <div><p class="order-item-name"><a href="product.html?slug=${p.slug}">${A.escape(p.name)}</a></p><p class="order-item-meta">${A.escape(it.color || '')}${it.size ? ' · Size ' + A.escape(it.size) : ''} · Qty ${it.qty}</p></div>
        <div><p class="order-item-price">${A.money(p.price * it.qty)}</p><p class="order-item-qty">${A.money(p.price)} each</p></div>
      </div>`;
    }).join('')}
  </div>`;

  const totals = (order) => `<div class="order-totals">
    <div class="summary-row"><span>Subtotal</span><span>${A.money(order.subtotal)}</span></div>
    ${order.discount ? `<div class="summary-row summary-row--discount"><span>Discount</span><span>&minus;${A.money(order.discount)}</span></div>` : ''}
    <div class="summary-row"><span>Shipping</span><span>${order.shipping ? A.money(order.shipping) : 'Complimentary'}</span></div>
    <div class="summary-row"><span>Tax</span><span>${A.money(order.tax || 0)}</span></div>
    <div class="summary-row summary-row--total"><span>Total</span><span>${A.money(order.total)}</span></div>
  </div>`;

  const address = (a) => a ? [a.name, a.line1, a.line2, a.city + ', ' + a.region + ' ' + a.postal, a.country].filter(Boolean).map(A.escape).join('<br>') : '';

  function initTracking(A) {
    const host = document.getElementById('tracking-app');
    if (!host) return;
    const orderParam = A.params().get('order') || '';
    const prerendered = document.querySelector('main').dataset.prerendered === 'true';
    if (!prerendered) {
    host.innerHTML = `<div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${A.icon('chevron-right')}<span aria-current="page">Track an order</span></nav>
      <div class="track-hero page-hero">
        <span class="eyebrow">Where is it?</span>
        <h1 class="page-hero-title">Track your <em>order.</em></h1>
        <p class="page-hero-sub">Enter your order number and the email used at checkout. No account needed.</p>
        <form class="track-form" data-track-form novalidate>
          <div class="field"><label class="field-label" for="track-order">Order number</label><input class="input" id="track-order" name="order" placeholder="AU-2026-10482" value="${A.escape(orderParam)}"><p class="field-error">Enter your order number.</p></div>
          <div class="field"><label class="field-label" for="track-email">Email</label><input class="input" id="track-email" name="email" type="email" placeholder="you@example.com"><p class="field-error">Enter a valid email address.</p></div>
          <button class="btn btn--primary" type="submit">Find my order ${A.icon('arrow-right', 'icon--sm')}</button>
          <p class="tiny muted">Demo order: <strong>AU-2026-10482</strong> with <strong>jordan@avery.com</strong>.</p>
        </form>
        <div data-track-result aria-live="polite"></div>
      </div>
      <div class="shipping-grid" style="max-width:820px;margin:20px auto 60px">
        <a class="shipping-card" href="shipping.html"><span class="shipping-card-icon">${A.icon('truck')}</span><p class="shipping-card-title">Delivery options</p><p class="shipping-card-text">Timings, regions and carbon-neutral shipping.</p></a>
        <a class="shipping-card" href="returns.html"><span class="shipping-card-icon">${A.icon('rotate-ccw')}</span><p class="shipping-card-title">Returns</p><p class="shipping-card-text">Thirty days, prepaid label, no questions.</p></a>
        <a class="shipping-card" href="contact.html"><span class="shipping-card-icon">${A.icon('help')}</span><p class="shipping-card-title">Need a hand?</p><p class="shipping-card-text">A real person, usually within a day.</p></a>
      </div>
    </div>`;
    } else if (orderParam) {
      const orderInput = A.$('#track-order', host);
      if (orderInput) orderInput.value = orderParam;
    }

    const form = A.$('[data-track-form]', host);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const orderInput = form.querySelector('[name="order"]');
      const emailInput = form.querySelector('[name="email"]');
      const orderId = orderInput.value.trim();
      const email = emailInput.value.trim();
      const okOrder = orderId.length > 0;
      const okEmail = A.isEmail(email);
      orderInput.closest('.field').classList.toggle('is-invalid', !okOrder);
      emailInput.closest('.field').classList.toggle('is-invalid', !okEmail);
      if (!okOrder || !okEmail) return;
      const order = A.orders.find(orderId);
      const result = A.$('[data-track-result]', host);
      if (!order || String(order.email).toLowerCase() !== email.toLowerCase()) {
        result.innerHTML = `<div class="notice notice--danger" style="margin-top:20px;text-align:left">${A.icon('alert-circle')} We could not match that order number and email. Check both and try again, or <a class="underline-link" href="contact.html">contact us</a>.</div>`;
        return;
      }
      const current = (order.timeline || []).find((s) => s.current) || (order.timeline || []).filter((s) => s.done).slice(-1)[0] || { title: order.status, date: A.formatDate(order.date) };
      result.innerHTML = `<div class="track-result">
        <div class="track-status">
          <span class="track-status-icon">${A.icon(order.status === 'Delivered' ? 'check-circle' : 'truck')}</span>
          <div><p class="track-status-title">${A.escape(current.title)}</p><p class="track-status-meta">${A.escape(current.date || '')} · ${order.carrier || 'UPS'} ${order.tracking ? '· ' + A.escape(order.tracking) : ''}</p></div>
          <span class="track-status-badge">${A.escape(order.status)}</span>
        </div>
        <div class="account-card">
          <div class="account-card-head"><h2 class="account-card-title">${order.id}</h2><a class="small underline-link" href="order-details.html?order=${order.id}">Full details</a></div>
          ${timeline(order)}
        </div>
        <div class="account-card">
          <div class="account-card-head"><h2 class="account-card-title">In this order</h2><span class="small muted">${order.items.reduce((s, i) => s + i.qty, 0)} items</span></div>
          ${items(order)}
        </div>
      </div>`;
    });
  }

  function initOrderDetails(A) {
    const host = document.getElementById('order-app');
    if (!host) return;
    const orderId = A.params().get('order') || '';
    const success = A.params().get('success') === '1';
    const order = A.orders.find(orderId);
    const prerendered = document.querySelector('main').dataset.prerendered === 'true';

    if (!order) {
      if (!prerendered || orderId) host.innerHTML = `<div class="container section">
        <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${A.icon('chevron-right')}<a href="account.html">Account</a>${A.icon('chevron-right')}<span aria-current="page">Order</span></nav>
        ${A.emptyState({ icon: 'package', title: 'That order is not here.', text: 'Check your order number, or look it up with the email you used at checkout.', actions: '<a class="btn btn--primary" href="order-tracking.html">Track an order</a><a class="btn btn--outline" href="account.html">Your account</a>' })}
      </div>`;
      return;
    }

    host.innerHTML = `<div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${A.icon('chevron-right')}<a href="account.html">Account</a>${A.icon('chevron-right')}<span aria-current="page">${order.id}</span></nav>
      ${success ? `<div class="order-confirm">
        <div class="order-confirm-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4.5 4.5L19 7"/></svg></div>
        <span class="eyebrow">Order placed</span>
        <h1 class="order-confirm-title">Thank you. It is in good hands.</h1>
        <p class="order-confirm-text">A confirmation is on its way to ${A.escape(order.email)}. We will send tracking as soon as it leaves the studio.</p>
        <div class="order-confirm-meta">
          <div><span>Order</span><strong>${order.id}</strong></div>
          <div><span>Total</span><strong>${A.money(order.total)}</strong></div>
          <div><span>Delivery</span><strong>3–5 business days</strong></div>
        </div>
        <div class="order-confirm-actions"><a class="btn btn--primary" href="shop.html">Keep looking</a><a class="btn btn--outline" href="account.html">View account</a></div>
      </div>
      <hr class="divider divider--spaced">` : ''}
      <div class="order-head">
        <div><span class="eyebrow">Order details</span><h1 class="order-head-id">${order.id}</h1><p class="order-head-meta">Placed ${A.formatDate(order.date)} · ${order.items.reduce((s, i) => s + i.qty, 0)} items · <span class="status ${statusClass(order.status)}">${order.status}</span></p></div>
        <div class="order-head-actions">
          <button class="btn btn--outline btn--sm" type="button" data-invoice="${order.id}">${A.icon('package', 'icon--sm')} Invoice</button>
          <button class="btn btn--outline btn--sm" type="button" data-order-reorder="${order.id}">${A.icon('refresh', 'icon--sm')} Buy again</button>
          <a class="btn btn--primary btn--sm" href="order-tracking.html?order=${order.id}">Track order</a>
        </div>
      </div>
      <div class="order-detail">
        <div class="order-detail-main">
          ${items(order)}
          ${totals(order)}
          <div class="account-card" style="margin-top:24px">
            <div class="account-card-head"><h2 class="account-card-title">Progress</h2>${order.tracking ? `<span class="small muted">${order.carrier || 'UPS'} · ${A.escape(order.tracking)}</span>` : ''}</div>
            ${timeline(order)}
          </div>
        </div>
        <aside class="order-detail-aside">
          <div class="order-info-card"><p class="order-info-card-title">Shipping address</p><p class="order-info-card-value">${address(order.address)}</p></div>
          <div class="order-info-card"><p class="order-info-card-title">Payment</p><p class="order-info-card-value">${A.escape(order.payment ? order.payment.method : 'Card')}</p></div>
          <div class="order-info-card"><p class="order-info-card-title">Need help?</p><p class="order-info-card-value small muted">Questions about this order? We are a small team and answer quickly.</p><div class="row gap-2" style="margin-top:10px"><a class="btn btn--outline btn--sm" href="contact.html">Contact</a><a class="btn btn--ghost btn--sm" href="returns.html">Return</a></div></div>
        </aside>
      </div>
    </div>`;

    host.addEventListener('click', (e) => {
      const invoice = e.target.closest('[data-invoice]');
      if (invoice) { downloadInvoice(order); return; }
      const reorder = e.target.closest('[data-order-reorder]');
      if (reorder) {
        order.items.forEach((it) => A.cart.add(it.productId, { qty: it.qty, color: it.color, size: it.size }));
      }
    });
  }

  function downloadInvoice(order) {
    const rows = order.items.map((it) => {
      const p = A.product(it.productId);
      return `<tr><td>${p ? p.name : it.productId}${it.color ? ' · ' + it.color : ''}${it.size ? ' · ' + it.size : ''}</td><td>${it.qty}</td><td>${A.money(p ? p.price * it.qty : 0)}</td></tr>`;
    }).join('');
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>Aurelle invoice ${order.id}</title><style>body{font-family:Georgia,serif;color:#1b1712;max-width:720px;margin:40px auto;padding:0 24px}h1{font-weight:400}table{width:100%;border-collapse:collapse;margin:24px 0}th,td{text-align:left;padding:10px;border-bottom:1px solid #e2d9cb;font-size:14px}th{font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:#837867}.meta{display:flex;justify-content:space-between;gap:20px;font-size:13px;color:#4c4439}.total{text-align:right;font-size:18px;margin-top:16px}small{color:#837867}</style></head><body>
      <h1>Aurelle<span style="color:#b2502c">.</span></h1><small>Considered objects · Copenhagen · aurelle.com</small>
      <hr style="border:0;border-top:1px solid #e2d9cb;margin:24px 0">
      <div class="meta"><div><strong>Invoice</strong><br>${order.id}<br>${order.date}</div><div><strong>Billed to</strong><br>${A.escape(order.address ? order.address.name : '')}<br>${A.escape(order.email || '')}</div><div><strong>Ship to</strong><br>${order.address ? A.escape(order.address.line1) + '<br>' + A.escape(order.address.city) + ', ' + A.escape(order.address.region) + ' ' + A.escape(order.address.postal) : ''}</div></div>
      <table><thead><tr><th>Item</th><th>Qty</th><th>Amount</th></tr></thead><tbody>${rows}</tbody></table>
      <div style="text-align:right;font-size:13px">Subtotal: ${A.money(order.subtotal)}<br>Shipping: ${A.money(order.shipping)}<br>Tax: ${A.money(order.tax || 0)}<br>${order.discount ? 'Discount: -' + A.money(order.discount) + '<br>' : ''}<span class="total">Total: ${A.money(order.total)}</span></div>
      <p style="margin-top:36px;font-size:11px;color:#837867">Thank you for choosing Aurelle. Returns accepted within 30 days. This document is a demonstration invoice.</p>
      </body></html>`;
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Aurelle-' + order.id + '.html';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    A.toast('Invoice downloaded');
  }
})();
