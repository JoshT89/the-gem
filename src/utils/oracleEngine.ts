import { UK_COUNTIES, type CountyGem, type UKCounty, type VibeTag } from '../data/counties';

export type GroupType = 'solo' | 'couple' | 'dog' | 'family' | 'friends';
export type BudgetType = 'free' | 'pint' | 'splurge';
export type WeatherVibe = 'crisp-fire' | 'sunny-coast' | 'rainy-cosy' | 'golden-stars';
export type PaceType = 'gentle' | 'hike' | 'craft' | 'foodie';

export interface OraclePreferences {
  countyId: string; // 'surprise' or a specific county id
  group: GroupType;
  budget: BudgetType;
  weather: WeatherVibe;
  pace: PaceType;
  seed?: number;
}

export interface TimelineStop {
  time: string;
  shortLabel: string;
  phase: string;
  title: string;
  detail: string;
  tip: string;
}

export interface GeneratedItinerary {
  id: string;
  county: UKCounty;
  primaryGem: CountyGem;
  secondaryGem: CountyGem;
  headline: string;
  moodSummary: string;
  estimatedSpend: string;
  stops: TimelineStop[];
  packingList: string[];
  postcardNote: string;
}

const VIBE_SCORES: Record<WeatherVibe, VibeTag[]> = {
  'crisp-fire': ['pub-walk', 'woodland', 'folklore'],
  'sunny-coast': ['coastal', 'wild-swim', 'free-first'],
  'rainy-cosy': ['craft', 'folklore', 'pub-walk'],
  'golden-stars': ['dark-skies', 'coastal', 'folklore'],
};

const PACE_SCORES: Record<PaceType, VibeTag[]> = {
  gentle: ['free-first', 'craft', 'coastal'],
  hike: ['pub-walk', 'woodland', 'wild-swim'],
  craft: ['craft', 'folklore', 'free-first'],
  foodie: ['pub-walk', 'craft', 'coastal'],
};

function scoreCounty(county: UKCounty, prefs: OraclePreferences): number {
  let score = 10;
  const weatherTags = VIBE_SCORES[prefs.weather];
  const paceTags = PACE_SCORES[prefs.pace];

  for (const tag of weatherTags) {
    if (county.vibes.includes(tag)) score += 6;
  }
  for (const tag of paceTags) {
    if (county.vibes.includes(tag)) score += 5;
  }
  if (prefs.group === 'dog' && county.vibes.includes('dog-friendly')) score += 9;
  if (prefs.budget === 'free' && county.vibes.includes('free-first')) score += 8;
  return score;
}

function scoreGem(gem: CountyGem, prefs: OraclePreferences): number {
  let score = 5;
  for (const tag of VIBE_SCORES[prefs.weather]) {
    if (gem.tags.includes(tag)) score += 6;
  }
  for (const tag of PACE_SCORES[prefs.pace]) {
    if (gem.tags.includes(tag)) score += 5;
  }
  if (prefs.budget === 'free' && gem.costType === 'Free') score += 10;
  if (prefs.group === 'dog' && gem.dogRating === 'Off-Lead Heaven') score += 7;
  if (prefs.pace === 'gentle' && gem.mudRating === 'Dry Path') score += 5;
  return score;
}

