/* ==========================================================================
   Product detail page
   ========================================================================== */

(function () {
  'use strict';

  if (window.A && window.A.ready) setTimeout(init, 0); else document.addEventListener('aurelle:ready', init, { once: true });

  const reviewPool = [
    { name: 'Mara E.', rating: 5, title: 'Better in person', text: 'The photographs are lovely, but the object itself is quieter and more considered. The finish is beautiful and it arrived wrapped like something that mattered.' },
    { name: 'Theo N.', rating: 5, title: 'Worth the wait', text: 'I took my time deciding and I am glad I did. It has become the thing I reach for every day. Small details — the weight, the edges — are clearly someone’s job.' },
    { name: 'Ines D.', rating: 4, title: 'Beautiful, with one note', text: 'Genuinely well made and the colour is exactly as shown. It is a little smaller than I imagined, though that is probably my own fault for not reading the dimensions. Still keeping it.' },
    { name: 'Callum W.', rating: 5, title: 'A gift that landed', text: 'Bought this for my partner and immediately ordered a second for myself. The packaging was plastic-free and the handwritten note was a nice touch.' },
    { name: 'Sofia L.', rating: 4, title: 'Quietly excellent', text: 'No logos shouting, no unnecessary extras. Just a well-resolved object. Docking one star only because I wish there were more colours.' },
    { name: 'Jonas F.', rating: 5, title: 'Five years in', text: 'This is my second Aurelle purchase and the first has aged beautifully. Service was responsive when I asked about care. That is the whole thing, really.' }
  ];

  function sizeGuide(product) {
    if (product.subcategory === 'Footwear') {
      const usMen = ['5.5', '6.5', '7', '8', '8.5', '9.5', '10', '11'];
      const usWomen = ['7', '8', '8.5', '9.5', '10', '11', '11.5', '12.5'];
      const uk = ['5', '6', '6.5', '7.5', '8', '9', '9.5', '10.5'];
      const foot = ['24.1', '24.8', '25.4', '26.0', '26.7', '27.3', '28.0', '28.6'];
      return `<details class="size-guide"><summary>Size guide</summary><div class="size-guide-body"><div class="table-wrap"><table class="data-table"><thead><tr><th>EU</th><th>US men</th><th>US women</th><th>UK</th><th>Foot length</th></tr></thead><tbody>${product.sizes.map((s, i) => `<tr><td>${s}</td><td>${usMen[i] || '—'}</td><td>${usWomen[i] || '—'}</td><td>${uk[i] || '—'}</td><td>${foot[i] || '—'} cm</td></tr>`).join('')}</tbody></table></div><p class="tiny muted" style="margin-top:8px">Measure your foot from heel to longest toe. If you are between sizes, take the larger.</p></div></details>`;
    }
    if (product.subcategory === 'Jewelry') {
      const map = { S: ['24 mm', '4.8 g'], M: ['32 mm', '6.2 g'], L: ['40 mm', '7.6 g'] };
      return `<details class="size-guide"><summary>Size guide</summary><div class="size-guide-body"><div class="table-wrap"><table class="data-table"><thead><tr><th>Size</th><th>Hoop diameter</th><th>Weight</th></tr></thead><tbody>${product.sizes.map((s) => `<tr><td>${s}</td><td>${(map[s] || ['—'])[0]}</td><td>${(map[s] || ['', ''])[1]}</td></tr>`).join('')}</tbody></table></div><p class="tiny muted" style="margin-top:8px">Hoop earrings should sit just below the earlobe. If you are between sizes, choose the smaller.</p></div></details>`;
    }
    return '';
  }

  function init() {
    const host = document.getElementById('product-app');
    if (!host || !window.A) return;
    const A = window.A;
    const D = A.data;
    const P = A.params();
    const product = A.product(P.get('slug')) || D.products[0];
    const prerendered = document.querySelector('main').dataset.prerendered === 'true';
    const canUsePrerender = prerendered && product.id === D.products[0].id;
    const cat = A.category(product.category);
    const related = D.products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
    const fillRelated = D.products.filter((p) => p.id !== product.id && !related.includes(p)).slice(0, 4 - related.length);
    const recommendations = related.concat(fillRelated);
    const recentBefore = A.recent.items().filter((p) => p.id !== product.id).slice(0, 4);

    const state = {
      color: 0,
      size: product.sizes.length ? product.sizes.find((s) => !(product.oosSizes || []).includes(s)) || '' : '',
      qty: 1,
      scene: 0
    };

    const reviewStoreKey = 'reviews.' + product.id;
    const helpfulStore = A.storage.get('reviewsHelpful', {});
    let customReviews = A.storage.get(reviewStoreKey, []);
    let reviewFilter = 'all';
    let reviewLimit = 3;

    const colorObj = () => product.colors[state.color];
    const priceNow = () => product.price + (colorObj().priceDelta || 0);
    const priceCompare = () => product.compareAt ? product.compareAt + (colorObj().priceDelta || 0) : null;

    if (!canUsePrerender) {
    host.innerHTML = `
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="index.html">Home</a>${A.icon('chevron-right')}
          <a href="category.html?category=${cat.id}">${cat.name}</a>${A.icon('chevron-right')}
          <a href="shop.html?category=${cat.id}&sub=${encodeURIComponent(product.subcategory)}">${product.subcategory}</a>${A.icon('chevron-right')}
          <span aria-current="page">${product.name}</span>
        </nav>

        <div class="pdp">
          <div class="pdp-gallery">
            <div class="pdp-thumbs" role="tablist" aria-label="Product images">
              ${[0, 1, 2].map((i) => `<button class="pdp-thumb ${i === 0 ? 'is-active' : ''}" type="button" data-scene="${i}" role="tab" aria-selected="${i === 0}" aria-label="Image ${i + 1}"><img src="${A.productArt(product, 0, i)}" alt=""></button>`).join('')}
            </div>
            <div class="pdp-media" data-zoom>
              <div class="pdp-media-badges">${product.badge ? `<span class="badge ${product.compareAt ? 'badge--sale' : 'badge--new'}">${product.badge}</span>` : ''}<span class="badge badge--soft">${product.stock < 10 ? 'Low stock' : 'In stock'}</span></div>
              <img src="${A.productArt(product, 0, 0)}" alt="${A.escape(product.name)}" data-pdp-image width="800" height="1000">
              <span class="pdp-media-hint">${A.icon('search', 'icon--sm')} Hover to zoom</span>
            </div>
          </div>

          <div class="pdp-info">
            <span class="pdp-info-cat">${cat.name} &middot; ${product.subcategory}</span>
            <h1 class="pdp-title">${product.name}</h1>
            <div class="pdp-rating">
              ${A.stars(product.rating)}
              <a href="#reviews" class="underline-link">${product.rating} &middot; <span data-review-count>${product.reviewCount + customReviews.length}</span> reviews</a>
            </div>
            <div class="pdp-price">
              <span data-pdp-price>${A.money(priceNow())}</span>
              ${product.compareAt ? `<s data-pdp-compare>${A.money(priceCompare())}</s><span class="pdp-price-save" data-pdp-save>Save ${A.money(priceCompare() - priceNow())}</span>` : ''}
            </div>
            <p class="pdp-desc">${product.description}</p>

            <div class="pdp-option">
              <div class="pdp-option-head"><span class="pdp-option-label">Colour</span><span class="pdp-option-value" data-color-label>${colorObj().name}</span></div>
              <div class="swatches" data-color-swatches>
                ${product.colors.map((c, i) => `<button class="swatch ${i === 0 ? 'is-active' : ''}" type="button" style="background:${c.hex}" data-color-index="${i}" aria-label="${c.name}" aria-pressed="${i === 0}"></button>`).join('')}
              </div>
            </div>

            ${product.sizes.length ? `<div class="pdp-option">
              <div class="pdp-option-head"><span class="pdp-option-label">Size</span><span class="pdp-option-value">${product.oosSizes && product.oosSizes.length ? 'Some sizes sold out' : 'True to size'}</span></div>
              <div class="size-options">
                ${product.sizes.map((s) => `<button class="size-option ${s === state.size ? 'is-active' : ''} ${(product.oosSizes || []).includes(s) ? 'is-oos' : ''}" type="button" data-size-option="${s}" aria-pressed="${s === state.size}">${s}</button>`).join('')}
              </div>
              ${sizeGuide(product)}
            </div>` : ''}

            <div class="pdp-stock" data-stock><span class="dot"></span>${product.stock < 15 ? 'Only ' + product.stock + ' left in this colour' : 'In stock and ready to ship'}</div>

            <div class="pdp-buy">
              <div class="qty qty--lg">
                <button class="qty-btn" type="button" data-pdp-qty="-1" aria-label="Decrease quantity">${A.icon('minus', 'icon--sm')}</button>
                <span class="qty-value" data-pdp-qty-value>1</span>
                <button class="qty-btn" type="button" data-pdp-qty="1" aria-label="Increase quantity">${A.icon('plus', 'icon--sm')}</button>
              </div>
              <button class="btn btn--primary" type="button" data-pdp-add>${A.icon('bag', 'icon--sm')} Add to bag</button>
            </div>
            <button class="btn btn--outline btn--block" type="button" data-pdp-buy-now>Buy it now</button>

            <div class="pdp-buy-secondary">
              <button class="icon-btn" type="button" data-wishlist="${product.id}" aria-label="Save to wishlist" aria-pressed="${A.wishlist.has(product.id)}">${A.icon('heart')}</button>
              <button class="icon-btn" type="button" data-compare="${product.id}" aria-label="Add to comparison">${A.icon('compare')}</button>
              <button class="icon-btn" type="button" data-share aria-label="Share this product">${A.icon('share')}</button>
              <span class="small muted" style="margin-left:auto;display:flex;align-items:center;gap:6px">${A.icon('package', 'icon--sm')} Free delivery over Rs 41,700</span>
            </div>

            <div class="pdp-delivery">
              <div class="pdp-delivery-row">${A.icon('truck', 'icon--sm')} Complimentary shipping on orders over Rs 41,700</div>
              <div class="pdp-delivery-row">${A.icon('rotate-ccw', 'icon--sm')} 30-day returns, no questions</div>
              <div class="pdp-delivery-check">
                <input class="input" type="text" inputmode="numeric" maxlength="5" placeholder="ZIP code" data-zip aria-label="ZIP code for delivery estimate">
                <button class="btn btn--outline btn--sm" type="button" data-zip-check>Check</button>
              </div>
              <p class="pdp-delivery-result" data-zip-result>${A.icon('check-circle', 'icon--sm')} <span></span></p>
            </div>

            <div class="pdp-trust">
              <div class="pdp-trust-item">${A.icon('shield')}<span>Secure checkout</span></div>
              <div class="pdp-trust-item">${A.icon('refresh')}<span>Lifetime repairs</span></div>
              <div class="pdp-trust-item">${A.icon('leaf')}<span>Carbon neutral</span></div>
            </div>

            <div class="accordion pdp-accordion">
              <div class="accordion-item is-open">
                <button class="accordion-trigger" type="button" data-accordion-trigger aria-expanded="true">Details &amp; dimensions <span class="accordion-icon"></span></button>
                <div class="accordion-panel"><div><div class="accordion-content"><ul>${product.details.map((d) => `<li style="margin:4px 0 4px 16px;list-style:disc">${d}</li>`).join('')}</ul></div></div></div>
              </div>
              <div class="accordion-item">
                <button class="accordion-trigger" type="button" data-accordion-trigger aria-expanded="false">Materials &amp; care <span class="accordion-icon"></span></button>
                <div class="accordion-panel"><div><div class="accordion-content"><p>${product.materials}.</p><p>Wipe with a soft, dry cloth. Keep away from direct sunlight and heat. For leather, condition twice a year with a neutral balm.</p><p>${product.warranty} · SKU ${product.sku}</p></div></div></div>
              </div>
              <div class="accordion-item">
                <button class="accordion-trigger" type="button" data-accordion-trigger aria-expanded="false">Shipping &amp; returns <span class="accordion-icon"></span></button>
                <div class="accordion-panel"><div><div class="accordion-content"><p>In-stock orders placed before 2pm ship the same business day. Standard delivery is 3–5 business days; express is 1–2.</p><p>Thirty-day returns on unused items in original packaging. Made-to-order pieces are exchange only. <a class="underline-link" href="returns.html">Read the full policy</a>.</p></div></div></div>
              </div>
            </div>
          </div>
        </div>

        <section class="section" id="reviews" aria-labelledby="reviews-title">
          <div class="section-head">
            <div><span class="eyebrow">From the people</span><h2 class="section-head-title" id="reviews-title">Reviews &amp; notes.</h2></div>
            <button class="btn btn--outline btn--sm" type="button" data-open-review>${A.icon('plus', 'icon--sm')} Write a review</button>
          </div>
          <div data-reviews></div>
        </section>

        <section class="section" aria-labelledby="related-title">
          <div class="section-head">
            <div><span class="eyebrow">Pairs well with</span><h2 class="section-head-title" id="related-title">You may also <em class="serif italic">like.</em></h2></div>
            <a class="text-btn" href="category.html?category=${cat.id}">More ${cat.name.toLowerCase()} ${A.icon('arrow-right', 'icon--sm')}</a>
          </div>
          <div class="product-grid">${recommendations.map((p) => A.productCard(p)).join('')}</div>
        </section>

        ${recentBefore.length ? `<section class="section section--tight">
          <div class="section-head"><div><span class="eyebrow">Pick up where you left off</span><h2 class="section-head-title" style="font-size:var(--text-xl)">Recently viewed</h2></div></div>
          <div class="product-grid">${recentBefore.map((p) => A.productCard(p)).join('')}</div>
        </section>` : ''}
      </div>

      <div class="pdp-sticky" data-pdp-sticky>
        <div class="pdp-sticky-product">
          <img src="${A.productArt(product, 0, 0)}" alt="">
          <div><p class="pdp-sticky-name">${product.name}</p><p class="pdp-sticky-price" data-pdp-sticky-price>${A.money(priceNow())}</p></div>
        </div>
        <div class="pdp-sticky-actions">
          <button class="btn btn--primary" type="button" data-pdp-add>Add to bag</button>
        </div>
      </div>`;

    }

    /* --- Variant & gallery state ------------------------------------------ */
    const image = A.$('[data-pdp-image]', host);
    const media = A.$('[data-zoom]', host);
    const thumbs = A.$$('[data-scene]', host);

    const renderGallery = () => {
      if (image) image.src = A.productArt(product, state.color, state.scene);
      thumbs.forEach((t, i) => {
        t.innerHTML = `<img src="${A.productArt(product, state.color, i)}" alt="">`;
        t.classList.toggle('is-active', i === state.scene);
        t.setAttribute('aria-selected', String(i === state.scene));
      });
      const stickyImg = A.$('.pdp-sticky-product img', host);
      if (stickyImg) stickyImg.src = A.productArt(product, state.color, 0);
    };

    const update = () => {
      const c = colorObj();
      A.$$('[data-color-index]', host).forEach((b) => { b.classList.toggle('is-active', Number(b.dataset.colorIndex) === state.color); b.setAttribute('aria-pressed', String(Number(b.dataset.colorIndex) === state.color)); });
      A.$$('[data-size-option]', host).forEach((b) => { b.classList.toggle('is-active', b.dataset.sizeOption === state.size); b.setAttribute('aria-pressed', String(b.dataset.sizeOption === state.size)); });
      A.$$('[data-pdp-qty-value]', host).forEach((el) => { el.textContent = state.qty; });
      A.$$('[data-color-label]', host).forEach((el) => { el.textContent = c.name; });
      A.$$('[data-pdp-price]', host).forEach((el) => { el.textContent = A.money(priceNow()); });
      A.$$('[data-pdp-sticky-price]', host).forEach((el) => { el.textContent = A.money(priceNow()); });
      const compare = A.$('[data-pdp-compare]', host);
      if (compare) compare.textContent = A.money(priceCompare());
      const save = A.$('[data-pdp-save]', host);
      if (save) save.textContent = 'Save ' + A.money(priceCompare() - priceNow());
      renderGallery();
    };

    host.addEventListener('click', (e) => {
      const t = e.target;
      const scene = t.closest('[data-scene]');
      if (scene) { state.scene = Number(scene.dataset.scene); renderGallery(); return; }
      const color = t.closest('[data-color-index]');
      if (color) { state.color = Number(color.dataset.colorIndex); update(); return; }
      const size = t.closest('[data-size-option]');
      if (size) { state.size = size.dataset.sizeOption; update(); return; }
      const qty = t.closest('[data-pdp-qty]');
      if (qty) { state.qty = Math.min(10, Math.max(1, state.qty + Number(qty.dataset.pdpQty))); update(); return; }
      const add = t.closest('[data-pdp-add]');
      if (add) { A.cart.add(product.id, { color: colorObj().name, size: state.size, qty: state.qty }); return; }
      const buyNow = t.closest('[data-pdp-buy-now]');
      if (buyNow) { A.cart.add(product.id, { color: colorObj().name, size: state.size, qty: state.qty }); setTimeout(() => { window.location.href = 'checkout.html'; }, 250); return; }
      const zipBtn = t.closest('[data-zip-check]');
      if (zipBtn) {
        const input = A.$('[data-zip]', host);
        const result = A.$('[data-zip-result]', host);
        const val = input.value.trim();
        if (!/^\d{5}$/.test(val)) { A.toast('Enter a valid 5-digit ZIP code', { type: 'error' }); input.focus(); return; }
        const eta = new Date();
        eta.setDate(eta.getDate() + 4);
        const label = eta.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
        result.querySelector('span').textContent = `Arrives by ${label} to ${val}`;
        result.classList.add('is-visible');
        A.toast('Delivery estimate updated');
        return;
      }
      if (t.closest('[data-open-review]')) {
        const form = A.$('[data-review-form-wrap]', host);
        if (form) { form.classList.remove('hide'); form.scrollIntoView({ behavior: 'smooth', block: 'center' }); const field = form.querySelector('input'); if (field) field.focus({ preventScroll: true }); }
        return;
      }
      const filter = t.closest('[data-review-filter]');
      if (filter) { reviewFilter = filter.dataset.reviewFilter; reviewLimit = 3; renderReviews(); return; }
      const loadMore = t.closest('[data-load-reviews]');
      if (loadMore) { reviewLimit += 3; renderReviews(); return; }
      const helpful = t.closest('[data-helpful]');
      if (helpful) {
        const id = helpful.dataset.helpful;
        if (helpful.classList.contains('is-active')) return;
        helpful.classList.add('is-active');
        helpfulStore[id] = (helpfulStore[id] || Number(helpful.dataset.count)) + 1;
        A.storage.set('reviewsHelpful', helpfulStore);
        helpful.querySelector('span').textContent = helpfulStore[id];
        return;
      }
    });

    /* --- Reviews ----------------------------------------------------------- */
    const allReviews = () => {
      const generated = reviewPool.map((r, i) => Object.assign({}, r, {
        id: product.id + '-g' + i,
        date: '2026-0' + ((i % 6) + 3) + '-1' + (i + 1),
        verified: true,
        helpful: 2 + i,
        custom: false
      }));
      return customReviews.concat(generated);
    };

    const renderReviews = () => {
      const box = A.$('[data-reviews]', host);
      if (!box) return;
      const reviews = allReviews();
      const total = product.reviewCount + customReviews.length;
      const filtered = reviewFilter === 'all' ? reviews : reviews.filter((r) => String(Math.round(r.rating)) === reviewFilter);
      const visible = filtered.slice(0, reviewLimit);
      const dist = [
        { stars: 5, pct: 72 }, { stars: 4, pct: 19 }, { stars: 3, pct: 5 }, { stars: 2, pct: 3 }, { stars: 1, pct: 1 }
      ];
      box.innerHTML = `
        <div class="reviews">
          <div class="reviews-summary">
            <div class="reviews-score">
              <span class="reviews-score-num">${product.rating}</span>
              <div class="reviews-score-meta">${A.stars(product.rating, 'stars--lg')}<span>${total} verified reviews</span></div>
            </div>
            <div class="reviews-bars">
              ${dist.map((d) => `<div class="reviews-bar"><span>${d.stars} ★</span><span class="reviews-bar-track"><span class="reviews-bar-fill" style="width:${d.pct}%"></span></span><span>${d.pct}%</span></div>`).join('')}
            </div>
            <p class="small muted" style="margin-top:16px">Reviews are from verified purchases. We never remove a review for being critical.</p>
          </div>
          <div>
            <div class="reviews-toolbar">
              <div class="tabs">
                ${['all', '5', '4', '3'].map((f) => `<button class="tab ${reviewFilter === f ? 'is-active' : ''}" type="button" data-review-filter="${f}">${f === 'all' ? 'All reviews' : f + ' star'}</button>`).join('')}
              </div>
              <span class="small muted">${filtered.length} shown</span>
            </div>
            ${visible.map((r) => {
              const h = helpfulStore[r.id] || r.helpful;
              return `<article class="review" data-rating="${Math.round(r.rating)}">
                <div class="review-head">
                  <div class="review-author">
                    <span class="review-avatar">${r.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}</span>
                    <div><p class="review-name">${A.escape(r.name)}</p><p class="review-meta">${A.formatDate(r.date)} ${r.verified ? `<span class="verified">${A.icon('check-circle')} Verified</span>` : '<span class="verified">Customer review</span>'}</p></div>
                  </div>
                  ${A.stars(r.rating)}
                </div>
                <h3 class="review-title">${A.escape(r.title)}</h3>
                <p class="review-text">${A.escape(r.text)}</p>
                <div class="review-foot">
                  <button class="review-helpful" type="button" data-helpful="${r.id}" data-count="${h}">${A.icon('check')} Helpful <span>${h}</span></button>
                  <span>Report</span>
                </div>
              </article>`;
            }).join('') || A.emptyState({ icon: 'quote', title: 'No reviews at this rating yet.', text: 'Try another filter — or add the first one.' })}
            ${filtered.length > visible.length ? `<button class="btn btn--outline btn--sm" type="button" data-load-reviews>Load more reviews</button>` : ''}
            <div class="account-card hide" data-review-form-wrap style="margin-top:26px">
              <h3 class="account-card-title" style="margin-bottom:14px">Share your notes</h3>
              <form data-review-form novalidate>
                <div class="form-grid">
                  <div class="field"><label class="field-label" for="review-name">Name</label><input class="input" id="review-name" name="name" autocomplete="name" placeholder="Your full name"><p class="field-error">Please add your name.</p></div>
                  <div class="field"><label class="field-label" for="review-rating">Rating</label><select class="select" id="review-rating" name="rating"><option value="5">5 stars</option><option value="4">4 stars</option><option value="3">3 stars</option><option value="2">2 stars</option><option value="1">1 star</option></select></div>
                  <div class="field span-2"><label class="field-label" for="review-title">Title</label><input class="input" id="review-title" name="title" maxlength="80" placeholder="A short title"><p class="field-error">Give your review a short title.</p></div>
                  <div class="field span-2"><label class="field-label" for="review-body">Your review</label><textarea class="textarea" id="review-body" name="body" placeholder="What should another shopper know?"></textarea><p class="field-error">Please write at least 20 characters.</p></div>
                </div>
                <div class="row gap-3" style="margin-top:14px"><button class="btn btn--primary btn--sm" type="submit">Publish review</button><button class="btn btn--ghost btn--sm" type="button" data-cancel-review>Cancel</button></div>
              </form>
            </div>
          </div>
        </div>`;
    };

    host.addEventListener('submit', (e) => {
      const form = e.target;
      if (form.matches('[data-review-form]')) {
        e.preventDefault();
        const data = new FormData(form);
        const name = String(data.get('name') || '').trim();
        const title = String(data.get('title') || '').trim();
        const body = String(data.get('body') || '').trim();
        let valid = true;
        [['name', name.length > 0], ['title', title.length > 0], ['body', body.length >= 20]].forEach(([field, ok]) => {
          const wrap = form.querySelector(`[name="${field}"]`).closest('.field');
          wrap.classList.toggle('is-invalid', !ok);
          if (!ok) valid = false;
        });
        if (!valid) return;
        const review = { id: 'c-' + Date.now(), name, title, text: body, rating: Number(data.get('rating')), date: new Date().toISOString().slice(0, 10), verified: false, helpful: 0, custom: true };
        customReviews.unshift(review);
        A.storage.set(reviewStoreKey, customReviews);
        const count = A.$('[data-review-count]', host);
        if (count) count.textContent = product.reviewCount + customReviews.length;
        reviewLimit = 3;
        renderReviews();
        A.toast('Thank you — your review is published.');
        return;
      }
    });

    host.addEventListener('click', (e) => {
      if (e.target.closest('[data-cancel-review]')) {
        const wrap = A.$('[data-review-form-wrap]', host);
        if (wrap) wrap.classList.add('hide');
      }
    });

    /* --- Zoom -------------------------------------------------------------- */
    if (media && image) {
      media.addEventListener('mousemove', (e) => {
        const r = media.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 100;
        const y = ((e.clientY - r.top) / r.height) * 100;
        image.style.transformOrigin = `${x}% ${y}%`;
      });
      media.addEventListener('mouseenter', () => media.classList.add('is-zoomed'));
      media.addEventListener('mouseleave', () => media.classList.remove('is-zoomed'));
      media.addEventListener('click', () => { if (window.matchMedia('(hover: none)').matches) media.classList.toggle('is-zoomed'); });
    }

    /* --- Sticky bar -------------------------------------------------------- */
    const sticky = A.$('[data-pdp-sticky]', host);
    const addArea = A.$('.pdp-buy', host);
    if (sticky && addArea && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(([entry]) => sticky.classList.toggle('is-visible', !entry.isIntersecting && entry.boundingClientRect.top < 0), { threshold: 0.2 });
      io.observe(addArea);
    }

    /* --- Recently viewed & SEO -------------------------------------------- */
    A.recent.add(product.id);

    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Product', name: product.name, description: product.description,
      brand: { '@type': 'Brand', name: 'Aurelle' }, sku: product.sku, category: cat.name,
      aggregateRating: { '@type': 'AggregateRating', ratingValue: product.rating, reviewCount: product.reviewCount },
      offers: { '@type': 'Offer', priceCurrency: 'PKR', price: Math.round(product.price * A.PKR_RATE), availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock' }
    });
    document.head.appendChild(ld);
    document.title = product.name + ' · Aurelle';
    const setMeta = (property, content) => {
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) { el = document.createElement('meta'); el.setAttribute('property', property); document.head.appendChild(el); }
      el.setAttribute('content', content);
    };
    setMeta('og:title', product.name + ' · Aurelle');
    setMeta('og:description', product.tagline);
    setMeta('og:image', 'https://jawadiftikhar-dev.github.io/aurelle-ecommerce/assets/img/social/og-default.jpg');
    setMeta('og:type', 'product');
    A.setCanonical('https://jawadiftikhar-dev.github.io/aurelle-ecommerce/product.html?slug=' + product.slug);

    if (!canUsePrerender) renderReviews();
  }
})();
