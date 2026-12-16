# Aurelle

[![Download the complete source](https://img.shields.io/badge/Download-Complete_Source_Code-111111?style=flat-square&logo=github)](https://github.com/jawadcraft/aurelle-ecommerce-template/archive/refs/heads/main.zip)
Prefer to browse the code? [Open the repository](https://github.com/jawadcraft/aurelle-ecommerce-template).
> **Full documentation:** [docs.jawadiftikhar.com/docs/aurelle.html](https://docs.jawadiftikhar.com/docs/aurelle.html) - setup, customisation, deployment and connecting real data.

A complete, premium eCommerce frontend for a fictional international design house. No frameworks, no build step, no backend — just carefully structured HTML, CSS and vanilla JavaScript with a full shopping experience.

**Live site:** <https://aurelle.jawadiftikhar.com/>  
**Repository:** <https://github.com/jawadcraft/aurelle-ecommerce-template>  
**Built by:** [Jawad Iftikhar](https://www.jawadiftikhar.com)

---

## Run it

All assets are local and the scripts are classic deferred scripts, so the site also works when opened directly. For the best experience (and correct URL handling), serve it over HTTP:

```powershell
python -m http.server 8080
```

Then open <http://localhost:8080>. Any static file server works, for example `npx serve .` or the VS Code Live Server extension.

No installation, dependencies or build step.

---

## Pages

| Area | Files |
| --- | --- |
| Home | `index.html` |
| Shop / category / search | `shop.html`, `category.html`, `search.html` |
| Product | `product.html?slug=...` |
| Bag & checkout | `cart.html`, `checkout.html` |
| Saved | `wishlist.html`, `compare.html` |
| Account | `login.html`, `register.html`, `forgot-password.html`, `account.html` |
| Orders | `order-tracking.html`, `order-details.html?order=...` |
| Editorial | `about.html`, `blog.html`, `blog-post.html?post=...` |
| Service & legal | `contact.html`, `faq.html`, `shipping.html`, `returns.html`, `privacy.html`, `terms.html` |
| Errors | `404.html` |

---

## What is included

**Commerce**
- 24 realistic products across six categories and their subcategories, with colourways, sizes, stock, ratings, materials, warranties and original photography by Jawad Iftikhar.
- Advanced shop filtering (category, subcategory, price, colour, size, rating, availability), live search, sorting, grid/list views, active-filter chips, pagination and shareable URL state.
- Product pages with a three-scene photo gallery, hover zoom, variant pricing, size availability and size guide, delivery estimate by ZIP, accordions, review breakdown, review filters, review publishing, related products and recently viewed.
- Cart page and slide-out bag with quantity controls, save for later, free-shipping progress, discount codes and order summary.
- Four-step checkout: contact and shipping, delivery method, payment UI with live card preview and validation, review and place order.
- Wishlist, four-way comparison, quick-view modal and recently viewed history.
- Smart search overlay with product/category suggestions and keyboard support, plus a full search results page.
- Account area with overview, order history, reorder, saved addresses (add/edit/delete/default), wishlist and settings.

**Experience**
- Sticky header, mega menu, mobile navigation, cart drawer, announcement bar.
- Every page ships its complete markup directly in the HTML file — header, footer, overlays and page content. JavaScript hydrates interactions and updates dynamic state; it does not build the initial page.
- Light and dark themes, remembered across visits.
- Toast notifications, skeleton loaders, reveal-on-scroll animations, page transitions and micro-interactions.
- Fully responsive layouts audited at 1440, 1024, 768 and 390 pixels.
- Accessibility audited with axe-core: **0 WCAG A/AA violations** across 24 pages and the quick-view, cart, search and mobile-menu states. Semantic HTML, skip links, focus trapping, inert backgrounds, keyboard support, labelled fields, visible focus, and reduced-motion / reduced-transparency / high-contrast support.
- SEO: unique titles and descriptions, canonical URLs, `noindex` on transactional pages, Open Graph and Twitter cards, JSON-LD (WebSite, Product, BlogPosting), `robots.txt` and a 50-URL `sitemap.xml`.
- Performance: WebP photography with responsive 360w/720w sources, lazy loading, non-blocking fonts, deferred scripts, a preloaded hero image and tabular numerals.

---

## Demo guide

| What | Try this |
| --- | --- |
| Sign in | Any valid email and an 8+ character password. Use `jordan@avery.com` for the seeded demo account name and orders. |
| Order history | Sign in → Account → Orders |
| Track an order | `AU-2026-10482` with `jordan@avery.com` |
| Return an order | Same order number and email on the Returns page |
| Discounts | `AURELLE10` (10% off), `WELCOME15` (15% off), `FREESHIP` (free delivery) |
| Checkout | Add anything to the bag, then complete the four steps. Any card-shaped input is accepted (no real payment). |

All state (bag, wishlist, comparison, recently viewed, theme, account, addresses, orders) is stored in `localStorage` in your browser. Nothing is sent to a server. Clear site data to reset the store.

---

## Hire the developer

This template is free to use. If you want a fully customized version, premium integrations, a production storefront or an entirely new website, I am available for freelance and contract work.

- Portfolio: <https://www.jawadiftikhar.com>
- Contact: <https://www.jawadiftikhar.com#contact>
- Email: <hello@jawadiftikhar.com>
- WhatsApp: [+92 307 6987496](https://wa.me/923076987496)
- All projects: <https://www.jawadiftikhar.com/projects>

I can adapt Aurelle to your brand, connect payments, CMS, auth or dashboards, or build something new from scratch.

---

## Structure

```
aurelle-ecommerce/
├── index.html, shop.html, product.html, cart.html, checkout.html, ...
├── assets/
│   ├── img/                generated product, collection and editorial photography
│   ├── css/
│   │   ├── base.css        design tokens, reset, typography, buttons, forms
│   │   ├── layout.css      header, footer, drawers, modals, product cards
│   │   ├── pages.css       home, shop, product, search, wishlist, compare
│   │   ├── account.css     cart, checkout, auth, account, orders
│   │   └── content.css     about, contact, FAQ, blog, legal, 404
│   └── js/
│       ├── data.js         catalogue and editorial content
│       ├── art.js          SVG artwork fallback
│       ├── app.js          shell, state, storage, cart, wishlist, search, toasts
│       └── pages/          one focused script per page family
├── robots.txt
├── sitemap.xml
├── README.md
└── ASSET-LICENSES.md
```

The CSS is organised by concern and the page JavaScript by page family. Each page ships its markup in the HTML file, including shared chrome and overlays. Shared commerce state lives in `app.js`; page scripts hydrate the existing markup, bind interactions and update only what changes (filters, cart, account, search).

All photography and visual assets in `assets/img` were created by Jawad Iftikhar for this project and are served as responsive WebP. See `ASSET-LICENSES.md` for image, font, icon and trademark details. The SVG artwork generator remains in `art.js` as a graceful fallback if a photograph is ever missing.

---

## License and asset ownership

The source code is MIT licensed - see [LICENSE](LICENSE).

All custom resources - imagery, brand marks, editorial content and other original assets - are the property of Aurelle and are licensed by [Jawad Iftikhar](https://www.jawadiftikhar.com). They are not covered by the MIT license and may not be reused without written permission.