export function generateWeekendItinerary(prefs: OraclePreferences): GeneratedItinerary {
  const seed = prefs.seed ?? Math.floor(Math.random() * 10000);

  let county: UKCounty;
  if (prefs.countyId !== 'surprise') {
    county = UK_COUNTIES.find((c) => c.id === prefs.countyId) ?? UK_COUNTIES[0];
  } else {
    const scored = [...UK_COUNTIES]
      .map((c) => ({ county: c, score: scoreCounty(c, prefs) }))
      .sort((a, b) => b.score - a.score);
    // Pick among the top 6 best-matching counties using seed so re-spinning surprises the user!
    const topPool = scored.slice(0, 6);
    county = topPool[seed % topPool.length].county;
  }

  const rankedGems = [...county.gems].sort((a, b) => scoreGem(b, prefs) - scoreGem(a, prefs));
  const primaryGem = rankedGems[0];
  const secondaryGem = rankedGems[1] ?? rankedGems[0];

  const spendLabel =
    prefs.budget === 'free'
      ? '£0–£6 (Flask & picnic style — zero entry fees)'
      : prefs.budget === 'pint'
        ? '£18–£35 per person (Proper pub lunch & local pint)'
        : '£55–£95 per person (Three-course gastropub & indie shop treats)';

  const groupPhrase: Record<GroupType, string> = {
    solo: 'Mindful Analogue Solo Reset',
    couple: 'Slow-Travel Two-Person Escape',
    dog: 'Muddy-Paws & Pub-Hearth Ramble',
    family: 'Fresh-Air Family Adventure',
    friends: 'Roadtrip & Sunday Roast Quest',
  };

  const stops: TimelineStop[] = [
    {
      time: '09:30',
      shortLabel: 'ARRIVE',
      phase: 'Morning Arrival & Coffee',
      title: `Arrive near ${primaryGem.area}`,
      detail: `Beat the crowds and arrive fresh. ${primaryGem.trainFriendly ? `Car-free friendly via ${county.trainHub}.` : `Early parking keeps the morning calm (nearest rail hub: ${county.trainHub}).`}`,
      tip: county.localSecret,
    },
    {
      time: '10:15',
      shortLabel: 'TRAIL',
      phase: 'Signature Trail & Discovery',
      title: primaryGem.name,
      detail: `${primaryGem.summary} (${primaryGem.walkDistance} · ${primaryGem.mudRating} · ${primaryGem.dogRating}).`,
      tip: primaryGem.insiderTip,
    },
    {
      time: '13:15',
      shortLabel: prefs.budget === 'free' ? 'PICNIC' : 'PUB STOP',
      phase: prefs.budget === 'free' ? 'Scenic Picnic or Half-Pint Warm-Up' : 'Fireside Pub Pitstop',
      title: `${county.featuredPub.name}, ${county.featuredPub.village}`,
      detail: `${county.featuredPub.vibe} ${prefs.group === 'dog' ? county.featuredPub.dogPerks : ''}`,
      tip:
        prefs.budget === 'free'
          ? `Keeping it zero-cost? Unpack your thermos overlooking ${primaryGem.area}, or pop in just for a £3 pot of tea by the fire.`
          : `Order: ${county.featuredPub.mustOrder}`,
    },
    {
      time: '15:15',
      shortLabel: 'DETOUR',
      phase: 'Afternoon Secret Detour',
      title: secondaryGem.name,
      detail: `${secondaryGem.summary} (${secondaryGem.costType} — ${secondaryGem.costNote}).`,
      tip: secondaryGem.folkloreOrFact,
    },
    {
      time: '17:00',
      shortLabel: 'FINALE',
      phase: 'Golden Hour Finale',
      title: `Taste of ${county.name}`,
      detail: `Wrap the day in true county style before heading home: hunt down ${county.signatureDish.toLowerCase()}.`,
      tip: `Don’t forget to stamp ${county.name} (${county.stampCode}) in your Shire & Hearth Passport!`,
    },
  ];

  const packingList: string[] = [
    primaryGem.mudRating === 'Proper Boots'
      ? 'Waterproof hiking boots & spare dry socks'
      : 'Comfy broken-in walking shoes',
    'Offline map download or paper OS Explorer map',
    prefs.budget === 'free' ? 'Insulated flask of Yorkshire tea + homemade sandwiches' : 'Reusable water bottle & cosy layers',
  ];

  if (prefs.group === 'dog') {
    packingList.push('Dog drying towel/robe, collapsible bowl & poo bags');
  }
  if (prefs.weather === 'sunny-coast' || primaryGem.tags.includes('wild-swim')) {
    packingList.push('Swimwear, microfibre towel & warm woolly hat for after');
  }
  if (prefs.weather === 'golden-stars' || county.vibes.includes('dark-skies')) {
    packingList.push('Red-light headtorch & warm blanket for stargazing');
  }
  if (prefs.weather === 'rainy-cosy') {
    packingList.push('Waxed jacket or waterproof shell + paperback book for the pub snug');
  }

  return {
    id: `${county.id}-${seed}`,
    county,
    primaryGem,
    secondaryGem,
    headline: `${county.name}: ${groupPhrase[prefs.group]}`,
    moodSummary: county.tagline,
    estimatedSpend: spendLabel,
    stops,
    packingList,
    postcardNote: `Greetings from ${county.name} (${county.coordsLabel})! Today’s plan: ${primaryGem.name}, a cosy stop at ${county.featuredPub.name}, and ${secondaryGem.name}.`,
  };
}

export function formatItineraryForShare(itinerary: GeneratedItinerary): string {
  const lines = [
    `🧭 SHIRE & HEARTH — WEEKEND FIELD CARD`,
    `${itinerary.headline} (${itinerary.county.stampCode})`,
    `Est. spend: ${itinerary.estimatedSpend}`,
    ``,
    ...itinerary.stops.map((s) => `${s.time} · ${s.title}\n   ${s.detail}`),
    ``,
    `🎒 Pack: ${itinerary.packingList.join(' | ')}`,
    `🗺️ Local Secret: ${itinerary.county.localSecret}`,
  ];
  return lines.join('\n');
}
