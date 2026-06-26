// Shared data: categories, products, combos, FAQ, testimonials.
// All imagery uses the real Flagman product range (assets/).

const CATEGORIES = [
  { id: 'gazebos', name: 'Branded Gazebos', best: 'Aluminium and steel pop-up gazebos for outdoor brand visibility.', img: 'assets/gazebo-3m.png', count: 2 },
  { id: 'flags', name: 'Branded Flags', best: 'Feather, teardrop and telescopic flags built for visibility.', img: 'assets/feather-3m.png', count: 5 },
  { id: 'banners', name: 'Banners & Roll-ups', best: 'A-frames, poppers and roll-up banners for indoor and outdoor.', img: 'assets/rollup-deluxe.png', count: 4 },
  { id: 'walls', name: 'Display Walls & Booths', best: 'Curved and straight banner walls plus fabric pop-up booths.', img: 'assets/wall-straight.png', count: 3 },
  { id: 'furniture', name: 'Furniture & Counters', best: 'Director chairs, folding tables, stretch cloths and counters.', img: 'assets/chair.png', count: 7 },
  { id: 'umbrellas', name: 'Branded Umbrellas', best: 'Six and eight sided umbrellas with weighted bases.', img: 'assets/umbrella-8.png', count: 3 },
  { id: 'combos', name: 'Monthly Combos', best: 'Curated, event-ready bundles updated every month.', img: 'assets/gazebo-3m.png', count: 3 },
];

