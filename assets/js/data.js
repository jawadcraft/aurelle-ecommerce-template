/* ==========================================================================
   Aurelle · Beauty catalogue & editorial data
   ========================================================================== */

window.AURELLE_DATA = (function () {
  const categories = [
    { id: 'skincare', name: 'Skincare', tagline: 'The daily ritual.', description: 'Cleansers, serums and moisturizers made for the long conversation your skin has with time.', subcategories: ['Cleansers', 'Serums', 'Moisturizers'], art: 'p01' },
    { id: 'fragrance', name: 'Fragrance', tagline: 'Worn, not announced.', description: 'Eau de parfum, body mists and candles blended in small batches and aged before bottling.', subcategories: ['Eau de Parfum', 'Body Mist', 'Candles', 'Perfume Oils'], art: 'p07' },
    { id: 'body', name: 'Body & Bath', tagline: 'From the neck down.', description: 'Creams, oils and lotions with the same care as the things you put on your face.', subcategories: ['Body Creams', 'Body Oils', 'Lotions', 'Hand Creams'], art: 'p12' },
    { id: 'masks', name: 'Masks & Treatments', tagline: 'A little longer.', description: 'Clay, exfoliators and overnight treatments for the days that ask for more.', subcategories: ['Masks', 'Exfoliators', 'Eye Care'], art: 'p19' },
    { id: 'sun', name: 'Sun Care', tagline: 'Light, handled.', description: 'Mineral protection and after-sun comfort that disappear into the skin.', subcategories: ['Sunscreen', 'After Sun'], art: 'p16' },
    { id: 'sets', name: 'Sets & Gifts', tagline: 'Ready to give.', description: 'Complete rituals, travel sizes and considered gifts in recyclable packaging.', subcategories: ['Gift Sets', 'Travel'], art: 'p22' }
  ];

  const colorsByCategory = {
    skincare: [{ name: 'Botanical', hex: '#b9c4a8', palette: 'sage' }, { name: 'Cloud', hex: '#e3dccd', palette: 'bone' }],
    fragrance: [{ name: 'Amber', hex: '#dfb59c', palette: 'clay' }, { name: 'Ink', hex: '#1f1d1a', palette: 'ink', priceDelta: 15 }],
    body: [{ name: 'Sand', hex: '#d8c4a5', palette: 'sand' }, { name: 'Rose', hex: '#d3b9bd', palette: 'plum' }],
    masks: [{ name: 'Petal', hex: '#d3b9bd', palette: 'plum' }, { name: 'Clay', hex: '#dfb59c', palette: 'clay' }],
    sun: [{ name: 'Sun', hex: '#e3dccd', palette: 'bone' }, { name: 'Sand', hex: '#d8c4a5', palette: 'sand' }],
    sets: [{ name: 'Signature', hex: '#dfb59c', palette: 'clay' }, { name: 'Bone', hex: '#e3dccd', palette: 'bone' }]
  };

  const detailsByCategory = {
    skincare: ['Dermatologist tested', 'Vegan and cruelty-free', 'Fragrance-free formula', 'Recyclable glass packaging', 'Made in small batches'],
    fragrance: ['Eau de parfum concentration', 'Aged six weeks before bottling', 'Recyclable glass bottle', 'Vegan and cruelty-free', 'Made in small batches'],
    body: ['Shea butter and jojoba base', 'Fast-absorbing, non-greasy', 'Vegan and cruelty-free', 'Recyclable glass packaging', 'Made in small batches'],
    masks: ['Kaolin clay and botanical extracts', 'Dermatologist tested', 'Vegan and cruelty-free', 'Recyclable glass packaging', 'Made in small batches'],
    sun: ['Broad-spectrum mineral protection', 'Reef-safe zinc oxide', 'No white cast finish', 'Recyclable glass packaging', 'Dermatologist tested'],
    sets: ['Curated by the Aurelle team', 'Full-size and travel sizes', 'Recyclable gift packaging', 'Includes a handwritten gift note', 'Vegan and cruelty-free']
  };

  const materialsByCategory = {
    skincare: 'Aqua, glycerin, squalane, ceramides, botanical extracts',
    fragrance: 'Natural and synthetic fragrance oils, glass',
    body: 'Shea butter, jojoba oil, vitamin E, glass',
    masks: 'Kaolin clay, rosehip, oat extract, glass',
    sun: 'Zinc oxide, squalane, vitamin E, glass',
    sets: 'Assorted Aurelle formulas, recyclable packaging'
  };

  const shapeByCategory = { skincare: 'bottle', fragrance: 'perfume', body: 'bottle', masks: 'vase', sun: 'bottle', sets: 'journal' };

  const seeds = [
    { id: 'p01', name: 'Ritual Gel Cleanser', category: 'skincare', subcategory: 'Cleansers', price: 38, rating: 4.8, reviewCount: 128, badge: 'Bestseller', tags: ['bestseller', 'trending'], featured: true, tagline: 'A clean start, without the squeak.', description: 'A low-foam gel cleanser with glycerin and oat that lifts the day away and leaves the barrier intact.', weight: '150 ml' },
    { id: 'p02', name: 'Dew Barrier Cream', category: 'skincare', subcategory: 'Moisturizers', price: 64, compareAt: 76, rating: 4.9, reviewCount: 94, badge: 'Editor\'s pick', tags: ['bestseller'], featured: true, sizes: ['50 ml', '100 ml'], oosSizes: ['100 ml'], tagline: 'A drink, not a mask.', description: 'Ceramides, squalane and oat in a weightless cream that settles quickly and keeps the barrier happy all day.', weight: '50 ml' },
    { id: 'p03', name: 'Petal Serum No. 1', category: 'skincare', subcategory: 'Serums', price: 72, rating: 4.7, reviewCount: 76, badge: 'New', tags: ['new', 'trending'], tagline: 'Softness, in a bottle.', description: 'A daily serum with niacinamide and rosehip for an even tone and a calm, glassy finish.', weight: '30 ml' },
    { id: 'p04', name: 'Quiet Clay Mask', category: 'masks', subcategory: 'Masks', price: 48, rating: 4.6, reviewCount: 58, tags: ['trending'], tagline: 'Ten quiet minutes.', description: 'A gentle kaolin mask with oat and rosehip that clears without tightening.', weight: '75 ml' },
    { id: 'p05', name: 'Midnight Repair Serum', category: 'skincare', subcategory: 'Serums', price: 86, compareAt: 98, rating: 4.9, reviewCount: 111, badge: 'Limited', tags: ['limited', 'bestseller'], featured: true, tagline: 'For the hours you are not looking.', description: 'A richer overnight serum with peptides and squalane that works while you sleep and never feels heavy.', weight: '30 ml' },
    { id: 'p06', name: 'Soft Focus Moisturizer', category: 'skincare', subcategory: 'Moisturizers', price: 58, rating: 4.5, reviewCount: 63, tags: ['new'], tagline: 'A little blur, a lot of water.', description: 'A gel-cream with hyaluronic acid that plumps fine lines and sits beautifully under makeup.', weight: '50 ml' },

    { id: 'p07', name: 'Élan Eau de Parfum', category: 'fragrance', subcategory: 'Eau de Parfum', price: 145, rating: 4.8, reviewCount: 167, badge: 'Bestseller', tags: ['bestseller', 'trending'], featured: true, sizes: ['50 ml', '100 ml'], tagline: 'Skin, after the sun.', description: 'Bergamot, fig and sandalwood blended in Grasse and aged six weeks. A warm, skin-close signature.', weight: '50 ml' },
    { id: 'p08', name: 'Amber Veil Eau de Parfum', category: 'fragrance', subcategory: 'Eau de Parfum', price: 168, rating: 4.9, reviewCount: 89, badge: 'Limited', tags: ['limited'], sizes: ['50 ml', '100 ml'], tagline: 'A sweater for the senses.', description: 'Amber, iris and a dry cedar finish. Quiet enough for the office, warm enough for the evening.', weight: '50 ml' },
    { id: 'p09', name: 'Fig & Linen Body Mist', category: 'fragrance', subcategory: 'Body Mist', price: 52, rating: 4.6, reviewCount: 44, tags: ['new'], tagline: 'A lighter way to wear it.', description: 'A soft body mist of fig leaf, linen and white musk. Made for the middle of the day.', weight: '100 ml' },
    { id: 'p10', name: 'Nocturne Candle', category: 'fragrance', subcategory: 'Candles', price: 68, rating: 4.9, reviewCount: 203, badge: 'Bestseller', tags: ['bestseller', 'trending'], featured: true, tagline: 'Cedar, fig leaf and quiet.', description: 'Hand-poured coconut-soy wax with cedar, fig leaf and a dry, smoky finish. Sixty hours of burn time.', weight: '340 g' },
    { id: 'p11', name: 'Salt Air Perfume Oil', category: 'fragrance', subcategory: 'Perfume Oils', price: 96, rating: 4.7, reviewCount: 37, tags: ['new'], tagline: 'Close to the skin.', description: 'A roll-on oil of sea salt, vetiver and white amber that stays where you put it.', weight: '10 ml' },

    { id: 'p12', name: 'Silk Body Cream', category: 'body', subcategory: 'Body Creams', price: 54, rating: 4.8, reviewCount: 82, badge: 'Bestseller', tags: ['bestseller'], featured: true, sizes: ['100 ml', '200 ml'], tagline: 'The good kind of weight.', description: 'A whipped body cream with shea and jojoba that sinks in fast and leaves a soft, non-greasy finish.', weight: '200 ml' },
    { id: 'p13', name: 'Salt & Silk Body Oil', category: 'body', subcategory: 'Body Oils', price: 46, rating: 4.6, reviewCount: 61, tags: ['trending'], tagline: 'Warm, not greasy.', description: 'A fast-absorbing body oil of jojoba, sea salt and a little vetiver. For after the bath, before the sheets.', weight: '100 ml' },
    { id: 'p14', name: 'Everyday Body Lotion', category: 'body', subcategory: 'Lotions', price: 34, rating: 4.5, reviewCount: 57, tags: [], tagline: 'The one you reach for.', description: 'A light daily lotion with oat and vitamin E. No perfume, no fuss, no film.', weight: '250 ml' },
    { id: 'p15', name: 'Hand Cream Trio', category: 'body', subcategory: 'Hand Creams', price: 42, rating: 4.7, reviewCount: 39, badge: 'New', tags: ['new'], tagline: 'Three desks, three creams.', description: 'Three travel hand creams in Fig, Neroli and Unscented. Shea-rich and quick to absorb.', weight: '3 × 30 ml' },

    { id: 'p16', name: 'Mineral Sun Veil SPF 50', category: 'sun', subcategory: 'Sunscreen', price: 44, rating: 4.8, reviewCount: 91, badge: 'Bestseller', tags: ['bestseller'], featured: true, sizes: ['50 ml', '100 ml'], tagline: 'Protection without the cast.', description: 'A reef-safe mineral sunscreen with zinc oxide that blends into every tone and wears beautifully under makeup.', weight: '50 ml' },
    { id: 'p17', name: 'After Sun Milk', category: 'sun', subcategory: 'After Sun', price: 32, rating: 4.6, reviewCount: 28, tags: [], tagline: 'For the day after.', description: 'A cooling milk with aloe and oat for skin that has had a little too much sun.', weight: '150 ml' },
    { id: 'p18', name: 'Daily Glow SPF 30', category: 'sun', subcategory: 'Sunscreen', price: 39, rating: 4.7, reviewCount: 66, tags: ['trending'], tagline: 'Your everyday, upgraded.', description: 'A tinted daily SPF with a soft-focus finish. Sun protection that you will actually wear.', weight: '50 ml' },

    { id: 'p19', name: 'Overnight Mask', category: 'masks', subcategory: 'Masks', price: 62, rating: 4.8, reviewCount: 73, badge: 'Bestseller', tags: ['bestseller'], featured: true, tagline: 'Sleep is part of the formula.', description: 'A sleeping mask with ceramides and panthenol that seals in moisture and calms redness by morning.', weight: '60 ml' },
    { id: 'p20', name: 'Rose Exfoliating Mask', category: 'masks', subcategory: 'Exfoliators', price: 56, rating: 4.6, reviewCount: 41, tags: ['trending'], tagline: 'Soft, not scrubbed.', description: 'A rose enzyme mask with papaya and lactic acid. Ten minutes for smoother skin, no grit.', weight: '75 ml' },
    { id: 'p21', name: 'Eye Rescue Patches', category: 'masks', subcategory: 'Eye Care', price: 28, rating: 4.5, reviewCount: 52, tags: ['new'], tagline: 'Five minutes back.', description: 'Hydrating hydrogel patches with caffeine and hyaluronic acid for tired mornings. Pack of five pairs.', weight: '5 pairs' },

    { id: 'p22', name: 'The Discovery Set', category: 'sets', subcategory: 'Gift Sets', price: 185, compareAt: 210, rating: 4.9, reviewCount: 47, badge: 'Gift', tags: ['bestseller', 'deal'], featured: true, tagline: 'Meet the whole ritual.', description: 'Six of our best-loved formulas in travel sizes, wrapped in a recyclable gift box with a handwritten note.', weight: '6 pieces' },
    { id: 'p23', name: 'Travel Ritual Set', category: 'sets', subcategory: 'Travel', price: 120, rating: 4.7, reviewCount: 33, tags: ['new'], tagline: 'For the carry-on.', description: 'Cleanser, cream, serum and SPF in TSA-friendly sizes. Everything you need for a week away.', weight: '4 pieces' },
    { id: 'p24', name: 'Complete Ritual Set', category: 'sets', subcategory: 'Gift Sets', price: 240, compareAt: 280, rating: 4.8, reviewCount: 22, badge: 'Limited', tags: ['limited', 'deal'], tagline: 'The whole shelf, considered.', description: 'Eight full-size Aurelle essentials in a keepsake box. The gift that takes care of the next six months.', weight: '8 pieces' }
  ];

  const products = seeds.map((p, i) => {
    const slug = p.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    return Object.assign({
      slug,
      rating: 4.7,
      reviewCount: 40 + i * 5,
      badge: '',
      tagline: '',
      description: '',
      details: detailsByCategory[p.category],
      materials: materialsByCategory[p.category],
      colors: colorsByCategory[p.category],
      sizes: [],
      oosSizes: [],
      stock: 16 + (i % 14),
      tags: [],
      featured: false,
      shape: shapeByCategory[p.category],
      warranty: '30-day returns',
      sku: 'AU-' + p.id.toUpperCase(),
      weight: '50 ml'
    }, p);
  });

  const collections = [
    { id: 'quiet-hours', title: 'The Evening Ritual', eyebrow: 'Collection 01', sub: 'Slow down, take it off, put something on.', description: 'Masks, candlelight and the creams you reach for when the day is done.', productIds: ['p04', 'p05', 'p10', 'p12', 'p19', 'p20'], featured: 'p19', image: 'assets/img/editorial/collection-quiet.webp', bg: '#e7e0d2', ink: '#2a241b', accent: '#b2502c' },
    { id: 'everyday-carry', title: 'The Morning Edit', eyebrow: 'Collection 02', sub: 'Cleanse, treat, protect. Repeat.', description: 'The short, effective routine for the first hour of the day.', productIds: ['p01', 'p02', 'p03', 'p16', 'p18', 'p24'], featured: 'p02', image: 'assets/img/editorial/collection-carry.webp', bg: '#ddc9b4', ink: '#2b2118', accent: '#7d4a34' },
    { id: 'sound-and-vision', title: 'The Sun Ritual', eyebrow: 'Collection 03', sub: 'Light, handled properly.', description: 'Mineral protection, after-sun comfort and a tinted glow for the days that start outside.', productIds: ['p16', 'p17', 'p18', 'p22', 'p23'], featured: 'p16', image: 'assets/img/editorial/collection-sound.webp', bg: '#d6dcd4', ink: '#20261d', accent: '#4f5b46' }
  ];

  const testimonials = [
    { quote: 'The Dew Barrier Cream has been on my shelf for a year. It looks better now than the day it arrived and my skin has never been calmer.', name: 'Mara Ellison', meta: 'Verified buyer · Copenhagen' },
    { quote: 'I bought the Élan for a long flight and now wear it every day. Rare that a fragrance is this soft and this memorable.', name: 'Theo Nakamura', meta: 'Verified buyer · Tokyo' },
    { quote: 'Aurelle is the only shop where I trust the photography less than the product. Everything is better in person.', name: 'Ines Duarte', meta: 'Verified buyer · Lisbon' },
    { quote: 'The Discovery Set arrived wrapped like a gift I did not have to give. Small thing, but it mattered.', name: 'Callum Wright', meta: 'Verified buyer · Edinburgh' },
    { quote: 'My Nocturne Candle came back from a service looking new. Five years in and it is still the only one I buy.', name: 'Sofia Lindqvist', meta: 'Verified buyer · Stockholm' }
  ];

  const posts = [
    {
      slug: 'the-morning-ritual', title: 'The morning ritual', category: 'Rituals', date: '2026-11-24', readTime: '6 min', author: 'Mara Ellison', productId: 'p01', image: 'assets/img/editorial/journal-mornings.webp',
      excerpt: 'A case for making the first ten minutes of your skincare the least rushed part of the day.',
      content: [
        { type: 'p', text: 'We are not short of advice about routines. Most of it is about doing more: another layer, another active, another step. This is not that kind of piece.' },
        { type: 'h2', text: 'Start with water' },
        { type: 'p', text: 'A gentle cleanse, lukewarm water, pat dry. The Ritual Gel Cleanser was made for this: enough to lift sunscreen and the night, not so much that your face feels like it needs a rescue cream immediately after.' },
        { type: 'quote', text: 'A slow morning is not a luxury. It is a small act of ownership over the pace of the next sixteen hours.' },
        { type: 'p', text: 'Then one thing that treats, and one that protects. Serum, cream, SPF. Three steps, done well, beat seven steps done while looking at your phone.' }
      ]
    },
    {
      slug: 'how-to-layer-serums', title: 'How to layer serums', category: 'Craft', date: '2026-11-12', readTime: '8 min', author: 'Jonas Feld', productId: 'p03', image: 'assets/img/editorial/journal-serum.webp',
      excerpt: 'What to put on first, what not to mix, and why more is usually not better.',
      content: [
        { type: 'p', text: 'Serums are the concentrated part of the routine, and the easiest place to overdo it. The order is simpler than the shelf suggests: thinnest to thickest, water before oil.' },
        { type: 'h2', text: 'The short version' },
        { type: 'p', text: 'Cleanse. Apply your water-based serum to slightly damp skin. Give it a minute. Follow with a cream to seal it in. If you use an oil, it goes last, pressed in with the palms of your hands.' },
        { type: 'h2', text: 'What not to mix' },
        { type: 'p', text: 'Strong exfoliating acids and retinol in the same layer, on the same night, is a recipe for a red face. Alternate them. And give any new serum two weeks before you decide it is not working.' },
        { type: 'quote', text: 'If your routine needs a diagram, it is probably too long.' },
        { type: 'p', text: 'Our Midnight Repair Serum is rich enough to be the last thing before bed. The Petal Serum is light enough to disappear under sunscreen in the morning.' }
      ]
    },
    {
      slug: 'inside-the-formulation-lab', title: 'Inside the formulation lab', category: 'Design', date: '2026-10-30', readTime: '5 min', author: 'Priya Raman', productId: 'p05', image: 'assets/img/editorial/journal-sound.webp',
      excerpt: 'How a serum goes from a whiteboard to something you want to use every night.',
      content: [
        { type: 'p', text: 'The first version of the Midnight Repair Serum was too sticky. Not in the way you notice at the sink, but in the way you notice at midnight when your hair sticks to your cheek and you decide you will skip it tomorrow.' },
        { type: 'h2', text: 'Texture is a feature' },
        { type: 'p', text: 'We spent three months on the feel alone. The final formula has more squalane and fewer gums. It takes a minute longer to absorb than the version we started with, and it is worth every second.' },
        { type: 'p', text: 'Ingredients came second. Not because they matter less, but because a serum you do not want to wear is a serum that does nothing. Once the texture disappeared into the skin, we could focus on the peptide blend.' },
        { type: 'quote', text: 'The best formulation is the one you stop thinking about. The product gets out of the way of the ritual.' }
      ]
    },
    {
      slug: 'five-products-one-shelf', title: 'Five products, one shelf', category: 'Home', date: '2026-10-16', readTime: '4 min', author: 'Mara Ellison', productId: 'p19', image: 'assets/img/editorial/journal-room.webp',
      excerpt: 'A short shelf for a simple routine, without filling the bathroom with half-used jars.',
      content: [
        { type: 'p', text: 'A shelf is finished when nothing on it is asking for your attention. That is a different goal from “stocked”, and it is usually reached by subtraction.' },
        { type: 'h2', text: 'The five' },
        { type: 'p', text: 'One cleanser worth using. One serum that does something specific. One cream you would buy again. One sunscreen you will actually wear. One treatment for the days that need it.' },
        { type: 'p', text: 'That is it. The quiet is not the absence of products. It is the absence of decisions.' }
      ]
    },
    {
      slug: 'how-we-choose-a-scent', title: 'How we choose a scent', category: 'Design', date: '2026-09-28', readTime: '7 min', author: 'Priya Raman', productId: 'p08', image: 'assets/img/editorial/journal-colour.webp',
      excerpt: 'Amber, fig, cedar: a fragrance wardrobe meant to wear together.',
      content: [
        { type: 'p', text: 'Every season starts with a box of physical samples. No screens. We wear them on skin for three days and argue about them for a week.' },
        { type: 'h2', text: 'The rule of neighbours' },
        { type: 'p', text: 'A scent is never chosen alone. Amber is only warm because it sits next to cedar. Fig is only green because there is a little smoke nearby. We build the collection as a conversation, not a list.' },
        { type: 'quote', text: 'If a fragrance needs a spotlight to work, it is not a fragrance. It is an effect.' },
        { type: 'p', text: 'The final test is time. We keep the samples on a shelf for six months and see which ones we are still happy to wear. Most do not survive. The ones that do tend to be the quieter ones.' }
      ]
    },
    {
      slug: 'the-case-for-buying-once', title: 'The case for buying once', category: 'Journal', date: '2026-09-10', readTime: '6 min', author: 'Jonas Feld', productId: 'p24', image: 'assets/img/editorial/journal-once.webp',
      excerpt: 'Cheap is a price. Expensive is a cost. They are not the same thing.',
      content: [
        { type: 'p', text: 'There is a particular kind of arithmetic that only shows up years later: the fifth replacement of a thing that was never quite right, versus the one thing that was.' },
        { type: 'h2', text: 'Price versus cost' },
        { type: 'p', text: 'A cream that is finished in a month and does nothing is more expensive than one that lasts three months and works. The same is true of a fragrance you own for a decade, or a set you buy once instead of ten small mistakes.' },
        { type: 'p', text: 'This is not an argument for spending more. It is an argument for knowing what you are buying, and for preferring things that can be used up completely to things that collect dust.' },
        { type: 'quote', text: 'Buy once is not about restraint. It is about attention.' }
      ]
    }
  ];

  const faqs = [
    { category: 'Orders & Shipping', items: [
      { q: 'When will my order ship?', a: 'In-stock orders placed before 2pm local time ship the same business day. Sets and gift boxes are packed by hand and may take one extra day.' },
      { q: 'Do you ship internationally?', a: 'Yes. We ship to 42 countries from our warehouses in Copenhagen and New Jersey. Duties and taxes are calculated at checkout for most destinations.' },
      { q: 'Can I change my shipping address after ordering?', a: 'If your order has not shipped, contact us with your order number and we will update it. Once a parcel is in transit, the carrier can usually redirect it.' },
      { q: 'How do I track my order?', a: 'Use the tracking link in your dispatch email, or enter your order number on our tracking page. You can also find it under Orders in your account.' }
    ] },
    { category: 'Returns & Exchanges', items: [
      { q: 'What is your return window?', a: 'Thirty days from delivery for unused items in their original packaging. For hygiene reasons, opened skincare, masks and fragrance cannot be returned unless faulty.' },
      { q: 'How do I start a return?', a: 'Go to the returns page, enter your order number and email, and we will send a prepaid label. Refunds are issued to the original payment method within five business days of arrival.' },
      { q: 'Can I exchange for another shade or size?', a: 'Yes. Start a return and place a new order for the item you want so it is reserved while your return is in transit.' },
      { q: 'What if my order arrived damaged?', a: 'Send a photo to care@aurelle.com within 48 hours of delivery. We will replace it or refund it, and you will not need to return the damaged item.' }
    ] },
    { category: 'Products & Care', items: [
      { q: 'Are your products vegan and cruelty-free?', a: 'All Aurelle formulas are vegan and never tested on animals. Every product page lists its materials and testing status.' },
      { q: 'How should I store my skincare?', a: 'Keep it out of direct sun and away from heat. Most formulas are happy on a shelf; masks and oils prefer a cool cupboard. Use within 12 months of opening.' },
      { q: 'Do you offer a size or volume guide?', a: 'Yes. Products with multiple sizes show a guide on the product page, and our care team can help you choose. Travel sizes are listed in the Sets section.' },
      { q: 'Do you offer gift wrapping?', a: 'Yes: cotton paper, a wax seal and a handwritten card. It is free at checkout; add your message in the gift note field.' }
    ] },
    { category: 'Account & Payment', items: [
      { q: 'Which payment methods do you accept?', a: 'Visa, Mastercard, American Express, PayPal, Apple Pay and Klarna in supported regions. All payments are encrypted and processed by our payment partners.' },
      { q: 'Can I save multiple addresses?', a: 'Yes. Add and label addresses in Account → Addresses. One can be set as your default for faster checkout.' },
      { q: 'How do I reset my password?', a: 'Use the “Forgot password” link on the sign-in page. A reset code is sent to your email and remains valid for 30 minutes.' },
      { q: 'Do you have a loyalty programme?', a: 'Aurelle Circle members earn points on every order, get early access to collections and complimentary gift wrapping. Joining is free with any account.' }
    ] }
  ];

  const orders = [
    {
      id: 'AU-2026-10482', date: '2026-11-18', email: 'jordan@avery.com', status: 'Delivered',
      items: [{ productId: 'p08', qty: 1, color: 'Amber', size: '50 ml' }, { productId: 'p10', qty: 2, color: 'Amber', size: '' }],
      subtotal: 304, shipping: 0, discount: 0, tax: 25.08, total: 329.08,
      payment: { method: 'Visa ending 4242' }, tracking: '1Z999AA10123456784', carrier: 'UPS',
      address: { name: 'Jordan Avery', line1: '48 Bleecker Street', line2: 'Apt 4B', city: 'New York', region: 'NY', postal: '10012', country: 'United States' },
      timeline: [
        { title: 'Order placed', date: 'Nov 18, 2026', done: true },
        { title: 'Processing', date: 'Nov 18, 2026', done: true },
        { title: 'Shipped', date: 'Nov 19, 2026', done: true },
        { title: 'Out for delivery', date: 'Nov 22, 2026', done: true },
        { title: 'Delivered', date: 'Nov 22, 2026', done: true }
      ]
    },
    {
      id: 'AU-2026-10611', date: '2026-12-02', email: 'jordan@avery.com', status: 'Shipped',
      items: [{ productId: 'p01', qty: 1, color: 'Botanical', size: '' }],
      subtotal: 38, shipping: 12, discount: 3.8, tax: 3.83, total: 50.03,
      payment: { method: 'Apple Pay' }, tracking: '1Z999AA10123987652', carrier: 'UPS',
      address: { name: 'Jordan Avery', line1: '48 Bleecker Street', line2: 'Apt 4B', city: 'New York', region: 'NY', postal: '10012', country: 'United States' },
      timeline: [
        { title: 'Order placed', date: 'Dec 2, 2026', done: true },
        { title: 'Processing', date: 'Dec 2, 2026', done: true },
        { title: 'Shipped', date: 'Dec 3, 2026', done: true, current: true },
        { title: 'Out for delivery', date: 'Expected Dec 6', done: false },
        { title: 'Delivered', date: 'Expected Dec 6', done: false }
      ]
    },
    {
      id: 'AU-2026-10704', date: '2026-12-05', email: 'jordan@avery.com', status: 'Processing',
      items: [{ productId: 'p07', qty: 1, color: 'Amber', size: '50 ml' }, { productId: 'p19', qty: 1, color: 'Petal', size: '' }],
      subtotal: 207, shipping: 0, discount: 0, tax: 17.08, total: 224.08,
      payment: { method: 'Visa ending 4242' }, tracking: '', carrier: 'UPS',
      address: { name: 'Jordan Avery', line1: '48 Bleecker Street', line2: 'Apt 4B', city: 'New York', region: 'NY', postal: '10012', country: 'United States' },
      timeline: [
        { title: 'Order placed', date: 'Dec 5, 2026', done: true },
        { title: 'Processing', date: 'Dec 5, 2026', done: true, current: true },
        { title: 'Shipped', date: 'Expected Dec 7', done: false },
        { title: 'Out for delivery', date: 'Expected Dec 9', done: false },
        { title: 'Delivered', date: 'Expected Dec 9', done: false }
      ]
    }
  ];

  const searchTrends = ['Barrier cream', 'Eau de parfum', 'Clay mask', 'Body oil', 'SPF 50', 'Discovery set'];

  products.forEach((p) => {
    p.images = [
      'assets/img/products/' + p.id + '-1.webp',
      'assets/img/products/' + p.id + '-2.webp',
      'assets/img/products/' + p.id + '-3.webp'
    ];
  });

  return { categories, products, collections, testimonials, posts, faqs, orders, searchTrends };
})();
