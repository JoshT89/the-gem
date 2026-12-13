import {
  buildAmazonUkUrl,
  buildAwinUrl,
  MONETIZATION_CONFIG,
} from '../config/monetization';

export interface FieldPack {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  badge: string;
  coverImage: string;
  highlights: string[];
  samplePreview: {
    routeTitle: string;
    county: string;
    distance: string;
    pubStop: string;
    notes: string;
  };
  checkoutUrl: string;
}

export type GearCategory =
  | 'Weatherproof Clothing'
  | 'Dog-Walk Gear'
  | 'Wild Swim & Coast'
  | 'Trail & Free-First';

export interface AffiliateKitItem {
  id: string;
  name: string;
  category: GearCategory;
  retailer: string;
  whyWeLoveIt: string;
  typicalPrice: string;
  url: string;
}

export interface SponsorTier {
  id: string;
  name: string;
  price: string;
  cadence: string;
  idealFor: string;
  perks: string[];
  highlighted?: boolean;
}

export const FIELD_PACKS: FieldPack[] = [
  {
    id: 'fireside-pub-walks',
    title: 'The Fireside Dog-Friendly Pub Walk Atlas',
    subtitle: '25 tested UK circular walks (3–6 miles) that finish beside a real log fire, water bowls & proper Sunday roasts.',
    price: '£6.99',
    badge: 'Bestseller · PDF + GPX',
    coverImage: '/images/fireside-pub.jpg',
    highlights: [
      '25 county-by-county printable field cards',
      'Exact free/low-cost parking pins & mud ratings',
      'Verified dog perks, lead zones & fire-lit snugs',
      '1-click Google Maps & GPX trail downloads',
    ],
    samplePreview: {
      routeTitle: 'The Slad Valley & Laurie Lee Loop',
      county: 'Gloucestershire',
      distance: '5.0 miles · 2h 15m · Light Mud',
      pubStop: 'The Woolpack Inn, Slad (log fire + muddy boots welcome)',
      notes: 'Park free by Stroud station or Slad layby. Follow poetry posts along beech hangers before dropping directly to the inn terrace.',
    },
    checkoutUrl: MONETIZATION_CONFIG.vaultLinks.firesidePubWalks,
  },
  {
    id: 'secret-coves-swims',
    title: 'Secret UK Coves, Tide Pools & Wild Swims',
    subtitle: '30 crowd-free coastal bays, limestone waterfalls & mountain tarns with tide notes and warm-up tea stops.',
    price: '£7.99',
    badge: 'Spring/Summer · PDF + Map',
    coverImage: '/images/coastal-cove.jpg',
    highlights: [
      'Cornwall, Pembrokeshire, Cumbria, Antrim & Norfolk',
      'Low-tide cave windows & safe entry notes',
      'Nearest hot-soup cafés & dry-robe changing spots',
      'Zero tourist-trap beaches included',
    ],
    samplePreview: {
      routeTitle: 'Barafundle Bay & Bosherston Otters Dawn Dip',
      county: 'Pembrokeshire, Wales',
      distance: '4.5 miles · Dry Path · Dog Heaven',
      pubStop: 'Stackpole Inn or Boathouse Tea Room',
      notes: 'Arrive before 9am at Stackpole Quay. Cross the limestone headland for calm emerald swells sheltered from west winds.',
    },
    checkoutUrl: MONETIZATION_CONFIG.vaultLinks.wildSwimsCoves,
  },
  {
    id: 'free-first-britain',
    title: 'Zero-Cost Britain: 100 Free County Days Out',
    subtitle: 'Beat the cost of living without staying home—free castles, ancient yew woods, dark-sky spots & £2 bus loops.',
    price: '£4.99',
    badge: 'Value Edition · Instant PDF',
    coverImage: '/images/hero-countryside.jpg',
    highlights: [
      '100% free entry—no memberships needed',
      'Train & £2-bus friendly car-free itineraries',
      'Rainy-day free museums & indie markets included',
      'Built for families, couples & solo Sunday resets',
    ],
    samplePreview: {
      routeTitle: 'Nunney Moated Castle & Catherine Hill Makers',
      county: 'Somerset',
      distance: '2.5 miles · Easy Stroll · Free Entry',
      pubStop: 'The George at Nunney (picnic on the moat bank = £0)',
      notes: 'Browse independent ceramics on Frome’s cobbled hill, then wander a free 14th-century French-style moated castle ruin.',
    },
    checkoutUrl: MONETIZATION_CONFIG.vaultLinks.freeFirstBritain,
  },
];

