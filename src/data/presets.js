export const CLASSIC_NATION_NAMES = [
  'The Democratic Republic of Snackistan',
  'Grand Duchy of East Turnipia',
  'United Micro-States of Waffleburg',
  'Sovereign Parking Lot of Honkland',
  'People\'s Vibe Caliphate of Queso',
  'Principality of Mildly Dampia',
  'The Gloriously Confused Isles of Kazoo',
  'Federal Republic of Leftoveria',
  'Empire of Two Sheds and a Goat',
  'Kingdom of Aggressive Brunch',
  'Free Republic of Wi-Fi Weakzone',
  'Commonwealth of Suspicious Pigeons'
];

export const NAME_PREFIXES = [
  'Grand Duchy of',
  'Democratic Republic of',
  'Sovereign Micro-State of',
  'People\'s Federation of',
  'Principality of',
  'United Chaos of',
  'Supreme Confederacy of',
  'Glorious Archipelago of'
];

export const NAME_ROOTS = [
  'Snackistan',
  'East Turnipia',
  'Brie-landia',
  'Kazooia',
  'Noodleburg',
  'Dumpsteria',
  'Frogtopia',
  'Plungerstan',
  'Toastonia',
  'Goblinshire',
  'Vibeonia',
  'Pigeonholm'
];

export const NATIONAL_MOTTOS = [
  'In Vibes We Trust',
  'No Refunds, Only Tariffs',
  'Technically Legal Since Tuesday',
  'Held Together by Duct Tape & Audacity',
  'We Have Cheese and Zero Plan',
  'Fear the Duck, Respect the Turnip',
  'Too Weird to Invade',
  'Fiscal Responsibility Starts Next Monday',
  'All Glory to the Golden Retriever',
  'Chaos Is Just Free Publicity',
  'Not a Tax Haven (Wink)',
  'Honk Twice for Sovereignty'
];

export const FLAG_LAYOUTS = [
  { id: 'horizontal', label: 'Stripes' },
  { id: 'vertical', label: 'Tricolor' },
  { id: 'diagonal', label: 'Diagonal' },
  { id: 'nordic', label: 'Nordic' }
];

export const FLAG_COLORS = [
  { id: 'crimson', name: 'Dictator Red', hex: '#D62828' },
  { id: 'cobalt', name: 'Summit Blue', hex: '#1D4ED8' },
  { id: 'gold', name: 'Tariff Gold', hex: '#F4A21D' },
  { id: 'emerald', name: 'Turnip Green', hex: '#15803D' },
  { id: 'purple', name: 'Petty Violet', hex: '#6D28D9' },
  { id: 'teal', name: 'Harbor Teal', hex: '#0F766E' },
  { id: 'ink', name: 'Redacted Black', hex: '#1E1B18' },
  { id: 'cream', name: 'Brie Cream', hex: '#FAF3DF' },
  { id: 'magenta', name: 'Vibe Pink', hex: '#DB2777' },
  { id: 'orange', name: 'Kaiju Orange', hex: '#EA580C' }
];

export const FLAG_EMBLEMS = [
  { id: 'chicken', label: 'Rubber Chicken' },
  { id: 'dumpster', label: 'Dumpster Fire' },
  { id: 'turnip', label: 'Giant Turnip' },
  { id: 'frog', label: 'Crowned Frog' },
  { id: 'plunger', label: 'Toilet Plunger' },
  { id: 'cheese', label: 'Cheese Wheel' }
];

export const DEFAULT_FLAG = {
  layout: 'horizontal',
  primary: '#D62828',
  secondary: '#F4A21D',
  emblem: 'chicken'
};

