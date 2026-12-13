/* ==========================================================================
   Shop & category pages
   ========================================================================== */

(function () {
  'use strict';

  if (window.A && window.A.ready) setTimeout(init, 0); else document.addEventListener('aurelle:ready', init, { once: true });

  function init() {
    const host = document.getElementById('shop-app');
    if (!host || !window.A) return;
    const A = window.A;
    const D = A.data;
    const P = A.params();
    const isCategoryPage = A.page() === 'category';

    const state = {
      category: P.get('category') || '',
      sub: P.get('sub') || '',
      collection: P.get('collection') || '',
      tag: P.get('tag') || '',
      q: P.get('q') || '',
      sort: P.get('sort') || 'featured',
      page: Math.max(1, parseInt(P.get('page') || '1', 10) || 1),
      view: P.get('view') === 'list' ? 'list' : 'grid',
      min: P.get('min') || '',
      max: P.get('max') || '',
      colors: (P.get('color') || '').split(',').filter(Boolean),
      sizes: (P.get('size') || '').split(',').filter(Boolean),
      rating: P.get('rating') || '',
      available: P.get('available') === '1'
    };

    const validCategory = state.category && A.category(state.category);
    const perPage = 12;
    const prerendered = document.querySelector('main').dataset.prerendered === 'true';
    const hasParams = ['category', 'sub', 'collection', 'tag', 'q', 'min', 'max', 'color', 'size', 'rating', 'available', 'sort', 'page', 'view'].some((k) => P.get(k));

    /* Sanitize stale or impossible URL state so a link from an older
       catalogue can never wipe the grid. */
    if (!A.category(state.category)) state.category = '';
    const activeCategory = A.category(state.category);
    if (activeCategory && state.sub && !activeCategory.subcategories.includes(state.sub)) state.sub = '';
    if (state.collection && !A.collection(state.collection)) state.collection = '';
    state.colors = state.colors.filter((c) => D.products.some((p) => p.colors.some((x) => x.name === c)));
    state.sizes = state.sizes.filter((s) => D.products.some((p) => p.sizes.includes(s)));
    if (!['4', '4.5'].includes(state.rating)) state.rating = '';
    if (state.min !== '' && isNaN(Number(state.min))) state.min = '';
    if (state.max !== '' && isNaN(Number(state.max))) state.max = '';

    A.setCanonical(isCategoryPage
      ? (validCategory ? 'https://jawadiftikhar-dev.github.io/aurelle-ecommerce/category.html?category=' + state.category : 'https://jawadiftikhar-dev.github.io/aurelle-ecommerce/category.html')
      : 'https://jawadiftikhar-dev.github.io/aurelle-ecommerce/shop.html');

    if (isCategoryPage && !validCategory) {
      if (!prerendered) renderCategoryDirectory();
      return;
    }

    const category = validCategory ? A.category(state.category) : null;
    const collection = state.collection ? A.collection(state.collection) : null;

    const pageIntro = isCategoryPage ? categoryHero(category) : shopHero(collection);
    if (!prerendered || hasParams) {
    host.innerHTML = pageIntro + `
      <div class="container" style="padding-bottom:clamp(50px,7vw,90px)">
        <div class="shop-layout">
          <aside class="shop-sidebar" id="shop-filters" aria-label="Product filters">
            <div class="shop-sidebar-head">
              <h2 class="shop-sidebar-title">Filters</h2>
              <div class="row gap-2">
                <button class="text-btn tiny" type="button" data-clear-all>Clear all</button>
                <button class="icon-btn shop-mobile-filter" type="button" data-close-filters aria-label="Close filters">${A.icon('close')}</button>
              </div>
            </div>
            <div class="shop-sidebar-search">
              <div class="input-group">
                <input class="input" type="search" placeholder="Search objectsΓÇª" value="${A.escape(state.q)}" data-shop-search aria-label="Search objects">
                <span class="input-group-btn icon-btn" aria-hidden="true">${A.icon('search')}</span>
              </div>
            </div>
            ${isCategoryPage ? '' : `<div class="filter-group">
              <button class="filter-group-head" type="button" data-filter-toggle>Category ${A.icon('chevron-down')}</button>
              <div class="filter-group-body">
                <label class="filter-option"><input type="radio" name="category" value="" ${!state.category ? 'checked' : ''} data-filter="category"> All objects <span class="filter-option-count">${D.products.length}</span></label>
                ${D.categories.map((c) => `<label class="filter-option"><input type="radio" name="category" value="${c.id}" ${state.category === c.id ? 'checked' : ''} data-filter="category"> ${c.name} <span class="filter-option-count">${D.products.filter((p) => p.category === c.id).length}</span></label>`).join('')}
              </div>
            </div>`}
            <div class="filter-group">
              <button class="filter-group-head" type="button" data-filter-toggle>Price ${A.icon('chevron-down')}</button>
              <div class="filter-group-body">
                <div class="price-inputs">
                  <input class="input" type="number" inputmode="numeric" min="0" placeholder="Min Rs" value="${state.min}" data-price-min aria-label="Minimum price in rupees">
                  <input class="input" type="number" inputmode="numeric" min="0" placeholder="Max Rs" value="${state.max}" data-price-max aria-label="Maximum price in rupees">
                </div>
                <div class="price-presets">
                  <button class="pill" type="button" data-price-preset="0-50000">Under Rs 50,000</button>
                  <button class="pill" type="button" data-price-preset="50000-150000">Rs 50,000ΓÇô150,000</button>
                  <button class="pill" type="button" data-price-preset="150000-300000">Rs 150,000ΓÇô300,000</button>
                  <button class="pill" type="button" data-price-preset="300000-">Rs 300,000+</button>
                </div>
              </div>
            </div>
            <div class="filter-group">
              <button class="filter-group-head" type="button" data-filter-toggle>Colour ${A.icon('chevron-down')}</button>
              <div class="filter-group-body">
                <div class="filter-swatches">
                  ${uniqueColors().map((c) => `<button class="filter-swatch ${state.colors.includes(c.name) ? 'is-active' : ''}" type="button" style="background:${c.hex}" data-color="${c.name}" aria-label="${c.name}" aria-pressed="${state.colors.includes(c.name)}" title="${c.name}"></button>`).join('')}
                </div>
              </div>
            </div>
            <div class="filter-group">
              <button class="filter-group-head" type="button" data-filter-toggle>Size ${A.icon('chevron-down')}</button>
              <div class="filter-group-body">
                <div class="filter-sizes">
                  ${uniqueSizes().map((s) => `<button class="filter-size ${state.sizes.includes(s) ? 'is-active' : ''}" type="button" data-size="${s}" aria-pressed="${state.sizes.includes(s)}">${s}</button>`).join('')}
                </div>
              </div>
            </div>
            <div class="filter-group">
              <button class="filter-group-head" type="button" data-filter-toggle>Rating ${A.icon('chevron-down')}</button>
              <div class="filter-group-body filter-stars">
                <label class="star-option"><input type="radio" name="rating" value="" ${!state.rating ? 'checked' : ''} data-filter="rating"> Any rating</label>
                <label class="star-option"><input type="radio" name="rating" value="4.5" ${state.rating === '4.5' ? 'checked' : ''} data-filter="rating"> ${A.stars(4.5)} &amp; up</label>
                <label class="star-option"><input type="radio" name="rating" value="4" ${state.rating === '4' ? 'checked' : ''} data-filter="rating"> ${A.stars(4)} &amp; up</label>
              </div>
            </div>
            <div class="filter-group">
              <button class="filter-group-head" type="button" data-filter-toggle>Availability ${A.icon('chevron-down')}</button>
              <div class="filter-group-body">
                <label class="filter-option"><input type="checkbox" ${state.available ? 'checked' : ''} data-filter="available"> In stock only</label>
              </div>
            </div>
          </aside>
          <div class="shop-filter-overlay" data-filter-overlay></div>
          <div class="shop-main">
            <div class="shop-toolbar">
              <p class="shop-toolbar-count" data-shop-count></p>
              <div class="shop-toolbar-right">
                <button class="btn btn--outline btn--sm shop-mobile-filter" type="button" data-open-filters>${A.icon('filter', 'icon--sm')} Filters</button>
                <select class="select sort-select" data-sort aria-label="Sort products">
                  <option value="featured" ${state.sort === 'featured' ? 'selected' : ''}>Featured</option>
                  <option value="price-asc" ${state.sort === 'price-asc' ? 'selected' : ''}>Price: low to high</option>
                  <option value="price-desc" ${state.sort === 'price-desc' ? 'selected' : ''}>Price: high to low</option>
                  <option value="rating" ${state.sort === 'rating' ? 'selected' : ''}>Top rated</option>
                  <option value="newest" ${state.sort === 'newest' ? 'selected' : ''}>Newest</option>
                  <option value="name" ${state.sort === 'name' ? 'selected' : ''}>Alphabetical</option>
                </select>
                <div class="view-toggle" role="group" aria-label="View">
                  <button type="button" class="${state.view === 'grid' ? 'is-active' : ''}" data-view="grid" aria-label="Grid view" aria-pressed="${state.view === 'grid'}">${A.icon('grid')}</button>
                  <button type="button" class="${state.view === 'list' ? 'is-active' : ''}" data-view="list" aria-label="List view" aria-pressed="${state.view === 'list'}">${A.icon('list')}</button>
                </div>
              </div>
            </div>
            <div class="active-filters" data-active-filters></div>
            <div class="product-grid" data-shop-grid aria-live="polite">${A.skeletonCards(6)}</div>
            <nav class="pagination" data-pagination aria-label="Pagination"></nav>
          </div>
        </div>
      </div>`;
    }

    const grid = A.$('[data-shop-grid]', host);
    const pagination = A.$('[data-pagination]', host);
    const countEl = A.$('[data-shop-count]', host);
    const chipsEl = A.$('[data-active-filters]', host);
    const sidebar = A.$('#shop-filters', host);
    const filterOverlay = A.$('[data-filter-overlay]', host);

    function uniqueColors() {
      const map = new Map();
      D.products.forEach((p) => p.colors.forEach((c) => { if (!map.has(c.name)) map.set(c.name, c.hex); }));
      return Array.from(map, ([name, hex]) => ({ name, hex }));
    }
    function uniqueSizes() {
      const set = new Set();
      D.products.forEach((p) => p.sizes.forEach((s) => set.add(s)));
      return Array.from(set).sort((a, b) => (isNaN(a) || isNaN(b) ? a.localeCompare(b) : Number(a) - Number(b)));
    }

    function filtered() {
      let list = D.products.slice();
      if (state.collection) {
        const col = A.collection(state.collection);
        if (col) list = list.filter((p) => col.productIds.includes(p.id));
      }
      if (state.category) list = list.filter((p) => p.category === state.category);
      if (state.sub) list = list.filter((p) => p.subcategory === state.sub);
      if (state.tag) list = list.filter((p) => p.tags.includes(state.tag) || (state.tag === 'deal' && p.compareAt));
      if (state.q) {
        const q = state.q.toLowerCase();
        list = list.filter((p) => [p.name, p.tagline, p.description, p.subcategory, A.category(p.category).name].join(' ').toLowerCase().includes(q));
      }
      if (state.min !== '') list = list.filter((p) => p.price * A.PKR_RATE >= Number(state.min));
      if (state.max !== '') list = list.filter((p) => p.price * A.PKR_RATE <= Number(state.max));
      if (state.colors.length) list = list.filter((p) => p.colors.some((c) => state.colors.includes(c.name)));
      if (state.sizes.length) list = list.filter((p) => p.sizes.some((s) => state.sizes.includes(s)));
      if (state.rating) list = list.filter((p) => p.rating >= Number(state.rating));
      if (state.available) list = list.filter((p) => p.stock > 0);
      switch (state.sort) {
        case 'price-asc': list.sort((a, b) => a.price - b.price); break;
        case 'price-desc': list.sort((a, b) => b.price - a.price); break;
        case 'rating': list.sort((a, b) => b.rating - a.rating); break;
        case 'newest': list.sort((a, b) => (b.tags.includes('new') ? 1 : 0) - (a.tags.includes('new') ? 1 : 0) || b.id.localeCompare(a.id)); break;
        case 'name': list.sort((a, b) => a.name.localeCompare(b.name)); break;
        default: list.sort((a, b) => (b.tags.includes('bestseller') ? 1 : 0) - (a.tags.includes('bestseller') ? 1 : 0));
      }
      return list;
    }

    function syncURL() {
      if (!isCategoryPage) A.setParams({ category: state.category });
      A.setParams({
        sub: state.sub, collection: state.collection, tag: state.tag, q: state.q,
        sort: state.sort === 'featured' ? '' : state.sort, page: state.page > 1 ? state.page : '',
        view: state.view === 'list' ? 'list' : '', min: state.min, max: state.max,
        color: state.colors.join(','), size: state.sizes.join(','), rating: state.rating,
        available: state.available ? '1' : ''
      });
      if (isCategoryPage) A.setParams({ category: state.category });
    }

    function chip(label, key, value) {
      return `<span class="active-filter">${A.escape(label)} <button type="button" data-remove-filter="${key}" data-value="${A.escape(value)}" aria-label="Remove ${A.escape(label)} filter">${A.icon('close')}</button></span>`;
    }

    function renderChips() {
      const chips = [];
      if (state.category) chips.push(chip(A.category(state.category).name, 'category', state.category));
      if (state.sub) chips.push(chip(state.sub, 'sub', state.sub));
      if (state.collection && A.collection(state.collection)) chips.push(chip(A.collection(state.collection).title, 'collection', state.collection));
      if (state.tag) chips.push(chip(state.tag === 'deal' ? 'On sale' : state.tag, 'tag', state.tag));
      if (state.q) chips.push(chip('ΓÇ£' + state.q + 'ΓÇ¥', 'q', state.q));
      if (state.min || state.max) chips.push(chip(A.pkr(state.min || 0) + ' ΓÇô ' + (state.max ? A.pkr(state.max) : 'Γê₧'), 'price', 'price'));
      state.colors.forEach((c) => chips.push(chip(c, 'color', c)));
      state.sizes.forEach((s) => chips.push(chip('Size ' + s, 'size', s)));
      if (state.rating) chips.push(chip(state.rating + '? & up', 'rating', state.rating));
      if (state.available) chips.push(chip('In stock', 'available', '1'));
      chipsEl.innerHTML = chips.length ? chips.join('') + '<button class="clear-filters" type="button" data-clear-all>Clear all</button>' : '';
    }

    function renderPagination(total) {
      const pages = Math.ceil(total / perPage);
      if (pages <= 1) { pagination.innerHTML = ''; return; }
      const items = [];
      items.push(`<button class="page-btn" type="button" data-page="${state.page - 1}" ${state.page === 1 ? 'disabled' : ''} aria-label="Previous page">${A.icon('chevron-left')}</button>`);
      for (let i = 1; i <= pages; i++) items.push(`<button class="page-btn ${i === state.page ? 'is-active' : ''}" type="button" data-page="${i}" aria-label="Page ${i}" ${i === state.page ? 'aria-current="page"' : ''}>${i}</button>`);
      items.push(`<button class="page-btn" type="button" data-page="${state.page + 1}" ${state.page === pages ? 'disabled' : ''} aria-label="Next page">${A.icon('chevron-right')}</button>`);
      pagination.innerHTML = items.join('');
    }

    function render() {
      const list = filtered();
      const total = list.length;
      const pages = Math.max(1, Math.ceil(total / perPage));
      if (state.page > pages) state.page = pages;
      const start = (state.page - 1) * perPage;
      const visible = list.slice(start, start + perPage);
      countEl.innerHTML = total ? `Showing <strong>${start + 1}ΓÇô${Math.min(start + perPage, total)}</strong> of <strong>${total}</strong> objects` : 'No objects found';
      grid.className = 'product-grid' + (state.view === 'list' ? ' product-grid--list' : '');
      grid.innerHTML = visible.length
        ? visible.map((p) => A.productCard(p, { list: state.view === 'list' })).join('')
        : (() => {
            const matchers = [];
            if (state.category) matchers.push((p) => p.category === state.category);
            if (state.sub) matchers.push((p) => p.subcategory === state.sub);
            if (state.collection) { const col = A.collection(state.collection); if (col) matchers.push((p) => col.productIds.includes(p.id)); }
            if (state.tag) matchers.push((p) => p.tags.includes(state.tag) || (state.tag === 'deal' && p.compareAt));
            if (state.q) { const q = state.q.toLowerCase(); matchers.push((p) => [p.name, p.tagline, p.description, p.subcategory, A.category(p.category).name].join(' ').toLowerCase().includes(q)); }
            if (state.min !== '' || state.max !== '') matchers.push((p) => p.price * A.PKR_RATE >= Number(state.min || 0) && (state.max === '' || p.price * A.PKR_RATE <= Number(state.max)));
            if (state.colors.length) matchers.push((p) => p.colors.some((c) => state.colors.includes(c.name)));
            if (state.sizes.length) matchers.push((p) => p.sizes.some((s) => state.sizes.includes(s)));
            if (state.rating) matchers.push((p) => p.rating >= Number(state.rating));
            if (state.available) matchers.push((p) => p.stock > 0);
            const near = D.products.map((p) => ({ p, score: matchers.filter((fn) => fn(p)).length }))
              .sort((a, b) => b.score - a.score || b.p.rating - a.p.rating)
              .slice(0, 3).map((x) => x.p);
            return `<div class="shop-empty">${A.emptyState({ icon: 'search', title: 'No objects match these filters.', text: 'Try removing one filter, or start again from a category.', actions: '<button class="btn btn--primary btn--sm" type="button" data-clear-all>Clear filters</button>' + D.categories.slice(0, 3).map((c) => `<a class="btn btn--outline btn--sm" href="category.html?category=${c.id}">${c.name}</a>`).join('') })}<div class="shop-empty-near"><h3 class="shop-empty-near-title">Closest matches</h3><div class="product-grid product-grid-3">${near.map((p) => A.productCard(p)).join('')}</div></div></div>`;
          })();
      renderChips();
      renderPagination(total);
      syncURL();
      A.observeReveal(grid);
    }

    function resetPageAndRender() { state.page = 1; render(); }

    host.addEventListener('change', (e) => {
      const t = e.target;
      if (t.matches('[data-filter="category"]')) { state.category = t.value; state.sub = ''; resetPageAndRender(); }
      if (t.matches('[data-filter="rating"]')) { state.rating = t.value; resetPageAndRender(); }
      if (t.matches('[data-filter="available"]')) { state.available = t.checked; resetPageAndRender(); }
      if (t.matches('[data-price-min]')) { state.min = t.value; resetPageAndRender(); }
      if (t.matches('[data-price-max]')) { state.max = t.value; resetPageAndRender(); }
      if (t.matches('[data-sort]')) { state.sort = t.value; resetPageAndRender(); }
    });

    host.addEventListener('input', A.debounce((e) => {
      if (e.target.matches('[data-shop-search]')) {
        state.q = e.target.value;
        state.page = 1;
        render();
      }
    }, 160));

    host.addEventListener('click', (e) => {
      const t = e.target;
      const colorBtn = t.closest('[data-color]');
      if (colorBtn) {
        const c = colorBtn.dataset.color;
        state.colors = state.colors.includes(c) ? state.colors.filter((x) => x !== c) : state.colors.concat(c);
        colorBtn.classList.toggle('is-active');
        colorBtn.setAttribute('aria-pressed', String(state.colors.includes(c)));
        resetPageAndRender();
        return;
      }
      const sizeBtn = t.closest('[data-size]');
      if (sizeBtn) {
        const s = sizeBtn.dataset.size;
        state.sizes = state.sizes.includes(s) ? state.sizes.filter((x) => x !== s) : state.sizes.concat(s);
        sizeBtn.classList.toggle('is-active');
        sizeBtn.setAttribute('aria-pressed', String(state.sizes.includes(s)));
        resetPageAndRender();
        return;
      }
      const preset = t.closest('[data-price-preset]');
      if (preset) {
        const [min, max] = preset.dataset.pricePreset.split('-');
        state.min = min; state.max = max;
        A.$('[data-price-min]', host).value = min;
        A.$('[data-price-max]', host).value = max;
        resetPageAndRender();
        return;
      }
      const clear = t.closest('[data-clear-all]');
      if (clear) {
        state.category = isCategoryPage ? state.category : '';
        state.sub = ''; state.collection = ''; state.tag = ''; state.q = ''; state.min = ''; state.max = '';
        state.colors = []; state.sizes = []; state.rating = ''; state.available = false; state.page = 1;
        A.$$('[data-color]', host).forEach((b) => { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
        A.$$('[data-size]', host).forEach((b) => { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
        A.$$('input[data-filter]', host).forEach((i) => { if (i.type === 'radio') i.checked = i.value === (i.name === 'category' ? state.category : ''); else i.checked = false; });
        A.$$('[data-price-min],[data-price-max]', host).forEach((i) => { i.value = ''; });
        const searchInput = A.$('[data-shop-search]', host);
        if (searchInput) searchInput.value = '';
        render();
        return;
      }
      const remove = t.closest('[data-remove-filter]');
      if (remove) {
        const key = remove.dataset.removeFilter;
        if (key === 'price') { state.min = ''; state.max = ''; A.$$('[data-price-min],[data-price-max]', host).forEach((i) => { i.value = ''; }); }
        else if (key === 'color') { state.colors = state.colors.filter((c) => c !== remove.dataset.value); A.$$('[data-color]', host).forEach((b) => { if (b.dataset.color === remove.dataset.value) { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); } }); }
        else if (key === 'size') { state.sizes = state.sizes.filter((s) => s !== remove.dataset.value); A.$$('[data-size]', host).forEach((b) => { if (b.dataset.size === remove.dataset.value) { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); } }); }
        else if (key === 'category') { state.category = isCategoryPage ? state.category : ''; const radio = A.$('input[name="category"][value="' + state.category + '"]', host); if (radio) radio.checked = true; }
        else if (key === 'rating') { state.rating = ''; const radio = A.$('input[name="rating"][value=""]', host); if (radio) radio.checked = true; }
        else if (key === 'available') { state.available = false; const cb = A.$('[data-filter="available"]', host); if (cb) cb.checked = false; }
        else { state[key] = ''; }
        if (key === 'q') { const searchInput = A.$('[data-shop-search]', host); if (searchInput) searchInput.value = ''; }
        if (key === 'sub') A.$$('[data-subcat]', host).forEach((b) => b.classList.toggle('is-active', b.dataset.subcat === state.sub));
        resetPageAndRender();
        return;
      }
      const pageBtn = t.closest('[data-page]');
      if (pageBtn && !pageBtn.disabled) {
        state.page = Number(pageBtn.dataset.page);
        render();
        window.scrollTo({ top: host.offsetTop - 100, behavior: 'smooth' });
        return;
      }
      const viewBtn = t.closest('[data-view]');
      if (viewBtn) {
        state.view = viewBtn.dataset.view;
        A.$$('[data-view]', host).forEach((b) => { b.classList.toggle('is-active', b === viewBtn); b.setAttribute('aria-pressed', String(b === viewBtn)); });
        render();
        return;
      }
      const subBtn = t.closest('[data-subcat]');
      if (subBtn) {
        const s = subBtn.dataset.subcat;
        state.sub = state.sub === s ? '' : s;
        A.$$('[data-subcat]', host).forEach((b) => { b.classList.toggle('is-active', b.dataset.subcat === state.sub); b.setAttribute('aria-pressed', String(b.dataset.subcat === state.sub)); });
        resetPageAndRender();
        return;
      }
      if (t.closest('[data-open-filters]')) {
        sidebar.classList.add('is-open');
        filterOverlay.classList.add('is-open');
        document.body.classList.add('no-scroll');
        return;
      }
      if (t.closest('[data-close-filters]') || t.closest('[data-filter-overlay]')) {
        sidebar.classList.remove('is-open');
        filterOverlay.classList.remove('is-open');
        document.body.classList.remove('no-scroll');
      }
    });

    if (!prerendered || hasParams) setTimeout(render, 420);

    function shopHero(col) {
      return `<div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${A.icon('chevron-right')}<span aria-current="page">Shop</span></nav>
        <div class="page-hero">
          <span class="eyebrow">${col ? col.eyebrow : 'The shop'}</span>
          <h1 class="page-hero-title">${col ? col.title : 'Everyday objects, <em>considered.</em>'}</h1>
          <p class="page-hero-sub">${col ? col.description : 'Twenty-four objects, chosen one at a time. Filter by what you need, or wander until something finds you.'}</p>
          <div class="shop-hero-cats">${D.categories.map((c) => `<a class="pill" href="category.html?category=${c.id}">${c.name}</a>`).join('')}</div>
          ${state.q ? `<p class="pill" style="margin-top:14px">Searching for ΓÇ£${A.escape(state.q)}ΓÇ¥</p>` : ''}
        </div>
      </div>`;
    }

    function categoryHero(cat) {
      const p1 = A.product(cat.art);
      const p2 = A.product(D.products.find((p) => p.category === cat.id && p.id !== cat.art) ? D.products.find((p) => p.category === cat.id && p.id !== cat.art).id : cat.art);
      return `<div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${A.icon('chevron-right')}<a href="category.html">Categories</a>${A.icon('chevron-right')}<span aria-current="page">${cat.name}</span></nav>
        <div class="category-hero">
          <div>
            <span class="eyebrow">Category</span>
            <h1 class="category-hero-title">${cat.name}</h1>
            <p class="category-hero-text">${cat.description}</p>
            <div class="category-hero-subcats">
              ${cat.subcategories.map((s) => `<button class="pill ${state.sub === s ? 'is-active' : ''}" type="button" data-subcat="${A.escape(s)}" aria-pressed="${state.sub === s}">${s}</button>`).join('')}
            </div>
          </div>
          <div class="category-hero-visual">
            <img src="${A.productArt(p1, 0, 0)}" alt="${p1.name}" loading="lazy">
            ${p2 ? `<img src="${A.productArt(p2, 1 % p2.colors.length, 1)}" alt="${p2.name}" loading="lazy">` : ''}
          </div>
        </div>
      </div>`;
    }

    function renderCategoryDirectory() {
      host.innerHTML = `<div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${A.icon('chevron-right')}<span aria-current="page">Categories</span></nav>
        <div class="page-hero">
          <span class="eyebrow">Browse</span>
          <h1 class="page-hero-title">Every corner of <em>the house.</em></h1>
          <p class="page-hero-sub">Six departments, one point of view. Start where you are curious.</p>
        </div>
        <div class="collections">
          ${D.categories.map((c, i) => {
            const p = A.product(c.art);
            return `<a class="collection-card ${i === 0 ? 'collection-card--wide' : ''}" href="category.html?category=${c.id}" style="--collection-bg:${['#e7e0d2', '#ddc9b4', '#d6dcd4', '#e4d9d6', '#dde4e0', '#e8e0cf'][i]};--collection-ink:#2a241b">
              <div class="collection-card-top"><span class="eyebrow" style="color:inherit;opacity:.55">0${i + 1}</span></div>
              <div class="collection-card-art"><img src="${A.productArt(p, 0, 0)}" alt="" loading="lazy"></div>
              <div>
                <h2 class="collection-card-title">${c.name}</h2>
                <p class="collection-card-sub">${c.tagline}</p>
                <span class="collection-card-link">Explore ${A.icon('arrow-right', 'icon--sm')}</span>
              </div>
            </a>`;
          }).join('')}
        </div>
      </div>`;
      A.observeReveal(host);
    }
  }
})();
