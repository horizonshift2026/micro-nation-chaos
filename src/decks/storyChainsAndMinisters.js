const storyChainsAndMinistersEvents = [
  // =========================================================================
  // CHAIN 1: THE SENTIENT FERRET MAYOR (3 Stages)
  // =========================================================================
  {
    id: 'chain_ferret_1',
    category: 'storyChainsAndMinisters',
    speaker: 'Small-Town Election Clerk',
    avatarType: 'citizen',
    text: 'A coastal village jokingly elected a charismatic ferret named "Lord Longbody" as mayor with 74% of the vote. He has already bitten the parking meter budget in half and locals adore him.',
    conditions: { minTurn: 2, maxTurn: 14, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Certify Mayor Longbody',
      effects: { treasury: 4, citizens: 9, clout: 6, chaos: 6 },
      rivalEffects: { petoria: 3, turnip: -3, neutralia: -2 },
      unlockEventId: 'chain_ferret_2',
      setFlag: 'ferret_stage_1',
      ministerQuip: 'Cute headline today—surely a ferret won\'t develop national political ambitions.'
    },
    rightChoice: {
      label: 'Appoint a Human Co-Mayor',
      effects: { treasury: -4, citizens: 3, clout: 3, chaos: 3 },
      rivalEffects: { petoria: 0, turnip: 2, neutralia: 3 },
      unlockEventId: 'chain_ferret_2',
      setFlag: 'ferret_stage_1',
      ministerQuip: 'The human co-mayor already takes orders from the ferret via squeaks.'
    }
  },
  {
    id: 'chain_ferret_2',
    category: 'storyChainsAndMinisters',
    speaker: 'Lord Longbody\'s Campaign Manager',
    avatarType: 'celebrity',
    text: 'Remember Mayor Longbody the ferret? He now has 4 million followers, a bestselling memoir ghostwritten by raccoons, and just announced a national referendum to replace Parliament with a giant tube maze.',
    conditions: { minTurn: 4, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: 'ferret_stage_1' },
    leftChoice: {
      label: 'Debate the Ferret Live on TV',
      effects: { treasury: 5, citizens: 7, clout: 9, chaos: 9 },
      rivalEffects: { petoria: 5, turnip: -4, neutralia: -4 },
      unlockEventId: 'chain_ferret_3',
      setFlag: 'ferret_stage_2',
      ministerQuip: 'He hissed at your tax plan and stole your lapel mic. Polls say he won by 14 points.'
    },
    rightChoice: {
      label: 'Bribe Him With Luxury Hammocks',
      effects: { treasury: -9, citizens: -4, clout: -3, chaos: 5 },
      rivalEffects: { petoria: 0, turnip: 3, neutralia: 2 },
      unlockEventId: 'chain_ferret_3',
      setFlag: 'ferret_stage_2',
      ministerQuip: 'He accepted the silk hammocks AND leaked the receipt to the press.'
    }
  },
  {
    id: 'chain_ferret_3',
    category: 'storyChainsAndMinisters',
    speaker: 'Chancellor Longbody\'s Spokes-Weasel',
    avatarType: 'bureaucrat',
    text: 'FERRET CRISIS FINALE! Lord Longbody\'s supporters have surrounded the palace with cardboard tunnels demanding he be named "Co-Sovereign of Snacks." Foreign leaders are calling him instead of you.',
    conditions: { minTurn: 6, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: 'ferret_stage_2' },
    leftChoice: {
      label: 'Crown Him Ceremonial Duke of Tubes',
      effects: { treasury: 8, citizens: 11, clout: 8, chaos: -6 },
      rivalEffects: { petoria: 4, turnip: -2, neutralia: 5 },
      unlockEventId: null,
      setFlag: 'ferret_resolved',
      ministerQuip: 'He got a velvet cushion, you kept the actual nuclear codes. Masterclass!'
    },
    rightChoice: {
      label: 'Challenge Him to a Treat-Off',
      effects: { treasury: -7, citizens: 6, clout: 10, chaos: 7 },
      rivalEffects: { petoria: 6, turnip: 6, neutralia: -4 },
      unlockEventId: null,
      setFlag: 'ferret_resolved',
      ministerQuip: 'He got distracted by a squeaky duck mid-speech and forfeited the coup!'
    }
  },

  // =========================================================================
  // CHAIN 2: THE UNDERGROUND CHEESE CARTEL (3 Stages)
  // =========================================================================
  {
    id: 'chain_cheese_1',
    category: 'storyChainsAndMinisters',
    speaker: 'Shady Cheddar Peddler',
    avatarType: 'citizen',
    text: 'A mysterious baker named "Don Mozzarella" wants to rent our unused subway tunnels to age an illegal batch of hyper-pungent artisanal gouda. He promises 30% of the profits in unmarked suitcases.',
    conditions: { minTurn: 3, maxTurn: 16, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Rent Him the Secret Tunnels',
      effects: { treasury: 11, citizens: 4, clout: -3, chaos: 6 },
      rivalEffects: { petoria: 2, turnip: 2, neutralia: -8 },
      unlockEventId: 'chain_cheese_2',
      setFlag: 'cheese_stage_1',
      ministerQuip: 'The treasury is fat, and the subway station smells like a glorious French cave.'
    },
    rightChoice: {
      label: 'Tax & Inspect His Cheese Vats',
      effects: { treasury: 6, citizens: 2, clout: 4, chaos: 4 },
      rivalEffects: { petoria: 0, turnip: 0, neutralia: -3 },
      unlockEventId: 'chain_cheese_2',
      setFlag: 'cheese_stage_1',
      ministerQuip: 'He paid the permit fee, though our inspectors came back wearing tiny fedoras.'
    }
  },
  {
    id: 'chain_cheese_2',
    category: 'storyChainsAndMinisters',
    speaker: 'Ambassador Fromage (Neutralia)',
    avatarType: 'diplomat',
    text: 'Don Mozzarella\'s underground gouda has become so wildly addictive that Neutralia\'s cheese exports collapsed 60%! Neutralia has traced the aroma straight to our subway vents and threatens sanctions.',
    conditions: { minTurn: 5, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: 'cheese_stage_1' },
    leftChoice: {
      label: 'Double Down on Rebel Gouda',
      effects: { treasury: 10, citizens: 8, clout: 7, chaos: 9 },
      rivalEffects: { petoria: 5, turnip: 4, neutralia: -14 },
      unlockEventId: 'chain_cheese_3',
      setFlag: 'cheese_stage_2',
      ministerQuip: 'We are the narco-state of charcuterie now, boss—no turning back.'
    },
    rightChoice: {
      label: 'Raid Half the Cheese Vaults',
      effects: { treasury: -7, citizens: -5, clout: 5, chaos: 5 },
      rivalEffects: { petoria: -2, turnip: -2, neutralia: 7 },
      unlockEventId: 'chain_cheese_3',
      setFlag: 'cheese_stage_2',
      ministerQuip: 'Neutralia calmed down slightly, while Don Mozzarella swore a cheesy vendetta.'
    }
  },
  {
    id: 'chain_cheese_3',
    category: 'storyChainsAndMinisters',
    speaker: 'Don Mozzarella Himself',
    avatarType: 'banker',
    text: 'CHEESE CARTEL FINALE! The aging tunnels over-pressurized and a 15-foot tidal wave of warm molten fondue is rumbling toward the Finance District—right as Neutralia\'s inspectors arrive with breadsticks.',
    conditions: { minTurn: 7, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: 'cheese_stage_2' },
    leftChoice: {
      label: 'Host Emergency Street Fondue Fest',
      effects: { treasury: 10, citizens: 12, clout: 9, chaos: -5 },
      rivalEffects: { petoria: 5, turnip: 4, neutralia: 10 },
      unlockEventId: null,
      setFlag: 'cheese_resolved',
      ministerQuip: 'Neutralia\'s ambassador tasted it, wept openly, and signed a 10-year Peace of Brie.'
    },
    rightChoice: {
      label: 'Freeze It Into a Cheese Glacier',
      effects: { treasury: -8, citizens: 6, clout: 6, chaos: -8 },
      rivalEffects: { petoria: 3, turnip: 5, neutralia: 6 },
      unlockEventId: null,
      setFlag: 'cheese_resolved',
      ministerQuip: 'Liquid nitrogen saved the banks, and kids are now ice-skating on aged gouda.'
    }
  },

  // =========================================================================
  // CHAIN 3: THE DIY SPACE ELEVATOR (3 Stages)
  // =========================================================================
  {
    id: 'chain_space_1',
    category: 'storyChainsAndMinisters',
    speaker: 'Ambitious Garage Engineer',
    avatarType: 'scientist',
    text: 'Three university dropouts claim they can build the world\'s first Space Elevator using braided fishing line, a crane rental, and 40,000 party balloons. Total cost: $300 and your blessing.',
    conditions: { minTurn: 4, maxTurn: 18, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Greenlight the Balloon Elevator',
      effects: { treasury: -4, citizens: 7, clout: 7, chaos: 7 },
      rivalEffects: { petoria: 6, turnip: -3, neutralia: -4 },
      unlockEventId: 'chain_space_2',
      setFlag: 'space_stage_1',
      ministerQuip: 'NASA spent billions; we spent lunch money and a spool of nylon.'
    },
    rightChoice: {
      label: 'Fund Proper Steel Cables',
      effects: { treasury: -10, citizens: 5, clout: 6, chaos: 3 },
      rivalEffects: { petoria: 4, turnip: 2, neutralia: 3 },
      unlockEventId: 'chain_space_2',
      setFlag: 'space_stage_1',
      ministerQuip: 'Still completely uncertified, yet impressively shiny in the sunlight.'
    }
  },
  {
    id: 'chain_space_2',
    category: 'storyChainsAndMinisters',
    speaker: 'Orbital Elevator Conductor',
    avatarType: 'scientist',
    text: 'Miraculously, our DIY Space Elevator reached low orbit—and accidentally snagged a Petoria-Prime billionaire satellite like a trout on a hook! The cable is twanging like a giant banjo string.',
    conditions: { minTurn: 6, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: 'space_stage_1' },
    leftChoice: {
      label: 'Reel the Satellite In as Salvage',
      effects: { treasury: 12, citizens: 6, clout: 8, chaos: 9 },
      rivalEffects: { petoria: -13, turnip: 6, neutralia: -4 },
      unlockEventId: 'chain_space_3',
      setFlag: 'space_stage_2',
      ministerQuip: 'Maritime salvage law totally applies at 250 miles altitude—probably!'
    },
    rightChoice: {
      label: 'Charge Orbit Parking Tolls',
      effects: { treasury: 8, citizens: 4, clout: 6, chaos: 6 },
      rivalEffects: { petoria: -5, turnip: 3, neutralia: 2 },
      unlockEventId: 'chain_space_3',
      setFlag: 'space_stage_2',
      ministerQuip: 'Petoria-Prime is furious, mostly because our orbital tollbooth only takes coins.'
    }
  },
  {
    id: 'chain_space_3',
    category: 'storyChainsAndMinisters',
    speaker: 'Chief Orbital Dispatcher',
    avatarType: 'alien',
    text: 'SPACE ELEVATOR FINALE! Aliens actually rode our elevator down to the lobby, complimented our fishing-line knotwork, and asked to lease the top floor as an intergalactic rest stop.',
    conditions: { minTurn: 8, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: 'space_stage_2' },
    leftChoice: {
      label: 'Open Cosmic Rest Stop & Gift Shop',
      effects: { treasury: 13, citizens: 9, clout: 12, chaos: -4 },
      rivalEffects: { petoria: 8, turnip: 4, neutralia: 5 },
      unlockEventId: null,
      setFlag: 'space_resolved',
      ministerQuip: 'Martians are tipping in platinum nuggets for stale airport pretzels!'
    },
    rightChoice: {
      label: 'Cut the Line Before Customs Panics',
      effects: { treasury: -6, citizens: 5, clout: 4, chaos: -10 },
      rivalEffects: { petoria: 4, turnip: 3, neutralia: 6 },
      unlockEventId: null,
      setFlag: 'space_resolved',
      ministerQuip: 'The aliens floated peacefully home and left us a glowing four-star Yelp review.'
    }
  },

  // =========================================================================
  // CHAIN 4: THE HAUNTED SOVEREIGN BLOCKCHAIN (3 Stages)
  // =========================================================================
  {
    id: 'chain_ghost_1',
    category: 'storyChainsAndMinisters',
    speaker: 'Palace IT Exorcist',
    avatarType: 'techbro',
    text: 'Our government servers were built atop a 17th-century pirate graveyard, and now the national ledger is haunted by a ghostly bookkeeper who randomly deletes taxes he finds "unfairly scurvy."',
    conditions: { minTurn: 5, maxTurn: 20, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Put Ghost Pirate on Payroll',
      effects: { treasury: 7, citizens: 8, clout: 5, chaos: 7 },
      rivalEffects: { petoria: 5, turnip: 0, neutralia: -5 },
      unlockEventId: 'chain_ghost_2',
      setFlag: 'ghost_stage_1',
      ministerQuip: 'Captain Ledger works 24/7 and only asks for digital rum emojis.'
    },
    rightChoice: {
      label: 'Install Firewall Garlic Plug-In',
      effects: { treasury: -5, citizens: -2, clout: 3, chaos: 5 },
      rivalEffects: { petoria: 2, turnip: 0, neutralia: 3 },
      unlockEventId: 'chain_ghost_2',
      setFlag: 'ghost_stage_1',
      ministerQuip: 'He laughed in 8-bit audio and renamed our firewall "Ye Olde Sieve."'
    }
  },
  {
    id: 'chain_ghost_2',
    category: 'storyChainsAndMinisters',
    speaker: 'Terrified Bank Teller',
    avatarType: 'banker',
    text: 'Captain Ledger the server ghost has begun hijacking ATMs nationwide, spitting out gold doubloons whenever someone tells a good pirate joke and locking out anyone wearing a tie.',
    conditions: { minTurn: 7, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: 'ghost_stage_1' },
    leftChoice: {
      label: 'Mandate Talk-Like-a-Pirate Banking',
      effects: { treasury: 9, citizens: 10, clout: 6, chaos: 9 },
      rivalEffects: { petoria: 4, turnip: -4, neutralia: -8 },
      unlockEventId: 'chain_ghost_3',
      setFlag: 'ghost_stage_2',
      ministerQuip: 'Mortgage approvals now require at least one convincing "Arrr, matey!"'
    },
    rightChoice: {
      label: 'Summon a Ghost Auditor',
      effects: { treasury: -8, citizens: -4, clout: 5, chaos: 5 },
      rivalEffects: { petoria: 0, turnip: 2, neutralia: 6 },
      unlockEventId: 'chain_ghost_3',
      setFlag: 'ghost_stage_2',
      ministerQuip: 'The ghost auditor and ghost pirate immediately started playing poker on our server.'
    }
  },
  {
    id: 'chain_ghost_3',
    category: 'storyChainsAndMinisters',
    speaker: 'Captain Ledger (Hologram)',
    avatarType: 'bureaucrat',
    text: 'HAUNTED LEDGER FINALE! Captain Ledger has located an actual sunken treasure galleon off our coast and offers to reveal its coordinates if you erect a tiny brass parrot statue in Parliament.',
    conditions: { minTurn: 9, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: 'ghost_stage_2' },
    leftChoice: {
      label: 'Build the Brass Parrot & Claim Gold',
      effects: { treasury: 14, citizens: 9, clout: 8, chaos: -6 },
      rivalEffects: { petoria: 4, turnip: 3, neutralia: 4 },
      unlockEventId: null,
      setFlag: 'ghost_resolved',
      ministerQuip: 'We pulled up 40 chests of Spanish gold and Captain Ledger sailed peacefully into the cloud!'
    },
    rightChoice: {
      label: 'Donate Galleon to Maritime Museum',
      effects: { treasury: 6, citizens: 8, clout: 11, chaos: -8 },
      rivalEffects: { petoria: 2, turnip: 2, neutralia: 9 },
      unlockEventId: null,
      setFlag: 'ghost_resolved',
      ministerQuip: 'International historians wept with joy, and our ATMs finally dispense normal cash.'
    }
  },

  // =========================================================================
  // MINISTER-EXCLUSIVE EVENTS (10 Cards — 2 per Cabinet Minister)
  // =========================================================================
  {
    id: 'min_vibes_1',
    category: 'storyChainsAndMinisters',
    speaker: 'DJ Velvet Subbass',
    avatarType: 'minister_vibes',
    text: 'Your Minister of Vibes wired a 90,000-watt subwoofer directly into Parliament\'s heating vents. One bass drop will send citizen happiness into orbit—and rattle every window across the border.',
    conditions: { minTurn: 3, maxTurn: 99, requiredMinister: 'vibes', requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Drop the National Bassline',
      effects: { treasury: -4, citizens: 13, clout: 7, chaos: 9 },
      rivalEffects: { petoria: 5, turnip: -8, neutralia: -7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'WUB-WUB-WUB! Look at those approval ratings bounce, Prime Minister!'
    },
    rightChoice: {
      label: 'Switch It to Lo-Fi Study Beats',
      effects: { treasury: 5, citizens: 7, clout: 4, chaos: -7 },
      rivalEffects: { petoria: 3, turnip: 2, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Chill beats to govern and balance municipal budgets to—still immaculate.'
    }
  },
  {
    id: 'min_vibes_2',
    category: 'storyChainsAndMinisters',
    speaker: 'DJ Velvet Subbass',
    avatarType: 'minister_vibes',
    text: 'DJ Velvet accidentally booked three rival rock bands and a silent disco for the same evening inside our Supreme Courtroom. The Chief Justice is already wearing glow-sticks.',
    conditions: { minTurn: 9, maxTurn: 99, requiredMinister: 'vibes', requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Turn Courthouse Into VIP Club',
      effects: { treasury: 10, citizens: 11, clout: 6, chaos: 8 },
      rivalEffects: { petoria: 6, turnip: -4, neutralia: -5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Order in the dance floor! Bottle service just paid off the judicial roof repair.'
    },
    rightChoice: {
      label: 'Move Rave to Harbor Pier',
      effects: { treasury: -5, citizens: 8, clout: 4, chaos: -4 },
      rivalEffects: { petoria: 2, turnip: 0, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Smart compromise—even the harbor seals are nodding on beat.'
    }
  },
  {
    id: 'min_crypto_1',
    category: 'storyChainsAndMinisters',
    speaker: 'Chadwick Ledger III',
    avatarType: 'minister_crypto',
    text: 'Your Minister of Crypto-Finance wants to mortgage our national lighthouse on a DeFi protocol that promises 4,200% APY paid in digital llamas. "Literally cannot go tits-up, bro," he insists.',
    conditions: { minTurn: 3, maxTurn: 99, requiredMinister: 'crypto', requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Stake the National Lighthouse',
      effects: { treasury: 12, citizens: -5, clout: 4, chaos: 10 },
      rivalEffects: { petoria: 9, turnip: -3, neutralia: -7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'WE ARE SO BACK! Just don\'t ask what happens if LlamaCoin drops 2%.'
    },
    rightChoice: {
      label: 'Confiscate His Hardware Wallet',
      effects: { treasury: -4, citizens: 6, clout: 5, chaos: -6 },
      rivalEffects: { petoria: -5, turnip: 2, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Bro, you are killing my generational wealth arc right now.'
    }
  },
  {
    id: 'min_crypto_2',
    category: 'storyChainsAndMinisters',
    speaker: 'Chadwick Ledger III',
    avatarType: 'minister_crypto',
    text: 'Chadwick accidentally minted every park bench in the capital as a 1-of-1 NFT and sold Park Bench #14 to a tech mogul in Petoria-Prime who wants it airlifted to his yacht.',
    conditions: { minTurn: 10, maxTurn: 99, requiredMinister: 'crypto', requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Ship Him a JPEG of the Bench',
      effects: { treasury: 11, citizens: 9, clout: 7, chaos: 6 },
      rivalEffects: { petoria: -9, turnip: 5, neutralia: 3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Read the smart contract, nerd! You own the receipt, not the lumber!'
    },
    rightChoice: {
      label: 'Refund Him in Store Credit',
      effects: { treasury: -6, citizens: 4, clout: 3, chaos: -4 },
      rivalEffects: { petoria: 7, turnip: -2, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'He accepted $50,000 in municipal parking vouchers. Somehow we still won.'
    }
  },
  {
    id: 'min_petty_1',
    category: 'storyChainsAndMinisters',
    speaker: 'Countess Shade',
    avatarType: 'minister_petty',
    text: 'Your Minister of Petti-Diplomacy noticed Neutralia\'s ambassador liked a shady tweet about our flag. She has drafted a 19-part clapback thread complete with embarrassing summit candid photos.',
    conditions: { minTurn: 3, maxTurn: 99, requiredMinister: 'petty', requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Hit Post on the Whole Thread',
      effects: { treasury: 3, citizens: 9, clout: 10, chaos: 8 },
      rivalEffects: { petoria: 5, turnip: 4, neutralia: -13 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Ratioed a sovereign nation before brunch. Iconic behavior, darling.'
    },
    rightChoice: {
      label: 'Send a Passive-Aggressive Gift Basket',
      effects: { treasury: -6, citizens: 3, clout: 6, chaos: -3 },
      rivalEffects: { petoria: 0, turnip: 0, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'I packed only bruised pears and a card saying "Hope your day gets better!"'
    }
  },
  {
    id: 'min_petty_2',
    category: 'storyChainsAndMinisters',
    speaker: 'Countess Shade',
    avatarType: 'minister_petty',
    text: 'Countess Shade organized an exclusive "VIP Micro-Nation Gala" and intentionally invited Petoria-Prime and Neutralia while mailing The Iron Turnip\'s invite to the wrong zip code.',
    conditions: { minTurn: 10, maxTurn: 99, requiredMinister: 'petty', requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Livestream the VIP Champagne Toast',
      effects: { treasury: -6, citizens: 6, clout: 11, chaos: 7 },
      rivalEffects: { petoria: 8, turnip: -12, neutralia: 8 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Let the Marshal watch from home while we clink glasses with the A-list!'
    },
    rightChoice: {
      label: 'Send Marshal Turnip a Last-Minute Limo',
      effects: { treasury: -8, citizens: 3, clout: 6, chaos: -4 },
      rivalEffects: { petoria: -2, turnip: 10, neutralia: -2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Ugh, fine—he showed up in full dress armor and hogged the shrimp tower.'
    }
  },
  {
    id: 'min_duct_1',
    category: 'storyChainsAndMinisters',
    speaker: 'Uncle Gordy',
    avatarType: 'minister_ductTape',
    text: 'Your Minister of Duct Tape discovered a hairline crack in the national hydroelectric dam and swears he can fix it forever with twelve rolls of industrial silver tape and two bungee cords.',
    conditions: { minTurn: 4, maxTurn: 99, requiredMinister: 'ductTape', requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Trust Gordy\'s Silver Tape',
      effects: { treasury: 10, citizens: 4, clout: 3, chaos: 7 },
      rivalEffects: { petoria: -2, turnip: 4, neutralia: -4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Gave it two firm pats and said "that ain\'t going nowhere." Holds like steel!'
    },
    rightChoice: {
      label: 'Hire Certified Dam Engineers',
      effects: { treasury: -10, citizens: 6, clout: 5, chaos: -7 },
      rivalEffects: { petoria: 2, turnip: 0, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Suit yourself, boss—just seems like a lot of money when tape was right there.'
    }
  },
  {
    id: 'min_duct_2',
    category: 'storyChainsAndMinisters',
    speaker: 'Uncle Gordy',
    avatarType: 'minister_ductTape',
    text: 'Uncle Gordy built a functioning backup parliament building out of shipping pallets, tarps, and salvaged lawn chairs after termites ate the east wing. Foreign journalists think it is avant-garde architecture.',
    conditions: { minTurn: 11, maxTurn: 99, requiredMinister: 'ductTape', requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Enter It in Architecture Awards',
      effects: { treasury: 8, citizens: 8, clout: 9, chaos: 4 },
      rivalEffects: { petoria: 5, turnip: 2, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Design magazines called it "Post-Industrial Brutalist Chic." I call it a shed.'
    },
    rightChoice: {
      label: 'Rebuild Proper Marble Wing',
      effects: { treasury: -10, citizens: 5, clout: 6, chaos: -6 },
      rivalEffects: { petoria: 0, turnip: 3, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Fancy marble looks nice, though my pallet porch had way better cupholders.'
    }
  },
  {
    id: 'min_consp_1',
    category: 'storyChainsAndMinisters',
    speaker: 'Barnaby Tincoil',
    avatarType: 'minister_conspiracy',
    text: 'Your Minister of Conspiracy burst into the war room with 30 feet of red yarn proving Petoria-Prime\'s smart benches are secretly recording how often our citizens sigh. Somehow his evidence is 100% real.',
    conditions: { minTurn: 4, maxTurn: 99, requiredMinister: 'conspiracy', requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Expose the Sigh-Spying Scandal',
      effects: { treasury: 5, citizens: 9, clout: 11, chaos: 6 },
      rivalEffects: { petoria: -11, turnip: 5, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'WHO IS PARANOID NOW?! Even Neutralia just apologized for laughing at my hat!'
    },
    rightChoice: {
      label: 'Blackmail Petoria Quietly',
      effects: { treasury: 12, citizens: 2, clout: 4, chaos: 5 },
      rivalEffects: { petoria: -4, turnip: 0, neutralia: -2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Silent hush-money wired straight to the treasury—textbook shadow statecraft.'
    }
  },
  {
    id: 'min_consp_2',
    category: 'storyChainsAndMinisters',
    speaker: 'Barnaby Tincoil',
    avatarType: 'minister_conspiracy',
    text: 'Barnaby claims a secret subterranean frequency is making our pigeons walk clockwise instead of counter-clockwise, and wants $5 million to fit every lamp post with shiny brass colanders.',
    conditions: { minTurn: 11, maxTurn: 99, requiredMinister: 'conspiracy', requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Install City-Wide Pasta Strainers',
      effects: { treasury: -8, citizens: 4, clout: -3, chaos: 9 },
      rivalEffects: { petoria: -3, turnip: -3, neutralia: -4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Weirdly, our 5G reception doubled AND the pigeons stopped staring at Parliament.'
    },
    rightChoice: {
      label: 'Give Barnaby Decaf Chamomile',
      effects: { treasury: 4, citizens: 5, clout: 4, chaos: -7 },
      rivalEffects: { petoria: 2, turnip: 0, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Fine, I\'ll take a nap—just wake me when the mole-men swap our zip codes.'
    }
  }
];

export default storyChainsAndMinistersEvents;
