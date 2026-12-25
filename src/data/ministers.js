export const MINISTERS = [
  {
    id: 'vibes',
    name: 'DJ Velvet Subbass',
    title: 'Minister of Vibes',
    archetype: 'DJ',
    avatarType: 'minister_vibes',
    accent: '#EC4899',
    buff: 'Citizens meter drops 20% slower.',
    drawback: 'Chaos increases +2 automatically every turn.',
    bio: 'Replaced the Parliament gavel with a foghorn and insists economic recessions are just "low-tempo drops."',
    affinities: ['domestic', 'militaryAndKaiju', 'storyChainsAndMinisters'],
    ambientQuips: [
      'Hold up—is the national anthem in 128 BPM yet?',
      'Public morale is immaculate if you simply dim the streetlights.',
      'Chaos is just spicy jazz, Prime Minister.'
    ]
  },
  {
    id: 'crypto',
    name: 'Chadwick Ledger III',
    title: 'Minister of Crypto-Finance',
    archetype: 'Tech Bro',
    avatarType: 'minister_crypto',
    accent: '#F59E0B',
    buff: 'Treasury gains +50% on risky choices.',
    drawback: 'Treasury losses crash 2x as hard.',
    bio: 'Minted the national constitution as an NFT and accidentally sold Article 4 to a teenager in Ohio.',
    affinities: ['economy', 'diplomacy', 'storyChainsAndMinisters'],
    ambientQuips: [
      'Hear me out: we back the currency with vibes and JPEG receipts.',
      'It is not a recession, boss—it is a diamond-hands liquidity event.',
      'Leveraging the pension fund is literally free alpha.'
    ]
  },
  {
    id: 'petty',
    name: 'Countess Shade',
    title: 'Minister of Petti-Diplomacy',
    archetype: 'Drama Queen',
    avatarType: 'minister_petty',
    accent: '#8B5CF6',
    buff: 'All Clout gains are doubled (2x).',
    drawback: 'Rival nations lose patience and retaliate 2x faster.',
    bio: 'Subtweets heads of state from the official UN podium and keeps a laminated list of countries that did not RSVP.',
    affinities: ['diplomacy', 'militaryAndKaiju', 'storyChainsAndMinisters'],
    ambientQuips: [
      'Leave their ambassador on read—nothing builds aura like silence.',
      'Oh, they imposed tariffs? Let us ban their favorite vowel.',
      'Diplomacy is 10% treaties and 90% devastating side-eye.'
    ]
  },
  {
    id: 'ductTape',
    name: 'Uncle Gordy',
    title: 'Minister of Duct Tape',
    archetype: 'Handyman',
    avatarType: 'minister_ductTape',
    accent: '#0EA5E9',
    buff: 'Reduces every negative meter penalty by 2.',
    drawback: 'Randomly glitches one HUD meter indicator each run.',
    bio: 'Held the national power grid together with two zip ties, a soup spoon, and pure stubborn optimism.',
    affinities: ['chaosAndScience', 'domestic', 'storyChainsAndMinisters'],
    ambientQuips: [
      'Give me six feet of silver tape and nobody will notice the crack.',
      'If that dashboard gauge starts blinking, just give it a firm slap.',
      'Structural integrity is mostly a mindset, kid.'
    ]
  },
  {
    id: 'conspiracy',
    name: 'Barnaby Tincoil',
    title: 'Minister of Conspiracy',
    archetype: 'Tinfoil Hat',
    avatarType: 'minister_conspiracy',
    accent: '#10B981',
    buff: 'Reveals exact numerical stat changes on choice previews.',
    drawback: 'Starts every run with -10 Clout (40 instead of 50).',
    bio: 'Owns 47 corkboards connected by red yarn and correctly predicted two alien abductions by accident.',
    affinities: ['chaosAndScience', 'militaryAndKaiju', 'storyChainsAndMinisters'],
    ambientQuips: [
      'I ran the numbers behind three firewalls—trust the math, not the birds.',
      'Look closely at the decimals. Big Turnip is behind half of this.',
      'My foil beanie picked up the exact polling delta before they printed it.'
    ]
  }
];

export const MINISTER_MAP = Object.fromEntries(MINISTERS.map((m) => [m.id, m]));
export const VALID_MINISTER_IDS = MINISTERS.map((m) => m.id);