export const ENDINGS = {
  treasury_0: {
    id: 'treasury_0',
    meter: 'treasury',
    polarity: 'low',
    isVictory: false,
    tag: 'HOSTILE ACQUISITION',
    headline: 'NATION BOUGHT OUT BY TECH BILLIONAIRE!',
    subhead: 'Treasury hits $0.00; entire country rebranded as "X-Land Pro Max (Beta)".',
    story: 'With the vault echoing and the last national coin spent on an espresso, a hoodie-wearing billionaire wired twelve bucks and purchased your sovereignty on a livestream. Parliament is now a co-working lounge and citizenship requires a monthly subscription.'
  },
  treasury_100: {
    id: 'treasury_100',
    meter: 'treasury',
    polarity: 'high',
    isVictory: false,
    tag: 'HYPER-INFLATION MELTDOWN',
    headline: 'CASH NOW HEAVIER THAN BRICKS!',
    subhead: 'Treasury overflows at 100%; citizens use million-dollar bills as structural drywall.',
    story: 'Your government printed and hoarded so much money that a single loaf of bread costs three wheelbarrows of glossy banknotes. Bridges collapsed under the literal weight of spare change, and economists fled into the sea.'
  },
  citizens_0: {
    id: 'citizens_0',
    meter: 'citizens',
    polarity: 'low',
    isVictory: false,
    tag: 'PITCHFORK REVOLUTION',
    headline: 'ANGRY MOB STORMS PALACE WITH SPATULAS!',
    subhead: 'Citizen approval hits rock bottom; leader chased to airport by geese and taxpayers.',
    story: 'After one ridiculous decree too many, the entire population formed a remarkably organized conga line straight into your office. They declared a "Republic of Actually Functioning Roads" and put your throne on Craigslist.'
  },
  citizens_100: {
    id: 'citizens_100',
    meter: 'citizens',
    polarity: 'high',
    isVictory: false,
    tag: 'MAXIMUM PAMPERING COLLAPSE',
    headline: 'CITIZENS TOO SPOILED TO OPEN DOORS!',
    subhead: 'Everyone retired to velvet hammocks at once; entire economy naps indefinitely.',
    story: 'Your policies spoiled the populace so thoroughly that nobody will brew coffee, drive buses, or answer emails anymore. The nation peacefully drifted into a permanent spa weekend until neighboring goats wandered in and took over.'
  },
  clout_0: {
    id: 'clout_0',
    meter: 'clout',
    polarity: 'low',
    isVictory: false,
    tag: 'CARTOGRAPHIC ERASURE',
    headline: 'NATION ERASED FROM ALL WORLD MAPS!',
    subhead: 'Global Clout hits 0; atlas printers replace your borders with a decorative dolphin.',
    story: 'International cartographers quietly voted that your country "feels more like an unincorporated cul-de-sac." Satellites stopped rendering your coastline, mail bounced back as "fictional," and the UN repurposed your seat as a coat rack.'
  },
  clout_100: {
    id: 'clout_100',
    meter: 'clout',
    polarity: 'high',
    isVictory: false,
    tag: 'BURNOUT SUPERPOWER',
    headline: 'WORLD DEMANDS YOU FIX EVERYTHING BY FRIDAY!',
    subhead: 'Clout hits 100%; 194 nations dump their homework on your tiny desk.',
    story: 'Your micro-nation became so absurdly famous that every superpower outsourced climate diplomacy, moon zoning, and neighborly parking disputes directly to you. Buried under 14 million urgent emails, your government vanished into witness protection.'
  },
  chaos_0: {
    id: 'chaos_0',
    meter: 'chaos',
    polarity: 'low',
    isVictory: false,
    tag: 'TERMINAL TEDIUM',
    headline: 'NATION DIES OF TERMINAL BOREDOM!',
    subhead: 'Chaos drops to 0%; citizens yawn so hard they accidentally emigrate.',
    story: 'Every pothole was filled, every form filed in beige triplicate, and every joke audited for safety. With nothing absurd left to argue about at dinner, the entire population packed their bags for somewhere with at least one mild scandal.'
  },
  chaos_100: {
    id: 'chaos_100',
    meter: 'chaos',
    polarity: 'high',
    isVictory: false,
    tag: 'ACCIDENTAL APOCALYPSE',
    headline: 'WHOOPS! ACCIDENTAL APOCALYPSE AT NOON!',
    subhead: 'Chaos hits 100%; sky turns neon purple as three unrelated disasters collide.',
    story: 'Nobody is entirely sure whether the rogue AI toasters, the harbor kaiju, or the cursed cheese wheel pressed the big red button first. What remains of your capital is now gently orbiting the moon—still arguing about tax exemptions.'
  },
  victory_40: {
    id: 'victory_40',
    meter: null,
    polarity: 'victory',
    isVictory: true,
    tag: '40 TURNS SURVIVED!',
    headline: 'GOLDEN AGE OF DUMB LUCK DECLARED!',
    subhead: 'Against all logic, math, and basic physics, your micro-nation still exists!',
    story: 'Historians are visibly weeping as they write your textbook chapter. Despite rogue monsters, petty neighbors, and a Cabinet held together by vibes and silver tape, you survived 40 glorious turns of geopolitical mayhem. Ready for Endless Dictator Mode?'
  }
};

export const ACHIEVEMENTS = [
  {
    id: 'first_collapse',
    title: 'Certified Disaster',
    desc: 'Experience your first catastrophic newspaper ending.'
  },
  {
    id: 'golden_age',
    title: 'Golden Age of Dumb Luck',
    desc: 'Survive all 40 turns without collapsing.'
  },
  {
    id: 'endless_tyrant',
    title: 'Endless Dictator',
    desc: 'Push past Turn 50 in Endless Dictator Mode.'
  },
  {
    id: 'discovered_25',
    title: 'Chaos Tourist',
    desc: 'Discover 25 unique events across your runs.'
  },
  {
    id: 'discovered_75',
    title: 'Geopolitical Connoisseur',
    desc: 'Discover 75 unique events across your runs.'
  },
  {
    id: 'discovered_all',
    title: 'Omniscient Bureaucracy',
    desc: 'Discover all 141 unique events.'
  },
  {
    id: 'rival_wrath',
    title: 'International Menace',
    desc: 'Provoke a rival nation into sending a retaliatory cable.'
  },
  {
    id: 'story_chain',
    title: 'Consequences? Never Heard of Her',
    desc: 'Trigger and play a multi-part story-chain crisis.'
  }
];
