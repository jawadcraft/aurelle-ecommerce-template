/* ==========================================================================
   Aurelle · Catalogue & editorial data
   ========================================================================== */

window.AURELLE_DATA = (function () {
  const categories = [
    { id: 'audio', name: 'Audio & Tech', tagline: 'Sound, considered.', description: 'Instruments for listening, seeing and recording — built to disappear into the rituals of daily life.', subcategories: ['Headphones', 'Speakers', 'Cameras'], art: 'p01' },
    { id: 'timepieces', name: 'Timepieces', tagline: 'Hours, held.', description: 'Mechanical precision with an unhurried face. Made to be worn for decades, not seasons.', subcategories: ['Automatic', 'Minimal', 'Sport'], art: 'p05' },
    { id: 'leather', name: 'Leather Goods', tagline: 'Carried, not consumed.', description: 'Full-grain leather, cut by hand and finished with a lifetime repair promise.', subcategories: ['Totes', 'Crossbody', 'Wallets', 'Backpacks'], art: 'p08' },
    { id: 'home', name: 'Home & Living', tagline: 'A quieter room.', description: 'Lighting, ceramics and textiles selected for the way they age — and the way they make a room feel.', subcategories: ['Lighting', 'Ceramics', 'Fragrance', 'Furniture', 'Textiles'], art: 'p15' },
    { id: 'beauty', name: 'Beauty & Care', tagline: 'The daily ritual.', description: 'Considered formulas and slow fragrance, made in small batches with ingredients you can pronounce.', subcategories: ['Fragrance', 'Skin', 'Bath'], art: 'p18' },
    { id: 'accessories', name: 'Accessories', tagline: 'The final detail.', description: 'Eyewear, footwear, jewelry and desk objects that finish the thought.', subcategories: ['Eyewear', 'Footwear', 'Jewelry', 'Desk'], art: 'p21' }
  ];

  const products = [
    {
      id: 'p01', slug: 'sona-studio-headphones', name: 'Sona Studio Headphones', category: 'audio', subcategory: 'Headphones',
      price: 349, compareAt: 429, rating: 4.8, reviewCount: 126, badge: 'Bestseller',
      tagline: 'Immersive sound, sculpted comfort.',
      description: 'A closed-back studio headphone tuned for long listening sessions. Memory-foam cushions and a machined aluminium frame keep it light, while 40mm beryllium-coated drivers reveal detail you did not know was there.',
      details: ['40mm beryllium-coated drivers', 'Active noise cancellation with transparency mode', '38-hour battery, USB-C fast charge', 'Foldable aluminium frame with lambskin cushions', 'Bluetooth 5.4 and 3.5mm wired input'],
      materials: 'Aluminium, lambskin leather, recycled memory foam',
      colors: [
        { name: 'Sand', hex: '#d8c4a5', palette: 'sand' },
        { name: 'Ink', hex: '#24211d', palette: 'ink' },
        { name: 'Sage', hex: '#c3cbb6', palette: 'sage' }
      ],
      sizes: [], stock: 14, tags: ['bestseller', 'trending'], featured: true, shape: 'headphones',
      warranty: '2-year warranty', sku: 'AU-SON-001', weight: '285 g'
    },
    {
      id: 'p02', slug: 'rill-portable-speaker', name: 'Rill Portable Speaker', category: 'audio', subcategory: 'Speakers',
      price: 189, rating: 4.7, reviewCount: 84, badge: 'New',
      tagline: 'Room-filling sound in one hand.',
      description: 'A palm-sized speaker with a surprisingly wide stage. The woven aluminium grille is weather-sealed, and a single dial handles power, volume and pairing.',
      details: ['360° sound with passive bass radiator', 'IP67 water and dust resistance', '20-hour battery life', 'Multi-point pairing', 'Recycled aluminium body'],
      materials: 'Recycled aluminium, woven polyester, silicone',
      colors: [
        { name: 'Clay', hex: '#dfb59c', palette: 'clay' },
        { name: 'Ink', hex: '#1f1d1a', palette: 'ink' }
      ],
      sizes: [], stock: 22, tags: ['new', 'trending'], featured: true, shape: 'speaker',
      warranty: '2-year warranty', sku: 'AU-RIL-002', weight: '540 g'
    },
    {
      id: 'p03', slug: 'lumen-field-camera', name: 'Lumen Field Camera', category: 'audio', subcategory: 'Cameras',
      price: 1290, rating: 4.9, reviewCount: 41, badge: 'Limited',
      tagline: 'A camera that slows you down.',
      description: 'A compact mirrorless field camera with a fixed 35mm lens and tactile dials. Weather-sealed, pocketable, and designed to be carried every day rather than saved for occasions.',
      details: ['26MP APS-C sensor', 'Fixed 35mm f/2 lens', 'Weather-sealed magnesium body', 'Optical viewfinder', 'USB-C charging and tethering'],
      materials: 'Magnesium alloy, vegan leather, sapphire glass',
      colors: [
        { name: 'Graphite', hex: '#2b2b2b', palette: 'ink' },
        { name: 'Bone', hex: '#e3dccd', palette: 'bone' }
      ],
      sizes: [], stock: 6, tags: ['limited', 'new'], featured: true, shape: 'camera',
      warranty: '3-year warranty', sku: 'AU-LUM-003', weight: '410 g'
    },
    {
      id: 'p04', slug: 'echo-mini-speaker', name: 'Echo Mini Speaker', category: 'audio', subcategory: 'Speakers',
      price: 129, compareAt: 159, rating: 4.5, reviewCount: 63, badge: 'Save 19%',
      tagline: 'Small footprint, full presence.',
      description: 'The speaker for a bedside table or a small studio. Warm mids, a soft-touch body and a braided cable that matches.',
      details: ['Compact 10cm footprint', '12-hour battery', 'USB-C and 3.5mm input', 'Woven fabric grille'],
      materials: 'Aluminium, wool-blend fabric',
      colors: [
        { name: 'Sage', hex: '#c3cbb6', palette: 'sage' },
        { name: 'Ink', hex: '#1f1d1a', palette: 'ink' }
      ],
      sizes: [], stock: 18, tags: ['deal'], featured: false, shape: 'speaker',
      warranty: '1-year warranty', sku: 'AU-ECH-004', weight: '310 g'
    },
    {
      id: 'p05', slug: 'mire-automatic-36', name: 'Mire Automatic 36', category: 'timepieces', subcategory: 'Automatic',
      price: 1450, rating: 4.9, reviewCount: 58, badge: "Editor's pick",
      tagline: 'Thirty-six millimetres of calm.',
      description: 'A dress watch reduced to its essentials: a domed dial, applied numerals and an exhibition case back. The automatic movement has a 72-hour reserve.',
      details: ['Swiss automatic movement', '36mm stainless steel case', 'Domed sapphire crystal', '72-hour power reserve', 'Italian leather strap with quick release'],
      materials: 'Brushed stainless steel, sapphire, Italian leather',
      colors: [
        { name: 'Bone', hex: '#e3dccd', palette: 'bone' },
        { name: 'Ink', hex: '#1f1d1a', palette: 'ink' },
        { name: 'Plum', hex: '#d3b9bd', palette: 'plum' }
      ],
      sizes: [], stock: 9, tags: ['bestseller'], featured: true, shape: 'watch',
      warranty: '5-year warranty', sku: 'AU-MIR-005', weight: '52 g'
    },
    {
      id: 'p06', slug: 'atlas-chronograph', name: 'Atlas Chronograph', category: 'timepieces', subcategory: 'Sport',
      price: 2180, rating: 4.8, reviewCount: 37, badge: 'Limited',
      tagline: 'Made for the long way round.',
      description: 'A steel chronograph with a tachymeter bezel and lumed indices. The screw-down crown and 100m water resistance make it as capable as it is composed.',
      details: ['Automatic chronograph movement', '41mm brushed steel case', 'Tachymeter bezel', '100m water resistance', 'Quick-release steel bracelet'],
      materials: '316L stainless steel, sapphire crystal',
      colors: [
        { name: 'Midnight', hex: '#1e2529', palette: 'midnight' },
        { name: 'Sand', hex: '#d8c4a5', palette: 'sand' }
      ],
      sizes: [], stock: 5, tags: ['limited'], featured: false, shape: 'watch',
      warranty: '5-year warranty', sku: 'AU-ATL-006', weight: '148 g'
    },
    {
      id: 'p07', slug: 'vale-minimal-watch', name: 'Vale Minimal Watch', category: 'timepieces', subcategory: 'Minimal',
      price: 890, compareAt: 990, rating: 4.6, reviewCount: 72,
      tagline: 'Less, more often.',
      description: 'A thin quartz watch with a brushed case and a plain, legible dial. The sort of thing you forget you are wearing.',
      details: ['Swiss quartz movement', '38mm brushed steel case', '5-year battery', 'Vegetable-tanned leather strap', '50m water resistance'],
      materials: 'Stainless steel, sapphire, vegetable-tanned leather',
      colors: [
        { name: 'Bone', hex: '#e3dccd', palette: 'bone' },
        { name: 'Olive', hex: '#cfcaae', palette: 'olive' }
      ],
      sizes: [], stock: 16, tags: ['deal'], featured: false, shape: 'watch',
      warranty: '3-year warranty', sku: 'AU-VAL-007', weight: '38 g'
    },
    {
      id: 'p08', slug: 'margot-tote', name: 'Margot Tote', category: 'leather', subcategory: 'Totes',
      price: 520, rating: 4.9, reviewCount: 112, badge: 'Bestseller',
      tagline: 'Carries everything, says nothing.',
      description: 'A soft-structured everyday tote in full-grain leather. Fits a laptop, a notebook and a change of plans. Interior pockets keep the small things findable.',
      details: ['Full-grain vegetable-tanned leather', 'Fits a 16-inch laptop', 'Suede-lined interior with zip pocket', 'Magnetic closure', 'Hand-finished edges'],
      materials: 'Full-grain leather, suede lining, brass hardware',
      colors: [
        { name: 'Clay', hex: '#dfb59c', palette: 'clay' },
        { name: 'Ink', hex: '#1f1d1a', palette: 'ink', priceDelta: 20 },
        { name: 'Sand', hex: '#d8c4a5', palette: 'sand' }
      ],
      sizes: [], stock: 11, tags: ['bestseller', 'trending'], featured: true, shape: 'bag',
      warranty: 'Lifetime repair', sku: 'AU-MAR-008', weight: '920 g'
    },
    {
      id: 'p09', slug: 'ferro-crossbody', name: 'Ferro Crossbody', category: 'leather', subcategory: 'Crossbody',
      price: 340, rating: 4.7, reviewCount: 68, badge: 'New',
      tagline: 'Hands free, standards high.',
      description: 'A compact crossbody with an adjustable webbing strap and a quick-access front pocket. Designed for a phone, passport, keys and one good pen.',
      details: ['Full-grain leather body', 'Adjustable webbing strap', 'Brass zip closure', 'Front slip pocket', 'Suede lining'],
      materials: 'Full-grain leather, cotton webbing, brass',
      colors: [
        { name: 'Ink', hex: '#1f1d1a', palette: 'ink' },
        { name: 'Clay', hex: '#dfb59c', palette: 'clay' }
      ],
      sizes: [], stock: 20, tags: ['new'], featured: false, shape: 'bag',
      warranty: 'Lifetime repair', sku: 'AU-FER-009', weight: '410 g'
    },
    {
      id: 'p10', slug: 'fold-card-wallet', name: 'Fold Card Wallet', category: 'leather', subcategory: 'Wallets',
      price: 120, rating: 4.6, reviewCount: 145,
      tagline: 'Six cards, no bulk.',
      description: 'A slim card wallet cut from a single piece of leather and folded rather than stitched. Holds six cards and folded notes.',
      details: ['Single-piece construction', 'Six card slots', 'RFID-blocking lining', 'Hand-burnished edges'],
      materials: 'Full-grain leather, suede lining',
      colors: [
        { name: 'Sand', hex: '#d8c4a5', palette: 'sand' },
        { name: 'Ink', hex: '#1f1d1a', palette: 'ink' },
        { name: 'Sage', hex: '#c3cbb6', palette: 'sage' }
      ],
      sizes: [], stock: 34, tags: ['bestseller'], featured: false, shape: 'wallet',
      warranty: 'Lifetime repair', sku: 'AU-FOL-010', weight: '62 g'
    },
    {
      id: 'p11', slug: 'meridian-backpack', name: 'Meridian Backpack', category: 'leather', subcategory: 'Backpacks',
      price: 280, rating: 4.8, reviewCount: 51,
      tagline: 'For the daily distance.',
      description: 'A lean commuter backpack with a padded laptop sleeve, magnetic roll top and leather base that gets better with weather.',
      details: ['18L capacity', 'Fits 15-inch laptop', 'Magnetic roll-top closure', 'Leather base panel', 'Water-resistant lining'],
      materials: 'Waxed canvas, full-grain leather, recycled nylon lining',
      colors: [
        { name: 'Olive', hex: '#cfcaae', palette: 'olive' },
        { name: 'Ink', hex: '#1f1d1a', palette: 'ink' }
      ],
      sizes: [], stock: 13, tags: ['trending'], featured: false, shape: 'bag',
      warranty: 'Lifetime repair', sku: 'AU-MER-011', weight: '880 g'
    },
    {
      id: 'p12', slug: 'halo-table-lamp', name: 'Halo Table Lamp', category: 'home', subcategory: 'Lighting',
      price: 260, rating: 4.8, reviewCount: 76, badge: 'Bestseller',
      tagline: 'A small circle of evening.',
      description: 'A dimmable table lamp with a linen shade and a warm, high-CRI bulb. The weighted base keeps it steady; the inline dimmer keeps the mood adjustable.',
      details: ['Dimmable 2700K LED included', 'Linen shade', 'Weighted ceramic base', 'Inline rotary dimmer', '1.8m braided cord'],
      materials: 'Linen, glazed ceramic, brass',
      colors: [
        { name: 'Bone', hex: '#e3dccd', palette: 'bone' },
        { name: 'Clay', hex: '#dfb59c', palette: 'clay' }
      ],
      sizes: [], stock: 17, tags: ['bestseller'], featured: true, shape: 'lamp',
      warranty: '2-year warranty', sku: 'AU-HAL-012', weight: '1.4 kg'
    },
    {
      id: 'p13', slug: 'terra-ceramic-vase', name: 'Terra Ceramic Vase', category: 'home', subcategory: 'Ceramics',
      price: 95, rating: 4.7, reviewCount: 39,
      tagline: 'Thrown, not manufactured.',
      description: 'A hand-thrown stoneware vase with an unglazed exterior and a waterproof interior. Each one varies slightly.',
      details: ['Hand-thrown stoneware', 'Waterproof interior glaze', '27cm height', 'Made in small batches'],
      materials: 'Stoneware clay, mineral glaze',
      colors: [
        { name: 'Olive', hex: '#cfcaae', palette: 'olive' },
        { name: 'Bone', hex: '#e3dccd', palette: 'bone' }
      ],
      sizes: [], stock: 25, tags: ['new'], featured: false, shape: 'vase',
      warranty: '1-year warranty', sku: 'AU-TER-013', weight: '1.1 kg'
    },
    {
      id: 'p14', slug: 'nocturne-candle', name: 'Nocturne Candle', category: 'home', subcategory: 'Fragrance',
      price: 68, rating: 4.9, reviewCount: 203, badge: 'Bestseller',
      tagline: 'Cedar, fig leaf and quiet.',
      description: 'A hand-poured soy candle with notes of cedar, fig leaf and a dry, smoky finish. Sixty hours of burn time in a reusable glass vessel.',
      details: ['60-hour burn time', 'Coconut-soy wax blend', 'Cotton wick', 'Reusable hand-blown glass vessel', 'Hand-poured in small batches'],
      materials: 'Coconut-soy wax, cotton wick, glass',
      colors: [
        { name: 'Plum', hex: '#d3b9bd', palette: 'plum' },
        { name: 'Sand', hex: '#d8c4a5', palette: 'sand' }
      ],
      sizes: [], stock: 40, tags: ['bestseller', 'trending'], featured: true, shape: 'candle',
      warranty: 'No warranty', sku: 'AU-NOC-014', weight: '340 g'
    },
    {
      id: 'p15', slug: 'loom-lounge-chair', name: 'Loom Lounge Chair', category: 'home', subcategory: 'Furniture',
      price: 1280, rating: 4.8, reviewCount: 29, badge: 'Made to order',
      tagline: 'Built for the long sit.',
      description: 'A low lounge chair with a solid oak frame and a deep, feather-wrapped seat. Upholstered by hand in a durable bouclé.',
      details: ['Solid FSC oak frame', 'Feather-wrapped foam seat', 'Performance bouclé upholstery', 'Made to order in 4–6 weeks', 'White-glove delivery'],
      materials: 'Oak, wool bouclé, feather-wrapped foam',
      colors: [
        { name: 'Sage', hex: '#c3cbb6', palette: 'sage' },
        { name: 'Clay', hex: '#dfb59c', palette: 'clay' }
      ],
      sizes: [], stock: 4, tags: ['limited'], featured: true, shape: 'chair',
      warranty: '10-year warranty', sku: 'AU-LOO-015', weight: '18 kg'
    },
    {
      id: 'p16', slug: 'pillar-floor-lamp', name: 'Pillar Floor Lamp', category: 'home', subcategory: 'Lighting',
      price: 420, rating: 4.6, reviewCount: 34,
      tagline: 'Light from the corner.',
      description: 'A slender floor lamp with an adjustable linen shade and a foot switch. Designed to light a room without taking it over.',
      details: ['Adjustable linen shade', 'Foot dimmer switch', 'Weighted marble base', '2700K LED included', '2.4m braided cord'],
      materials: 'Linen, steel, honed marble',
      colors: [
        { name: 'Ink', hex: '#1f1d1a', palette: 'ink' },
        { name: 'Bone', hex: '#e3dccd', palette: 'bone' }
      ],
      sizes: [], stock: 8, tags: ['new'], featured: false, shape: 'floorlamp',
      warranty: '2-year warranty', sku: 'AU-PIL-016', weight: '6.2 kg'
    },
    {
      id: 'p17', slug: 'nimbus-throw-blanket', name: 'Nimbus Throw Blanket', category: 'home', subcategory: 'Textiles',
      price: 160, compareAt: 190, rating: 4.9, reviewCount: 88, badge: 'Save 16%',
      tagline: 'The good kind of weight.',
      description: 'A generously sized throw woven from a merino and cotton blend. Soft enough for bare shoulders, sturdy enough for the dog.',
      details: ['130 × 180cm', 'Merino-cotton blend', 'Hand-finished fringe', 'Machine washable, cold', 'Woven in a family mill'],
      materials: 'Merino wool, organic cotton',
      colors: [
        { name: 'Ocean', hex: '#b4c6c9', palette: 'ocean' },
        { name: 'Plum', hex: '#d3b9bd', palette: 'plum' }
      ],
      sizes: [], stock: 21, tags: ['deal', 'bestseller'], featured: false, shape: 'blanket',
      warranty: '2-year warranty', sku: 'AU-NIM-017', weight: '1.2 kg'
    },
    {
      id: 'p18', slug: 'elan-eau-de-parfum', name: 'Élan Eau de Parfum', category: 'beauty', subcategory: 'Fragrance',
      price: 145, rating: 4.8, reviewCount: 167, badge: 'Bestseller',
      tagline: 'Skin, after the sun.',
      description: 'A warm, skin-close fragrance of bergamot, fig and sandalwood. Blended in Grasse and aged for six weeks before bottling.',
      details: ['50ml eau de parfum', 'Top notes: bergamot, fig leaf', 'Heart: iris, cedar', 'Base: sandalwood, amber', 'Vegan and cruelty-free'],
      materials: 'Natural and synthetic fragrance oils, glass',
      colors: [
        { name: 'Plum', hex: '#d3b9bd', palette: 'plum' },
        { name: 'Bone', hex: '#e3dccd', palette: 'bone' }
      ],
      sizes: [], stock: 26, tags: ['bestseller', 'trending'], featured: true, shape: 'perfume',
      warranty: 'No warranty', sku: 'AU-ELA-018', weight: '180 g'
    },
    {
      id: 'p19', slug: 'dew-barrier-serum', name: 'Dew Barrier Serum', category: 'beauty', subcategory: 'Skin',
      price: 72, rating: 4.7, reviewCount: 94,
      tagline: 'A drink, not a mask.',
      description: 'A lightweight barrier serum with squalane, ceramides and oat. Absorbs quickly and leaves no film.',
      details: ['30ml glass bottle', 'Squalane, ceramide NP, oat extract', 'Fragrance-free', 'Dermatologist tested', 'Made in small batches'],
      materials: 'Squalane, ceramides, oat extract, glass',
      colors: [
        { name: 'Sage', hex: '#c3cbb6', palette: 'sage' },
        { name: 'Bone', hex: '#e3dccd', palette: 'bone' }
      ],
      sizes: [], stock: 30, tags: ['new'], featured: false, shape: 'bottle',
      warranty: 'No warranty', sku: 'AU-DEW-019', weight: '90 g'
    },
    {
      id: 'p20', slug: 'salt-silk-body-oil', name: 'Salt & Silk Body Oil', category: 'beauty', subcategory: 'Bath',
      price: 58, rating: 4.6, reviewCount: 61,
      tagline: 'Warm, not greasy.',
      description: 'A fast-absorbing body oil of jojoba, sea salt and a little vetiver. For after the bath, before the sheets.',
      details: ['100ml glass bottle', 'Jojoba, sweet almond, vetiver', 'Mineral-rich sea salt', 'Fragrance is naturally derived', 'Vegan'],
      materials: 'Jojoba oil, sweet almond oil, vetiver, glass',
      colors: [
        { name: 'Clay', hex: '#dfb59c', palette: 'clay' },
        { name: 'Sand', hex: '#d8c4a5', palette: 'sand' }
      ],
      sizes: [], stock: 27, tags: ['trending'], featured: false, shape: 'bottle',
      warranty: 'No warranty', sku: 'AU-SAL-020', weight: '140 g'
    },
    {
      id: 'p21', slug: 'vista-sunglasses', name: 'Vista Sunglasses', category: 'accessories', subcategory: 'Eyewear',
      price: 210, rating: 4.7, reviewCount: 73, badge: 'New',
      tagline: 'A softer kind of sharp.',
      description: 'A rounded acetate frame with polarized lenses and a comfortable keyhole bridge. Comes with a leather case and cleaning cloth.',
      details: ['Italian acetate frame', 'Polarized CR-39 lenses', '100% UV protection', 'Stainless steel hinges', 'Leather case included'],
      materials: 'Acetate, CR-39, stainless steel',
      colors: [
        { name: 'Ink', hex: '#1f1d1a', palette: 'ink' },
        { name: 'Sand', hex: '#d8c4a5', palette: 'sand' }
      ],
      sizes: [], stock: 15, tags: ['new'], featured: false, shape: 'sunglasses',
      warranty: '2-year warranty', sku: 'AU-VIS-021', weight: '28 g'
    },
    {
      id: 'p22', slug: 'studio-sneaker', name: 'Studio Sneaker', category: 'accessories', subcategory: 'Footwear',
      price: 185, rating: 4.6, reviewCount: 132, badge: 'Bestseller',
      tagline: 'Quiet soles, long days.',
      description: 'A low-profile leather sneaker with a cushioned cork footbed and a natural rubber sole. Designed to be worn with everything.',
      details: ['Full-grain leather upper', 'Cork and latex footbed', 'Natural rubber outsole', 'Resoleable construction', 'Made in Portugal'],
      materials: 'Full-grain leather, cork, natural rubber',
      colors: [
        { name: 'Bone', hex: '#e3dccd', palette: 'bone' },
        { name: 'Ocean', hex: '#b4c6c9', palette: 'ocean' },
        { name: 'Clay', hex: '#dfb59c', palette: 'clay' }
      ],
      sizes: ['38', '39', '40', '41', '42', '43', '44', '45'],
      oosSizes: ['38', '45'], stock: 19, tags: ['bestseller', 'trending'], featured: true, shape: 'sneaker',
      warranty: '2-year warranty', sku: 'AU-STU-022', weight: '340 g'
    },
    {
      id: 'p23', slug: 'arc-hoop-earrings', name: 'Arc Hoop Earrings', category: 'accessories', subcategory: 'Jewelry',
      price: 140, rating: 4.8, reviewCount: 47,
      tagline: 'A line, bent well.',
      description: 'Sculptural hoops in recycled sterling silver. Light enough for every day, polished by hand.',
      details: ['Recycled sterling silver', '28mm diameter', 'Hand-polished finish', 'Hypoallergenic posts', 'Made in small batches'],
      materials: 'Recycled sterling silver',
      colors: [
        { name: 'Bone', hex: '#e3dccd', palette: 'bone' },
        { name: 'Ink', hex: '#1f1d1a', palette: 'ink' }
      ],
      sizes: ['S', 'M', 'L'], oosSizes: [], stock: 23, tags: ['new'], featured: false, shape: 'rings',
      warranty: '2-year warranty', sku: 'AU-ARC-023', weight: '8 g'
    },
    {
      id: 'p24', slug: 'alto-leather-journal', name: 'Alto Leather Journal', category: 'accessories', subcategory: 'Desk',
      price: 86, rating: 4.7, reviewCount: 56,
      tagline: 'For thoughts worth keeping.',
      description: 'A refillable leather journal with 160 pages of fountain-pen-friendly paper and a lay-flat binding.',
      details: ['Full-grain leather cover', '160 pages, 100gsm paper', 'Lay-flat binding', 'Refillable insert', 'Elastic closure'],
      materials: 'Full-grain leather, cotton paper',
      colors: [
        { name: 'Clay', hex: '#dfb59c', palette: 'clay' },
        { name: 'Olive', hex: '#cfcaae', palette: 'olive' }
      ],
      sizes: [], stock: 32, tags: ['bestseller'], featured: false, shape: 'journal',
      warranty: 'Lifetime repair', sku: 'AU-ALT-024', weight: '320 g'
    }
  ];

  const collections = [
    {
      id: 'quiet-hours', title: 'The Quiet Hours', eyebrow: 'Collection 01', sub: 'Lighting, ceramics and textiles for the end of the day.',
      description: 'A collection for the hours when the phone goes face down. Warm light, soft texture and objects with nothing to prove.',
      productIds: ['p12', 'p14', 'p15', 'p16', 'p13', 'p17'], featured: 'p15',
      bg: '#e7e0d2', ink: '#2a241b', accent: '#b2502c'
    },
    {
      id: 'everyday-carry', title: 'Everyday Carry', eyebrow: 'Collection 02', sub: 'Leather that learns your shape.',
      description: 'The things that leave the house with you: a tote with room for a day, a wallet that disappears in a pocket, a bag that gets better with weather.',
      productIds: ['p08', 'p09', 'p10', 'p11', 'p24'], featured: 'p08',
      bg: '#ddc9b4', ink: '#2b2118', accent: '#7d4a34'
    },
    {
      id: 'sound-and-vision', title: 'Sound & Vision', eyebrow: 'Collection 03', sub: 'Instruments for looking and listening.',
      description: 'A small edit of audio and camera objects, chosen for how they feel in the hand as much as how they perform.',
      productIds: ['p01', 'p02', 'p03', 'p04'], featured: 'p01',
      bg: '#d6dcd4', ink: '#20261d', accent: '#4f5b46'
    }
  ];

  const testimonials = [
    { quote: 'The tote has been everywhere with me for a year. It looks better now than the day it arrived.', name: 'Mara Ellison', meta: 'Verified buyer · Copenhagen' },
    { quote: 'I bought the Sona headphones for a long flight and now use them at my desk every day. Rare that something is this comfortable and this good.', name: 'Theo Nakamura', meta: 'Verified buyer · Tokyo' },
    { quote: 'Aurelle is the only shop where I trust the photography less than the object. Everything is better in person.', name: 'Ines Duarte', meta: 'Verified buyer · Lisbon' },
    { quote: 'The candle arrived wrapped like a gift I did not have to give. Small thing, but it mattered.', name: 'Callum Wright', meta: 'Verified buyer · Edinburgh' },
    { quote: 'My Mire watch came back from a service looking new. Five years in and it is still the only thing I wear.', name: 'Sofia Lindqvist', meta: 'Verified buyer · Stockholm' }
  ];

  const posts = [
    {
      slug: 'the-art-of-slower-mornings', title: 'The art of slower mornings', category: 'Rituals', date: '2026-11-24', readTime: '6 min',
      author: 'Mara Ellison', excerpt: 'A case for making the first hour of the day the least productive one.', productId: 'p12',
      content: [
        { type: 'p', text: 'We are not short of advice about mornings. Most of it is about optimisation: the cold plunge, the journal, the inbox cleared before the sun. This is not that kind of piece.' },
        { type: 'h2', text: 'Start with the light' },
        { type: 'p', text: 'Before anything else, light. Not the overhead kind, not the blue-white of a phone. A single warm lamp, switched on by hand, is enough to tell the body that the day has started without telling it to hurry.' },
        { type: 'quote', text: 'A slow morning is not a luxury. It is a small act of ownership over the pace of the next sixteen hours.' },
        { type: 'p', text: 'The Halo table lamp was designed for exactly this: a low, warm circle of light, dim enough that you do not feel watched by your own room. Put it somewhere you have to reach for it. Friction is underrated.' },
        { type: 'h2', text: 'Make one thing well' },
        { type: 'p', text: 'Coffee, tea, a piece of toast with too much butter. The thing itself matters less than doing it with your hands and without a second screen. The ritual is the point.' },
        { type: 'p', text: 'Slow mornings are not about doing less. They are about deciding what gets to be first. If you can protect that decision for twenty minutes, the rest of the day is more likely to follow your lead.' }
      ]
    },
    {
      slug: 'a-field-guide-to-leather-care', title: 'A field guide to leather care', category: 'Craft', date: '2026-11-12', readTime: '8 min',
      author: 'Jonas Feld', excerpt: 'What to do, what not to do, and why your bag is supposed to change colour.', productId: 'p08',
      content: [
        { type: 'p', text: 'Full-grain leather is skin, and like skin it prefers to be clean, hydrated and left alone. Most of the damage we see in repairs is not from use. It is from over-care.' },
        { type: 'h2', text: 'The basics' },
        { type: 'p', text: 'Wipe with a dry cloth. Brush off dust. Keep it out of direct sun and away from radiators. That is most of it. Twice a year, use a small amount of neutral conditioner and buff it in with your hands.' },
        { type: 'h2', text: 'What to avoid' },
        { type: 'p', text: 'Silicone polishes, household wipes, leather “soap” that foams. Anything that promises to make it look new is usually stripping the oils that make it last. Patina is not damage.' },
        { type: 'quote', text: 'A mark is a record. We repair structure, not memory.' },
        { type: 'p', text: 'If a strap fails or a seam opens, stop using it and send it to us. Our repair service is included for the life of the piece, and it is easier to fix a small thing than a large one.' }
      ]
    },
    {
      slug: 'inside-the-studio-sound-as-sculpture', title: 'Inside the studio: sound as sculpture', category: 'Design', date: '2026-10-30', readTime: '5 min',
      author: 'Priya Raman', excerpt: 'How a headphone goes from a foam model to something you forget you are wearing.', productId: 'p01',
      content: [
        { type: 'p', text: 'The first version of the Sona was eleven millimetres too heavy. Not in the spec sheet way you notice at a desk, but in the way you notice at hour three of a train ride: the top of your head starts to make itself known.' },
        { type: 'h2', text: 'Weight is a feeling' },
        { type: 'p', text: 'We spent four months on the headband alone. The final frame is machined aluminium, hollowed in three places, with a lambskin cushion that distributes pressure rather than padding it.' },
        { type: 'p', text: 'Sound came second. Not because it matters less, but because a headphone you take off is a headphone that sounds like nothing. Once the shape disappeared, we could tune the drivers for detail rather than drama.' },
        { type: 'quote', text: 'The best industrial design is the kind you stop noticing. The object gets out of the way of the thing you wanted to do.' }
      ]
    },
    {
      slug: 'five-objects-one-quiet-room', title: 'Five objects, one quiet room', category: 'Home', date: '2026-10-16', readTime: '4 min',
      author: 'Mara Ellison', excerpt: 'A short list for making a room feel finished without filling it up.', productId: 'p15',
      content: [
        { type: 'p', text: 'A room is finished when nothing in it is asking for your attention. That is a different goal from “styled”, and it is usually reached by subtraction.' },
        { type: 'h2', text: 'The five' },
        { type: 'p', text: 'One chair worth sitting in. One light at the height of a shoulder. One textile you would touch without being asked. One thing that holds nothing but looks good empty. One thing that is alive, or was.' },
        { type: 'p', text: 'That is it. The quiet is not the absence of objects. It is the absence of decisions.' }
      ]
    },
    {
      slug: 'how-we-choose-a-colour', title: 'How we choose a colour', category: 'Design', date: '2026-09-28', readTime: '7 min',
      author: 'Priya Raman', excerpt: 'Clay, bone, ink, sage: a palette that is meant to age together.', productId: 'p18',
      content: [
        { type: 'p', text: 'Every season starts with a box of physical samples. No screens. We lay them next to each other under three kinds of light and argue for a week.' },
        { type: 'h2', text: 'The rule of neighbours' },
        { type: 'p', text: 'A colour is never chosen alone. Clay is only warm because it sits next to bone. Ink is only soft because sage is nearby. We build palettes as conversations, not as lists.' },
        { type: 'quote', text: 'If a colour needs a spotlight to work, it is not a colour. It is an effect.' },
        { type: 'p', text: 'The final test is time. We keep the samples on a wall for six months and see which ones we are still happy to look at. Most do not survive. The ones that do tend to be the quieter ones.' }
      ]
    },
    {
      slug: 'the-case-for-buying-once', title: 'The case for buying once', category: 'Journal', date: '2026-09-10', readTime: '6 min',
      author: 'Jonas Feld', excerpt: 'Cheap is a price. Expensive is a cost. They are not the same thing.', productId: 'p05',
      content: [
        { type: 'p', text: 'There is a particular kind of arithmetic that only shows up years later: the fifth replacement of a thing that was never quite right, versus the one thing that was.' },
        { type: 'h2', text: 'Price versus cost' },
        { type: 'p', text: 'A watch that is serviced twice in twenty years is cheaper than four watches that are thrown away. The same is true of a bag, a chair, a pair of shoes that can be resoled.' },
        { type: 'p', text: 'This is not an argument for spending more. It is an argument for knowing what you are buying, and for preferring things that can be repaired to things that must be replaced.' },
        { type: 'quote', text: 'Buy once is not about restraint. It is about attention.' }
      ]
    },
    {
      slug: 'a-short-guide-to-refills', title: 'A short guide to refills', category: 'Craft', date: '2026-12-08', readTime: '5 min', author: 'Mara Ellison', productId: 'p02', image: 'assets/img/products/p19-3.webp',
      excerpt: 'What can be refilled, what cannot, and how to keep a favourite formula in rotation for longer.',
      content: [
        { type: 'p', text: 'Refills are not a marketing badge. They are a small design constraint that changes how a bottle is made, cleaned and shipped.' },
        { type: 'h2', text: 'What we refill' },
        { type: 'p', text: 'Glazed ceramic jars, heavy glass bottles and aluminium closures can be refilled many times. Thin-walled tubes and pump mechanisms are harder, so we do not promise what we cannot do well.' },
        { type: 'quote', text: 'The most sustainable package is the one you keep using.' },
        { type: 'h2', text: 'How to do it' },
        { type: 'p', text: 'Rinse the vessel with warm water, let it dry completely, and bring it to a refill point or order a refill pouch. Never top up a product that has changed colour or smell. A clean bottle is half the job.' },
        { type: 'p', text: 'If a pump fails, write to us. We keep spare parts for the products we make, and a five-minute repair is better than a new bottle.' }
      ]
    }
  ];

  const faqs = [
    {
      category: 'Orders & Shipping',
      items: [
        { q: 'When will my order ship?', a: 'In-stock orders placed before 2pm local time ship the same business day. Made-to-order furniture ships in 4–6 weeks, and you will receive a scheduling email before dispatch.' },
        { q: 'Do you ship internationally?', a: 'Yes. We ship to 42 countries from our warehouses in Copenhagen and New Jersey. Duties and taxes are calculated at checkout for most destinations.' },
        { q: 'Can I change my shipping address after ordering?', a: 'If your order has not shipped, contact us with your order number and we will update it. Once a parcel is in transit, the carrier can usually redirect it.' },
        { q: 'How do I track my order?', a: 'Use the tracking link in your dispatch email, or enter your order number on our tracking page. You can also find it under Orders in your account.' }
      ]
    },
    {
      category: 'Returns & Exchanges',
      items: [
        { q: 'What is your return window?', a: 'Thirty days from delivery for unused items in their original packaging. Made-to-order furniture is eligible for exchange only. Beauty products must be unopened.' },
        { q: 'How do I start a return?', a: 'Go to the returns page, enter your order number and email, and we will send a prepaid label. Refunds are issued to the original payment method within five business days of arrival.' },
        { q: 'Can I exchange for another size or colour?', a: 'Yes. Start a return and place a new order for the item you want — this reserves it while your return is in transit. Your refund is issued as soon as the return is scanned.' },
        { q: 'What if my order arrived damaged?', a: 'Send a photo to care@aurelle.com within 48 hours of delivery. We will replace it or refund it, and you will not need to return the damaged item.' }
      ]
    },
    {
      category: 'Products & Care',
      items: [
        { q: 'Do leather goods come with a repair service?', a: 'Yes. Every Aurelle leather piece includes lifetime structural repair. Start a repair request from your account or contact us with photos.' },
        { q: 'How do I care for my leather bag?', a: 'Keep it dry, out of direct sun and away from heat. Wipe with a soft cloth and condition twice a year with a neutral leather balm. Avoid silicone polishes.' },
        { q: 'Are your products tested on animals?', a: 'No. Beauty products are cruelty-free and vegan. Leather and lambskin goods use by-product hides sourced from certified tanneries.' },
        { q: 'Do you offer gift wrapping?', a: 'Yes — cotton paper, a wax seal and a handwritten card. It is free at checkout; add your message in the gift note field.' }
      ]
    },
    {
      category: 'Account & Payment',
      items: [
        { q: 'Which payment methods do you accept?', a: 'Visa, Mastercard, American Express, Apple Pay, PayPal and Klarna in supported regions. All payments are encrypted and processed by our payment partners.' },
        { q: 'Can I save multiple addresses?', a: 'Yes. Add and label addresses in Account → Addresses. One can be set as your default for faster checkout.' },
        { q: 'How do I reset my password?', a: 'Use the “Forgot password” link on the sign-in page. A reset code is sent to your email and remains valid for 30 minutes.' },
        { q: 'Do you have a loyalty programme?', a: 'Aurelle Circle members earn points on every order, get early access to collections and complimentary repairs. Joining is free with any account.' }
      ]
    }
  ];

  const orders = [
    {
      id: 'AU-2026-10482', date: '2026-11-18', email: 'jordan@avery.com', status: 'Delivered',
      items: [{ productId: 'p08', qty: 1, color: 'Clay', size: '' }, { productId: 'p14', qty: 2, color: 'Plum', size: '' }],
      subtotal: 656, shipping: 0, discount: 0, tax: 54.12, total: 710.12,
      payment: { method: 'Visa ending 4242' }, tracking: '1Z999AA10123456784', carrier: 'UPS',
      address: { name: 'Jordan Avery', line1: '48 Bleecker Street', line2: 'Apt 4B', city: 'Islamabad', region: 'Islamabad Capital Territory', postal: '44000', country: 'Pakistan' },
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
      items: [{ productId: 'p01', qty: 1, color: 'Ink', size: '' }],
      subtotal: 349, shipping: 0, discount: 34.9, tax: 26.54, total: 340.64,
      payment: { method: 'Apple Pay' }, tracking: '1Z999AA10123987652', carrier: 'UPS',
      address: { name: 'Jordan Avery', line1: '48 Bleecker Street', line2: 'Apt 4B', city: 'Islamabad', region: 'Islamabad Capital Territory', postal: '44000', country: 'Pakistan' },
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
      items: [{ productId: 'p18', qty: 1, color: 'Plum', size: '' }, { productId: 'p19', qty: 1, color: 'Sage', size: '' }],
      subtotal: 217, shipping: 12, discount: 0, tax: 18.9, total: 247.9,
      payment: { method: 'Visa ending 4242' }, tracking: '', carrier: 'UPS',
      address: { name: 'Jordan Avery', line1: '48 Bleecker Street', line2: 'Apt 4B', city: 'Islamabad', region: 'Islamabad Capital Territory', postal: '44000', country: 'Pakistan' },
      timeline: [
        { title: 'Order placed', date: 'Dec 5, 2026', done: true },
        { title: 'Processing', date: 'Dec 5, 2026', done: true, current: true },
        { title: 'Shipped', date: 'Expected Dec 7', done: false },
        { title: 'Out for delivery', date: 'Expected Dec 9', done: false },
        { title: 'Delivered', date: 'Expected Dec 9', done: false }
      ]
    }
  ];

  const searchTrends = ['Studio headphones', 'Leather tote', 'Linen lamp', 'Eau de parfum', 'Automatic watch', 'Bouclé chair'];

  /* --- Photography ---------------------------------------------------------
     Real, openly licensed photographs (CC0) live in assets/img. Each product
     has a main, detail and editorial frame; collections and journal stories
     have their own editorial image. CREDITS.md lists every source. */

  products.forEach((p) => {
    p.images = [
      'assets/img/products/' + p.id + '-1.webp',
      'assets/img/products/' + p.id + '-2.webp',
      'assets/img/products/' + p.id + '-3.webp'
    ];
  });

  const collectionImages = {
    'quiet-hours': 'assets/img/collections/quiet-hours.webp',
    'everyday-carry': 'assets/img/collections/everyday-carry.webp',
    'sound-and-vision': 'assets/img/collections/sound-vision.webp'
  };
  collections.forEach((c) => { c.image = collectionImages[c.id]; });

  const postImages = {
    'the-art-of-slower-mornings': 'assets/img/journal/slower-mornings.webp',
    'a-field-guide-to-leather-care': 'assets/img/journal/leather-care.webp',
    'inside-the-studio-sound-as-sculpture': 'assets/img/journal/sound-studio.webp',
    'five-objects-one-quiet-room': 'assets/img/journal/quiet-room.webp',
    'how-we-choose-a-colour': 'assets/img/journal/colour-story.webp',
    'the-case-for-buying-once': 'assets/img/journal/buy-once.webp'
  };
  posts.forEach((p) => { p.image = postImages[p.slug]; });

  return { categories, products, collections, testimonials, posts, faqs, orders, searchTrends };
})();