const PRODUCTS = [
  // Gazebos
  { id: 'gaz3', name: '3m Aluminium Gazebo', cat: 'gazebos', price: 'R 6,850', from: true, rating: 4.9, reviews: 142, ribbon: 'Best Seller', tag: 'best', img: 'assets/gazebo-3m.png' },
  { id: 'gaz6', name: '6m Steel Gazebo', cat: 'gazebos', price: 'R 11,900', from: true, rating: 4.8, reviews: 64, ribbon: null, tag: 'events', img: 'assets/gazebo-6m.png' },
  // Flags
  { id: 'fl2', name: '2m Feather Flag', cat: 'flags', price: 'R 1,090', from: false, rating: 4.8, reviews: 96, ribbon: null, tag: 'best', img: 'assets/feather-2m.png' },
  { id: 'fl3', name: '3m Feather Flag', cat: 'flags', price: 'R 1,290', from: false, rating: 4.9, reviews: 118, ribbon: 'Best Seller', tag: 'best', img: 'assets/feather-3m.png' },
  { id: 'fl4', name: '4m Feather Flag', cat: 'flags', price: 'R 1,590', from: false, rating: 4.9, reviews: 73, ribbon: null, tag: 'latest', img: 'assets/feather-4m.png' },
  { id: 'fltd', name: '3m Teardrop Flag', cat: 'flags', price: 'R 1,250', from: false, rating: 4.8, reviews: 88, ribbon: null, tag: 'best', img: 'assets/teardrop-3m.png' },
  { id: 'fltel', name: 'Telescopic Rectangular Flag', cat: 'flags', price: 'R 1,890', from: false, rating: 4.8, reviews: 33, ribbon: null, tag: 'latest', img: 'assets/telescopic-flag.png' },
  // Banners & roll-ups
  { id: 'baf', name: 'A-Frame Banner', cat: 'banners', price: 'R 1,690', from: false, rating: 4.7, reviews: 41, ribbon: null, tag: 'events', img: 'assets/a-frame.png' },
  { id: 'bpop', name: '1m Popper Banner', cat: 'banners', price: 'R 1,150', from: false, rating: 4.8, reviews: 52, ribbon: 'New', tag: 'latest', img: 'assets/popper.png' },
  { id: 'brs', name: 'Standard Roll-up Banner', cat: 'banners', price: 'R 980', from: false, rating: 4.9, reviews: 211, ribbon: 'Best Seller', tag: 'best', img: 'assets/rollup-standard.png' },
  { id: 'brd', name: 'Deluxe Roll-up Banner', cat: 'banners', price: 'R 1,450', from: false, rating: 4.9, reviews: 134, ribbon: null, tag: 'best', img: 'assets/rollup-deluxe.png' },
  // Display walls & booths
  { id: 'wcv', name: 'Curved Banner Wall', cat: 'walls', price: 'R 7,250', from: true, rating: 4.9, reviews: 28, ribbon: null, tag: 'events', img: 'assets/wall-curved.png' },
  { id: 'wst', name: 'Straight Banner Wall', cat: 'walls', price: 'R 6,950', from: true, rating: 4.9, reviews: 36, ribbon: 'Best Seller', tag: 'best', img: 'assets/wall-straight.png' },
  { id: 'wfb', name: 'Fabric Pop-up Booth', cat: 'walls', price: 'R 8,900', from: true, rating: 4.8, reviews: 19, ribbon: null, tag: 'latest', img: 'assets/fabric-booth.png' },
  // Furniture & counters
  { id: 'fchair', name: 'Branded Director Chair', cat: 'furniture', price: 'R 1,790', from: false, rating: 4.7, reviews: 24, ribbon: null, tag: 'latest', img: 'assets/chair.png' },
  { id: 'ftbig', name: 'Folding Table 1.8m', cat: 'furniture', price: 'R 1,290', from: false, rating: 4.7, reviews: 31, ribbon: null, tag: 'events', img: 'assets/table-big.webp' },
  { id: 'ftsm', name: 'Compact Folding Table', cat: 'furniture', price: 'R 890', from: false, rating: 4.6, reviews: 22, ribbon: null, tag: 'events', img: 'assets/table-small.webp' },
  { id: 'fc15', name: '1.5m Stretch Table Cloth', cat: 'furniture', price: 'R 1,150', from: false, rating: 4.7, reviews: 58, ribbon: null, tag: 'best', img: 'assets/cloth-15.png' },
  { id: 'fc32', name: '3m x 2m Table Cloth', cat: 'furniture', price: 'R 1,490', from: false, rating: 4.8, reviews: 27, ribbon: null, tag: 'latest', img: 'assets/cloth-3x2.png' },
  { id: 'foval', name: 'Oval Promotional Counter', cat: 'furniture', price: 'R 3,950', from: true, rating: 4.8, reviews: 17, ribbon: null, tag: 'latest', img: 'assets/oval-counter.png' },
  { id: 'fpromo', name: 'Promotional Pop-up Counter', cat: 'furniture', price: 'R 2,650', from: true, rating: 4.8, reviews: 23, ribbon: null, tag: 'events', img: 'assets/promo-counter.png' },
  // Umbrellas
  { id: 'um6', name: '6-Sided Branded Umbrella', cat: 'umbrellas', price: 'R 2,250', from: false, rating: 4.8, reviews: 41, ribbon: null, tag: 'best', img: 'assets/umbrella-6.png' },
  { id: 'um8', name: '8-Sided Branded Umbrella', cat: 'umbrellas', price: 'R 2,650', from: false, rating: 4.8, reviews: 35, ribbon: 'New', tag: 'latest', img: 'assets/umbrella-8.png' },
  { id: 'umbase', name: '25kg Concrete Umbrella Base', cat: 'umbrellas', price: 'R 650', from: false, rating: 4.9, reviews: 48, ribbon: null, tag: 'events', img: 'assets/base-concrete.webp' },
];

const COMBOS = [
  {
    id: 'c1',
    name: 'Activation Combo, Compact',
    bestFor: 'Best for outdoor activations',
    price: 'R 9,490',
    img: 'assets/gazebo-3m.png',
    items: [
      '1x 3m Aluminium Gazebo (full colour print)',
      '2x 3m Feather Flags with bases',
      '1x Deluxe Roll-up Banner',
      '1x 1.5m Stretch Table Cloth',
      'Carry bags and setup guide'
    ],
  },
  {
    id: 'c2',
    name: 'Golf Day Combo, Standard',
    bestFor: 'Best for golf days',
    price: 'R 14,250',
    img: 'assets/umbrella-8.png',
    items: [
      '1x 3m Aluminium Gazebo (full colour print)',
      '4x 2m Feather Flags with spikes',
      '2x 8-sided branded umbrellas with bases',
      '1x Standard Roll-up Banner',
      'Logo placement preview included'
    ],
  },
  {
    id: 'c3',
    name: 'Expo Booth Combo, Full Setup',
    bestFor: 'Best for expos, complete event setup',
    price: 'R 22,900',
    img: 'assets/wall-straight.png',
    items: [
      '1x Straight Banner Wall (3 x 2m)',
      '1x 6m Steel Gazebo',
      '4x Branded director chairs',
      '2x Stretch table cloths',
      '2x Deluxe Roll-up Banners',
      'Design Preview Studio approval included'
    ],
  },
];