export const GEAR_CATEGORIES: ('All' | GearCategory)[] = [
  'All',
  'Weatherproof Clothing',
  'Dog-Walk Gear',
  'Wild Swim & Coast',
  'Trail & Free-First',
];

export const MUDDY_BOOTS_KIT: AffiliateKitItem[] = [
  // Weatherproof Clothing (highest UK outdoor demand — zero returns for you!)
  {
    id: 'waxed-jacket',
    name: 'British Waxed Cotton Country Jacket',
    category: 'Weatherproof Clothing',
    retailer: 'Amazon UK',
    whyWeLoveIt: 'Classic windproof & showerproof layer that looks just as at home in a Cotswolds pub snug as on a misty moor.',
    typicalPrice: '£65–£140',
    url: buildAmazonUkUrl('british waxed cotton jacket waterproof walking'),
  },
  {
    id: 'waterproof-boots',
    name: 'Waterproof Ankle-Support Hiking Boots',
    category: 'Weatherproof Clothing',
    retailer: 'Cotswold Outdoor / Awin',
    whyWeLoveIt: 'Proper grip for Peak District limestone, Dartmoor bogs & wet coastal cliff paths without soaked socks.',
    typicalPrice: '£80–£150',
    url: buildAwinUrl(
      '1898',
      'https://www.cotswoldoutdoor.com/c/footwear/walking-boots.html',
      MONETIZATION_CONFIG.affiliates.overrides.cotswoldOutdoorBase
    ),
  },
  {
    id: 'waterproof-shell',
    name: 'Packable Breathable Waterproof Rain Jacket',
    category: 'Weatherproof Clothing',
    retailer: 'Amazon UK',
    whyWeLoveIt: 'Stuffs tiny into a daypack until sideways Lake District drizzle inevitably arrives.',
    typicalPrice: '£40–£95',
    url: buildAmazonUkUrl('mens womens waterproof breathable hiking jacket uk'),
  },
  {
    id: 'merino-socks',
    name: 'Cushioned Merino Wool Walking Socks',
    category: 'Weatherproof Clothing',
    retailer: 'Amazon UK',
    whyWeLoveIt: 'Warm even when damp, blister-fighting, and naturally odour-resistant for multi-day UK escapes.',
    typicalPrice: '£14–£22',
    url: buildAmazonUkUrl('merino wool hiking socks cushioned uk'),
  },

  // Dog-Walk Gear
  {
    id: 'dog-coat',
    name: 'Microfibre Dog Drying Robe',
    category: 'Dog-Walk Gear',
    retailer: 'Amazon UK',
    whyWeLoveIt: 'Turns a bog-soaked spaniel into a pub-ready gentleman in 10 minutes flat—landlords will adore you.',
    typicalPrice: '£18–£35',
    url: buildAmazonUkUrl('microfibre dog drying coat robe'),
  },
  {
    id: 'handsfree-lead',
    name: 'Hands-Free Crossbody Walking Lead & Treat Pouch',
    category: 'Dog-Walk Gear',
    retailer: 'Amazon UK',
    whyWeLoveIt: 'Keeps both hands free for stiles, flasks of tea & livestock fields along public footpaths.',
    typicalPrice: '£16–£28',
    url: buildAmazonUkUrl('hands free dog walking lead waist bungee'),
  },
  {
    id: 'paw-washer',
    name: 'Portable Muddy Paw Washer Cup + Boot Towel',
    category: 'Dog-Walk Gear',
    retailer: 'Amazon UK',
    whyWeLoveIt: 'Rinses clay and sand off paws at the car park before your dog leaps onto the back seats.',
    typicalPrice: '£10–£18',
    url: buildAmazonUkUrl('portable dog paw washer cup muddy paws'),
  },

  // Wild Swim & Coast
  {
    id: 'changing-robe',
    name: 'Fleece-Lined Waterproof Changing Robe',
    category: 'Wild Swim & Coast',
    retailer: 'Amazon UK',
    whyWeLoveIt: 'Instant private changing room and cocoon of warmth after a bracing Cornwall or Lake District dip.',
    typicalPrice: '£55–£135',
    url: buildAmazonUkUrl('waterproof fleece lined changing robe dry robe'),
  },
  {
    id: 'swim-shoes',
    name: 'Neoprene Wild-Swim Boots & Gloves',
    category: 'Wild Swim & Coast',
    retailer: 'Amazon UK',
    whyWeLoveIt: 'Protects feet on shingle beaches and rocky river beds from Dorset to Pembrokeshire.',
    typicalPrice: '£18–£32',
    url: buildAmazonUkUrl('neoprene wild swimming shoes boots 3mm'),
  },

  // Trail & Free-First
  {
    id: 'os-maps',
    name: 'Ordnance Survey (OS Maps) Explorer Maps',
    category: 'Trail & Free-First',
    retailer: 'Ordnance Survey',
    whyWeLoveIt: 'The gold standard for spotting hidden UK public footpaths, stiles & bridleways when mobile signal vanishes.',
    typicalPrice: '~£9 paper / £28 yr',
    url: buildAwinUrl(
      '2496',
      'https://shop.ordnancesurvey.co.uk/',
      MONETIZATION_CONFIG.affiliates.overrides.osMaps
    ),
  },
  {
    id: 'enamel-flask',
    name: '750ml Vacuum Insulated Trail Flask',
    category: 'Trail & Free-First',
    retailer: 'Amazon UK',
    whyWeLoveIt: 'Steaming Yorkshire tea or tomato soup on a windy Northumberland cliff beats any £5 service-station coffee.',
    typicalPrice: '£16–£28',
    url: buildAmazonUkUrl('750ml vacuum insulated stainless steel flask hiking'),
  },
  {
    id: 'boot-bag',
    name: 'Wipe-Clean Muddy Boot Bag',
    category: 'Trail & Free-First',
    retailer: 'Amazon UK',
    whyWeLoveIt: 'Seals Peak District peat and Cotswolds mud safely away from your car carpets on the drive home.',
    typicalPrice: '£12–£20',
    url: buildAmazonUkUrl('waterproof walking boot bag muddy boots'),
  },
];

