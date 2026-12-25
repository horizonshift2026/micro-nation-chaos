const diplomacyEvents = [
  {
    id: 'dip_01',
    category: 'diplomacy',
    speaker: 'Chancellor Broseph (Petoria-Prime)',
    avatarType: 'techbro',
    text: 'Petoria-Prime\'s hoodie-clad leader arrived at the border summit on a hoverboard and offered to "disrupt your sovereignty" by merging our two countries into a subscription SaaS bundle.',
    conditions: { minTurn: 1, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Pitch Him Reverse-Equity',
      effects: { treasury: 8, citizens: -3, clout: 7, chaos: 5 },
      rivalEffects: { petoria: 10, turnip: -5, neutralia: -4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'He had no idea what "sovereign reverse-equity" meant, so he wired us $2 million.'
    },
    rightChoice: {
      label: 'Unplug His Hoverboard',
      effects: { treasury: -3, citizens: 7, clout: 6, chaos: 6 },
      rivalEffects: { petoria: -14, turnip: 6, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'His PR team called it "un-agile hostility," which made our polls skyrocket.'
    }
  },
  {
    id: 'dip_02',
    category: 'diplomacy',
    speaker: 'Supreme Marshal Turnip',
    avatarType: 'general',
    text: 'The Iron Turnip\'s dictator has parked 80 golden loudspeakers along our border, blasting a 14-hour dramatic monologue about how his mustache is superior to our entire parliament.',
    conditions: { minTurn: 1, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Blast Smooth Jazz Back',
      effects: { treasury: -4, citizens: 8, clout: 6, chaos: 5 },
      rivalEffects: { petoria: 3, turnip: -12, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Half his border guard fell asleep in lawn chairs by hour two.'
    },
    rightChoice: {
      label: 'Mail Him Mustache Wax',
      effects: { treasury: -5, citizens: -3, clout: 4, chaos: -4 },
      rivalEffects: { petoria: -2, turnip: 14, neutralia: 0 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'He wept openly at the diplomatic respect and turned the volume down to a polite roar.'
    }
  },
  {
    id: 'dip_03',
    category: 'diplomacy',
    speaker: 'Ambassador Fromage (Neutralia)',
    avatarType: 'diplomat',
    text: 'Neutralia\'s cheese envoy visited our palace, sniffed our complimentary snack platter, and whispered "How... rustic" loudly enough to trend worldwide. They demand an apology for serving cheddar cubes on toothpicks.',
    conditions: { minTurn: 1, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Serve Spray Cheese Next',
      effects: { treasury: 4, citizens: 9, clout: 5, chaos: 8 },
      rivalEffects: { petoria: 4, turnip: 5, neutralia: -16 },
      unlockEventId: null,
      setFlag: 'cheese_feud',
      ministerQuip: 'He fainted into a velvet fainting couch. Neutralia\'s stock market wobbled.'
    },
    rightChoice: {
      label: 'Import Artisan Gouda',
      effects: { treasury: -9, citizens: 3, clout: 7, chaos: -4 },
      rivalEffects: { petoria: 0, turnip: -3, neutralia: 14 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'They gave us a tiny golf clap and upgraded our hospitality rating to "Adequate."'
    }
  },
  {
    id: 'dip_04',
    category: 'diplomacy',
    speaker: 'UN Seating Coordinator',
    avatarType: 'bureaucrat',
    text: 'At the Global Micro-Nation Summit, our delegation was seated directly next to the squeaky bathroom door while Petoria-Prime got beanbags and an espresso bar. Cameras are rolling.',
    conditions: { minTurn: 2, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Charge $5 Bathroom Tolls',
      effects: { treasury: 9, citizens: 5, clout: -4, chaos: 7 },
      rivalEffects: { petoria: -6, turnip: 4, neutralia: -8 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Undignified? Yes. Profitable? We paid for our flights home in quarters.'
    },
    rightChoice: {
      label: 'Swap Nameplates Mid-Speech',
      effects: { treasury: -2, citizens: 6, clout: 9, chaos: 6 },
      rivalEffects: { petoria: -12, turnip: 3, neutralia: -3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Petoria-Prime\'s delegate accidentally voted to fund our bridge while confused.'
    }
  },
  {
    id: 'dip_05',
    category: 'diplomacy',
    speaker: 'Petoria-Prime Growth Hacker',
    avatarType: 'techbro',
    text: 'Petoria-Prime launched a constellation of low-orbit billboards that shine a giant glowing energy-drink logo directly into our citizens\' bedroom windows every night at 2 AM.',
    conditions: { minTurn: 3, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Aim Giant Mirrors Upward',
      effects: { treasury: -6, citizens: 9, clout: 7, chaos: 7 },
      rivalEffects: { petoria: -13, turnip: 5, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We bounced the ad right back onto their headquarters. Sweet, blinding karma.'
    },
    rightChoice: {
      label: 'Sell Them Sky-Zoning Rights',
      effects: { treasury: 12, citizens: -9, clout: -4, chaos: 4 },
      rivalEffects: { petoria: 12, turnip: -4, neutralia: -5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The vault is overflowing, and blackout curtains are now our #1 domestic industry.'
    }
  },
  {
    id: 'dip_06',
    category: 'diplomacy',
    speaker: 'Iron Turnip Herald',
    avatarType: 'general',
    text: 'The Iron Turnip accidentally built a 40-foot statue of their Marshal three feet across our border fence. Instead of moving it, they insist gravity shifted our country slightly to the left.',
    conditions: { minTurn: 3, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Put a Giant Sombrero on It',
      effects: { treasury: -3, citizens: 10, clout: 8, chaos: 8 },
      rivalEffects: { petoria: 4, turnip: -15, neutralia: 2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Tourists adore "El Turnipo," and the Marshal has chewed through three cigars.'
    },
    rightChoice: {
      label: 'Invoice Them Storage Rent',
      effects: { treasury: 9, citizens: 2, clout: 4, chaos: -3 },
      rivalEffects: { petoria: 2, turnip: 6, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'They respected the bureaucratic audacity and actually paid in gold turnip coins.'
    }
  },
  {
    id: 'dip_07',
    category: 'diplomacy',
    speaker: 'Neutralia Customs Inspector',
    avatarType: 'diplomat',
    text: 'Neutralia has detained 400 crates of our artisanal hot sauce at the border, claiming the flavor profile violates the Geneva Convention on "Gentle Palates." They offer to release it if we dilute it with milk.',
    conditions: { minTurn: 4, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Double the Peppers Out of Spite',
      effects: { treasury: -5, citizens: 8, clout: 7, chaos: 7 },
      rivalEffects: { petoria: 3, turnip: 6, neutralia: -14 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We renamed it "Neutralia\'s Tears" and sold out globally in four hours.'
    },
    rightChoice: {
      label: 'Ship Mild "Diplomatic Gravy"',
      effects: { treasury: 7, citizens: -5, clout: 3, chaos: -4 },
      rivalEffects: { petoria: -2, turnip: -4, neutralia: 12 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Neutralia praised our "courageous blandness" and reopened the cheese pipeline.'
    }
  },
  {
    id: 'dip_08',
    category: 'diplomacy',
    speaker: 'International Map Committee',
    avatarType: 'bureaucrat',
    text: 'A printer error in the new World Atlas swapped our country\'s map color with the ocean, making it look like we sank overnight. Cruise ships are now trying to sail through downtown.',
    conditions: { minTurn: 5, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Claim Atlantis Heritage',
      effects: { treasury: 8, citizens: 6, clout: 9, chaos: 7 },
      rivalEffects: { petoria: 4, turnip: -3, neutralia: -4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Tourists are buying "Authentic Dry Atlantis" snorkeling tours by the busload.'
    },
    rightChoice: {
      label: 'Sue the Atlas Publishers',
      effects: { treasury: 5, citizens: 2, clout: 5, chaos: -5 },
      rivalEffects: { petoria: -3, turnip: 2, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'They settled out of court and printed our name in bold 48-point neon red.'
    }
  },
  {
    id: 'dip_09',
    category: 'diplomacy',
    speaker: 'Petoria-Prime AI Envoy',
    avatarType: 'techbro',
    text: 'Petoria-Prime didn\'t send a human diplomat to peace talks—they sent an iPad taped to a Roomba running a motivational chatbot. It keeps bumping into the coffee table and saying "Let\'s circle back."',
    conditions: { minTurn: 6, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Negotiate With a Toaster Back',
      effects: { treasury: 3, citizens: 9, clout: 7, chaos: 6 },
      rivalEffects: { petoria: -11, turnip: 5, neutralia: 3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The toaster popped up twice, which legally counted as a tariff concession.'
    },
    rightChoice: {
      label: 'Treat Roomba Like Royalty',
      effects: { treasury: -4, citizens: -4, clout: 4, chaos: -3 },
      rivalEffects: { petoria: 13, turnip: -5, neutralia: -2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We gave it a red carpet and our palace floors have never looked cleaner.'
    }
  },
  {
    id: 'dip_10',
    category: 'diplomacy',
    speaker: 'Iron Turnip Spymaster',
    avatarType: 'general',
    text: 'We caught an Iron Turnip secret agent inside our ministry wearing a fake mustache over his real mustache. He claims he is merely a "passionate tourist inspecting your secret snack vault."',
    conditions: { minTurn: 6, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Feed Him Fake Ridiculous Intel',
      effects: { treasury: 4, citizens: 5, clout: 8, chaos: 6 },
      rivalEffects: { petoria: 3, turnip: -10, neutralia: 2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'He ran home convinced our secret superweapon is a flock of psychic geese.'
    },
    rightChoice: {
      label: 'Trade Him for 500 Turnips',
      effects: { treasury: 7, citizens: 4, clout: 3, chaos: -4 },
      rivalEffects: { petoria: 0, turnip: 10, neutralia: 3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'A civilized prisoner swap, and the palace kitchen has soup for a month.'
    }
  },
  {
    id: 'dip_11',
    category: 'diplomacy',
    speaker: 'Neutralia Fondue Baron',
    avatarType: 'diplomat',
    text: 'Neutralia invited us to sign a Regional Trade Accord, but the signing pen is 14 feet long and requires our delegation to bow awkwardly while wearing paper bibs.',
    conditions: { minTurn: 7, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Wear the Bib, Take the Gold',
      effects: { treasury: 11, citizens: -6, clout: -5, chaos: -4 },
      rivalEffects: { petoria: -2, turnip: -6, neutralia: 15 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The photos are humiliating, yet our treasury balance looks remarkably handsome.'
    },
    rightChoice: {
      label: 'Sign With a Giant Crayon',
      effects: { treasury: -4, citizens: 8, clout: 9, chaos: 7 },
      rivalEffects: { petoria: 5, turnip: 6, neutralia: -13 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'You drew a smiley face over Clause 9 and walked out to thunderous applause.'
    }
  },
  {
    id: 'dip_12',
    category: 'diplomacy',
    speaker: 'Olympic Mascot Envoy',
    avatarType: 'celebrity',
    text: 'The International Committee rejected our bid to add "Competitive Parallel Parking" to the World Games, citing "excessive horn violence." Neighboring nations are mocking our drivers.',
    conditions: { minTurn: 8, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Host Rival Chaos Olympics',
      effects: { treasury: -8, citizens: 10, clout: 10, chaos: 9 },
      rivalEffects: { petoria: 6, turnip: 5, neutralia: -8 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Events include Grocery Cart Slalom and Extreme Passive-Aggressive Blinking.'
    },
    rightChoice: {
      label: 'Lobby With Bribe Baskets',
      effects: { treasury: -9, citizens: -3, clout: 7, chaos: -3 },
      rivalEffects: { petoria: 2, turnip: 0, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Nothing opens international hearts like artisanal truffles and unmarked envelopes.'
    }
  },
  {
    id: 'dip_13',
    category: 'diplomacy',
    speaker: 'Border Goat Mediator',
    avatarType: 'citizen',
    text: 'A particularly stubborn mountain goat straddles the exact border line between us and The Iron Turnip, chewing both flags equally. Both nations claim him as a tax-paying citizen.',
    conditions: { minTurn: 8, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Offer Joint Custody Treaty',
      effects: { treasury: -2, citizens: 6, clout: 7, chaos: -5 },
      rivalEffects: { petoria: 2, turnip: 11, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'He gets weekdays with us, weekends with the Marshal, and unlimited cabbage.'
    },
    rightChoice: {
      label: 'Lure Him With Premium Oats',
      effects: { treasury: -5, citizens: 7, clout: 5, chaos: 6 },
      rivalEffects: { petoria: 0, turnip: -12, neutralia: -2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Operation Golden Oat succeeded! Supreme Marshal Turnip is shaking his fist.'
    }
  },
  {
    id: 'dip_14',
    category: 'diplomacy',
    speaker: 'Petoria-Prime Podcast Host',
    avatarType: 'techbro',
    text: 'Petoria-Prime\'s chancellor invited you onto his 6-hour biohacking podcast to debate whether sleep is "a legacy bug." Refusing makes us look timid; attending means drinking mushroom mud live.',
    conditions: { minTurn: 9, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Go Live & Roast His Cold Plunge',
      effects: { treasury: 4, citizens: 9, clout: 10, chaos: 7 },
      rivalEffects: { petoria: -11, turnip: 4, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Clip #4 got 90 million views and he quietly deleted the episode by sunset.'
    },
    rightChoice: {
      label: 'Drink the Mud & Shill Our Bonds',
      effects: { treasury: 11, citizens: -6, clout: 4, chaos: 4 },
      rivalEffects: { petoria: 13, turnip: -4, neutralia: -5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Your tongue feels numb, but tech bros just bought half our sovereign debt.'
    }
  },
  {
    id: 'dip_15',
    category: 'diplomacy',
    speaker: 'Neutralia Choir Director',
    avatarType: 'diplomat',
    text: 'At the Continental Song Contest, Neutralia\'s entry is a 4-minute whisper about punctuality that somehow leads the judges\' vote. Our entry is a man playing accordion on a unicycle.',
    conditions: { minTurn: 10, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Add Pyrotechnics to Unicycle',
      effects: { treasury: -7, citizens: 10, clout: 11, chaos: 9 },
      rivalEffects: { petoria: 6, turnip: 5, neutralia: -10 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We singed the judge\'s eyebrows and swept the televote by a landslide!'
    },
    rightChoice: {
      label: 'Vote Politely for Neutralia',
      effects: { treasury: 3, citizens: -6, clout: -3, chaos: -6 },
      rivalEffects: { petoria: -2, turnip: -4, neutralia: 13 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'They smiled tightly and awarded us a complimentary block of low-sodium swiss.'
    }
  },
  {
    id: 'dip_16',
    category: 'diplomacy',
    speaker: 'Global Wi-Fi Consortium',
    avatarType: 'bureaucrat',
    text: 'An undersea internet cable washed onto our beach right between Petoria-Prime and Neutralia. Technically we can unplug both countries\' email for an afternoon and blame "aggressive crabs."',
    conditions: { minTurn: 11, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Throttle Their Bandwidth 90%',
      effects: { treasury: 10, citizens: 5, clout: -5, chaos: 10 },
      rivalEffects: { petoria: -15, turnip: 3, neutralia: -10 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Petoria-Prime couldn\'t load their smoothie app and declared a national emergency.'
    },
    rightChoice: {
      label: 'Repair It With Silver Ribbon',
      effects: { treasury: -5, citizens: 3, clout: 9, chaos: -5 },
      rivalEffects: { petoria: 10, turnip: 0, neutralia: 9 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Both neighbors sent awkward thank-you fruit baskets and lowered tariffs.'
    }
  },
  {
    id: 'dip_17',
    category: 'diplomacy',
    speaker: 'Iron Turnip Parade Attaché',
    avatarType: 'general',
    text: 'The Iron Turnip invites you to review their annual military parade, where they plan to unveil a "mega-tank" that suspiciously resembles three tractors welded under a tin roof.',
    conditions: { minTurn: 12, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Gasp Politely & Applaud',
      effects: { treasury: 4, citizens: -4, clout: 3, chaos: -4 },
      rivalEffects: { petoria: -3, turnip: 15, neutralia: -2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The Marshal beamed with pride and signed a non-aggression pact on the hood.'
    },
    rightChoice: {
      label: 'Loudly Ask About the John Deere Logo',
      effects: { treasury: 0, citizens: 9, clout: 9, chaos: 8 },
      rivalEffects: { petoria: 5, turnip: -16, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The front wheel immediately rolled off on live TV. Legendary diplomacy.'
    }
  },
  {
    id: 'dip_18',
    category: 'diplomacy',
    speaker: 'Diplomatic Courier',
    avatarType: 'bureaucrat',
    text: 'An intern accidentally hit "Reply All" on a secret Cabinet email ranking every neighboring leader\'s haircut from worst to least-terrible. All three embassies are typing furiously.',
    conditions: { minTurn: 13, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Publish Full Hair Tier List',
      effects: { treasury: 5, citizens: 9, clout: 8, chaos: 10 },
      rivalEffects: { petoria: -9, turnip: -9, neutralia: -9 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'At least we put ourselves in C-tier for fairness. Nobody is amused.'
    },
    rightChoice: {
      label: 'Blame a Rogue Pigeon Keyboard',
      effects: { treasury: -6, citizens: -2, clout: -4, chaos: -4 },
      rivalEffects: { petoria: 5, turnip: 5, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Nobody believed the pigeon excuse, yet they respected the sheer shamelessness.'
    }
  },
  {
    id: 'dip_19',
    category: 'diplomacy',
    speaker: 'Neutralia Cheese Sommelier',
    avatarType: 'diplomat',
    text: 'Neutralia is hosting the World Etiquette Expo and warned that our delegation will be barred unless we stop dunking croissants in soda. Our citizens consider croissant-dunking sacred.',
    conditions: { minTurn: 14, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Dunk Two Croissants on Stage',
      effects: { treasury: 4, citizens: 10, clout: 7, chaos: 7 },
      rivalEffects: { petoria: 4, turnip: 4, neutralia: -15 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Bakery tourism doubled back home while Neutralia lowered flags to half-mast.'
    },
    rightChoice: {
      label: 'Hire Etiquette Coaches',
      effects: { treasury: -8, citizens: -5, clout: 8, chaos: -6 },
      rivalEffects: { petoria: 0, turnip: -2, neutralia: 13 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Pinkies are at a precise 42-degree angle and Neutralia is purring.'
    }
  },
  {
    id: 'dip_20',
    category: 'diplomacy',
    speaker: 'Petoria-Prime VC Envoy',
    avatarType: 'techbro',
    text: 'Petoria-Prime wants to lease our quietest mountain valley for an invite-only "Billionaire Bunker Retreat" with kombucha waterfalls. They promise massive rent, plus zero peasants allowed within 5 miles.',
    conditions: { minTurn: 15, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Lease Valley & Charge Wifi Tax',
      effects: { treasury: 13, citizens: -8, clout: 5, chaos: 5 },
      rivalEffects: { petoria: 12, turnip: -3, neutralia: -4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'They happily paid $500 a gigabyte just to tweet about living "off-grid."'
    },
    rightChoice: {
      label: 'Turn Valley Into Public Camp',
      effects: { treasury: -6, citizens: 10, clout: 4, chaos: -4 },
      rivalEffects: { petoria: -11, turnip: 3, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'S\'mores for the people! Petoria-Prime called us "anti-visionary."'
    }
  },
  {
    id: 'dip_21',
    category: 'diplomacy',
    speaker: 'Iron Turnip Radio Operator',
    avatarType: 'general',
    text: 'The Iron Turnip\'s navy got lost in mild fog and accidentally anchored inside our municipal duck pond. They refuse to reverse unless we declare it a "Joint Strategic Maritime Exercise."',
    conditions: { minTurn: 16, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Play Along & Charge Mooring',
      effects: { treasury: 8, citizens: 3, clout: 5, chaos: 2 },
      rivalEffects: { petoria: 0, turnip: 12, neutralia: -3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The Marshal saved face, paid the park fee, and saluted four mallard ducks.'
    },
    rightChoice: {
      label: 'Boot Their Battleship\'s Anchor',
      effects: { treasury: 4, citizens: 9, clout: 8, chaos: 8 },
      rivalEffects: { petoria: 5, turnip: -14, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Meter Maid Brenda slapped a yellow wheel-clamp on a dreadnought. Instant legend.'
    }
  },
  {
    id: 'dip_22',
    category: 'diplomacy',
    speaker: 'Global Passport Agency',
    avatarType: 'bureaucrat',
    text: 'Our passports accidentally shipped with scratch-and-sniff stickers scented like garlic bread. Customs officers worldwide are either delighted or aggressively hungry when our tourists arrive.',
    conditions: { minTurn: 17, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Keep Garlic Bread Passports',
      effects: { treasury: 6, citizens: 9, clout: 9, chaos: 5 },
      rivalEffects: { petoria: 4, turnip: 3, neutralia: -6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We jumped 40 spots on the Global Passport Power Index purely on aroma.'
    },
    rightChoice: {
      label: 'Reprint Unscented Booklets',
      effects: { treasury: -8, citizens: -4, clout: 2, chaos: -6 },
      rivalEffects: { petoria: 0, turnip: 0, neutralia: 7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Dignified, odorless, and tragically boring at airport security.'
    }
  },
  {
    id: 'dip_23',
    category: 'diplomacy',
    speaker: 'Tri-Nation Summit Moderator',
    avatarType: 'diplomat',
    text: 'Petoria-Prime, The Iron Turnip, and Neutralia are deadlocked at a regional trade summit because nobody can agree on the thermostat temperature. Somehow they asked you to break the tie.',
    conditions: { minTurn: 18, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Crank Heat to Sauna Mode',
      effects: { treasury: 4, citizens: 5, clout: 8, chaos: 9 },
      rivalEffects: { petoria: 8, turnip: -10, neutralia: -8 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Petoria-Prime called it "bio-optimized," while the Marshal\'s medals started melting.'
    },
    rightChoice: {
      label: 'Set 69°F & Serve Ice Water',
      effects: { treasury: -3, citizens: 4, clout: 7, chaos: -7 },
      rivalEffects: { petoria: 5, turnip: 6, neutralia: 7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Shockingly competent diplomacy! All three rivals forgot why they were mad.'
    }
  },
  {
    id: 'dip_24',
    category: 'diplomacy',
    speaker: 'Petoria-Prime Drone Swarm',
    avatarType: 'techbro',
    text: 'While tensions run hot, Petoria-Prime\'s drones spelled "LEGACY NATION LOL" in the clouds over our harbor. Citizens are shaking their fists and demanding an equally petty comeback.',
    conditions: { minTurn: 10, maxTurn: 99, requiredMinister: null, requiredRivalMood: { rival: 'petoria', max: 45 }, flagTag: null },
    leftChoice: {
      label: 'Launch 500 Kazoo Balloons',
      effects: { treasury: -5, citizens: 10, clout: 8, chaos: 8 },
      rivalEffects: { petoria: -12, turnip: 6, neutralia: 3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Their drones got tangled in streamers and played a sad kazoo chord on the way down.'
    },
    rightChoice: {
      label: 'Invite Them for Truce Tacos',
      effects: { treasury: -6, citizens: 2, clout: 4, chaos: -5 },
      rivalEffects: { petoria: 15, turnip: -3, neutralia: 2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Two street tacos later, their CEO apologized and called us "surprisingly scalable."'
    }
  },
  {
    id: 'dip_25',
    category: 'diplomacy',
    speaker: 'Iron Turnip Siege Trumpeter',
    avatarType: 'general',
    text: 'Furious over recent slights, The Iron Turnip rolled a medieval trebuchet loaded with turnip stew to our border gate. They threaten to launch lunch unless we praise their Marshal\'s cape.',
    conditions: { minTurn: 10, maxTurn: 99, requiredMinister: null, requiredRivalMood: { rival: 'turnip', max: 45 }, flagTag: null },
    leftChoice: {
      label: 'Set Up Giant Soup Bowls',
      effects: { treasury: 5, citizens: 9, clout: 8, chaos: 6 },
      rivalEffects: { petoria: 4, turnip: -10, neutralia: 3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Free hot lunch for three neighborhoods! The Marshal is baffled and furious.'
    },
    rightChoice: {
      label: 'Compliment His Velvet Cape',
      effects: { treasury: -3, citizens: -4, clout: -3, chaos: -5 },
      rivalEffects: { petoria: -2, turnip: 16, neutralia: 2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'He blushed violently, packed up the trebuchet, and mailed us the stew recipe.'
    }
  }
];

export default diplomacyEvents;