const FAQS = [
  { q: 'Can I order directly online?', a: 'Yes. Most of our catalogue can be added to cart and paid for online with secure card or EFT. You can also request a quote or chat to our team via WhatsApp before ordering.' },
  { q: 'Can I request a quote before buying?', a: 'Absolutely. Every product page has a Request Quote option. We respond within one working day with bulk pricing where applicable.' },
  { q: 'Can I send my artwork after placing an order?', a: 'Yes. You can upload artwork at checkout, use the Design Preview Studio, or send it later via email or WhatsApp. We will not push your order into production until artwork is approved.' },
  { q: 'Do you help with bulk orders?', a: 'Yes. We work with corporates, event agencies, retailers and franchise groups on multi-unit branded display orders nationwide.' },
  { q: 'Can I preview my branding before production?', a: 'Yes. Our Design Preview Studio lets you upload a logo and see how it sits on gazebos, flags, banners and umbrellas before you place your order.' },
  { q: 'Do you deliver across South Africa?', a: 'Yes. We deliver nationwide from our Johannesburg facility. Production timelines vary by product, but most items dispatch within 7 to 10 working days of artwork approval.' },
];

const TESTIMONIALS = [
  { quote: 'The gazebo and flags combo arrived perfectly printed and on time for our golf day. The team handled every artwork question over WhatsApp.', name: 'Lerato M.', role: 'Marketing Lead, FinTech Co.' },
  { quote: 'Easily the cleanest branded setup we have had at an expo. The preview tool meant zero surprises on print day.', name: 'Daniel K.', role: 'Events Manager' },
  { quote: 'I needed a full corporate activation kit in two weeks. Flagman delivered without a single follow-up call.', name: 'Nadia S.', role: 'Brand Manager, Retail Group' },
];

const USE_CASES = [
  { name: 'Golf Days', detail: 'Branded gazebos, feather flags, umbrellas', img: 'assets/umbrella-8.png' },
  { name: 'Corporate Events', detail: 'Banner walls, roll-ups, chairs', img: 'assets/wall-straight.png' },
  { name: 'Expos', detail: 'Full booth setups and combos', img: 'assets/fabric-booth.png' },
  { name: 'Retail Promotions', detail: 'Storefront flags and roll-up banners', img: 'assets/rollup-deluxe.png' },
  { name: 'Outdoor Activations', detail: 'Gazebos, table cloths, signage', img: 'assets/gazebo-3m.png' },
  { name: 'Car Dealerships', detail: 'Forecourt flags and A-frames', img: 'assets/a-frame.png' },
];

const BENEFITS = [
  { icon: 'cart', title: 'Online checkout', body: 'Secure card, EFT and PayFast supported.' },
  { icon: 'whatsapp', title: 'WhatsApp support', body: 'Real humans, no bots. Reply within minutes.' },
  { icon: 'upload', title: 'Artwork upload', body: 'PDF, AI, EPS, SVG, PNG and JPG accepted.' },
  { icon: 'package', title: 'Bulk branding', body: 'Volume pricing for events and corporates.' },
  { icon: 'award', title: 'SA-based supplier', body: 'Nationwide delivery from Johannesburg.' },
];

// Gallery tiles built from the real range.
const GALLERY = [
  { img: 'assets/gazebo-3m.png', label: '3M ALUMINIUM GAZEBO', size: 'lg' },
  { img: 'assets/feather-3m.png', label: 'FEATHER FLAGS', size: 'md' },
  { img: 'assets/rollup-deluxe.png', label: 'ROLL-UP BANNER', size: 'md' },
  { img: 'assets/chair.png', label: 'DIRECTOR CHAIR', size: 'md' },
  { img: 'assets/umbrella-8.png', label: 'PATIO UMBRELLA', size: 'md' },
  { img: 'assets/wall-straight.png', label: 'BANNER WALL', size: 'lg' },
  { img: 'assets/a-frame.png', label: 'A-FRAME BANNER', size: 'md' },
];

window.CATEGORIES = CATEGORIES;
window.PRODUCTS = PRODUCTS;
window.COMBOS = COMBOS;
window.FAQS = FAQS;
window.TESTIMONIALS = TESTIMONIALS;
window.USE_CASES = USE_CASES;
window.BENEFITS = BENEFITS;
window.GALLERY = GALLERY;
