/* ==========================================================================
   Editorial & content pages
   ========================================================================== */

(function () {
  'use strict';

  const isPrerendered = () => { const m = document.querySelector('main'); return !!(m && m.dataset.prerendered === 'true'); };

  if (window.A && window.A.ready) setTimeout(init, 0); else document.addEventListener('aurelle:ready', init, { once: true });

  function init() {
    if (!window.A) return;
    const A = window.A;
    const D = A.data;

    A.$$('[data-content-art]').forEach((el) => {
      const p = A.product(el.dataset.contentArt);
      if (!p) return;
      const color = Number(el.dataset.color || 0);
      const scene = Number(el.dataset.scene || 0);
      el.innerHTML = `<img src="${A.productArt(p, color, scene)}" alt="${A.escape(p.name)}" loading="lazy">`;
    });

    switch (A.page()) {
      case 'contact': initContact(A); break;
      case 'faq': initFaq(A); break;
      case 'blog': initBlog(A); break;
      case 'blog-post': initBlogPost(A); break;
      case 'returns': initReturns(A); break;
      case '404': init404(A); break;
      default: break;
    }
  }

  /* --- Contact ------------------------------------------------------------- */

  function initContact(A) {
    const form = A.$('[data-contact-form]');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const get = (n) => form.querySelector(`[name="${n}"]`);
      const fields = [
        [get('name'), get('name').value.trim().length > 1, 'Please tell us your name.'],
        [get('email'), A.isEmail(get('email').value), 'Enter a valid email address.'],
        [get('message'), get('message').value.trim().length >= 20, 'Please write at least 20 characters.']
      ];
      let valid = true;
      fields.forEach(([input, ok, message]) => {
        const field = input.closest('.field');
        field.classList.toggle('is-invalid', !ok);
        const error = field.querySelector('.field-error');
        if (error) error.textContent = message;
        if (!ok) valid = false;
      });
      if (!valid) return;
      const ref = 'AU-' + Math.floor(100000 + Math.random() * 899999);
      const wrap = form.closest('[data-contact-wrap]');
      const name = get('name').value.trim().split(' ')[0];
      if (wrap) {
        wrap.innerHTML = `<div class="contact-success is-visible">
          <div class="contact-success-icon">${A.icon('check-circle', 'icon--xl')}</div>
          <h2 class="contact-success-title">Thank you, ${A.escape(name)}.</h2>
          <p class="contact-success-text">Your note is with our care team. We answer within one business day, usually sooner. Reference <strong>${ref}</strong>.</p>
          <div class="row center gap-2" style="margin-top:18px"><a class="btn btn--primary btn--sm" href="faq.html">Read the FAQ</a><a class="btn btn--outline btn--sm" href="index.html">Back home</a></div>
        </div>`;
      }
      A.toast('Message sent. We will be in touch.');
    });

    A.$$('textarea', form).forEach((textarea) => {
      const count = form.querySelector('[data-count]');
      if (count) {
        const update = () => { count.textContent = textarea.value.length + ' / 800'; };
        textarea.addEventListener('input', update);
        update();
      }
    });
  }

  /* --- FAQ ----------------------------------------------------------------- */

  function initFaq(A) {
    const D = A.data;
    const nav = A.$('[data-faq-nav]');
    const list = A.$('[data-faq-list]');
    const search = A.$('[data-faq-search]');
    if (!nav || !list) return;
    const state = { cat: 'All', q: '' };

    const render = () => {
      const q = state.q.toLowerCase();
      const cats = ['All'].concat(D.faqs.map((f) => f.category));
      nav.innerHTML = cats.map((c) => {
        const count = c === 'All' ? D.faqs.reduce((s, f) => s + f.items.length, 0) : (D.faqs.find((f) => f.category === c) || { items: [] }).items.length;
        return `<button type="button" class="${state.cat === c ? 'is-active' : ''}" data-faq-cat="${A.escape(c)}" aria-pressed="${state.cat === c}">${A.escape(c)} <span class="faq-nav-count">${count}</span></button>`;
      }).join('');

      const groups = D.faqs.filter((f) => state.cat === 'All' || f.category === state.cat).map((group) => {
        const items = group.items.filter((item) => !q || (item.q + ' ' + item.a).toLowerCase().includes(q));
        if (!items.length) return '';
        return `<div class="faq-group">
          <h2 class="faq-group-title">${group.category}</h2>
          <div class="accordion accordion--bordered">
            ${items.map((item) => `<div class="accordion-item">
              <button class="accordion-trigger" type="button" data-accordion-trigger aria-expanded="false">${A.escape(item.q)}<span class="accordion-icon"></span></button>
              <div class="accordion-panel"><div><div class="accordion-content">${A.escape(item.a)}</div></div></div>
            </div>`).join('')}
          </div>
        </div>`;
      }).join('');

      list.innerHTML = groups || A.emptyState({ icon: 'help', title: 'No answers match that.', text: 'Try a different word, or ask us directly.', actions: '<a class="btn btn--primary btn--sm" href="contact.html">Contact us</a><button class="btn btn--outline btn--sm" type="button" data-faq-reset>Clear search</button>' });
    };

    nav.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-faq-cat]');
      if (btn) { state.cat = btn.dataset.faqCat; render(); }
    });
    list.addEventListener('click', (e) => {
      if (e.target.closest('[data-faq-reset]')) { state.q = ''; if (search) search.value = ''; render(); }
    });
    if (search) search.addEventListener('input', () => { state.q = search.value.trim(); render(); });
    if (!isPrerendered()) render();
  }

  /* --- Blog ---------------------------------------------------------------- */

  function blogCard(A, post, index) {
    const p = A.product(post.productId);
    return `<a class="blog-card reveal" href="blog-post.html?post=${post.slug}">
      <div class="blog-card-media"><img src="${post.image || A.productArt(p, index % p.colors.length, 2)}" alt="" loading="lazy"></div>
      <div class="blog-card-meta"><span>${post.category}</span><span>&middot;</span><span>${A.formatDate(post.date)}</span><span>&middot;</span><span>${post.readTime} read</span></div>
      <h3 class="blog-card-title">${post.title}</h3>
      <p class="blog-card-excerpt">${post.excerpt}</p>
      <p class="blog-card-author">By ${post.author}</p>
    </a>`;
  }

  function initBlog(A) {
    const D = A.data;
    const feature = A.$('[data-blog-feature]');
    const grid = A.$('[data-blog-grid]');
    const filters = A.$('[data-blog-filters]');
    if (!feature || !grid) return;
    const posts = D.posts.slice().sort((a, b) => b.date.localeCompare(a.date));
    const cats = ['All'].concat(Array.from(new Set(posts.map((p) => p.category))));
    let category = 'All';

    const render = () => {
      const featured = posts[0];
      const p = A.product(featured.productId);
      feature.innerHTML = `<a class="blog-feature" href="blog-post.html?post=${featured.slug}">
        <div class="blog-feature-media"><img src="${featured.image || A.productArt(p, 0, 2)}" alt="" loading="lazy"></div>
        <div>
          <div class="blog-feature-meta"><span>Featured story</span><span>&middot;</span><span>${featured.readTime} read</span></div>
          <h2 class="blog-feature-title">${featured.title}</h2>
          <p class="blog-feature-excerpt">${featured.excerpt}</p>
          <span class="text-btn" style="margin-top:20px">Read the story ${A.icon('arrow-right', 'icon--sm')}</span>
        </div>
      </a>`;
      if (filters) filters.innerHTML = cats.map((c) => `<button class="pill ${category === c ? 'is-active' : ''}" type="button" data-blog-filter="${c}" aria-pressed="${category === c}">${c}</button>`).join('');
      const shown = posts.slice(1).filter((post) => category === 'All' || post.category === category);
      grid.innerHTML = shown.length ? shown.map((post, i) => blogCard(A, post, i)).join('') : `<div class="blog-empty">${A.emptyState({ icon: 'quote', title: 'No stories in that drawer yet.', text: 'Try another category, or read the featured story above.', actions: '<button class="btn btn--outline btn--sm" type="button" data-blog-filter="All">All stories</button>' })}</div>`;
      A.observeReveal(grid);
    };

    if (filters) filters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-blog-filter]');
      if (btn) { category = btn.dataset.blogFilter; render(); }
    });
    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-blog-filter]');
      if (btn) { category = btn.dataset.blogFilter; render(); }
    });
    if (!isPrerendered()) render();
  }

  function initBlogPost(A) {
    const D = A.data;
    const host = document.getElementById('blog-post-app');
    if (!host) return;
    const slug = A.params().get('post');
    const post = D.posts.find((p) => p.slug === slug) || D.posts[0];
    const cover = A.product(post.productId);
    let h2 = 0;
    const headings = post.content.filter((b) => b.type === 'h2').map((b) => ({ id: 'section-' + (++h2), text: b.text }));
    let n = 0;
    const body = post.content.map((block) => {
      if (block.type === 'h2') { n++; return `<h2 id="section-${n}">${block.text}</h2>`; }
      if (block.type === 'quote') return `<blockquote>${block.text}</blockquote>`;
      return `<p>${block.text}</p>`;
    }).join('');
    const related = D.posts.filter((p) => p.slug !== post.slug).slice(0, 3);

    if (!isPrerendered() || A.params().get('post')) {
    host.innerHTML = `<div class="reading-progress" data-reading-progress></div>
      <div class="container article">
        <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${A.icon('chevron-right')}<a href="blog.html">Blog</a>${A.icon('chevron-right')}<span aria-current="page">${post.category}</span></nav>
        <header class="article-hero">
          <div class="article-hero-meta"><span>${post.category}</span><span>&middot;</span><span>${A.formatDate(post.date)}</span><span>&middot;</span><span>${post.readTime} read</span></div>
          <h1 class="article-hero-title">${post.title}</h1>
          <p class="article-hero-excerpt">${post.excerpt}</p>
          <div class="article-hero-author"><span class="article-hero-avatar">${post.author.split(' ').map((x) => x[0]).join('')}</span> By ${post.author}</div>
        </header>
        <div class="article-cover"><img src="${post.image || A.productArt(cover, 1 % cover.colors.length, 2)}" alt="" loading="lazy"></div>
        <div class="article-layout">
          <nav class="article-toc" aria-label="In this story"><p class="article-toc-title">In this story</p>${headings.map((h) => `<a href="#${h.id}">${h.text}</a>`).join('')}</nav>
          <div class="article-body">
            <div class="prose">${body}</div>
            <div class="article-tags"><span class="pill">${post.category}</span><span class="pill">Objects</span><span class="pill">Slow living</span></div>
            <div class="article-author-box"><span class="article-author-box-avatar">${post.author.split(' ').map((x) => x[0]).join('')}</span><div><p class="article-author-box-name">${post.author}</p><p class="article-author-box-bio">Writes about objects, rooms and the small decisions that make a day. Based in Copenhagen.</p></div></div>
          </div>
          <div class="article-share">
            <span class="article-share-label">Share</span>
            <button type="button" data-share aria-label="Share this story">${A.icon('share')}</button>
            <button type="button" data-copy="${A.escape(window.location.href)}" aria-label="Copy link">${A.icon('external')}</button>
          </div>
        </div>
        <section class="article-related">
          <div class="section-head"><div><span class="eyebrow">Keep reading</span><h2 class="section-head-title" style="font-size:var(--text-xl)">More from the blog.</h2></div><a class="text-btn" href="blog.html">All stories ${A.icon('arrow-right', 'icon--sm')}</a></div>
          <div class="blog-grid">${related.map((p, i) => blogCard(A, p, i)).join('')}</div>
        </section>
      </div>`;

    }

    const progress = A.$('[data-reading-progress]', host);
    if (progress) {
      const update = () => {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = Math.min(100, Math.max(0, (window.scrollY / Math.max(1, total)) * 100)) + '%';
      };
      window.addEventListener('scroll', update, { passive: true });
      update();
    }
    document.title = post.title + ' · Aurelle Blog';
    const setMeta = (property, content) => {
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) { el = document.createElement('meta'); el.setAttribute('property', property); document.head.appendChild(el); }
      el.setAttribute('content', content);
    };
    setMeta('og:title', post.title + ' · Aurelle Blog');
    setMeta('og:description', post.excerpt);
    setMeta('og:image', 'https://jawadiftikhar-dev.github.io/aurelle-ecommerce/assets/img/social/og-default.jpg');
    setMeta('og:type', 'article');
    A.setCanonical('https://jawadiftikhar-dev.github.io/aurelle-ecommerce/blog-post.html?post=' + post.slug);
    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title,
      description: post.excerpt, datePublished: post.date, author: { '@type': 'Person', name: post.author },
      publisher: { '@type': 'Organization', name: 'Aurelle' }, image: post.image, mainEntityOfPage: window.location.href
    });
    document.head.appendChild(ld);
    A.observeReveal(host);
  }

  /* --- Returns ------------------------------------------------------------- */

  function initReturns(A) {
    const form = A.$('[data-return-form]');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const orderInput = form.querySelector('[name="order"]');
      const emailInput = form.querySelector('[name="email"]');
      const reason = form.querySelector('[name="reason"]');
      const result = A.$('[data-return-result]');
      let valid = true;
      orderInput.closest('.field').classList.toggle('is-invalid', !orderInput.value.trim());
      emailInput.closest('.field').classList.toggle('is-invalid', !A.isEmail(emailInput.value));
      reason.closest('.field').classList.toggle('is-invalid', !reason.value);
      if (!orderInput.value.trim() || !A.isEmail(emailInput.value) || !reason.value) valid = false;
      if (!valid) return;
      const order = A.orders.find(orderInput.value.trim());
      if (!order || String(order.email).toLowerCase() !== emailInput.value.trim().toLowerCase()) {
        result.className = 'returns-result is-visible';
        result.style.background = 'var(--danger-soft)';
        result.style.color = 'var(--danger)';
        result.innerHTML = `${A.icon('alert-circle', 'icon--sm')} We could not match that order number and email. Try the demo order <strong>AU-2026-10482</strong> with <strong>jordan@avery.com</strong>.`;
        return;
      }
      const rma = 'RMA-' + Math.floor(100000 + Math.random() * 899999);
      result.className = 'returns-result is-visible';
      result.style.background = '';
      result.style.color = '';
      result.innerHTML = `<strong>Return approved · ${rma}</strong><br>A prepaid label has been emailed to ${A.escape(emailInput.value.trim())}. Repack the item in its original packaging and drop it at any carrier location. Refunds are issued within five business days of arrival.`;
      A.toast('Return request approved');
      form.querySelector('button[type="submit"]').textContent = 'Return requested';
      form.querySelector('button[type="submit"]').disabled = true;
    });
  }

  /* --- 404 ----------------------------------------------------------------- */

  function init404(A) {
    const form = A.$('[data-error-search]');
    if (form) form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = form.querySelector('input').value.trim();
      if (q) window.location.href = 'search.html?q=' + encodeURIComponent(q);
    });
  }
})();
