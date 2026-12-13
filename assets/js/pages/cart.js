/* ==========================================================================
   Cart page
   ========================================================================== */

(function () {
  'use strict';

  if (window.A && window.A.ready) setTimeout(init, 0); else document.addEventListener('aurelle:ready', init, { once: true });

  function init() {
    const host = document.getElementById('cart-app');
    if (!host || !window.A) return;
    const A = window.A;
    const D = A.data;
    let saved = A.storage.get('savedForLater', []);

    const recommendations = () => D.products.filter((p) => !A.cart.has(p.id) && p.tags.includes('bestseller')).slice(0, 4);

    const render = () => {
      const lines = A.cart.lines();
      const totals = A.totals();
      const coupon = A.coupon.get();
      host.innerHTML = `
        <div class="container">
          <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="./">Home</a>${A.icon('chevron-right')}<span aria-current="page">Bag</span></nav>
          <div class="page-hero page-hero--split page-hero--left" style="padding-bottom:24px">
            <div>
              <span class="eyebrow">Your selection</span>
              <h1 class="page-hero-title">The bag${lines.length ? ` <span class="muted" style="font-size:.5em">(${A.cart.count()})</span>` : ''}</h1>
            </div>
            <a class="text-btn" href="shop/">Continue shopping ${A.icon('arrow-right', 'icon--sm')}</a>
          </div>
          ${lines.length ? `
          <div class="cart-page">
            <div>
              <div class="cart-page-head"><h2 class="cart-page-head-title">${A.cart.count()} ${A.cart.count() === 1 ? 'object' : 'objects'}</h2><span class="cart-page-head-note">Prices in USD</span></div>
              ${lines.map((l) => `
                <div class="cart-line">
                  <a class="cart-line-media" href="product/?slug=${l.product.slug}"><img src="${A.productArt(l.product, Math.max(0, l.product.colors.findIndex((c) => c.name === l.color)), 0)}" alt="${A.escape(l.product.name)}"></a>
                  <div>
                    <p class="cart-line-name"><a href="product/?slug=${l.product.slug}">${A.escape(l.product.name)}</a></p>
                    <p class="cart-line-variant">${A.escape(l.color)}${l.size ? ' &middot; Size ' + A.escape(l.size) : ''}</p>
                    <p class="tiny muted" style="margin-top:4px">${l.product.stock > 0 ? 'In stock · ships within 1–2 business days' : 'Made to order · ships in 4–6 weeks'}</p>
                    <div class="cart-line-bottom">
                      ${A.qtyControl(l.key, l.qty, true)}
                      <span class="cart-line-price">${A.money(l.total)}</span>
                    </div>
                    <div class="cart-line-actions">
                      <button class="cart-line-link" type="button" data-save-later="${l.key}">Save for later</button>
                      <button class="cart-line-link" type="button" data-cart-remove="${l.key}">Remove</button>
                    </div>
                  </div>
                </div>`).join('')}
            </div>
            <aside class="summary" aria-label="Order summary">
              <h2 class="summary-title">Order summary</h2>
              <div class="freeship">
                <div class="freeship-text"><span>${totals.subtotal >= A.FREE_SHIPPING ? 'Complimentary shipping unlocked' : `You are <strong>${A.money(A.FREE_SHIPPING - totals.subtotal)}</strong> from complimentary shipping`}</span><span>${Math.min(100, Math.round((totals.subtotal / A.FREE_SHIPPING) * 100))}%</span></div>
                <div class="freeship-bar"><div class="freeship-fill" style="width:${Math.min(100, (totals.subtotal / A.FREE_SHIPPING) * 100)}%"></div></div>
              </div>
              <div class="summary-row"><span>Subtotal</span><span>${A.money(totals.subtotal)}</span></div>
              ${coupon ? `<div class="summary-row summary-row--discount"><span>${coupon.code}</span><span>&minus;${A.money(totals.discount)}</span></div>` : ''}
              <div class="summary-row"><span>Shipping</span><span>${totals.shipping === 0 ? 'Complimentary' : A.money(totals.shipping)}</span></div>
              <div class="summary-row"><span>Estimated tax</span><span>${A.money(totals.tax)}</span></div>
              <div class="summary-row summary-row--total"><span>Total</span><span>${A.money(totals.total)}</span></div>
              <p class="summary-note">Taxes and shipping are estimated. Final amounts are confirmed at checkout.</p>
              <a class="btn btn--primary btn--block" href="checkout/">Checkout ${A.icon('arrow-right', 'icon--sm')}</a>
              <div class="coupon">
                <span class="coupon-label">Discount code</span>
                ${coupon ? `<div class="coupon-applied"><span>${A.icon('check', 'icon--sm')} ${coupon.code} · ${coupon.label}</span><button type="button" data-coupon-clear aria-label="Remove discount">${A.icon('close', 'icon--sm')}</button></div>` : `
                <form class="coupon-row" data-coupon-form novalidate>
                  <input class="input" name="coupon" placeholder="Enter code" aria-label="Discount code" autocomplete="off">
                  <button class="btn btn--outline btn--sm" type="submit">Apply</button>
                </form>
                <p class="coupon-hint">Try <strong>AURELLE10</strong> for 10% off, or <strong>FREESHIP</strong> for complimentary delivery.</p>`}
              </div>
              <div class="summary-secure">${A.icon('lock', 'icon--sm')} Secure checkout · Encrypted payment</div>
              <div class="summary-payments"><span class="payment-mark">VISA</span><span class="payment-mark">MC</span><span class="payment-mark">AMEX</span><span class="payment-mark">APPLE PAY</span><span class="payment-mark">PAYPAL</span></div>
            </aside>
          </div>` : `
          <div style="margin-top:10px">
            ${A.emptyState({ icon: 'bag', title: 'Your bag is quiet.', text: 'Nothing here yet. The best place to start is the pieces people keep coming back to.', actions: '<a class="btn btn--primary" href="shop/">Explore the shop</a><a class="btn btn--outline" href="wishlist/">View your wishlist</a>' })}
          </div>`}

          ${saved.length ? `<section class="saved-later">
            <h2 class="saved-later-title">Saved for later <span class="muted small">(${saved.length})</span></h2>
            <div class="product-grid">
              ${saved.map((s) => {
                const p = A.product(s.id);
                if (!p) return '';
                return `<article class="product-card">
                  <div class="product-card-media">
                    <a class="product-card-link" href="product/?slug=${p.slug}" aria-label="View ${A.escape(p.name)}"></a>
                    <img class="product-card-img product-card-img--main" src="${A.productArt(p, 0, 0)}" alt="${A.escape(p.name)}" loading="lazy">
                  </div>
                  <div class="product-card-body">
                    <h3 class="product-card-name"><a href="product/?slug=${p.slug}">${A.escape(p.name)}</a></h3>
                    <div class="product-card-bottom"><div class="product-card-price">${A.money(p.price)}</div></div>
                    <div class="row gap-2" style="margin-top:8px">
                      <button class="btn btn--outline btn--sm" type="button" data-move-to-bag="${s.key}">Move to bag</button>
                      <button class="btn btn--ghost btn--sm" type="button" data-remove-saved="${s.key}">Remove</button>
                    </div>
                  </div>
                </article>`;
              }).join('')}
            </div>
          </section>` : ''}

          <section class="section section--tight">
            <div class="section-head"><div><span class="eyebrow">A little more</span><h2 class="section-head-title" style="font-size:var(--text-xl)">Complete the thought.</h2></div><a class="text-btn" href="shop/?tag=bestseller">All bestsellers ${A.icon('arrow-right', 'icon--sm')}</a></div>
            <div class="product-grid">${recommendations().map((p) => A.productCard(p)).join('')}</div>
          </section>
        </div>`;

      const couponForm = A.$('[data-coupon-form]', host);
      if (couponForm) couponForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const result = A.coupon.apply(new FormData(couponForm).get('coupon'));
        A.toast(result.message, { type: result.ok ? undefined : 'error' });
        if (result.ok) render();
      });
      const clearCoupon = A.$('[data-coupon-clear]', host);
      if (clearCoupon) clearCoupon.addEventListener('click', () => { A.coupon.clear(); A.toast('Discount removed', { type: 'info' }); render(); });
    };

    host.addEventListener('click', (e) => {
      const save = e.target.closest('[data-save-later]');
      if (save) {
        const key = save.dataset.saveLater;
        const line = A.cart.raw().find((l) => l.key === key);
        if (line) { saved.push(line); A.storage.set('savedForLater', saved); A.cart.remove(key); }
        return;
      }
      const move = e.target.closest('[data-move-to-bag]');
      if (move) {
        const key = move.dataset.moveToBag;
        const item = saved.find((s) => s.key === key);
        if (item) { A.cart.add(item.id, { color: item.color, size: item.size, qty: item.qty }); saved = saved.filter((s) => s.key !== key); A.storage.set('savedForLater', saved); render(); }
        return;
      }
      const removeSaved = e.target.closest('[data-remove-saved]');
      if (removeSaved) {
        saved = saved.filter((s) => s.key !== removeSaved.dataset.removeSaved);
        A.storage.set('savedForLater', saved);
        render();
      }
    });

    A.on('cart:change', render);
    const prerendered = document.querySelector('main').dataset.prerendered === 'true';
    if (!prerendered || A.cart.count() > 0 || saved.length) render();
  }
})();
