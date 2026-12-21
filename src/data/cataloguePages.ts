export interface CatalogueChapter {
  number: string;
  title: string;
  subtitle: string;
  pageNumber: number; // 1-indexed
}

export interface CatalogueSwatch {
  name: string;
  hex: string;
}

export interface CataloguePageData {
  pageNumber: number; // 1 to 20
  sectionLabel: string;
  title: string;
  subtitle?: string;
  theme: 'dark-cover' | 'light' | 'ivory' | 'slate' | 'navy-accent';
  layout:
    | 'cover'
    | 'toc'
    | 'benefits'
    | 'showcase-2'
    | 'showcase-3'
    | 'mix-match'
    | 'editorial-4'
    | 'fit-guide'
    | 'how-to-order'
    | 'size-chart'
    | 'back-cover';
  swatches?: CatalogueSwatch[];
  productIds?: string[];
  calloutTitle?: string;
  calloutBody?: string;
}

export const CATALOGUE_CHAPTERS: CatalogueChapter[] = [
  {
    number: '01',
    title: 'Welcome & Uniform Philosophy',
    subtitle: 'Why tailored institutional uniforms build lasting pride',
    pageNumber: 3,
  },
  {
    number: '02',
    title: 'Academic Graduation Regalia',
    subtitle: 'Diploma R450–R800 · Degree R550–R950 · Hats R100/R120',
    pageNumber: 4,
  },
  {
    number: '03',
    title: 'Winter Wear (Tracksuits Only)',
    subtitle: '2PC fleece tracksuits (R330) & 4PC sets with beanie & scarf (R400)',
    pageNumber: 5,
  },
  {
    number: '04',
    title: 'Heritage Schoolwear & Mix-and-Match',
    subtitle: 'Piped blazers, prefect braids, pinafores & knitwear',
    pageNumber: 6,
  },
  {
    number: '05',
    title: 'Summer Wear Uniform Collection',
    subtitle: '2PC Short / Girls Skort (R280) & 3PC Sun-Hat sets (R330) incl. logo',
    pageNumber: 8,
  },
  {
    number: '06',
    title: 'Pre-School Catalog: Mattresses, Tables & Chairs',
    subtitle: 'PVC mattresses (R120/R150), molded plastic tables & stackable chairs',
    pageNumber: 10,
  },
  {
    number: '07',
    title: 'Corporate, Hospitality & Clinical Scrubs',
    subtitle: 'Medical scrubs, mandarin collar sets, tunics & winter puffers',
    pageNumber: 13,
  },
  {
    number: '08',
    title: 'Hi-Vis Workwear & Church Vestments',
    subtitle: 'Reflective conti suits, Pastors Clergy Shirts (R250), cassocks & robes',
    pageNumber: 15,
  },
  {
    number: '09',
    title: 'How To Order, SADC Export & SA Size Guide',
    subtitle: 'SA delivery, Zimbabwe/Namibia/Botswana supply & sizing tables',
    pageNumber: 17,
  },
];

