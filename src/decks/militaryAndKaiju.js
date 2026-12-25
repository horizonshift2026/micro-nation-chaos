const militaryAndKaijuEvents = [
  // =========================================================================
  // KAIJU / GODZILLA ATTACKS
  // =========================================================================
  {
    id: 'mil_01',
    category: 'militaryAndKaiju',
    speaker: 'Harbor Master (Screaming)',
    avatarType: 'kaiju',
    text: 'A 400-foot radioactive lizard named "Tickzilla" just emerged from the harbor holding a giant glowing clipboard. It is furious about $42 in unpaid coastal parking tickets from 1996 and is warming up its atomic breath.',
    conditions: { minTurn: 2, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Waive Tickets & Validate Parking',
      effects: { treasury: -6, citizens: 8, clout: 7, chaos: -6 },
      rivalEffects: { petoria: 4, turnip: -5, neutralia: 5 },
      unlockEventId: null,
      setFlag: 'kaiju_friend',
      ministerQuip: 'Tickzilla stamped its receipt, gave a polite roar, and swam back out to sea.'
    },
    rightChoice: {
      label: 'Slap a Giant Boot on Its Tail',
      effects: { treasury: 5, citizens: -6, clout: 9, chaos: 12 },
      rivalEffects: { petoria: 2, turnip: 9, neutralia: -6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Supreme Marshal Turnip wept at our bravery right before Tickzilla melted the pier.'
    }
  },
  {
    id: 'mil_02',
    category: 'militaryAndKaiju',
    speaker: 'Groove-Zilla (400ft Kaiju)',
    avatarType: 'kaiju',
    text: 'A towering neon-scaled kaiju stomped onto the civic plaza, set down a bus-sized boombox, and pointed directly at you. Translators confirm it is challenging the Prime Minister to a televised dance-off for sovereignty.',
    conditions: { minTurn: 4, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Hit the Moonwalk Live on TV',
      effects: { treasury: 6, citizens: 12, clout: 11, chaos: 7 },
      rivalEffects: { petoria: 6, turnip: 5, neutralia: -3 },
      unlockEventId: null,
      setFlag: 'kaiju_dance_champ',
      ministerQuip: 'Your windmill spin stunned the lizard into an honorable bow! Global legend!'
    },
    rightChoice: {
      label: 'Send the National Ballet Troupe',
      effects: { treasury: -8, citizens: 6, clout: 7, chaos: -5 },
      rivalEffects: { petoria: 0, turnip: -3, neutralia: 8 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The kaiju cried tears of joy during Swan Lake and bought two season passes.'
    }
  },
  {
    id: 'mil_03',
    category: 'militaryAndKaiju',
    speaker: 'Stadium Lighting Tech',
    avatarType: 'kaiju',
    text: 'A 300-foot luminescent moth monster has fallen madly in love with our new stadium floodlights and refuses to stop hugging the scoreboard. Every wing flap blows roofs off three suburbs.',
    conditions: { minTurn: 6, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Point Floodlights at Rival Border',
      effects: { treasury: -3, citizens: 8, clout: 5, chaos: 10 },
      rivalEffects: { petoria: -8, turnip: -8, neutralia: -6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Moth-lord is now serenading The Iron Turnip\'s lighthouse. Not our problem!'
    },
    rightChoice: {
      label: 'Build It a Giant Nightlight',
      effects: { treasury: -10, citizens: 7, clout: 6, chaos: -6 },
      rivalEffects: { petoria: 3, turnip: 0, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Peacefully curled up on the offshore barge, purring like a jet engine.'
    }
  },
  {
    id: 'mil_04',
    category: 'militaryAndKaiju',
    speaker: 'Coastal Fisheries Admiral',
    avatarType: 'kaiju',
    text: 'A skyscraper-sized crab wearing a sunken cargo ship as a hat wandered onto the beach demanding our finest melted butter—or else it will snip our bridge in half like a breadstick.',
    conditions: { minTurn: 10, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Offer a Tanker of Garlic Butter',
      effects: { treasury: -9, citizens: 7, clout: 6, chaos: -5 },
      rivalEffects: { petoria: 2, turnip: -3, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Wait—why did a giant crab want butter? Turns out it just uses it as shell polish!'
    },
    rightChoice: {
      label: 'Blast Boiling Water Cannons',
      effects: { treasury: -6, citizens: 9, clout: 8, chaos: 9 },
      rivalEffects: { petoria: 3, turnip: 8, neutralia: -4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The crab retreated, dropping four luxury containers full of untouched sneakers!'
    }
  },
  {
    id: 'mil_05',
    category: 'militaryAndKaiju',
    speaker: 'Kaiju Insurance Adjuster',
    avatarType: 'kaiju',
    text: 'Two rival 350-foot monsters—a lava turtle and a cyber-octopus—chose our downtown roundabout for their championship wrestling match. Pay-per-view networks are offering $50 million for broadcast rights.',
    conditions: { minTurn: 14, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Sell Front-Row Pay-Per-View',
      effects: { treasury: 14, citizens: -6, clout: 9, chaos: 11 },
      rivalEffects: { petoria: 8, turnip: 5, neutralia: -7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Downtown is flattened, yet the broadcast check paid to rebuild it in solid gold.'
    },
    rightChoice: {
      label: 'Blow Giant Whistle & Evacuate',
      effects: { treasury: -8, citizens: 11, clout: 5, chaos: -7 },
      rivalEffects: { petoria: -3, turnip: 0, neutralia: 7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Zero casualties! Both monsters felt awkward being scolded and moved offshore.'
    }
  },
  {
    id: 'mil_06',
    category: 'militaryAndKaiju',
    speaker: 'Paleo-Defense Coordinator',
    avatarType: 'kaiju',
    text: 'A baby 90-foot kaiju got separated from its pod and started following our municipal garbage trucks like a puppy, eating entire landfills in one gulp. Environmentalists are cheering.',
    conditions: { minTurn: 16, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Adopt It as National Compost',
      effects: { treasury: 9, citizens: 9, clout: 8, chaos: 7 },
      rivalEffects: { petoria: 5, turnip: 4, neutralia: -4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Zero landfill costs! Just never let anyone throw away chili peppers near it.'
    },
    rightChoice: {
      label: 'Escort It Back to Mama Kaiju',
      effects: { treasury: -7, citizens: 6, clout: 6, chaos: -8 },
      rivalEffects: { petoria: 0, turnip: -2, neutralia: 7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Mama Kaiju nodded gratefully and stopped stomping our northern lighthouse.'
    }
  },

  // =========================================================================
  // ALIEN INVASIONS
  // =========================================================================
  {
    id: 'mil_07',
    category: 'militaryAndKaiju',
    speaker: 'Zorgon, Galactic Surveyor',
    avatarType: 'alien',
    text: 'A chrome flying saucer hovered above Parliament and demanded an immediate summit with "your planet\'s smartest citizen." Their brain-scanner beam locked directly onto Barnaby, a local golden retriever.',
    conditions: { minTurn: 3, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Let the Good Boy Negotiate',
      effects: { treasury: 8, citizens: 11, clout: 10, chaos: 5 },
      rivalEffects: { petoria: 5, turnip: -4, neutralia: 6 },
      unlockEventId: null,
      setFlag: 'dog_diplomat',
      ministerQuip: 'Barnaby rolled over twice and secured us clean fusion tech plus three tennis balls.'
    },
    rightChoice: {
      label: 'Insist YOU Are the Smartest',
      effects: { treasury: -4, citizens: -6, clout: -5, chaos: 8 },
      rivalEffects: { petoria: -3, turnip: 4, neutralia: -4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'They quizzed you on quantum calculus, chuckled awkwardly, and went back to petting Barnaby.'
    }
  },
  {
    id: 'mil_08',
    category: 'militaryAndKaiju',
    speaker: 'Dairy Farmer Hank',
    avatarType: 'alien',
    text: 'UFOs are tractor-beaming our prize dairy cows into orbit every Tuesday night—not for science, apparently, but because aliens think cows are "adorable spotted furniture." Milk prices are soaring.',
    conditions: { minTurn: 5, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Sell Them Inflatable Decoy Cows',
      effects: { treasury: 12, citizens: 7, clout: 6, chaos: 6 },
      rivalEffects: { petoria: 6, turnip: 3, neutralia: 2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Aliens paid in space diamonds for 400 vinyl pool-toy cows. Suckers!'
    },
    rightChoice: {
      label: 'Give Real Cows Tiny Jetpacks',
      effects: { treasury: -9, citizens: 8, clout: 7, chaos: 10 },
      rivalEffects: { petoria: 4, turnip: 5, neutralia: -5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'No more abductions, though air traffic control now has to yield to airborne Holsteins.'
    }
  },
  {
    id: 'mil_09',
    category: 'militaryAndKaiju',
    speaker: 'Intergalactic Timeshare Bro',
    avatarType: 'alien',
    text: 'A fleet of shiny saucers landed on the golf course—not to conquer us, but to trap the Cabinet in a 90-minute presentation pitching a timeshare condo on Saturn\'s third moon. Free cosmic waffles included.',
    conditions: { minTurn: 7, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Eat Waffles & Ghost the Salesman',
      effects: { treasury: 5, citizens: 6, clout: 7, chaos: 5 },
      rivalEffects: { petoria: 5, turnip: 4, neutralia: 2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Best zero-gravity Belgian waffles ever, and we gave them Petoria-Prime\'s phone number!'
    },
    rightChoice: {
      label: 'Buy One Week on Titan',
      effects: { treasury: -11, citizens: 4, clout: 9, chaos: 4 },
      rivalEffects: { petoria: 7, turnip: -3, neutralia: -3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We are officially an interplanetary vacation power, minus $11 million in HOA fees.'
    }
  },
  {
    id: 'mil_10',
    category: 'militaryAndKaiju',
    speaker: 'Orbital Parking Enforcement',
    avatarType: 'alien',
    text: 'An alien mothership double-parked directly over downtown, blocking the sun for three days while its captain goes "antiquing." Citizens are pale and houseplant owners are rioting.',
    conditions: { minTurn: 11, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Tow the Mothership With Helicopters',
      effects: { treasury: -6, citizens: 9, clout: 10, chaos: 9 },
      rivalEffects: { petoria: 4, turnip: 8, neutralia: -2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The captain came running out holding a vintage lamp yelling "I WAS ONLY FIVE MINUTES!"'
    },
    rightChoice: {
      label: 'Charge $500/Minute Shade Tax',
      effects: { treasury: 13, citizens: -6, clout: 5, chaos: 4 },
      rivalEffects: { petoria: 6, turnip: 0, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'They paid in glowing space bullion and bought half our flea market.'
    }
  },
  {
    id: 'mil_11',
    category: 'militaryAndKaiju',
    speaker: 'Galactic HOA Inspector',
    avatarType: 'alien',
    text: 'Three tiny green bureaucrats beamed into your office claiming Earth hasn\'t mowed its asteroid belt in 400 years and issued our tiny nation a citation simply because we were alphabetically first.',
    conditions: { minTurn: 15, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Forward Citation to Neutralia',
      effects: { treasury: 4, citizens: 7, clout: 6, chaos: 7 },
      rivalEffects: { petoria: 3, turnip: 4, neutralia: -12 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Neutralia is now furiously writing a 300-page appeal to Andromeda.'
    },
    rightChoice: {
      label: 'Offer Them Artisanal Cheese Baskets',
      effects: { treasury: -7, citizens: 3, clout: 8, chaos: -5 },
      rivalEffects: { petoria: 0, turnip: -2, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Turns out cosmic inspectors are deeply bribable with sharp cheddar.'
    }
  },
  {
    id: 'mil_12',
    category: 'militaryAndKaiju',
    speaker: 'Alien Reality-TV Producer',
    avatarType: 'alien',
    text: 'Extraterrestrials revealed our micro-nation is actually the #1 comedy sitcom across twelve galaxies. They want to air our Cabinet meetings live in exchange for planetary defense shields.',
    conditions: { minTurn: 18, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Sign the Intergalactic Syndication Deal',
      effects: { treasury: 12, citizens: 7, clout: 11, chaos: 8 },
      rivalEffects: { petoria: 7, turnip: -4, neutralia: -5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Zorgon critics praised our "unscripted buffoonery" and renewed us for ten seasons!'
    },
    rightChoice: {
      label: 'Demand Privacy & Jam Their Dish',
      effects: { treasury: -5, citizens: 5, clout: -4, chaos: -7 },
      rivalEffects: { petoria: -3, turnip: 5, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Dignity preserved, even if 40 billion Martians are mourning our cancellation.'
    }
  },

  // =========================================================================
  // ABSURD MILITARY BLUNDERS
  // =========================================================================
  {
    id: 'mil_13',
    category: 'militaryAndKaiju',
    speaker: 'General Breadstick',
    avatarType: 'general',
    text: 'While reading a GPS upside down during morning drills, our 3rd Armored Division accidentally invaded a neighboring country\'s Costco. The troops have fortified the rotisserie chicken aisle and refuse to leave.',
    conditions: { minTurn: 2, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Buy Bulk Samples & Retreat Quietly',
      effects: { treasury: -7, citizens: 6, clout: -3, chaos: -5 },
      rivalEffects: { petoria: 2, turnip: -4, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We paid $1.50 per hot dog, apologized to the receipt checker, and avoided war.'
    },
    rightChoice: {
      label: 'Annex the Wholesale Warehouse',
      effects: { treasury: 10, citizens: 8, clout: 6, chaos: 12 },
      rivalEffects: { petoria: -10, turnip: 6, neutralia: -10 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We now control 40,000 pallets of toilet paper—and three furious neighbors.'
    }
  },
  {
    id: 'mil_14',
    category: 'militaryAndKaiju',
    speaker: 'Admiral of Plywood',
    avatarType: 'general',
    text: 'To intimidate rivals on a tiny budget, the Navy constructed a 900-foot aircraft carrier entirely out of waterproof cardboard and silver spray paint. It looks terrifying on satellites—until it rains.',
    conditions: { minTurn: 4, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Sail the Cardboard Carrier Proudly',
      effects: { treasury: 6, citizens: 5, clout: 10, chaos: 8 },
      rivalEffects: { petoria: -5, turnip: -7, neutralia: -3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The Iron Turnip panicked and doubled their defense budget over wet Amazon boxes!'
    },
    rightChoice: {
      label: 'Recycle It Into Affordable Housing',
      effects: { treasury: -4, citizens: 8, clout: -3, chaos: -5 },
      rivalEffects: { petoria: 2, turnip: 4, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Less naval prestige, way more dry storage sheds for citizens.'
    }
  },
  {
    id: 'mil_15',
    category: 'militaryAndKaiju',
    speaker: 'Sky-Rage Commander',
    avatarType: 'general',
    text: 'An unusually smug thundercloud ruined the Armed Forces Picnic, prompting our Chief of Staff to formally declare total war on cumulus clouds. Artillery crews are awaiting orders to shoot confetti upward.',
    conditions: { minTurn: 6, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Fire All Confetti Cannons at Sky',
      effects: { treasury: -6, citizens: 8, clout: 6, chaos: 10 },
      rivalEffects: { petoria: 4, turnip: 7, neutralia: -6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The cloud drifted away naturally after ten minutes—MISSION ACCOMPLISHED!'
    },
    rightChoice: {
      label: 'Sign a Peace Treaty With Rain',
      effects: { treasury: 3, citizens: 4, clout: 3, chaos: -6 },
      rivalEffects: { petoria: 0, turnip: -5, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Crops are hydrated and our generals are sulking indoors with cocoa.'
    }
  },
  {
    id: 'mil_16',
    category: 'militaryAndKaiju',
    speaker: 'Sergeant Haute-Couture',
    avatarType: 'general',
    text: 'The entire Army has gone on strike because the new woodland camouflage trousers "horribly clash" with their autumn suede combat boots. They refuse to march until we hire a Milanese stylist.',
    conditions: { minTurn: 8, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Commission Designer Uniforms',
      effects: { treasury: -10, citizens: 7, clout: 9, chaos: -3 },
      rivalEffects: { petoria: 5, turnip: -4, neutralia: 7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Zero tactical stealth, 100% Vogue runway dominance at the border.'
    },
    rightChoice: {
      label: 'Order Tactical Crocs Instead',
      effects: { treasury: 7, citizens: 6, clout: -5, chaos: 8 },
      rivalEffects: { petoria: 4, turnip: -7, neutralia: -6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Sport-mode engaged! The soldiers hate them, yet their arches have never felt better.'
    }
  },
  {
    id: 'mil_17',
    category: 'militaryAndKaiju',
    speaker: 'Submarine Captain',
    avatarType: 'general',
    text: 'Our sole diesel submarine got stuck in a drive-thru lane while being towed between lakes. The crew refuses to come out until someone hands them forty spicy chicken sandwiches through the periscope.',
    conditions: { minTurn: 12, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Buy the Crew Spicy Combos',
      effects: { treasury: -5, citizens: 9, clout: 5, chaos: 4 },
      rivalEffects: { petoria: 3, turnip: -3, neutralia: 2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Viral fast-food commercial earned us three times what the sandwiches cost.'
    },
    rightChoice: {
      label: 'Court-Martial Them for Snacker-y',
      effects: { treasury: 4, citizens: -6, clout: 3, chaos: -5 },
      rivalEffects: { petoria: -2, turnip: 6, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Strict naval discipline restored, though morale below deck is ice cold.'
    }
  },
  {
    id: 'mil_18',
    category: 'militaryAndKaiju',
    speaker: 'Secret Bunker Quartermaster',
    avatarType: 'bureaucrat',
    text: 'Turns out our "impenetrable nuclear bunker" was accidentally rented out on Airbnb by an intern for six months. A bachelorette party from Neutralia is currently playing karaoke next to the missile console.',
    conditions: { minTurn: 13, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Keep the 5-Star Superhost Status',
      effects: { treasury: 11, citizens: 4, clout: -4, chaos: 9 },
      rivalEffects: { petoria: 5, turnip: -6, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We put a sticky note saying "Do Not Push" on the launch switch. Totally fine!'
    },
    rightChoice: {
      label: 'Evict Them & Refund Deposit',
      effects: { treasury: -8, citizens: 3, clout: 5, chaos: -7 },
      rivalEffects: { petoria: 0, turnip: 5, neutralia: -4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'National security restored—and they left us a furious 1-star review about the damp walls.'
    }
  },
  {
    id: 'mil_19',
    category: 'militaryAndKaiju',
    speaker: 'Cavalry Bugler',
    avatarType: 'general',
    text: 'After fuel prices jumped, our armored brigade swapped tanks for 60 armored ostriches wearing tiny spiked helmets. They sprint at 45 mph, though they occasionally bite visiting dignitaries.',
    conditions: { minTurn: 17, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Unleash the Ostrich Cavalry',
      effects: { treasury: 8, citizens: 7, clout: 8, chaos: 9 },
      rivalEffects: { petoria: 4, turnip: 7, neutralia: -6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Honestly, nobody on earth wants to invade a country defended by furious giant birds.'
    },
    rightChoice: {
      label: 'Retire Them to the Zoo',
      effects: { treasury: -7, citizens: 6, clout: 2, chaos: -7 },
      rivalEffects: { petoria: 0, turnip: -4, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Diplomatic ankles are safe again, and ticket sales at the petting zoo jumped.'
    }
  },

  // =========================================================================
  // POP-CULTURE & SPORTS CATASTROPHES
  // =========================================================================
  {
    id: 'mil_20',
    category: 'militaryAndKaiju',
    speaker: 'Luxury Festival Promoter',
    avatarType: 'celebrity',
    text: 'Our state-sponsored "Fyre-Island Luxury Music Summit" went catastrophically wrong: 6,000 VIPs paid $10,000 each and received damp FEMA tents, one slice of sad cheese on bread, and a guy playing bongos.',
    conditions: { minTurn: 3, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Sell Documentary Rights Immediately',
      effects: { treasury: 12, citizens: -6, clout: 8, chaos: 9 },
      rivalEffects: { petoria: 5, turnip: 2, neutralia: -7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We turned an international scandal into the #1 streaming hit of the decade!'
    },
    rightChoice: {
      label: 'Refund Everyone & Grill Real Burgers',
      effects: { treasury: -12, citizens: 9, clout: 7, chaos: -6 },
      rivalEffects: { petoria: 6, turnip: -2, neutralia: 8 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Painful hit to the vault, yet you personally flipping cheeseburgers saved our brand.'
    }
  },
  {
    id: 'mil_21',
    category: 'militaryAndKaiju',
    speaker: 'Shady Boxing Promoter',
    avatarType: 'celebrity',
    text: 'To double the national treasury overnight, someone bet half our reserve fund on a clearly rigged celebrity boxing match between a TikTok influencer and a retired sumo champion. Bell rings in 60 seconds.',
    conditions: { minTurn: 6, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Double Down & Jump Into the Ring',
      effects: { treasury: 13, citizens: 9, clout: 10, chaos: 11 },
      rivalEffects: { petoria: 7, turnip: 8, neutralia: -6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'You tripped the influencer with a folding chair and won by technical absurdity!'
    },
    rightChoice: {
      label: 'Pull the Plug on Stadium Power',
      effects: { treasury: -7, citizens: -5, clout: -4, chaos: 4 },
      rivalEffects: { petoria: -5, turnip: -3, neutralia: 3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Match declared a no-contest! Bookies are furious, but our vault survived.'
    }
  },
  {
    id: 'mil_22',
    category: 'militaryAndKaiju',
    speaker: 'Seismology & TikTok Liaison',
    avatarType: 'scientist',
    text: 'A viral dance called "The Mega-Stomp" has 90% of citizens jumping in unison every hour on the hour—triggering genuine 4.8-magnitude earthquakes that cracked the royal teapot.',
    conditions: { minTurn: 8, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Outlaw the Earthquake Dance',
      effects: { treasury: 4, citizens: -10, clout: -4, chaos: -9 },
      rivalEffects: { petoria: -5, turnip: 5, neutralia: 7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Teapots are safe, though teenagers are now staging rebellious silent-stomp flash mobs.'
    },
    rightChoice: {
      label: 'Harness Stomps for Piezo Power',
      effects: { treasury: 10, citizens: 10, clout: 9, chaos: 7 },
      rivalEffects: { petoria: 8, turnip: 2, neutralia: -3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Gen-Z literally just powered the capital grid for a month with synchronized ankles!'
    }
  },
  {
    id: 'mil_23',
    category: 'militaryAndKaiju',
    speaker: 'World Cup Mascot Wrangler',
    avatarType: 'celebrity',
    text: 'During the Regional Soccer Final, our giant foam Turnip Mascot tackled the referee, stole the trophy, and ran into the woods. FIFA wants a $10 million fine or the mascot\'s fluffy head.',
    conditions: { minTurn: 11, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Grant Mascot Diplomatic Immunity',
      effects: { treasury: 5, citizens: 11, clout: 7, chaos: 9 },
      rivalEffects: { petoria: 3, turnip: 7, neutralia: -8 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Fans built a shrine to Sir Foam-Turnip outside the stadium. Pure chaos!'
    },
    rightChoice: {
      label: 'Pay Fine & Return the Trophy',
      effects: { treasury: -10, citizens: -5, clout: 6, chaos: -6 },
      rivalEffects: { petoria: 0, turnip: -3, neutralia: 8 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Sportsmanship restored, though the mascot is still sending ransom selfies from the pine trees.'
    }
  },
  {
    id: 'mil_24',
    category: 'militaryAndKaiju',
    speaker: 'Pop-Star Tour Manager',
    avatarType: 'celebrity',
    text: 'The planet\'s biggest pop diva wants to perform a surprise concert on our palace balcony—which will bring $30 million in fan tourism, plus 40,000 screaming fans trampling the national turnip garden.',
    conditions: { minTurn: 14, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Hand Her the Palace Microphone',
      effects: { treasury: 13, citizens: 10, clout: 11, chaos: 9 },
      rivalEffects: { petoria: 6, turnip: -4, neutralia: -4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Our GDP spiked 18% in one weekend and the turnip patch is now glittery mulch.'
    },
    rightChoice: {
      label: 'Relocate Show to Airport Runway',
      effects: { treasury: 6, citizens: 5, clout: 5, chaos: -4 },
      rivalEffects: { petoria: 2, turnip: 2, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Safe, loud, and our turnip tulips survived completely intact.'
    }
  },
  {
    id: 'mil_25',
    category: 'militaryAndKaiju',
    speaker: 'Esports Commissioner',
    avatarType: 'techbro',
    text: 'To settle a maritime fishing dispute without firing missiles, Petoria-Prime challenged our nation to a best-of-five Mario-Kart-style esports tournament for control of the shrimp shoals.',
    conditions: { minTurn: 16, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Draft Our 11-Year-Old Speedrunner',
      effects: { treasury: 9, citizens: 10, clout: 11, chaos: 5 },
      rivalEffects: { petoria: -8, turnip: 5, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Little Timmy hit three blue shells on Rainbow Road and won us the whole bay!'
    },
    rightChoice: {
      label: 'Insist on Old-School Tug-of-War',
      effects: { treasury: -4, citizens: 7, clout: 6, chaos: 6 },
      rivalEffects: { petoria: -5, turnip: 8, neutralia: 2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Our dockworkers pulled Petoria-Prime\'s entire esports squad into a mud puddle!'
    }
  }
];

export default militaryAndKaijuEvents;
