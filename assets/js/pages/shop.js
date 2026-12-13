/* ==========================================================================
   Shop · filter, sort, paginate and view controls
   The product grid is complete HTML. This script only shows, hides and
   reorders existing cards; it never replaces the page with an empty state.
   ========================================================================== */

(function () {
  'use strict';

  const grid = document.querySelector('[data-shop-grid]');
  if (!grid || !window.AURELLE_DATA) return;

  const A = window.A;
  const cards = Array.from(grid.querySelectorAll('.shop-card'));
  const countEl = document.querySelector('[data-shop-count]');
  const noticeEl = document.querySelector('[data-shop-notice]');
  const chipsEl = document.querySelector('[data-shop-chips]');
  const pagination = document.querySelector('[data-pagination]');
  const rail = document.querySelector('#shopFilters');
  const scrim = document.querySelector('[data-filter-scrim]');
  const perPage = 12;
  const isCategoryPage = document.body.dataset.page === 'category';

  const state = {
    category: '', colors: [], sizes: [], min: null, max: null,
    rating: 0, stock: false, q: '', sort: 'featured', view: 'grid', page: 1
  };

  const debounce = (fn, wait) => {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), wait); };
  };

  const readControls = () => {
    const cat = document.querySelector('[data-filter-category]:checked');
    state.category = cat ? cat.value : (document.body.dataset.activeCategory || '');
    const rating = document.querySelector('[data-filter-rating]:checked');
    state.rating = rating ? Number(rating.value) || 0 : 0;
    const stock = document.querySelector('[data-filter-stock]');
    state.stock = !!(stock && stock.checked);
    const min = document.querySelector('[data-price-min]');
    const max = document.querySelector('[data-price-max]');
    state.min = min && min.value !== '' ? Number(min.value) : null;
    state.max = max && max.value !== '' ? Number(max.value) : null;
    const search = document.querySelector('[data-shop-search]');
    state.q = search ? search.value.trim() : '';
    state.colors = Array.from(document.querySelectorAll('[data-color-filter].is-active')).map((b) => b.dataset.colorFilter);
    state.sizes = Array.from(document.querySelectorAll('[data-size-filter].is-active')).map((b) => b.dataset.sizeFilter);
    const sort = document.querySelector('[data-sort]');
    state.sort = sort ? sort.value : 'featured';
  };

  const matches = (card) => {
    const d = card.dataset;
    if (state.category && d.category !== state.category) return false;
    if (state.colors.length && !state.colors.some((c) => d.colors.split(',').includes(c))) return false;
    if (state.sizes.length && !state.sizes.some((s) => d.sizes.split(',').includes(s))) return false;
    if (state.min !== null && Number(d.price) < state.min) return false;
    if (state.max !== null && Number(d.price) > state.max) return false;
    if (state.rating && Number(d.rating) < state.rating) return false;
    if (state.stock && Number(d.stock) <= 0) return false;
    if (state.q) {
      const hay = (d.name + ' ' + d.sub + ' ' + d.category).toLowerCase();
      if (!state.q.toLowerCase().split(/\s+/).every((term) => hay.includes(term))) return false;
    }
    return true;
  };

  const score = (card) => {
    const d = card.dataset;
    let n = 0;
    if (state.category && d.category === state.category) n++;
    if (state.colors.length && state.colors.some((c) => d.colors.split(',').includes(c))) n++;
    if (state.sizes.length && state.sizes.some((s) => d.sizes.split(',').includes(s))) n++;
    if (state.min !== null && Number(d.price) >= state.min) n++;
    if (state.max !== null && Number(d.price) <= state.max) n++;
    if (state.rating && Number(d.rating) >= state.rating) n++;
    if (state.stock && Number(d.stock) > 0) n++;
    if (state.q) {
      const hay = (d.name + ' ' + d.sub + ' ' + d.category).toLowerCase();
      if (state.q.toLowerCase().split(/\s+/).some((term) => hay.includes(term))) n++;
    }
    return n;
  };

  const sorted = (list) => {
    const out = list.slice();
    if (state.sort === 'price-asc') out.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
    else if (state.sort === 'price-desc') out.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
    else if (state.sort === 'rating') out.sort((a, b) => Number(b.dataset.rating) - Number(a.dataset.rating));
    else if (state.sort === 'name') out.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));
    return out;
  };

  const chip = (label, key, value) => `<span class="active-filter">${A.escape(label)} <button type="button" data-remove-filter="${key}" data-value="${A.escape(value)}" aria-label="Remove ${A.escape(label)} filter">${A.icon('close')}</button></span>`;

  const renderChips = () => {
    const chips = [];
    if (state.category) {
      const cat = window.AURELLE_DATA.categories.find((c) => c.id === state.category);
      chips.push(chip(cat ? cat.name : state.category, 'category', state.category));
    }
    state.colors.forEach((c) => chips.push(chip(c, 'color', c)));
    state.sizes.forEach((s) => chips.push(chip('Size ' + s, 'size', s)));
    if (state.min !== null || state.max !== null) chips.push(chip(A.pkr(state.min || 0) + ' – ' + (state.max !== null ? A.pkr(state.max) : '∞'), 'price', 'price'));
    if (state.rating) chips.push(chip(state.rating + '★ & up', 'rating', state.rating));
    if (state.stock) chips.push(chip('In stock', 'stock', '1'));
    if (state.q) chips.push(chip('“' + state.q + '”', 'q', state.q));
    chipsEl.innerHTML = chips.length ? chips.join('') + '<button class="clear-filters" type="button" data-clear-all>Clear all</button>' : '';
  };

  const renderPagination = (pages) => {
    if (pages <= 1) { pagination.innerHTML = ''; return; }
    const items = [`<button class="page-btn" type="button" data-page="${state.page - 1}" ${state.page === 1 ? 'disabled' : ''} aria-label="Previous page">${A.icon('chevron-left')}</button>`];
    for (let i = 1; i <= pages; i++) items.push(`<button class="page-btn ${i === state.page ? 'is-active' : ''}" type="button" data-page="${i}" aria-label="Page ${i}" ${i === state.page ? 'aria-current="page"' : ''}>${i}</button>`);
    items.push(`<button class="page-btn" type="button" data-page="${state.page + 1}" ${state.page === pages ? 'disabled' : ''} aria-label="Next page">${A.icon('chevron-right')}</button>`);
    pagination.innerHTML = items.join('');
  };

  const apply = () => {
    const scrollY = window.scrollY;
    readControls();
    const exact = cards.filter(matches);
    let display = exact.slice();
    let notice = '';
    if (!exact.length) {
      display = cards.map((c) => ({ c, s: score(c) })).sort((a, b) => b.s - a.s || Number(b.c.dataset.rating) - Number(a.c.dataset.rating)).slice(0, 6).map((x) => x.c);
      notice = 'No exact matches for those filters. Showing the closest objects instead.';
    }
    display = sorted(display);
    const pages = Math.max(1, Math.ceil(display.length / perPage));
    if (state.page > pages) state.page = pages;
    const visible = display.slice((state.page - 1) * perPage, state.page * perPage);
    const order = new Map(display.map((c, i) => [c, i]));
    cards.forEach((c) => {
      c.hidden = !visible.includes(c);
      c.style.order = order.has(c) ? order.get(c) : 999;
    });
    countEl.textContent = exact.length
      ? exact.length + ' object' + (exact.length === 1 ? '' : 's')
      : '0 exact matches · ' + visible.length + ' closest shown';
    noticeEl.hidden = !notice;
    noticeEl.textContent = notice;
    renderChips();
    renderPagination(pages);
    if (Math.abs(window.scrollY - scrollY) > 2) window.scrollTo(0, scrollY);
  };

  const resetControls = () => {
    document.querySelectorAll('[data-filter-category]').forEach((i) => { i.checked = i.value === ''; });
    document.querySelectorAll('[data-filter-rating]').forEach((i) => { i.checked = i.value === ''; });
    const stock = document.querySelector('[data-filter-stock]');
    if (stock) stock.checked = false;
    document.querySelectorAll('[data-price-min],[data-price-max],[data-shop-search]').forEach((i) => { i.value = ''; });
    document.querySelectorAll('[data-color-filter],[data-size-filter]').forEach((b) => { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
    state.page = 1;
  };

  document.addEventListener('change', (e) => {
    if (e.target.matches('[data-filter-category],[data-filter-rating],[data-filter-stock],[data-sort]')) { state.page = 1; apply(); }
  });

  document.addEventListener('input', debounce((e) => {
    if (e.target.matches('[data-price-min],[data-price-max],[data-shop-search]')) { state.page = 1; apply(); }
  }, 180));

  document.addEventListener('click', (e) => {
    const t = e.target;
    const color = t.closest('[data-color-filter]');
    if (color) { color.classList.toggle('is-active'); color.setAttribute('aria-pressed', String(color.classList.contains('is-active'))); state.page = 1; apply(); return; }
    const size = t.closest('[data-size-filter]');
    if (size) { size.classList.toggle('is-active'); size.setAttribute('aria-pressed', String(size.classList.contains('is-active'))); state.page = 1; apply(); return; }
    const preset = t.closest('[data-price-preset]');
    if (preset) {
      const [min, max] = preset.dataset.pricePreset.split('-');
      document.querySelector('[data-price-min]').value = min;
      document.querySelector('[data-price-max]').value = max || '';
      state.page = 1; apply(); return;
    }
    if (t.closest('[data-clear-all]')) { resetControls(); apply(); return; }
    const remove = t.closest('[data-remove-filter]');
    if (remove) {
      const key = remove.dataset.removeFilter;
      if (key === 'category') document.querySelectorAll('[data-filter-category]').forEach((i) => { i.checked = i.value === ''; });
      if (key === 'rating') document.querySelectorAll('[data-filter-rating]').forEach((i) => { i.checked = i.value === ''; });
      if (key === 'stock') { const s = document.querySelector('[data-filter-stock]'); if (s) s.checked = false; }
      if (key === 'q') { const s = document.querySelector('[data-shop-search]'); if (s) s.value = ''; }
      if (key === 'price') document.querySelectorAll('[data-price-min],[data-price-max]').forEach((i) => { i.value = ''; });
      if (key === 'color') { const b = document.querySelector('[data-color-filter="' + CSS.escape(remove.dataset.value) + '"]'); if (b) { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); } }
      if (key === 'size') { const b = document.querySelector('[data-size-filter="' + CSS.escape(remove.dataset.value) + '"]'); if (b) { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); } }
      state.page = 1; apply(); return;
    }
    const page = t.closest('[data-pagination] [data-page]');
    if (page && !page.disabled) { state.page = Number(page.dataset.page); apply(); window.scrollTo({ top: grid.offsetTop - 140, behavior: 'smooth' }); return; }
    const view = t.closest('[data-view]');
    if (view) {
      document.querySelectorAll('[data-view]').forEach((b) => { b.classList.toggle('is-active', b === view); b.setAttribute('aria-pressed', String(b === view)); });
      grid.classList.toggle('shop-grid--list', view.dataset.view === 'list');
      cards.forEach((c) => c.classList.toggle('product-card--list', view.dataset.view === 'list'));
      return;
    }
    if (t.closest('[data-open-filters]')) { rail.classList.add('is-open'); scrim.classList.add('is-open'); document.body.classList.add('no-scroll'); return; }
    if (t.closest('[data-close-filters]') || t.closest('[data-filter-scrim]')) { rail.classList.remove('is-open'); scrim.classList.remove('is-open'); document.body.classList.remove('no-scroll'); }
  });

  const pageCategory = isCategoryPage ? (document.body.dataset.activeCategory || new URLSearchParams(location.search).get('category')) : '';
  if (pageCategory) {
    const radio = document.querySelector('[data-filter-category][value="' + CSS.escape(pageCategory) + '"]');
    if (radio) radio.checked = true;
  }
  document.querySelectorAll('.shop-index-link').forEach((a) => {
    const href = a.getAttribute('href') || '';
    const on = pageCategory ? href.includes('category/' + pageCategory + '/') : (document.body.dataset.page === 'shop' && /All objects/i.test(a.textContent));
    a.classList.toggle('is-active', on);
  });

  apply();
})();
