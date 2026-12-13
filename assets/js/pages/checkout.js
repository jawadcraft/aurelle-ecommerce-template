/* ==========================================================================
   Multi-step checkout
   ========================================================================== */

(function () {
  'use strict';

  if (window.A && window.A.ready) setTimeout(init, 0); else document.addEventListener('aurelle:ready', init, { once: true });

  function init() {
    const host = document.getElementById('checkout-app');
    if (!host || !window.A) return;
    const A = window.A;
    const prerendered = document.querySelector('main').dataset.prerendered === 'true';

    if (!A.cart.lines().length) {
      if (!prerendered) host.innerHTML = `<div class="container section">
        <div class="page-hero">
          <span class="eyebrow">Secure checkout</span>
          <h1 class="page-hero-title">Nothing in <em>the bag.</em></h1>
        </div>
        ${A.emptyState({ icon: 'bag', title: 'There is nothing to check out.', text: 'Add an object or two to your bag and we will meet you back here.', actions: '<a class="btn btn--primary" href="shop.html">Explore the shop</a><a class="btn btn--outline" href="wishlist.html">View wishlist</a>' })}
      </div>`;
      return;
    }

    const user = A.user.get();
    const name = user ? user.name.split(' ') : ['', ''];
    const state = {
      step: 1,
      shipping: null,
      billing: null,
      billingSame: true,
      method: 'standard',
      giftNote: '',
      payment: 'card',
      card: null
    };

    const shippingCost = (method) => {
      if (method === 'express') return 24;
      if (method === 'overnight') return 38;
      return A.cart.subtotal() >= A.FREE_SHIPPING ? 0 : 12;
    };
    const eta = (days) => {
      const d = new Date();
      d.setDate(d.getDate() + days);
      return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    };

    const totals = () => A.totals({ shippingPrice: shippingCost(state.method) });
    const lines = A.cart.lines();

    host.innerHTML = `
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${A.icon('chevron-right')}<a href="cart.html">Bag</a>${A.icon('chevron-right')}<span aria-current="page">Checkout</span></nav>
        <div class="page-hero page-hero--left" style="padding-bottom:20px">
          <span class="eyebrow">Secure checkout</span>
          <h1 class="page-hero-title">Almost <em>yours.</em></h1>
        </div>
        <div class="checkout">
          <div class="checkout-main">
            <div class="checkout-steps" aria-label="Checkout progress">
              ${['Information', 'Delivery', 'Payment', 'Review'].map((label, i) => `
                <div class="checkout-step-indicator ${i === 0 ? 'is-active' : ''}" data-indicator="${i + 1}">
                  <span class="checkout-step-indicator-num">${i + 1}</span><span class="checkout-step-indicator-label">${label}</span>
                </div>${i < 3 ? '<span class="checkout-step-indicator-line"></span>' : ''}`).join('')}
            </div>

            <section class="checkout-step is-active" data-step="1" aria-labelledby="step-1-title">
              <div class="checkout-step-head">
                <div class="checkout-step-head-left"><span class="checkout-step-num">1</span><h2 class="checkout-step-title" id="step-1-title">Contact &amp; shipping</h2></div>
                <button class="checkout-step-edit" type="button" data-edit-step="1">Edit</button>
              </div>
              <div class="checkout-step-body">
                <form data-step-form="1" novalidate>
                  <div class="form-grid">
                    <div class="field span-2"><label class="field-label" for="co-email">Email</label><input class="input" id="co-email" name="email" type="email" autocomplete="email" value="${user ? A.escape(user.email || '') : ''}" placeholder="you@example.com"><p class="field-error">Enter a valid email address.</p></div>
                    <div class="field"><label class="field-label" for="co-first">First name</label><input class="input" id="co-first" name="firstName" autocomplete="given-name" value="${A.escape(name[0] || '')}" placeholder="First name"><p class="field-error">First name is required.</p></div>
                    <div class="field"><label class="field-label" for="co-last">Last name</label><input class="input" id="co-last" name="lastName" autocomplete="family-name" value="${A.escape(name.slice(1).join(' ') || '')}" placeholder="Last name"><p class="field-error">Last name is required.</p></div>
                    <div class="field span-2"><label class="field-label" for="co-address1">Address</label><input class="input" id="co-address1" name="address1" autocomplete="address-line1" placeholder="Street address"><p class="field-error">Address is required.</p></div>
                    <div class="field span-2"><label class="field-label" for="co-address2">Apartment, suite, etc. <span class="muted">(optional)</span></label><input class="input" id="co-address2" name="address2" autocomplete="address-line2" placeholder="Apartment, suite, etc. (optional)"></div>
                    <div class="field"><label class="field-label" for="co-city">City</label><input class="input" id="co-city" name="city" autocomplete="address-level2" placeholder="City"><p class="field-error">City is required.</p></div>
                    <div class="field"><label class="field-label" for="co-state">State / region</label><input class="input" id="co-state" name="state" autocomplete="address-level1" placeholder="State / region"><p class="field-error">State or region is required.</p></div>
                    <div class="field"><label class="field-label" for="co-zip">Postal code</label><input class="input" id="co-zip" name="zip" autocomplete="postal-code" inputmode="numeric" placeholder="ZIP / postal code"><p class="field-error">Enter a valid postal code.</p></div>
                    <div class="field"><label class="field-label" for="co-country">Country</label><select class="select" id="co-country" name="country" autocomplete="country-name"><option>Pakistan</option><option>United States</option><option>Canada</option><option>United Kingdom</option><option>Denmark</option><option>Germany</option><option>France</option><option>Japan</option><option>Australia</option></select></div>
                    <div class="field span-2"><label class="field-label" for="co-phone">Phone <span class="muted">(optional, for delivery updates)</span></label><input class="input" id="co-phone" name="phone" type="tel" autocomplete="tel" placeholder="+92 307 6987496"></div>
                  </div>
                  <label class="check" style="margin-top:16px"><input type="checkbox" checked data-billing-same><span class="check-box">${A.icon('check')}</span> Billing address is the same as shipping</label>
                  <div class="hide" data-billing-fields style="margin-top:18px">
                    <h3 class="form-section-title" style="margin-bottom:12px">Billing address</h3>
                    <div class="form-grid">
                      <div class="field span-2"><label class="field-label" for="bill-address1">Address</label><input class="input" id="bill-address1" name="billingAddress1" placeholder="Billing street address"><p class="field-error">Billing address is required.</p></div>
                      <div class="field"><label class="field-label" for="bill-city">City</label><input class="input" id="bill-city" name="billingCity" placeholder="Billing city"><p class="field-error">City is required.</p></div>
                      <div class="field"><label class="field-label" for="bill-zip">Postal code</label><input class="input" id="bill-zip" name="billingZip" placeholder="Billing postal code"><p class="field-error">Postal code is required.</p></div>
                    </div>
                  </div>
                  <div class="checkout-actions">
                    <a class="checkout-back" href="cart.html">${A.icon('arrow-left', 'icon--sm')} Back to bag</a>
                    <button class="btn btn--primary" type="submit">Continue to delivery ${A.icon('arrow-right', 'icon--sm')}</button>
                  </div>
                </form>
              </div>
            </section>

            <section class="checkout-step" data-step="2" aria-labelledby="step-2-title">
              <div class="checkout-step-head">
                <div class="checkout-step-head-left"><span class="checkout-step-num">2</span><h2 class="checkout-step-title" id="step-2-title">Delivery method</h2></div>
                <button class="checkout-step-edit" type="button" data-edit-step="2">Edit</button>
              </div>
              <div class="checkout-step-body">
                <p class="checkout-step-done-text"></p>
                <form data-step-form="2" novalidate>
                  <div class="form-section">
                    <label class="ship-option"><input type="radio" name="shipping-method" value="standard" checked><span><span class="ship-option-title">Standard delivery</span><span class="ship-option-meta">3–5 business days · Arrives ${eta(5)}</span></span><span class="ship-option-price">${A.cart.subtotal() >= A.FREE_SHIPPING ? 'Complimentary' : A.money(12)}</span></label>
                    <label class="ship-option"><input type="radio" name="shipping-method" value="express"><span><span class="ship-option-title">Express delivery</span><span class="ship-option-meta">1–2 business days · Arrives ${eta(2)}</span></span><span class="ship-option-price">${A.money(24)}</span></label>
                    <label class="ship-option"><input type="radio" name="shipping-method" value="overnight"><span><span class="ship-option-title">Next business day</span><span class="ship-option-meta">Order before 2pm · Arrives ${eta(1)}</span></span><span class="ship-option-price">${A.money(38)}</span></label>
                  </div>
                  <div class="field" style="margin-top:18px"><label class="field-label" for="gift-note">Gift note <span class="muted">(optional)</span></label><textarea class="textarea" id="gift-note" name="giftNote" placeholder="We will hand-write this on a card and include it with your order." style="min-height:100px"></textarea></div>
                  <label class="check" style="margin-top:14px"><input type="checkbox" name="giftWrap"><span class="check-box">${A.icon('check')}</span> Add complimentary gift wrapping</label>
                  <div class="checkout-actions">
                    <button class="checkout-back" type="button" data-back-step="1">${A.icon('arrow-left', 'icon--sm')} Back to information</button>
                    <button class="btn btn--primary" type="submit">Continue to payment ${A.icon('arrow-right', 'icon--sm')}</button>
                  </div>
                </form>
              </div>
            </section>

            <section class="checkout-step" data-step="3" aria-labelledby="step-3-title">
              <div class="checkout-step-head">
                <div class="checkout-step-head-left"><span class="checkout-step-num">3</span><h2 class="checkout-step-title" id="step-3-title">Payment</h2></div>
                <button class="checkout-step-edit" type="button" data-edit-step="3">Edit</button>
              </div>
              <div class="checkout-step-body">
                <p class="checkout-step-done-text"></p>
                <form data-step-form="3" novalidate>
                  <div class="payment-methods">
                    <label class="radio-card"><input type="radio" name="payment-method" value="card" checked><span class="radio-card-dot"></span><span><span class="ship-option-title">Credit or debit card</span><span class="ship-option-meta">Visa, Mastercard, American Express</span></span><span class="payment-mark" style="margin-left:auto">CARD</span></label>
                    <label class="radio-card"><input type="radio" name="payment-method" value="paypal"><span class="radio-card-dot"></span><span><span class="ship-option-title">Easypaisa</span><span class="ship-option-meta">You will confirm in a secure window</span></span><span class="payment-mark" style="margin-left:auto">EASYPAISA</span></label>
                    <label class="radio-card"><input type="radio" name="payment-method" value="apple"><span class="radio-card-dot"></span><span><span class="ship-option-title">Cash on delivery</span><span class="ship-option-meta">Fast, private checkout</span></span><span class="payment-mark" style="margin-left:auto">COD</span></label>
                  </div>

                  <div class="payment-panel is-active" data-payment-panel="card">
                    <div class="card-preview" aria-hidden="true" style="margin:20px 0">
                      <div class="card-preview-top"><span class="card-preview-chip"></span><span class="card-preview-brand">Aurelle</span></div>
                      <div class="card-preview-num" data-card-preview-num>&bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull;</div>
                      <div class="card-preview-foot"><span>Cardholder<strong data-card-preview-name>Your name</strong></span><span>Expires<strong data-card-preview-exp>MM/YY</strong></span></div>
                    </div>
                    <div class="form-grid">
                      <div class="field span-2"><label class="field-label" for="card-number">Card number</label><input class="input" id="card-number" name="cardNumber" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" maxlength="19"><p class="field-error">Enter a valid card number.</p></div>
                      <div class="field span-2"><label class="field-label" for="card-name">Name on card</label><input class="input" id="card-name" name="cardName" autocomplete="cc-name" placeholder="Name as printed on card"><p class="field-error">Name on card is required.</p></div>
                      <div class="field"><label class="field-label" for="card-exp">Expiry</label><input class="input" id="card-exp" name="cardExpiry" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY" maxlength="5"><p class="field-error">Enter a valid future expiry date.</p></div>
                      <div class="field"><label class="field-label" for="card-cvc">CVC</label><input class="input" id="card-cvc" name="cardCvc" inputmode="numeric" autocomplete="cc-csc" placeholder="123" maxlength="4"><p class="field-error">Enter the 3–4 digit security code.</p></div>
                    </div>
                    <div class="notice" style="margin-top:14px">${A.icon('lock')} This is a front-end demonstration. No card details are sent anywhere or stored.</div>
                  </div>
                  <div class="payment-panel" data-payment-panel="paypal"><div class="notice" style="margin-top:18px">${A.icon('info')} After reviewing your order you will be shown a Easypaisa confirmation step. No real payment is taken.</div></div>
                  <div class="payment-panel" data-payment-panel="apple"><div class="notice" style="margin-top:18px">${A.icon('info')} Cash on delivery will be confirmed after review. No real payment is taken.</div></div>

                  <div class="checkout-actions">
                    <button class="checkout-back" type="button" data-back-step="2">${A.icon('arrow-left', 'icon--sm')} Back to delivery</button>
                    <button class="btn btn--primary" type="submit">Review order ${A.icon('arrow-right', 'icon--sm')}</button>
                  </div>
                </form>
              </div>
            </section>

            <section class="checkout-step" data-step="4" aria-labelledby="step-4-title">
              <div class="checkout-step-head">
                <div class="checkout-step-head-left"><span class="checkout-step-num">4</span><h2 class="checkout-step-title" id="step-4-title">Review &amp; place order</h2></div>
              </div>
              <div class="checkout-step-body">
                <div data-review-blocks></div>
                <label class="check" style="margin:18px 0"><input type="checkbox" data-terms><span class="check-box">${A.icon('check')}</span> I agree to the <a href="terms.html">Terms of Service</a> and <a href="privacy.html">Privacy Policy</a>.</label>
                <button class="btn btn--primary btn--lg btn--block" type="button" data-place-order>Place order</button>
                <p class="tiny muted" style="text-align:center;margin-top:10px">${A.icon('lock', 'icon--sm')} Encrypted and secure · 30-day returns</p>
              </div>
            </section>
          </div>

          <aside class="checkout-summary" aria-label="Order summary">
            <div class="family-head" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><h2 class="summary-title" style="margin:0">In your bag</h2><a class="small underline-link" href="cart.html">Edit</a></div>
            <div class="checkout-summary-list">
              ${lines.map((l) => `<div class="checkout-item">
                <div class="checkout-item-media"><img src="${A.productArt(l.product, Math.max(0, l.product.colors.findIndex((c) => c.name === l.color)), 0)}" alt="${A.escape(l.product.name)}"><span class="checkout-item-qty">${l.qty}</span></div>
                <div><p class="checkout-item-name">${A.escape(l.product.name)}</p><p class="checkout-item-variant">${A.escape(l.color)}${l.size ? ' · ' + A.escape(l.size) : ''}</p></div>
                <span class="checkout-item-price">${A.money(l.total)}</span>
              </div>`).join('')}
            </div>
            <div data-summary-totals></div>
            <div class="coupon" style="border-top:1px solid var(--line)">
              ${A.coupon.get() ? `<div class="coupon-applied"><span>${A.icon('check', 'icon--sm')} ${A.coupon.get().code}</span><button type="button" data-checkout-coupon-clear>${A.icon('close', 'icon--sm')}</button></div>` : `<form class="coupon-row" data-checkout-coupon novalidate><input class="input" name="coupon" placeholder="Discount code" aria-label="Discount code"><button class="btn btn--outline btn--sm" type="submit">Apply</button></form>`}
            </div>
            <div class="trust-row"><span>${A.icon('truck')} Carbon neutral</span><span>${A.icon('rotate-ccw')} 30-day returns</span><span>${A.icon('shield')} Secure</span></div>
          </aside>
        </div>
      </div>`;

    const updateTotals = () => {
      const t = totals();
      const box = A.$('[data-summary-totals]', host);
      if (box) box.innerHTML = `
        <div class="summary-row"><span>Subtotal</span><span>${A.money(t.subtotal)}</span></div>
        ${t.coupon ? `<div class="summary-row summary-row--discount"><span>${t.coupon.code}</span><span>&minus;${A.money(t.discount)}</span></div>` : ''}
        <div class="summary-row"><span>Shipping</span><span>${t.shipping === 0 ? 'Complimentary' : A.money(t.shipping)}</span></div>
        <div class="summary-row"><span>Tax</span><span>${A.money(t.tax)}</span></div>
        <div class="summary-row summary-row--total"><span>Total</span><span>${A.money(t.total)}</span></div>`;
      const place = A.$('[data-place-order]', host);
      if (place) place.innerHTML = `Place order · ${A.money(t.total)} ${A.icon('arrow-right', 'icon--sm')}`;
    };

    const goTo = (n) => {
      state.step = Math.max(1, Math.min(4, n));
      A.$$('[data-step]', host).forEach((el) => {
        const step = Number(el.dataset.step);
        el.classList.toggle('is-active', step === state.step);
        el.classList.toggle('is-done', step < state.step);
      });
      A.$$('[data-indicator]', host).forEach((el) => {
        const step = Number(el.dataset.indicator);
        el.classList.toggle('is-active', step === state.step);
        el.classList.toggle('is-done', step < state.step);
      });
      if (state.step === 4) renderReview();
      updateTotals();
      const main = A.$('.checkout-main', host);
      if (main) window.scrollTo({ top: main.getBoundingClientRect().top + window.scrollY - 110, behavior: 'smooth' });
    };

    const setField = (input, ok, message) => {
      if (!input) return ok;
      const field = input.closest('.field');
      if (!field) return ok;
      field.classList.toggle('is-invalid', !ok);
      field.classList.toggle('is-valid', ok && input.value.trim() !== '');
      const error = field.querySelector('.field-error');
      if (error && message) error.textContent = message;
      return ok;
    };

    const validateShipping = () => {
      const form = A.$('[data-step-form="1"]', host);
      const get = (n) => form.querySelector(`[name="${n}"]`);
      const checks = [
        [get('email'), A.isEmail(get('email').value), 'Enter a valid email address.'],
        [get('firstName'), get('firstName').value.trim().length > 0, 'First name is required.'],
        [get('lastName'), get('lastName').value.trim().length > 0, 'Last name is required.'],
        [get('address1'), get('address1').value.trim().length > 2, 'Address is required.'],
        [get('city'), get('city').value.trim().length > 0, 'City is required.'],
        [get('state'), get('state').value.trim().length > 0, 'State or region is required.'],
        [get('zip'), /^[A-Za-z0-9][A-Za-z0-9 -]{2,9}$/.test(get('zip').value.trim()), 'Enter a valid postal code.']
      ];
      if (!A.$('[data-billing-same]', host).checked) {
        checks.push([get('billingAddress1'), get('billingAddress1').value.trim().length > 2, 'Billing address is required.']);
        checks.push([get('billingCity'), get('billingCity').value.trim().length > 0, 'City is required.']);
        checks.push([get('billingZip'), get('billingZip').value.trim().length > 0, 'Postal code is required.']);
      }
      let valid = true;
      let firstInvalid = null;
      checks.forEach(([input, ok, message]) => { if (!setField(input, ok, message)) { valid = false; if (!firstInvalid) firstInvalid = input; } });
      if (firstInvalid) firstInvalid.focus();
      return valid;
    };

    const readShipping = () => {
      const form = A.$('[data-step-form="1"]', host);
      const val = (n) => { const el = form.querySelector(`[name="${n}"]`); return el ? el.value.trim() : ''; };
      state.billingSame = A.$('[data-billing-same]', host).checked;
      state.shipping = {
        name: val('firstName') + ' ' + val('lastName'),
        email: val('email'),
        line1: val('address1'), line2: val('address2'), city: val('city'), region: val('state'), postal: val('zip'), country: val('country'), phone: val('phone')
      };
      state.billing = state.billingSame ? Object.assign({}, state.shipping) : { name: val('firstName') + ' ' + val('lastName'), line1: val('billingAddress1'), city: val('billingCity'), postal: val('billingZip'), country: val('country') };
    };

    const validatePayment = () => {
      if (state.payment !== 'card') return true;
      const form = A.$('[data-step-form="3"]', host);
      const get = (n) => form.querySelector(`[name="${n}"]`);
      const digits = get('cardNumber').value.replace(/\D/g, '');
      const expiry = get('cardExpiry').value;
      const match = expiry.match(/^(\d{2})\/(\d{2})$/);
      let expiryOk = false;
      if (match) {
        const month = Number(match[1]);
        const year = 2000 + Number(match[2]);
        const now = new Date();
        expiryOk = month >= 1 && month <= 12 && (year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1));
      }
      const checks = [
        [get('cardNumber'), digits.length >= 15 && digits.length <= 16, 'Enter a valid card number.'],
        [get('cardName'), get('cardName').value.trim().length > 1, 'Name on card is required.'],
        [get('cardExpiry'), expiryOk, 'Enter a valid future expiry date.'],
        [get('cardCvc'), /^\d{3,4}$/.test(get('cardCvc').value), 'Enter the 3–4 digit security code.']
      ];
      let valid = true;
      let firstInvalid = null;
      checks.forEach(([input, ok, message]) => { if (!setField(input, ok, message)) { valid = false; if (!firstInvalid) firstInvalid = input; } });
      if (firstInvalid) firstInvalid.focus();
      return valid;
    };

    const readPayment = () => {
      const form = A.$('[data-step-form="3"]', host);
      const method = form.querySelector('[name="payment-method"]:checked').value;
      state.payment = method;
      if (method === 'card') {
        const digits = form.querySelector('[name="cardNumber"]').value.replace(/\D/g, '');
        state.card = { last4: digits.slice(-4), name: form.querySelector('[name="cardName"]').value.trim(), expiry: form.querySelector('[name="cardExpiry"]').value };
      }
    };

    const renderReview = () => {
      const box = A.$('[data-review-blocks]', host);
      if (!box || !state.shipping) return;
      const s = state.shipping;
      const shipLabel = state.method === 'express' ? 'Express delivery' : state.method === 'overnight' ? 'Next business day' : 'Standard delivery';
      const payLabel = state.payment === 'card' ? `Card ending ${state.card ? state.card.last4 : '""""'}` : state.payment === 'paypal' ? 'Easypaisa' : 'Cash on delivery';
      box.innerHTML = `
        <div class="review-block"><div class="review-block-head"><span>Contact & shipping</span><button type="button" data-edit-step="1">Edit</button></div><div class="review-block-value">${A.escape(s.email)}<br>${A.escape(s.name)}<br>${A.escape(s.line1)}${s.line2 ? ', ' + A.escape(s.line2) : ''}<br>${A.escape(s.city)}, ${A.escape(s.region)} ${A.escape(s.postal)} · ${A.escape(s.country)}</div></div>
        <div class="review-block"><div class="review-block-head"><span>Delivery</span><button type="button" data-edit-step="2">Edit</button></div><div class="review-block-value">${shipLabel}${state.giftNote ? '<br>Gift note: “' + A.escape(state.giftNote) + '' : ''}</div></div>
        <div class="review-block"><div class="review-block-head"><span>Payment</span><button type="button" data-edit-step="3">Edit</button></div><div class="review-block-value">${payLabel}</div></div>`;
    };

    const placeOrder = () => {
      if (!A.$('[data-terms]', host).checked) {
        A.toast('Please agree to the terms before placing your order', { type: 'error' });
        A.$('[data-terms]', host).focus();
        return;
      }
      const t = totals();
      const now = new Date();
      const orderId = 'AU-' + now.getFullYear() + '-' + String(Math.floor(10000 + Math.random() * 89999));
      const order = {
        id: orderId,
        date: now.toISOString().slice(0, 10),
        email: state.shipping.email,
        status: 'Processing',
        items: A.cart.raw().map((l) => ({ productId: l.id, qty: l.qty, color: l.color, size: l.size })),
        subtotal: t.subtotal, shipping: t.shipping, discount: t.discount, tax: t.tax, total: t.total,
        payment: { method: state.payment === 'card' ? `Visa ending ${state.card ? state.card.last4 : '""""'}` : state.payment === 'paypal' ? 'Easypaisa' : 'Cash on delivery' },
        tracking: '', carrier: 'UPS',
        address: state.shipping,
        billing: state.billing,
        timeline: [
          { title: 'Order placed', date: now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), done: true, current: true },
          { title: 'Processing', date: 'Within 1 business day', done: false },
          { title: 'Shipped', date: '2–3 business days', done: false },
          { title: 'Delivered', date: '3–5 business days', done: false }
        ]
      };
      A.orders.add(order);
      A.cart.clear();
      A.coupon.clear();
      window.location.href = 'order-details.html?order=' + encodeURIComponent(orderId) + '&success=1';
    };

    host.addEventListener('submit', (e) => {
      const form = e.target;
      if (!form.matches('[data-step-form]')) return;
      e.preventDefault();
      const step = Number(form.dataset.stepForm);
      if (step === 1) {
        if (!validateShipping()) return;
        readShipping();
        goTo(2);
      } else if (step === 2) {
        state.method = form.querySelector('[name="shipping-method"]:checked').value;
        state.giftNote = form.querySelector('[name="giftNote"]').value.trim();
        goTo(3);
      } else if (step === 3) {
        if (!validatePayment()) return;
        readPayment();
        goTo(4);
      }
    });

    host.addEventListener('click', (e) => {
      const back = e.target.closest('[data-back-step]');
      if (back) { goTo(Number(back.dataset.backStep)); return; }
      const edit = e.target.closest('[data-edit-step]');
      if (edit) { goTo(Number(edit.dataset.editStep)); return; }
      if (e.target.closest('[data-place-order]')) { placeOrder(); return; }
      if (e.target.closest('[data-checkout-coupon-clear]')) {
        A.coupon.clear();
        const wrap = e.target.closest('.coupon');
        if (wrap) wrap.innerHTML = `<form class="coupon-row" data-checkout-coupon novalidate><input class="input" name="coupon" placeholder="Discount code" aria-label="Discount code"><button class="btn btn--outline btn--sm" type="submit">Apply</button></form>`;
        updateTotals();
        A.toast('Discount removed', { type: 'info' });
        return;
      }
    });

    host.addEventListener('submit', (e) => {
      const form = e.target;
      if (form.matches('[data-checkout-coupon]')) {
        e.preventDefault();
        const result = A.coupon.apply(new FormData(form).get('coupon'));
        A.toast(result.message, { type: result.ok ? undefined : 'error' });
        if (result.ok) { form.closest('.coupon').innerHTML = `<div class="coupon-applied"><span>${A.icon('check', 'icon--sm')} ${A.coupon.get().code}</span><button type="button" data-checkout-coupon-clear>${A.icon('close', 'icon--sm')}</button></div>`; updateTotals(); }
      }
    });

    host.addEventListener('change', (e) => {
      if (e.target.matches('[name="shipping-method"]')) { state.method = e.target.value; updateTotals(); }
      if (e.target.matches('[name="payment-method"]')) {
        state.payment = e.target.value;
        A.$$('[data-payment-panel]', host).forEach((p) => p.classList.toggle('is-active', p.dataset.paymentPanel === state.payment));
      }
      if (e.target.matches('[data-billing-same]')) {
        A.$('[data-billing-fields]', host).classList.toggle('hide', e.target.checked);
      }
    });

    host.addEventListener('input', (e) => {
      const t = e.target;
      if (t.name === 'cardNumber') {
        const digits = t.value.replace(/\D/g, '').slice(0, 16);
        t.value = (digits.match(/.{1,4}/g) || []).join(' ');
        const preview = A.$('[data-card-preview-num]', host);
        if (preview) preview.textContent = (digits.padEnd(16, '"').match(/.{1,4}/g) || []).join(' ');
      }
      if (t.name === 'cardExpiry') {
        let v = t.value.replace(/\D/g, '').slice(0, 4);
        if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2);
        t.value = v;
        const preview = A.$('[data-card-preview-exp]', host);
        if (preview) preview.textContent = v || 'MM/YY';
      }
      if (t.name === 'cardName') {
        const preview = A.$('[data-card-preview-name]', host);
        if (preview) preview.textContent = t.value || 'Your name';
      }
      if (t.name === 'cardCvc') t.value = t.value.replace(/\D/g, '').slice(0, 4);
    });

    updateTotals();
  }
})();