export const SPONSOR_TIERS: SponsorTier[] = [
  {
    id: 'pub-spotlight',
    name: 'County Pub / Café Spotlight',
    price: '£49',
    cadence: 'per month',
    idealFor: 'Independent country pubs, farm shops & artisan cafés',
    perks: [
      'Featured "Local Partner" card inside your county dossier (clearly ASA #Ad labelled)',
      'Trackable reader perk code (e.g. "Show Shire & Hearth for a free dog treat or 10% off roasts")',
      'Included in 1 monthly Shire Post newsletter dispatch',
      'Zero long-term lock-in—cancel anytime',
    ],
  },
  {
    id: 'county-patron',
    name: 'Official County Patron',
    price: '£119',
    cadence: 'per month',
    idealFor: 'Boutique B&Bs, shepherd’s huts, craft workshops & vineyards',
    highlighted: true,
    perks: [
      'Exclusive category sponsorship for your chosen UK county',
      'Featured stop inside the Weekend Oracle itinerary generator',
      'Dedicated editorial write-up in The Shire Post newsletter',
      'Printable counter QR card to grow joint local footfall',
    ],
  },
  {
    id: 'classified-mention',
    name: 'Shire Post Classified Slot',
    price: '£29',
    cadence: 'per issue',
    idealFor: 'Local dog groomers, indie pet brands, pottery classes & walkers’ gear',
    perks: [
      '60-word crisp feature at the foot of our weekly UK weekend email',
      'Direct click-through link with transparent #Ad disclosure',
      'High-intent audience of UK dog owners & weekend explorers',
    ],
  },
];
