/* ==========================================================================
   Wishlist & comparison pages
   ========================================================================== */

(function () {
  'use strict';

  if (window.A && window.A.ready) setTimeout(init, 0); else document.addEventListener('aurelle:ready', init, { once: true });

  function init() {
    const A = window.A;
    if (!A) return;
    if (A.page() === 'wishlist') initWishlist(A);
    if (A.page() === 'compare') initCompare(A);
  }

  function initWishlist(A) {
    const host = document.getElementById('wishlist-app');
    if (!host) return;

    const render = () => {
      const items = A.wishlist.items();
      const recommendations = A.data.products.filter((p) => !A.wishlist.has(p.id) && p.tags.includes('bestseller')).slice(0, 4);
      host.innerHTML = `<div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="./">Home</a>${A.icon('chevron-right')}<span aria-current="page">Wishlist</span></nav>
        <div class="page-hero page-hero--split page-hero--left">
          <div><span class="eyebrow">Saved, not forgotten</span><h1 class="page-hero-title">The wishlist${items.length ? ` <span class="muted" style="font-size:.5em">(${items.length})</span>` : ''}</h1><p class="page-hero-sub">Objects you are thinking about. They will wait.</p></div>
          <a class="text-btn" href="shop/">Keep exploring ${A.icon('arrow-right', 'icon--sm')}</a>
        </div>
        ${items.length ? `
          <div class="wishlist-toolbar">
            <span class="small muted">${items.length} saved ${items.length === 1 ? 'object' : 'objects'}</span>
            <button class="btn btn--primary btn--sm" type="button" data-add-all>Add all to bag ${A.icon('bag', 'icon--sm')}</button>
          </div>
          <h2 class="visually-hidden">Saved objects</h2>
          <div class="product-grid">${items.map((p) => A.productCard(p)).join('')}</div>`
        : `<div style="margin-top:8px">${A.emptyState({ icon: 'heart', title: 'Nothing saved yet.', text: 'Tap the heart on anything you want to come back to. It will be here, quietly waiting.', actions: '<a class="btn btn--primary" href="shop/">Find something to love</a><a class="btn btn--outline" href="./">Back home</a>' })}</div>`}
        <section class="section">
          <div class="section-head"><div><span class="eyebrow">From the edit</span><h2 class="section-head-title" style="font-size:var(--text-xl)">Others are loving.</h2></div><a class="text-btn" href="shop/?tag=bestseller">All bestsellers ${A.icon('arrow-right', 'icon--sm')}</a></div>
          <div class="product-grid">${recommendations.map((p) => A.productCard(p)).join('')}</div>
        </section>
      </div>`;
    };

    host.addEventListener('click', (e) => {
      if (e.target.closest('[data-add-all]')) {
        A.wishlist.items().forEach((p) => {
          if (p.sizes.length) A.quickView(p.id);
          else A.cart.add(p.id);
        });
      }
    });

    A.on('wishlist:change', render);
    const prerendered = document.querySelector('main').dataset.prerendered === 'true';
    if (!prerendered || A.wishlist.count() > 0) render();
  }

  function initCompare(A) {
    const host = document.getElementById('compare-app');
    if (!host) return;

    const render = () => {
      const items = A.compare.items();
      const available = A.data.products.filter((p) => !A.compare.has(p.id));
      host.innerHTML = `<div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="./">Home</a>${A.icon('chevron-right')}<span aria-current="page">Compare</span></nav>
        <div class="page-hero page-hero--split page-hero--left">
          <div><span class="eyebrow">Side by side</span><h1 class="page-hero-title">Compare <em>objects.</em></h1><p class="page-hero-sub">Up to four at a time. The details that actually differ.</p></div>
          <a class="text-btn" href="shop/">Browse the shop ${A.icon('arrow-right', 'icon--sm')}</a>
        </div>
        ${items.length ? `
          <div class="compare-wrap">
            <table class="compare-table">
              <thead><tr><th scope="col"><span class="eyebrow">Object</span></th>${items.map((p) => `<th scope="col"><div class="compare-product"><div class="compare-product-media"><a href="product/?slug=${p.slug}"><img src="${A.productArt(p, 0, 0)}" alt="${A.escape(p.name)}"></a><button class="compare-remove" type="button" data-compare-remove="${p.id}" aria-label="Remove ${A.escape(p.name)}">${A.icon('close', 'icon--sm')}</button></div><p class="compare-product-name"><a href="product/?slug=${p.slug}">${A.escape(p.name)}</a></p></div></th>`).join('')}${items.length < 4 ? '<th scope="col"><label class="compare-add"><span class="eyebrow">Add another</span><select class="select" data-compare-add aria-label="Add a product to compare" style="min-height:40px;font-size:12px"><option value="">Choose an object…</option>' + available.map((p) => `<option value="${p.id}">${A.escape(p.name)}</option>`).join('') + '</select></label></th>' : ''}</tr></thead>
              <tbody>
                <tr><th scope="row">Price</th>${items.map((p) => `<td><strong>${A.money(p.price)}</strong>${p.compareAt ? ` <s class="muted small">${A.money(p.compareAt)}</s>` : ''}</td>`).join('')}${items.length < 4 ? '<td></td>' : ''}</tr>
                <tr><th scope="row">Rating</th>${items.map((p) => `<td><div class="row gap-2">${A.stars(p.rating)}<span class="small muted">${p.rating} (${p.reviewCount})</span></div></td>`).join('')}${items.length < 4 ? '<td></td>' : ''}</tr>
                <tr><th scope="row">Category</th>${items.map((p) => `<td>${A.category(p.category).name} · ${p.subcategory}</td>`).join('')}${items.length < 4 ? '<td></td>' : ''}</tr>
                <tr><th scope="row">Colours</th>${items.map((p) => `<td><div class="product-card-colors">${p.colors.map((c) => `<span class="color-dot" style="background:${c.hex}" title="${c.name}"></span>`).join('')}</div><span class="tiny muted">${p.colors.map((c) => c.name).join(', ')}</span></td>`).join('')}${items.length < 4 ? '<td></td>' : ''}</tr>
                <tr><th scope="row">Sizes</th>${items.map((p) => `<td>${p.sizes.length ? p.sizes.join(', ') : 'One size'}</td>`).join('')}${items.length < 4 ? '<td></td>' : ''}</tr>
                <tr><th scope="row">Materials</th>${items.map((p) => `<td class="small">${p.materials}</td>`).join('')}${items.length < 4 ? '<td></td>' : ''}</tr>
                <tr><th scope="row">Availability</th>${items.map((p) => `<td>${p.stock > 0 ? '<span class="status status--delivered">In stock</span>' : '<span class="status">Made to order</span>'}</td>`).join('')}${items.length < 4 ? '<td></td>' : ''}</tr>
                <tr><th scope="row">Warranty</th>${items.map((p) => `<td class="small">${p.warranty}</td>`).join('')}${items.length < 4 ? '<td></td>' : ''}</tr>
                <tr><th scope="row"><span class="visually-hidden">Actions</span></th>${items.map((p) => `<td><button class="btn btn--primary btn--sm" type="button" data-compare-add-bag="${p.id}">Add to bag</button></td>`).join('')}${items.length < 4 ? '<td></td>' : ''}</tr>
              </tbody>
            </table>
          </div>`
        : `<div style="margin-top:8px">${A.emptyState({ icon: 'compare', title: 'Nothing to compare yet.', text: 'Add two or more objects and we will lay the details side by side.', actions: '<a class="btn btn--primary" href="shop/">Browse objects</a>' })}</div>`}
        <section class="section"><div class="section-head"><div><span class="eyebrow">A good place to start</span><h2 class="section-head-title" style="font-size:var(--text-xl)">Most compared.</h2></div></div><div class="product-grid">${A.data.products.filter((p) => p.tags.includes('bestseller')).slice(0, 4).map((p) => A.productCard(p)).join('')}</div></section>
      </div>`;
    };

    host.addEventListener('click', (e) => {
      const remove = e.target.closest('[data-compare-remove]');
      if (remove) { A.compare.remove(remove.dataset.compareRemove); return; }
      const addBag = e.target.closest('[data-compare-add-bag]');
      if (addBag) {
        const p = A.product(addBag.dataset.compareAddBag);
        if (p.sizes.length) A.quickView(p.id);
        else A.cart.add(p.id);
      }
    });
    host.addEventListener('change', (e) => {
      if (e.target.matches('[data-compare-add]') && e.target.value) A.compare.toggle(e.target.value);
    });

    A.on('compare:change', render);
    const prerendered = document.querySelector('main').dataset.prerendered === 'true';
    if (!prerendered || A.compare.ids().length > 0) render();
  }
})();