export const CATALOGUE_PAGES: CataloguePageData[] = [
  {
    pageNumber: 1,
    sectionLabel: '2026 Lookbook Magazine',
    title: 'Tich & Al Projects',
    subtitle: 'Summer Wear · Winter Tracksuits · Pre-School Furniture · Graduation · School',
    theme: 'dark-cover',
    layout: 'cover',
    calloutTitle: 'Crafting Excellence. Dressing Success.',
    calloutBody: 'JHB CBD Manufacturing · SA Delivery + Zim, Nam & Botswana (Client Cost)',
  },
  {
    pageNumber: 2,
    sectionLabel: 'Index',
    title: 'Catalogue Contents',
    subtitle: 'Click any chapter below to flip directly to that spread',
    theme: 'ivory',
    layout: 'toc',
    calloutTitle: '2026 Expanded Edition',
    calloutBody: 'Now featuring Winter Polar Fleece Tracksuits, Summer Wear & Pre-School Furniture.',
  },
  {
    pageNumber: 3,
    sectionLabel: 'Chapter 01 · Philosophy',
    title: 'How Tailored Uniforms Elevate Your Brand',
    subtitle: 'Four manufacturing pillars from our President Street, JHB CBD studio',
    theme: 'light',
    layout: 'benefits',
    swatches: [
      { name: 'Heritage Navy', hex: '#0F2547' },
      { name: 'Signature Gold', hex: '#E5C158' },
      { name: 'Obsidian Black', hex: '#0A0A0A' },
      { name: 'Academic Crimson', hex: '#7F1D1D' },
    ],
  },
  {
    pageNumber: 4,
    sectionLabel: 'Chapter 02 · Regalia',
    title: 'Graduation Regalia & Caps',
    subtitle: 'Diploma R450 / R650 / R800 · Degree R550 / R750 / R950 · Hats Adult R120 / Kids R100',
    theme: 'light',
    layout: 'editorial-4',
    productIds: [
      'grad-degree-full-set',
      'grad-diploma-full-set',
      'grad-hat-adult',
      'grad-hat-kids',
    ],
    swatches: [
      { name: 'Sky Grey', hex: '#7DD3FC' },
      { name: 'Royal Blue', hex: '#2563EB' },
      { name: 'Maroon', hex: '#7F1D1D' },
      { name: 'Gold Trim', hex: '#C59B27' },
    ],
    calloutTitle: 'Exact Regalia Pricing',
    calloutBody: 'Gown only, Gown + Belt, or Full Set with adjustable mortarboard hat.',
  },
  {
    pageNumber: 5,
    sectionLabel: 'Chapter 03 · Winter Wear',
    title: 'Winter Tracksuits (2PC & 4PC)',
    subtitle: 'Tracksuits only: Polar fleece jacket lining + pocket logo — R330 (2PC) & R400 (4PC)',
    theme: 'ivory',
    layout: 'editorial-4',
    productIds: [
      'winter-4pc-navy-red-set',
      'winter-4pc-navy-white-chevron',
      'winter-2pc-navy-red-varsity',
      'winter-2pc-navy-lime-hooded',
    ],
    swatches: [
      { name: 'Navy & Red', hex: '#B91C1C' },
      { name: 'Royal & Gold', hex: '#EAB308' },
      { name: 'Black & Sky', hex: '#38BDF8' },
      { name: 'Purple & Gold', hex: '#7C3AED' },
    ],
  },
  {
    pageNumber: 6,
    sectionLabel: 'Chapter 03 · Our Blues & Heritage',
    title: 'School Blazers & Box-Pleat Pinafores',
    subtitle: 'Colour-fast trevira suiting and woven braid trim built for daily scholar pride',
    theme: 'light',
    layout: 'showcase-3',
    productIds: [
      'school-prep-blazer-set',
      'school-braided-prefect-blazer',
      'school-pleated-pinafore',
    ],
    swatches: [
      { name: 'Royal Navy', hex: '#0F2547' },
      { name: 'Bottle Green', hex: '#14532D' },
      { name: 'Maroon', hex: '#7F1D1D' },
      { name: 'Charcoal', hex: '#52525B' },
      { name: 'Royal Blue', hex: '#1D4ED8' },
    ],
  },
  {
    pageNumber: 7,
    sectionLabel: 'Chapter 03 · Mix & Match',
    title: 'The Complete School Wardrobe',
    subtitle: 'Four coordinated pieces that cover summer mornings, winter frost & PE sports days',
    theme: 'slate',
    layout: 'mix-match',
    productIds: [
      'school-vneck-knit-jersey',
      'school-button-cardigan',
      'school-tracksuit-pro',
      'school-sports-team-kit',
    ],
    calloutTitle: '100% Crest Continuity',
    calloutBody: 'We archive your school crest stitch file for instant term-to-term top-ups.',
  },
  {
    pageNumber: 8,
    sectionLabel: 'Chapter 05 · Summer Wear',
    title: 'Summer Short & Girls Skort Sets',
    subtitle: '2PC Short / Girls Skort + Golf Shirt at R280 incl. pocket-size shirt logo',
    theme: 'light',
    layout: 'editorial-4',
    productIds: [
      'summer-navy-orange-skort-set',
      'summer-navy-orange-shorts-set',
      'summer-white-crimson-3pc',
      'summer-sky-yellow-academy-set',
    ],
    swatches: [
      { name: 'Navy & Orange', hex: '#EA580C' },
      { name: 'Sky & Gold', hex: '#38BDF8' },
      { name: 'Crimson', hex: '#DC2626' },
      { name: 'Neon Lime', hex: '#84CC16' },
      { name: 'Turquoise', hex: '#06B6D4' },
    ],
  },
  {
    pageNumber: 9,
    sectionLabel: 'Chapter 05 · 3PC + Sun-Hat Sets',
    title: '3-Piece Academy Packs (R330 incl. Logo)',
    subtitle: 'Short or Girls Skort + Golf Shirt + Summer Hat at R330 incl. school logo',
    theme: 'ivory',
    layout: 'editorial-4',
    productIds: [
      'summer-navy-crimson-3pc-hat',
      'summer-crimson-royal-3pc',
      'summer-orange-black-pack',
      'summer-cream-green-skirt-set',
    ],
    calloutTitle: 'Boys Shorts & Girls Skorts',
    calloutBody: '2PC sets from R280 & 3PC + Sun-Hat sets at R330 incl. pocket logo.',
  },
  {
    pageNumber: 10,
    sectionLabel: 'Chapter 06 · Pre-School Catalog',
    title: 'Waterproof Mattresses & Plastic Sets',
    subtitle: 'Heavy-duty PVC mattresses (R120 & R150) plus molded toddler tables & chairs',
    theme: 'light',
    layout: 'editorial-4',
    productIds: [
      'preschool-nap-mattress-115',
      'preschool-nap-mattress-120',
      'preschool-plastic-table-4chair-set',
      'preschool-stackable-table-chair-bundle',
    ],
    swatches: [
      { name: 'Royal Blue', hex: '#2563EB' },
      { name: 'Signal Red', hex: '#DC2626' },
      { name: 'Sun Yellow', hex: '#EAB308' },
      { name: 'Apple Green', hex: '#22C55E' },
    ],
  },
  {
    pageNumber: 11,
    sectionLabel: 'Chapter 06 · Classroom Seating',
    title: 'Tables, Chairs, Nap Cots & Uniform Packs',
    subtitle: 'Stackable plastic tables, hexagonal craft stations, junior desks & cots',
    theme: 'slate',
    layout: 'editorial-4',
    productIds: [
      'preschool-stackable-plastic-tables',
      'preschool-hexagonal-craft-table',
      'preschool-junior-single-desk',
      'preschool-stackable-nap-cot',
    ],
    calloutTitle: 'Turnkey Crèche Fit-Outs',
    calloutBody: 'Order mattresses, molded plastic tables, chairs & uniforms from one SA supplier.',
  },
  {
    pageNumber: 12,
    sectionLabel: 'Chapter 03 & ECD Highlights',
    title: 'Winter Tracksuits & Crèche Bundles',
    subtitle: 'More polar fleece tracksuit colourways (R330) plus ECD starter bundles',
    theme: 'light',
    layout: 'editorial-4',
    productIds: [
      'winter-2pc-royal-gold-varsity',
      'winter-2pc-navy-pink-sky',
      'ecd-summer-2pc',
      'ecd-summer-3pc',
    ],
    calloutTitle: 'Pocket Logo Included',
    calloutBody: 'Polar fleece inside every Winter tracksuit jacket + pocket-size logo embroidery.',
  },
  {
    pageNumber: 13,
    sectionLabel: 'Chapter 06 · Service Essentials',
    title: 'Corporate, Hospitality & Clinical Scrubs',
    subtitle: 'Polished silhouettes engineered for 12-hour shifts in clinics, salons & hotels',
    theme: 'ivory',
    layout: 'editorial-4',
    productIds: [
      'corp-medical-scrub-set',
      'corp-mandarin-tunic-set',
      'corp-piped-work-tunic',
      'corp-pleated-housekeeping-dress',
    ],
    swatches: [
      { name: 'Ceil Sky', hex: '#60A5FA' },
      { name: 'Clinical White', hex: '#F8FAFC' },
      { name: 'Obsidian', hex: '#18181B' },
      { name: 'Charcoal', hex: '#3F3F46' },
      { name: 'Crimson', hex: '#DC2626' },
    ],
  },
  {
    pageNumber: 14,
    sectionLabel: 'Chapter 06 · Outerwear & Fits',
    title: 'Team Outerwear & Fit Architecture',
    subtitle: 'Heavyweight fleece hoodies, quilted puffers & our 3 tailored fit standards',
    theme: 'slate',
    layout: 'fit-guide',
    productIds: [
      'corp-custom-hoodies',
      'corp-winter-puffer-jacket',
      'school-sports-golf-shirt',
    ],
  },
  {
    pageNumber: 15,
    sectionLabel: 'Chapter 07 · Industrial Safety',
    title: 'Hi-Vis & Site Workwear',
    subtitle: '270gsm D59/J54 cotton-poly twill with 50mm reflective striping at factory rates',
    theme: 'light',
    layout: 'editorial-4',
    productIds: [
      'work-hivis-twotone-jacket',
      'work-insulated-parka',
      'work-reflective-conti-suit',
      'work-reflective-shirt',
    ],
    swatches: [
      { name: 'Fluoro Orange', hex: '#F97316' },
      { name: 'Fluoro Lime', hex: '#A3E635' },
      { name: 'Navy Drill', hex: '#0F2547' },
      { name: 'Signal Red', hex: '#DC2626' },
    ],
  },
  {
    pageNumber: 16,
    sectionLabel: 'Chapter 07 · Faith & Choir',
    title: 'Clergy Shirts, Cassocks & Robes',
    subtitle: 'Pastors Clergy Shirts (R250 · XS–4XL), three-pleat cassocks, robes & Zion sets',
    theme: 'ivory',
    layout: 'editorial-4',
    productIds: [
      'church-pastors-clergy-shirt',
      'church-clergy-cassock',
      'church-pastoral-liturgical-robes',
      'church-zion-uniform-sets',
    ],
    swatches: [
      { name: 'Clergy Black', hex: '#18181B' },
      { name: 'Maroon', hex: '#7F1D1D' },
      { name: 'Royal Purple', hex: '#6D28D9' },
      { name: 'Bottle Green', hex: '#166534' },
    ],
    calloutTitle: 'Congregation Sizing',
    calloutBody: 'Pastors Clergy Shirts R250 in XS–4XL, plus bespoke robe & Zion set runs.',
  },
  {
    pageNumber: 17,
    sectionLabel: 'Chapter 08 · Process',
    title: 'How To Order Your Uniforms',
    subtitle: 'Five transparent steps from Johannesburg CBD workshop to your door',
    theme: 'light',
    layout: 'how-to-order',
  },
  {
    pageNumber: 18,
    sectionLabel: 'Chapter 08 · Sizing',
    title: 'South African Size & Continuity Guide',
    subtitle: 'Standardised learner, adult corporate & academic gown measurements',
    theme: 'ivory',
    layout: 'size-chart',
  },
  {
    pageNumber: 19,
    sectionLabel: 'Turnkey Crèche Highlights',
    title: 'All-In-One Crèche Supply Partner',
    subtitle: 'Combine Summer Wear, Winter Tracksuits, PVC Mattresses (R120/R150) & Tables',
    theme: 'light',
    layout: 'showcase-3',
    productIds: [
      'preschool-nap-mattress-120',
      'preschool-plastic-table-4chair-set',
      'summer-navy-orange-skort-set',
    ],
    calloutTitle: 'SA & Cross-Border Supply',
    calloutBody: 'SA delivery plus Zimbabwe, Namibia & Botswana (at client’s cost).',
  },
  {
    pageNumber: 20,
    sectionLabel: 'Back Cover',
    title: 'Visit Our JHB CBD Studio',
    subtitle: 'President Street, Johannesburg CBD · Open for fittings & bulk consultations',
    theme: 'dark-cover',
    layout: 'back-cover',
  },
];
