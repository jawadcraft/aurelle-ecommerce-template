/* ==========================================================================
   Search results
   ========================================================================== */

(function () {
  'use strict';

  if (window.A && window.A.ready) setTimeout(init, 0); else document.addEventListener('aurelle:ready', init, { once: true });

  function init() {
    const host = document.getElementById('search-app');
    if (!host || !window.A) return;
    const A = window.A;
    const D = A.data;
    const P = A.params();
    const state = {
      q: P.get('q') || '',
      category: P.get('category') || '',
      sort: P.get('sort') || 'relevance'
    };

    if (state.q) A.pushSearchHistory(state.q);

    const matches = () => {
      const terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
      let list = D.products.filter((p) => {
        const hay = [p.name, p.tagline, p.description, p.subcategory, p.materials, A.category(p.category).name, A.category(p.category).tagline].join(' ').toLowerCase();
        return terms.every((t) => hay.includes(t));
      });
      if (state.category) list = list.filter((p) => p.category === state.category);
      if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
      else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
      else if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
      return list;
    };

    const render = () => {
      const results = matches();
      const history = A.storage.get('searchHistory', []);
      const catsWithResults = D.categories.filter((c) => D.products.some((p) => p.category === c.id && results.includes(p)));
      host.innerHTML = `<div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${A.icon('chevron-right')}<span aria-current="page">Search</span></nav>
        <section class="search-hero">
          <span class="eyebrow">Search the house</span>
          <h1 class="page-hero-title" style="font-size:var(--text-2xl);margin-top:10px">What are you <em>looking for?</em></h1>
          <form class="search-hero-form" data-search-page-form role="search">
            <input class="search-hero-input" type="search" name="q" value="${A.escape(state.q)}" placeholder="Try “linen lamp”, “leather”, “gift”&" aria-label="Search" autocomplete="off">
            <button class="search-hero-submit" type="submit" aria-label="Search">${A.icon('search')}</button>
          </form>
          <div class="search-suggestions">
            <span>Popular</span>
            ${D.searchTrends.slice(0, 4).map((t) => `<button class="pill" type="button" data-suggest="${A.escape(t)}">${A.escape(t)}</button>`).join('')}
            ${history.length ? `<span style="margin-left:8px">Recent</span>${history.slice(0, 3).map((t) => `<button class="pill" type="button" data-suggest="${A.escape(t)}">${A.icon('clock', 'icon--sm')}${A.escape(t)}</button>`).join('')}` : ''}
          </div>
        </section>

        ${state.q ? `<div class="search-result-head">
          <h2>${results.length ? `${results.length} ${results.length === 1 ? 'result' : 'results'} for ` : 'No results for '}<span>“${A.escape(state.q)}”</span></h2>
          <div class="row gap-2">
            ${catsWithResults.length > 1 ? `<select class="select sort-select" data-search-cat aria-label="Filter by category"><option value="">All categories</option>${catsWithResults.map((c) => `<option value="${c.id}" ${state.category === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}</select>` : ''}
            <select class="select sort-select" data-search-sort aria-label="Sort results">
              <option value="relevance" ${state.sort === 'relevance' ? 'selected' : ''}>Most relevant</option>
              <option value="price-asc" ${state.sort === 'price-asc' ? 'selected' : ''}>Price: low to high</option>
              <option value="price-desc" ${state.sort === 'price-desc' ? 'selected' : ''}>Price: high to low</option>
              <option value="rating" ${state.sort === 'rating' ? 'selected' : ''}>Top rated</option>
            </select>
          </div>
        </div>
        ${results.length ? `<div class="active-filters">${state.category ? `<span class="active-filter">${A.category(state.category).name} <button type="button" data-search-clear-cat aria-label="Clear category">${A.icon('close')}</button></span>` : ''}</div><div class="product-grid">${results.map((p) => A.productCard(p)).join('')}</div>`
        : `<div style="margin:8px 0 30px">${A.emptyState({ icon: 'search', title: 'No objects match that search.', text: 'Try a broader word, a material or a category. Or start from one of these:', actions: D.categories.slice(0, 3).map((c) => `<a class="btn btn--outline btn--sm" href="category/?category=${c.id}">${c.name}</a>`).join('') })}</div>`}
        ` : ''}

        <section class="section">
          <div class="section-head"><div><span class="eyebrow">${state.q ? 'While you are here' : 'A good place to start'}</span><h2 class="section-head-title" style="font-size:var(--text-xl)">${state.q ? 'Others also looked at.' : 'Popular right now.'}</h2></div><a class="text-btn" href="shop.html">Browse everything ${A.icon('arrow-right', 'icon--sm')}</a></div>
          <div class="product-grid">${D.products.filter((p) => p.tags.includes('bestseller')).slice(0, 4).map((p) => A.productCard(p)).join('')}</div>
        </section>
      </div>`;

      bindControls();
    };

    const bindControls = () => {
      const form = A.$('[data-search-page-form]', host);
      if (form) form.addEventListener('submit', (e) => {
        e.preventDefault();
        state.q = form.querySelector('input').value.trim();
        state.category = '';
        if (state.q) A.pushSearchHistory(state.q);
        A.setParams({ q: state.q, category: '', sort: '' });
        render();
      });
      const sort = A.$('[data-search-sort]', host);
      if (sort) sort.addEventListener('change', () => { state.sort = sort.value; A.setParams({ sort: state.sort === 'relevance' ? '' : state.sort }); render(); });
      const cat = A.$('[data-search-cat]', host);
      if (cat) cat.addEventListener('change', () => { state.category = cat.value; A.setParams({ category: state.category }); render(); });
    };

    host.addEventListener('click', (e) => {
      const suggest = e.target.closest('[data-suggest]');
      if (suggest) {
        state.q = suggest.dataset.suggest;
        state.category = '';
        A.pushSearchHistory(state.q);
        A.setParams({ q: state.q, category: '' });
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (e.target.closest('[data-search-clear-cat]')) {
        state.category = '';
        A.setParams({ category: '' });
        render();
      }
    });

    const prerendered = document.querySelector('main').dataset.prerendered === 'true';
    if (!prerendered || state.q || state.category || state.sort !== 'relevance') render();
    else bindControls();
  }
})();
