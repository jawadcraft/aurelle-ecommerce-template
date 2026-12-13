/* ==========================================================================
   Home page
   ========================================================================== */

(function () {
  'use strict';

  if (window.A && window.A.ready) setTimeout(init, 0); else document.addEventListener('aurelle:ready', init, { once: true });

  function init() {
    const host = document.getElementById('home-app');
    if (!host || !window.A) return;
    const A = window.A;
    const D = A.data;
    const prerendered = document.querySelector('main').dataset.prerendered === 'true';

    const heroSlides = [
      {
        eyebrow: 'Autumn / Winter 2026',
        title: 'Objects for <em>slower</em> living.',
        text: 'A considered edit of furniture, light and small rituals for the hours that belong to you.',
        primary: { label: 'Shop the collection', href: 'shop.html?collection=quiet-hours' },
        secondary: { label: 'Explore home', href: 'category.html?category=home' },
        productId: 'p15',
        image: 'assets/img/editorial/hero-quiet.webp',
        alt: 'A quiet, considered interior',
        colors: { a: '#e9dfcd', b: '#d6c0a0', ink: '#221d15', accent: '#b2502c' },
        chips: [{ icon: 'truck', strong: 'Free', label: 'shipping over Rs 41,700' }, { icon: 'shield', strong: 'Lifetime', label: 'repairs on leather' }]
      },
      {
        eyebrow: 'Sound & vision',
        title: 'Hear the <em>detail.</em>',
        text: 'Studio-grade audio and field cameras, tuned for people who notice the difference.',
        primary: { label: 'Shop audio & tech', href: 'category.html?category=audio' },
        secondary: { label: 'The Sona headphones', href: 'product.html?slug=sona-studio-headphones' },
        productId: 'p01',
        image: 'assets/img/editorial/hero-audio.webp',
        alt: 'Listening with Aurelle headphones',
        colors: { a: '#28251f', b: '#11100e', ink: '#f3ead9', accent: '#c79560' },
        chips: [{ icon: 'sparkles', strong: '38 hr', label: 'battery life' }, { icon: 'star', strong: '4.8', label: '126 reviews' }]
      },
      {
        eyebrow: 'The quiet hours',
        title: 'A room that <em>exhales.</em>',
        text: 'Warm light, soft texture and ceramics with nothing to prove. The end-of-day collection.',
        primary: { label: 'Shop the edit', href: 'shop.html?collection=quiet-hours' },
        secondary: { label: 'Discover Aurelle', href: 'about.html' },
        productId: 'p12',
        image: 'assets/img/editorial/hero-home.webp',
        alt: 'A warmly lit living space',
        colors: { a: '#e6e4d6', b: '#c8cbb8', ink: '#242a1f', accent: '#68735e' },
        chips: [{ icon: 'leaf', strong: 'Natural', label: 'materials first' }, { icon: 'gift', strong: 'Free', label: 'gift wrapping' }]
      }
    ];

    const hero = () => `
      <section class="hero" data-hero aria-roledescription="carousel" aria-label="Featured collections">
        <h1 class="visually-hidden">Aurelle · Considered objects for the everyday</h1>
        ${heroSlides.map((s, i) => {
          const p = A.product(s.productId);
          return `<div class="hero-slide ${i === 0 ? 'is-active' : ''}" style="--hero-a:${s.colors.a};--hero-b:${s.colors.b};--hero-ink:${s.colors.ink};--hero-accent:${s.colors.accent}" aria-hidden="${i !== 0}">
            <div class="container hero-inner">
              <div class="hero-content">
                <span class="hero-eyebrow">${s.eyebrow}</span>
                <h2 class="hero-title">${s.title}</h2>
                <p class="hero-text">${s.text}</p>
                <div class="hero-cta">
                  <a class="btn btn--hero-primary" href="${s.primary.href}">${s.primary.label} ${A.icon('arrow-right', 'icon--sm')}</a>
                  <a class="btn btn--hero-outline" href="${s.secondary.href}">${s.secondary.label}</a>
                </div>
                <div class="hero-meta">
                  <span class="hero-meta-item">${A.icon('truck')} Carbon-neutral delivery</span>
                  <span class="hero-meta-item">${A.icon('rotate-ccw')} 30-day returns</span>
                  <span class="hero-meta-item">${A.icon('shield')} Lifetime repairs</span>
                </div>
              </div>
              <div class="hero-visual">
                <span class="hero-blob" aria-hidden="true"></span>
                <img class="hero-img" src="${s.image || A.productArt(p, i === 1 ? 1 : 0, 0)}" alt="${A.escape(s.alt || p.name)}" width="900" height="1125" loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async" fetchpriority="${i === 0 ? 'high' : 'auto'}">
                ${s.chips.map((c, ci) => `<span class="hero-chip hero-chip--${ci + 1}">${A.icon(c.icon)}<span><strong>${c.strong}</strong> ${c.label}</span></span>`).join('')}
              </div>
            </div>
          </div>`;
        }).join('')}
        <div class="hero-controls container">
          <div class="hero-dots" role="group" aria-label="Choose a slide">
            ${heroSlides.map((s, i) => `<button class="hero-dot ${i === 0 ? 'is-active' : ''}" type="button" data-hero-dot="${i}" aria-label="Slide ${i + 1}" aria-pressed="${i === 0}"></button>`).join('')}
          </div>
          <div class="hero-arrows">
            <button class="hero-arrow" type="button" data-hero-pause aria-label="Pause slideshow">${A.icon('pause')}</button>
            <button class="hero-arrow" type="button" data-hero-prev aria-label="Previous slide">${A.icon('arrow-left')}</button>
            <button class="hero-arrow" type="button" data-hero-next aria-label="Next slide">${A.icon('arrow-right')}</button>
          </div>
        </div>
      </section>`;

    const tickerItems = ['Complimentary shipping over Rs 41,700', '30-day returns', 'Carbon-neutral delivery', 'Lifetime repairs', 'Designed in Islamabad', 'Secure checkout'];
    const ticker = () => `<div class="ticker" aria-hidden="true"><div class="marquee"><div class="marquee-track">${tickerItems.concat(tickerItems).map((t) => `<span class="marquee-item">${t} ${A.icon('sparkles')}</span>`).join('')}</div></div></div>`;

    const collections = () => `
      <section class="section">
        <div class="container">
          <div class="section-head reveal">
            <div>
              <span class="eyebrow">Curated, not collected</span>
              <h2 class="section-head-title">Three ways to <em class="serif italic">begin.</em></h2>
              <p class="section-head-sub">Small collections with a long point of view. Start with a room, a routine or an object you will carry every day.</p>
            </div>
            <a class="text-btn" href="shop.html">All collections ${A.icon('arrow-right', 'icon--sm')}</a>
          </div>
          <div class="collections">
            ${D.collections.map((c, i) => `
              <a class="collection-card ${i === 0 ? 'collection-card--wide' : ''} reveal" data-delay="${i}" href="shop.html?collection=${c.id}" style="--collection-bg:${c.bg};--collection-ink:${c.ink}">
                <div class="collection-card-top"><span class="eyebrow" style="color:inherit;opacity:.55">${c.eyebrow}</span><span class="collection-card-index">0${i + 1}</span></div>
                <div class="collection-card-art"><img src="${c.image || A.productArt(A.product(c.featured), 0, 0)}" alt="" loading="lazy"></div>
                <div>
                  <h3 class="collection-card-title">${c.title}</h3>
                  <p class="collection-card-sub">${c.sub}</p>
                  <span class="collection-card-link">Explore ${A.icon('arrow-right', 'icon--sm')}</span>
                </div>
              </a>`).join('')}
          </div>
        </div>
      </section>`;

    const productTab = (tag, label, panel, active) => `
      <button class="tab ${active ? 'is-active' : ''}" type="button" role="tab" data-tab-target="${panel}" aria-selected="${active}" aria-controls="panel-${panel}">${label}</button>`;
    const tabPanel = (panel, active) => `<div class="tab-panel ${active ? 'is-active' : ''}" id="panel-${panel}" data-tab-panel="${panel}" role="tabpanel"><div class="product-grid" data-home-grid="${panel}">${A.skeletonCards(4)}</div></div>`;

    const trending = () => `
      <section class="section">
        <div class="container" data-tabs>
          <div class="section-head reveal">
            <div>
              <span class="eyebrow">The edit</span>
              <h2 class="section-head-title">Objects in <em class="serif italic">rotation.</em></h2>
            </div>
            <div class="tabs" role="tablist" aria-label="Product collections">
              ${productTab('new', 'New arrivals', 'new', true)}
              ${productTab('best', 'Bestsellers', 'best', false)}
              ${productTab('trend', 'Trending now', 'trend', false)}
            </div>
          </div>
          ${tabPanel('new', true)}
          ${tabPanel('best', false)}
          ${tabPanel('trend', false)}
          <div class="row center" style="margin-top:36px"><a class="btn btn--outline" href="shop.html">Browse all objects ${A.icon('arrow-right', 'icon--sm')}</a></div>
        </div>
      </section>`;

    const editorial = () => `
      <section class="section">
        <div class="container editorial">
          <div class="editorial-visual reveal">
            <div class="editorial-frame"><img src="assets/img/collections/quiet-hours.webp" alt="A quiet living room styled with Aurelle objects" loading="lazy"></div>
            <div class="editorial-stamp"><span><strong>2016</strong>made slowly<br>ever since</span></div>
          </div>
          <div class="editorial-content reveal" data-delay="1">
            <span class="eyebrow">Our point of view</span>
            <h2 class="editorial-title">Made slowly, <em class="serif italic">on purpose.</em></h2>
            <p class="editorial-text">We work with a small circle of makers who care about the parts you cannot see. Leather that can be repaired. Lamps that can be rewired. Headphones that can be taken apart. The opposite of disposable, without the ceremony.</p>
            <div class="editorial-stats">
              <div class="editorial-stat"><strong>42</strong><span>Countries served</span></div>
              <div class="editorial-stat"><strong>9</strong><span>Partner workshops</span></div>
              <div class="editorial-stat"><strong>10 yr</strong><span>Repair promise</span></div>
            </div>
            <a class="text-btn" href="about.html" style="margin-top:24px">Read our story ${A.icon('arrow-right', 'icon--sm')}</a>
          </div>
        </div>
      </section>`;

    const editorialBanner = () => `
      <section class="section section--tight">
        <div class="container">
          <div class="editorial-banner reveal">
            <img src="assets/img/editorial/hero-home.webp" alt="" loading="lazy">
            <div class="editorial-banner-content">
              <span class="eyebrow">The Quiet Hours &middot; Collection 01</span>
              <h2 class="editorial-banner-title">A room that <em>exhales.</em></h2>
              <p class="editorial-banner-text">Warm light, soft texture and ceramics with nothing to prove. Six objects for the end of the day.</p>
              <div class="editorial-banner-actions">
                <a class="btn btn--light" href="shop.html?collection=quiet-hours">Shop the collection ${A.icon('arrow-right', 'icon--sm')}</a>
                <a class="btn btn--on-photo" href="category.html?category=home">Browse home</a>
              </div>
            </div>
          </div>
        </div>
      </section>`;

    const dealProduct = A.product('p01');
    const deal = () => `
      <section class="section section--tight">
        <div class="container">
          <div class="deal reveal">
            <div>
              <span class="eyebrow" style="color:var(--gold)">The weekly object</span>
              <h2 class="deal-title">Studio sound, <em>softer</em> price.</h2>
              <p class="deal-text">The Sona Studio Headphones in Sand, with 38 hours of battery and lambskin cushions. This week only, with a complimentary travel case.</p>
              <div class="deal-countdown countdown" data-countdown aria-label="Offer countdown">
                <div class="countdown-cell"><div class="countdown-num" data-days>00</div><div class="countdown-label">Days</div></div>
                <div class="countdown-cell"><div class="countdown-num" data-hours>00</div><div class="countdown-label">Hours</div></div>
                <div class="countdown-cell"><div class="countdown-num" data-mins>00</div><div class="countdown-label">Mins</div></div>
                <div class="countdown-cell"><div class="countdown-num" data-secs>00</div><div class="countdown-label">Secs</div></div>
              </div>
              <div class="deal-cta">
                <a class="btn btn--light" href="product.html?slug=${dealProduct.slug}">Shop the headphones ${A.icon('arrow-right', 'icon--sm')}</a>
                <span class="small" style="opacity:.6">Was <s>${A.money(dealProduct.compareAt)}</s> · Now ${A.money(dealProduct.price)}</span>
              </div>
            </div>
            <div class="deal-visual">
              <img src="${A.productArt(dealProduct, 0, 0)}" alt="${dealProduct.name}" loading="lazy">
              <div class="deal-price-tag"><span>This week</span><strong>${A.money(dealProduct.price)}</strong></div>
            </div>
          </div>
        </div>
      </section>`;

    const recentSection = () => `<section class="section section--tight recent-rail" data-recent-section>
        <div class="container">
          <div class="rail-head">
            <div><span class="eyebrow">Pick up where you left off</span><h2 class="section-head-title" style="font-size:var(--text-xl)">Recently viewed</h2></div>
            <div class="rail-nav"><button class="icon-btn" type="button" data-rail="#recent-rail" data-dir="prev" aria-label="Scroll left">${A.icon('arrow-left')}</button><button class="icon-btn" type="button" data-rail="#recent-rail" data-dir="next" aria-label="Scroll right">${A.icon('arrow-right')}</button></div>
          </div>
          <div class="product-rail" id="recent-rail"></div>
        </div>
      </section>`;

    const testimonials = () => `
      <section class="section testimonials">
        <div class="container">
          <span class="eyebrow">In good company</span>
          <h2 class="section-head-title" style="margin-top:10px">Words from the <em class="serif italic">people.</em></h2>
          <div class="testimonial-track" data-testimonial-track>
            ${D.testimonials.map((t, i) => `<div class="testimonial ${i === 0 ? 'is-active' : ''}" aria-hidden="${i !== 0}">
              <div>${A.stars(5, 'stars--lg')}</div>
              <blockquote class="testimonial-quote">${t.quote}</blockquote>
              <p class="testimonial-author"><strong>${t.name}</strong> &middot; ${t.meta}</p>
            </div>`).join('')}
          </div>
          <div class="testimonial-nav" role="group" aria-label="Testimonials">
            ${D.testimonials.map((t, i) => `<button type="button" class="${i === 0 ? 'is-active' : ''}" data-testimonial="${i}" aria-label="Testimonial ${i + 1}" aria-pressed="${i === 0}"></button>`).join('')}
          </div>
        </div>
      </section>`;

    const journal = () => `
      <section class="section">
        <div class="container">
          <div class="section-head reveal">
            <div><span class="eyebrow">The journal</span><h2 class="section-head-title">Notes on living <em class="serif italic">well.</em></h2></div>
            <a class="text-btn" href="blog.html">All stories ${A.icon('arrow-right', 'icon--sm')}</a>
          </div>
          <div class="journal-grid">
            ${D.posts.slice(0, 3).map((post, i) => {
              const p = A.product(post.productId);
              return `<a class="journal-card reveal" data-delay="${i}" href="blog-post.html?post=${post.slug}">
                <div class="journal-card-media"><img src="${post.image || A.productArt(p, i % p.colors.length, 2)}" alt="" loading="lazy"></div>
                <div class="journal-card-meta"><span>${post.category}</span><span>&middot;</span><span>${post.readTime} read</span></div>
                <h3 class="journal-card-title">${post.title}</h3>
                <p class="journal-card-excerpt">${post.excerpt}</p>
              </a>`;
            }).join('')}
          </div>
        </div>
      </section>`;

    const newsletter = () => `
      <section class="section section--tight">
        <div class="container">
          <div class="newsletter-band reveal">
            <span class="eyebrow">Twice a month, no noise</span>
            <h2 class="newsletter-band-title" style="margin-top:10px">A quieter kind of <em class="serif italic">inbox.</em></h2>
            <p class="newsletter-band-text">New objects, studio stories and early access. Join 28,000 people who prefer fewer, better emails.</p>
            <form class="newsletter" data-newsletter novalidate>
              <div class="newsletter-row">
                <input class="newsletter-input" type="email" name="email" placeholder="Your email address" aria-label="Email address" autocomplete="email">
                <button class="newsletter-submit" type="submit" aria-label="Subscribe">${A.icon('arrow-right')}</button>
              </div>
              <p class="newsletter-hint">By subscribing you agree to our <a href="privacy.html">Privacy Policy</a>. Unsubscribe any time.</p>
            </form>
          </div>
        </div>
      </section>`;

    if (!prerendered) host.innerHTML = hero() + ticker() + collections() + trending() + editorial() + editorialBanner() + deal() + recentSection() + testimonials() + journal() + newsletter();

    /* Hero carousel */
    const slides = A.$$('.hero-slide', host);
    const dots = A.$$('[data-hero-dot]', host);
    let heroIndex = 0;
    let heroTimer;
    let heroPlaying = true;
    const showSlide = (n) => {
      heroIndex = (n + slides.length) % slides.length;
      slides.forEach((s, i) => { s.classList.toggle('is-active', i === heroIndex); s.setAttribute('aria-hidden', String(i !== heroIndex)); });
      dots.forEach((d, i) => { d.classList.toggle('is-active', i === heroIndex); d.setAttribute('aria-pressed', String(i === heroIndex)); });
      const active = slides[heroIndex];
      const heroShell = A.$('[data-hero]', host);
      if (active && heroShell) {
        heroShell.style.setProperty('--hero-ink', active.style.getPropertyValue('--hero-ink'));
        heroShell.style.setProperty('--hero-accent', active.style.getPropertyValue('--hero-accent'));
        heroShell.style.setProperty('--hero-a', active.style.getPropertyValue('--hero-a'));
        heroShell.style.setProperty('--hero-b', active.style.getPropertyValue('--hero-b'));
      }
    };
    const startHero = () => {
      clearInterval(heroTimer);
      if (!heroPlaying || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      heroTimer = setInterval(() => showSlide(heroIndex + 1), 7200);
    };
    const pauseBtn = A.$('[data-hero-pause]', host);
    const syncPause = () => {
      if (!pauseBtn) return;
      pauseBtn.innerHTML = A.icon(heroPlaying ? 'pause' : 'play');
      pauseBtn.setAttribute('aria-label', heroPlaying ? 'Pause slideshow' : 'Play slideshow');
    };
    if (pauseBtn) pauseBtn.addEventListener('click', () => { heroPlaying = !heroPlaying; syncPause(); if (heroPlaying) startHero(); else clearInterval(heroTimer); });
    syncPause();
    dots.forEach((d) => d.addEventListener('click', () => { showSlide(Number(d.dataset.heroDot)); startHero(); }));
    const prev = A.$('[data-hero-prev]', host);
    const next = A.$('[data-hero-next]', host);
    if (prev) prev.addEventListener('click', () => { showSlide(heroIndex - 1); startHero(); });
    if (next) next.addEventListener('click', () => { showSlide(heroIndex + 1); startHero(); });
    const heroEl = A.$('[data-hero]', host);
    if (heroEl) {
      heroEl.addEventListener('mouseenter', () => clearInterval(heroTimer));
      heroEl.addEventListener('mouseleave', startHero);
      heroEl.addEventListener('focusin', () => clearInterval(heroTimer));
      heroEl.addEventListener('focusout', startHero);
    }
    startHero();
    showSlide(0);

    /* Product tabs */
    const grids = {
      new: D.products.filter((p) => p.tags.includes('new')).slice(0, 4),
      best: D.products.filter((p) => p.tags.includes('bestseller')).slice(0, 4),
      trend: D.products.filter((p) => p.tags.includes('trending')).slice(0, 4)
    };
    if (!prerendered) {
      Object.keys(grids).forEach((key, i) => {
        setTimeout(() => {
          const grid = A.$(`[data-home-grid="${key}"]`, host);
          if (grid) {
            grid.innerHTML = grids[key].map((p) => A.productCard(p)).join('');
            A.observeReveal(grid);
          }
        }, 360 + i * 120);
      });
    }

    /* Countdown */
    const countdownEl = A.$('[data-countdown]', host);
    if (countdownEl) {
      const end = new Date();
      end.setDate(end.getDate() + 3);
      end.setHours(20, 0, 0, 0);
      const tick = () => {
        const diff = Math.max(0, end - new Date());
        const days = Math.floor(diff / 86400000);
        const hours = Math.floor((diff % 86400000) / 3600000);
        const mins = Math.floor((diff % 3600000) / 60000);
        const secs = Math.floor((diff % 60000) / 1000);
        const set = (sel, value) => { const el = A.$(`[data-${sel}]`, countdownEl); if (el) el.textContent = String(value).padStart(2, '0'); };
        set('days', days); set('hours', hours); set('mins', mins); set('secs', secs);
      };
      tick();
      setInterval(tick, 1000);
    }

    /* Testimonials */
    const quotes = A.$$('.testimonial', host);
    const quoteDots = A.$$('[data-testimonial]', host);
    let quoteIndex = 0;
    const showQuote = (n) => {
      quoteIndex = (n + quotes.length) % quotes.length;
      quotes.forEach((q, i) => { q.classList.toggle('is-active', i === quoteIndex); q.setAttribute('aria-hidden', String(i !== quoteIndex)); });
      quoteDots.forEach((d, i) => { d.classList.toggle('is-active', i === quoteIndex); d.setAttribute('aria-pressed', String(i === quoteIndex)); });
    };
    quoteDots.forEach((d) => d.addEventListener('click', () => showQuote(Number(d.dataset.testimonial))));

    /* Lookbook slider */
    const lookbook = A.$('[data-lookbook]', host);
    if (lookbook) {
      const lookSlides = A.$$('[data-lookbook-slide]', lookbook);
      const lookDots = A.$$('[data-lookbook-dot]', lookbook);
      let lookIndex = 0;
      const showLook = (n) => {
        lookIndex = (n + lookSlides.length) % lookSlides.length;
        lookSlides.forEach((s, i) => { s.classList.toggle('is-active', i === lookIndex); s.setAttribute('aria-hidden', String(i !== lookIndex)); });
        lookDots.forEach((d, i) => { d.classList.toggle('is-active', i === lookIndex); d.setAttribute('aria-pressed', String(i === lookIndex)); });
      };
      const prevLook = A.$('[data-lookbook-prev]', lookbook);
      const nextLook = A.$('[data-lookbook-next]', lookbook);
      if (prevLook) prevLook.addEventListener('click', () => showLook(lookIndex - 1));
      if (nextLook) nextLook.addEventListener('click', () => showLook(lookIndex + 1));
      lookDots.forEach((d) => d.addEventListener('click', () => showLook(Number(d.dataset.lookbookDot))));
      lookbook.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') showLook(lookIndex - 1); if (e.key === 'ArrowRight') showLook(lookIndex + 1); });
    }

    /* Recently viewed */
    const recentWrap = A.$('[data-recent-section]', host);
    const recentRail = A.$('#recent-rail', host);
    const recentItems = A.recent.items();
    if (recentItems.length && recentWrap && recentRail) {
      recentWrap.classList.add('has-items');
      recentRail.innerHTML = recentItems.slice(0, 6).map((p) => A.productCard(p)).join('');
    }

    A.observeReveal(host);
  }
})();
