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
    subtitle: 'Degree, diploma, ECD junior sets, mortarboards & hire',
    pageNumber: 4,
  },
  {
    number: '03',
    title: 'Heritage Schoolwear & Mix-and-Match',
    subtitle: 'Piped blazers, prefect braids, pinafores, knitwear & tracksuits',
    pageNumber: 6,
  },
  {
    number: '04',
    title: 'Summer Wear Uniform Collection',
    subtitle: 'Embroidered polo & skort, shorts & 3-piece sun-hat sets',
    pageNumber: 8,
  },
  {
    number: '05',
    title: 'Pre-School Catalog: Mattresses, Tables & Chairs',
    subtitle: 'Waterproof nap mattresses, toddler tables, stackable chairs & cots',
    pageNumber: 10,
  },
  {
    number: '06',
    title: 'Corporate, Hospitality & Clinical Scrubs',
    subtitle: 'Medical scrubs, mandarin collar sets, tunics & winter puffers',
    pageNumber: 14,
  },
  {
    number: '07',
    title: 'Hi-Vis Workwear & Church Vestments',
    subtitle: 'Reflective conti suits, safety parkas, cassocks & guild dresses',
    pageNumber: 16,
  },
  {
    number: '08',
    title: 'How To Order & SA Size Guide',
    subtitle: '5-step ordering flow, embroidery continuity & sizing tables',
    pageNumber: 18,
  },
];

export const CATALOGUE_PAGES: CataloguePageData[] = [
  {
    pageNumber: 1,
    sectionLabel: '2026 Lookbook Magazine',
    title: 'Tich & Al Projects',
    subtitle: 'Summer Wear · Pre-School Furniture · Graduation · School · Workwear',
    theme: 'dark-cover',
    layout: 'cover',
    calloutTitle: 'Crafting Excellence. Dressing Success.',
    calloutBody: 'Direct Johannesburg CBD Manufacturing · Nationwide SA Delivery',
  },
  {
    pageNumber: 2,
    sectionLabel: 'Index',
    title: 'Catalogue Contents',
    subtitle: 'Click any chapter below to flip directly to that spread',
    theme: 'ivory',
    layout: 'toc',
    calloutTitle: '2026 Expanded Edition',
    calloutBody: 'Now featuring our Summer Wear Sets & Pre-School Furniture Catalog.',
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
    title: 'Academic Excellence',
    subtitle: 'Heavyweight matte gabardine degree & diploma regalia crafted for ceremony day',
    theme: 'light',
    layout: 'showcase-2',
    productIds: ['grad-degree-full-set', 'grad-diploma-full-set'],
    swatches: [
      { name: 'Crimson', hex: '#DC2626' },
      { name: 'Maroon', hex: '#7F1D1D' },
      { name: 'Royal Gold', hex: '#C59B27' },
      { name: 'Obsidian', hex: '#18181B' },
    ],
    calloutTitle: 'Faculty Colour Stoles',
    calloutBody: 'Custom satin sash piping for every college, varsity & TVET faculty.',
  },
  {
    pageNumber: 5,
    sectionLabel: 'Chapter 02 · Junior & Hire',
    title: 'ECD Graduations & Ceremony Hire',
    subtitle: 'Full junior regalia, flexible hire packages & reinforced mortarboards',
    theme: 'ivory',
    layout: 'showcase-3',
    productIds: ['grad-ecd-junior-set', 'grad-rental-package', 'grad-mortarboard-cap'],
    calloutTitle: 'Institutional Group Packages',
    calloutBody: 'Bulk discounts apply from 10+ purchase sets or 20+ rentals.',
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
    sectionLabel: 'Chapter 04 · Summer Wear',
    title: 'Summer Polo, Skort & Shorts Sets',
    subtitle: 'Breathable 190gsm pique shirts, wrap skorts & piped shorts tailored for SA summer',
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
    sectionLabel: 'Chapter 04 · Sun-Smart Trio Sets',
    title: '3-Piece Academy Packs & Brights',
    subtitle: 'Matched bucket hats, backpacks, pleated skirts & colour-block daycare uniforms',
    theme: 'ivory',
    layout: 'editorial-4',
    productIds: [
      'summer-navy-crimson-3pc-hat',
      'summer-crimson-royal-3pc',
      'summer-orange-black-pack',
      'summer-cream-green-skirt-set',
    ],
    calloutTitle: '22+ Custom Colourways',
    calloutBody: 'Available in boys shorts, girls wrap skorts, and 3-piece sun-hat sets.',
  },
  {
    pageNumber: 10,
    sectionLabel: 'Chapter 05 · Pre-School Catalog',
    title: 'Pre-School Naptime & Classroom Furniture',
    subtitle: 'Wipe-clean PVC mattresses, stackable cots, activity tables & molded chairs',
    theme: 'light',
    layout: 'editorial-4',
    productIds: [
      'preschool-nap-mattresses',
      'preschool-activity-table-set',
      'preschool-stackable-toddler-chair',
      'preschool-12-cubby-organizer',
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
    sectionLabel: 'Chapter 05 · Pre-School Play & Kits',
    title: 'Nap Cots, Play Mats & Complete Packs',
    subtitle: 'Hygienic classroom sleep cots, rainbow floor mats & full-year crèche wardrobe packs',
    theme: 'slate',
    layout: 'editorial-4',
    productIds: [
      'preschool-stackable-nap-cot',
      'preschool-rainbow-tumble-mat',
      'preschool-complete-uniform-pack',
      'preschool-lime-navy-allseason-kit',
    ],
    calloutTitle: 'Turnkey Crèche Fit-Outs',
    calloutBody: 'Order classrooms, mattresses, tables, chairs & uniforms from one SA supplier.',
  },
  {
    pageNumber: 12,
    sectionLabel: 'Chapter 04 · ECD Brights',
    title: 'Classic ECD Summer & Winter Bundles',
    subtitle: 'Fleece tracksuits, wide-brim sun hats & explorer bundles for ages 1 to 7 years',
    theme: 'light',
    layout: 'editorial-4',
    productIds: [
      'ecd-summer-2pc',
      'ecd-summer-3pc',
      'ecd-winter-tracksuit',
      'ecd-khaki-explorer-bundle',
    ],
    calloutTitle: 'Academy Crest Embroidery',
    calloutBody: 'High-stitch crèche emblem embroidery across every seasonal piece.',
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
    title: 'Church Vestments & Guild Dresses',
    subtitle: 'Dignified liturgical cassocks, fringed cinctures & coordinated guild dresses',
    theme: 'ivory',
    layout: 'showcase-2',
    productIds: ['church-clergy-cassock', 'church-guild-uniform-dress'],
    swatches: [
      { name: 'Magenta Trim', hex: '#A21CAF' },
      { name: 'Royal Gold', hex: '#C59B27' },
      { name: 'Navy & White', hex: '#0F2547' },
      { name: 'Soft Blush', hex: '#FBCFE8' },
    ],
    calloutTitle: 'Congregation Sizing',
    calloutBody: 'Bespoke robe lengths & women’s guild runs from sizes 32 to 46.',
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
    subtitle: 'Combine embroidered summer sets, winter tracksuits, mattresses, tables & chairs',
    theme: 'light',
    layout: 'showcase-3',
    productIds: [
      'preschool-nap-mattresses',
      'preschool-activity-table-set',
      'summer-navy-orange-skort-set',
    ],
    calloutTitle: 'Nationwide SA Freight',
    calloutBody: 'Direct dispatch from President Street, Johannesburg CBD.',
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
