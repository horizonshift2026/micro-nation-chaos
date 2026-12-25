const economyEvents = [
  {
    id: 'eco_01',
    category: 'economy',
    speaker: 'Central Bank Intern',
    avatarType: 'banker',
    text: 'To fix a budget shortfall, the Treasury proposes minting a national memecoin called "$SNACK" backed entirely by pictures of a winking frog. Foreign day-traders are already foaming at the mouth.',
    conditions: { minTurn: 1, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Launch $SNACK to the Moon',
      effects: { treasury: 14, citizens: -4, clout: 6, chaos: 10 },
      rivalEffects: { petoria: 9, turnip: -4, neutralia: -7 },
      unlockEventId: null,
      setFlag: 'memecoin_launched',
      ministerQuip: 'Market cap hit $4 billion before lunch—please do not look at it after lunch.'
    },
    rightChoice: {
      label: 'Stick to Boring Paper Bills',
      effects: { treasury: -5, citizens: 5, clout: 3, chaos: -6 },
      rivalEffects: { petoria: -5, turnip: 2, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Economists sighed in relief while finance bros unfollowed our flag.'
    }
  },
  {
    id: 'eco_02',
    category: 'economy',
    speaker: 'Sovereign Debt Collector',
    avatarType: 'banker',
    text: 'International bondholders arrived to collect $40 million we owe from last year\'s "Emergency Yacht Festival." Our accountant suggests pretending nobody is home and turning off the palace lights.',
    conditions: { minTurn: 2, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Hide Behind the Curtains',
      effects: { treasury: 11, citizens: 3, clout: -10, chaos: 8 },
      rivalEffects: { petoria: -6, turnip: 3, neutralia: -10 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'They rang the doorbell fourteen times, muttered in Swiss, and left an angry sticky note.'
    },
    rightChoice: {
      label: 'Pay With Honest Taxes',
      effects: { treasury: -11, citizens: -6, clout: 9, chaos: -5 },
      rivalEffects: { petoria: 4, turnip: 0, neutralia: 10 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Our credit rating soared to AAA+, though the palace vending machine is now unplugged.'
    }
  },
  {
    id: 'eco_03',
    category: 'economy',
    speaker: 'Export Guild Director',
    avatarType: 'bureaucrat',
    text: 'Foreign wellness influencers discovered that jars of our local harbor fog smell vaguely like salted pretzels and are willing to pay $90 per jar. Environmentalists ask if we will run out of air.',
    conditions: { minTurn: 2, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Bottle & Export Artisanal Fog',
      effects: { treasury: 13, citizens: 4, clout: 7, chaos: 5 },
      rivalEffects: { petoria: 6, turnip: -2, neutralia: -4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Selling literal empty jars for ninety bucks is peak statecraft, boss.'
    },
    rightChoice: {
      label: 'Protect Our Scenic Mist',
      effects: { treasury: -5, citizens: 7, clout: 2, chaos: -4 },
      rivalEffects: { petoria: -3, turnip: 0, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The harbor stays moody and atmospheric, and our bank account stays tragically light.'
    }
  },
  {
    id: 'eco_04',
    category: 'economy',
    speaker: 'Weeping Tech Billionaire',
    avatarType: 'techbro',
    text: 'A local billionaire blew his entire fortune building a Wi-Fi-enabled juicer that only squeezes grapes one at a time. He demands an immediate government bailout or he will move his podcast abroad.',
    conditions: { minTurn: 3, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Bail Out the Grape Juicer',
      effects: { treasury: -12, citizens: -8, clout: 5, chaos: 4 },
      rivalEffects: { petoria: 12, turnip: -4, neutralia: -2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'He promised to create 12 jobs—mostly assistants who hand him grapes.'
    },
    rightChoice: {
      label: 'Auction His Yacht for Schools',
      effects: { treasury: 10, citizens: 11, clout: 5, chaos: 4 },
      rivalEffects: { petoria: -10, turnip: 4, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Third-graders now take recess aboard the S.S. Tax Write-Off.'
    }
  },
  {
    id: 'eco_05',
    category: 'economy',
    speaker: 'Royal Mint Master',
    avatarType: 'banker',
    text: 'Copper prices spiked so high that our coins are worth more melted down than spent. The Mint wants to switch our official currency to laminated sourdough starter packets.',
    conditions: { minTurn: 4, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Adopt Sourdough Currency',
      effects: { treasury: 9, citizens: 6, clout: -4, chaos: 9 },
      rivalEffects: { petoria: 2, turnip: -3, neutralia: -5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Inflation is literal now—leave your wallet in the sun and it doubles in size.'
    },
    rightChoice: {
      label: 'Switch to Plastic Monopoly Bills',
      effects: { treasury: 6, citizens: -4, clout: -5, chaos: 3 },
      rivalEffects: { petoria: 3, turnip: 0, neutralia: -2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Waterproof, colorful, and suspiciously accepted at two neighboring casinos.'
    }
  },
  {
    id: 'eco_06',
    category: 'economy',
    speaker: 'Tourism Board Hustler',
    avatarType: 'celebrity',
    text: 'A cruise line wants to dock 8,000 tourists in our tiny harbor every Sunday—triple our entire population. Restaurants will print cash, though locals won\'t be able to see the ocean through selfie sticks.',
    conditions: { minTurn: 4, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Welcome the Buffet Armada',
      effects: { treasury: 13, citizens: -8, clout: 6, chaos: 7 },
      rivalEffects: { petoria: 4, turnip: 0, neutralia: 2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Magnet sales are up 900%, and Main Street now smells exclusively of sunscreen.'
    },
    rightChoice: {
      label: 'Cap Visits at 50 Polite Tourists',
      effects: { treasury: -6, citizens: 8, clout: 4, chaos: -5 },
      rivalEffects: { petoria: -3, turnip: 0, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Waitlist is now seven years long, which somehow made rich people want to visit more.'
    }
  },
  {
    id: 'eco_07',
    category: 'economy',
    speaker: 'Tax Code Alchemist',
    avatarType: 'bureaucrat',
    text: 'To attract foreign corporations, our Finance Committee proposes becoming a "Vibe Tax Haven"—companies pay 0% corporate tax as long as their CEO performs one heartfelt karaoke song in our town square.',
    conditions: { minTurn: 5, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Open the Karaoke Tax Haven',
      effects: { treasury: 12, citizens: 7, clout: -6, chaos: 8 },
      rivalEffects: { petoria: 11, turnip: -3, neutralia: -10 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Watching three hedge-fund moguls butcher "Wonderwall" paid for our new hospital.'
    },
    rightChoice: {
      label: 'Enforce Fair Corporate Taxes',
      effects: { treasury: 7, citizens: 5, clout: 8, chaos: -6 },
      rivalEffects: { petoria: -8, turnip: 2, neutralia: 9 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Shockingly ethical! Neutralia even sent us a mildly approving nod.'
    }
  },
  {
    id: 'eco_08',
    category: 'economy',
    speaker: 'National Lottery Host',
    avatarType: 'celebrity',
    text: 'The national budget is short by $8 million, so the Finance Ministry wants to raffle off "Prime Minister for an Afternoon" tickets at gas stations. Legal says it is probably fine if we hide the nuclear button.',
    conditions: { minTurn: 6, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Sell Prime Minister Raffle Tickets',
      effects: { treasury: 12, citizens: 8, clout: -4, chaos: 10 },
      rivalEffects: { petoria: 4, turnip: -5, neutralia: -6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'A guy named Kevin won and immediately declared free nachos in the Senate.'
    },
    rightChoice: {
      label: 'Trim Palace Chandelier Budget',
      effects: { treasury: 6, citizens: 4, clout: 2, chaos: -5 },
      rivalEffects: { petoria: 0, turnip: 0, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Fiscally responsible, though the hallway is now lit by three IKEA lamps.'
    }
  },
  {
    id: 'eco_09',
    category: 'economy',
    speaker: 'Turnip Futures Broker',
    avatarType: 'banker',
    text: 'A rumor that turnips cure baldness sent commodity markets into a frenzy. Our national pantry sits on 40 tons of slightly bruised turnips we forgot about since last winter.',
    conditions: { minTurn: 7, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Dump All Turnips at Peak Hype',
      effects: { treasury: 14, citizens: -3, clout: 5, chaos: 6 },
      rivalEffects: { petoria: 5, turnip: -10, neutralia: 0 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We sold bruised vegetables at diamond prices right before the bubble popped.'
    },
    rightChoice: {
      label: 'Hold Turnips for Citizen Soup',
      effects: { treasury: -4, citizens: 9, clout: 2, chaos: -4 },
      rivalEffects: { petoria: -3, turnip: 7, neutralia: 3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Everyone is well-fed and still completely bald, which feels honest.'
    }
  },
  {
    id: 'eco_10',
    category: 'economy',
    speaker: 'Luxury Goods Tycoon',
    avatarType: 'banker',
    text: 'A fashion house wants to buy the naming rights to our national anthem, our river, and Tuesday. Every official speech would end with "Brought to you by Haute Duckwear."',
    conditions: { minTurn: 8, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Take the Sponsorship Bag',
      effects: { treasury: 14, citizens: -7, clout: -6, chaos: 5 },
      rivalEffects: { petoria: 7, turnip: -5, neutralia: -6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Our soldiers look fabulous in sponsored trench coats, even if dignity is gone.'
    },
    rightChoice: {
      label: 'Keep Sovereignty Ad-Free',
      effects: { treasury: -7, citizens: 8, clout: 7, chaos: -4 },
      rivalEffects: { petoria: -4, turnip: 4, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Pride doesn\'t pay the electric bill, yet the editorial cartoons love us.'
    }
  },
  {
    id: 'eco_11',
    category: 'economy',
    speaker: 'Harbor Smuggler in a Trench Coat',
    avatarType: 'citizen',
    text: 'An unlicensed fleet of pontoon boats is smuggling duty-free maple syrup into our bay every midnight. Surprisingly, pancake house tax revenue has tripled since they started.',
    conditions: { minTurn: 9, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'License Them as "Syrup Navy"',
      effects: { treasury: 10, citizens: 7, clout: 3, chaos: 7 },
      rivalEffects: { petoria: 2, turnip: 3, neutralia: -7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Sticky decks, booming diners, and a very confused international trade court.'
    },
    rightChoice: {
      label: 'Confiscate the Syrup Barrels',
      effects: { treasury: 5, citizens: -6, clout: 5, chaos: -5 },
      rivalEffects: { petoria: 0, turnip: 2, neutralia: 7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Law and order prevailed, and the breakfast district is marching with dry waffles.'
    }
  },
  {
    id: 'eco_12',
    category: 'economy',
    speaker: 'Micro-Stock Exchange CEO',
    avatarType: 'banker',
    text: 'Our tiny stock exchange only lists three bakeries and a bait shop, so trading volume is embarrassing. Brokers propose letting citizens bet live on which stray cat crosses Main Street first.',
    conditions: { minTurn: 10, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'List Stray Cat Derivatives',
      effects: { treasury: 12, citizens: 5, clout: 4, chaos: 10 },
      rivalEffects: { petoria: 8, turnip: 0, neutralia: -8 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'A tuxedo cat named Sir Whiskers just triggered a three-minute market halt.'
    },
    rightChoice: {
      label: 'Fund Small Business Grants',
      effects: { treasury: -8, citizens: 9, clout: 4, chaos: -6 },
      rivalEffects: { petoria: -2, turnip: 0, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The bait shop expanded into gourmet tackle and actually hired four cousins.'
    }
  },
  {
    id: 'eco_13',
    category: 'economy',
    speaker: 'Postage Stamp Collector',
    avatarType: 'bureaucrat',
    text: 'The Royal Printer accidentally printed 50,000 postage stamps upside down featuring our flag next to a confused raccoon. Collectors worldwide are offering absurd sums for the misprints.',
    conditions: { minTurn: 10, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Auction Misprints as Fine Art',
      effects: { treasury: 11, citizens: 4, clout: 7, chaos: 3 },
      rivalEffects: { petoria: 3, turnip: 0, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Incompetence rebranded as limited-edition scarcity—brilliant!'
    },
    rightChoice: {
      label: 'Shred Them for Postal Honor',
      effects: { treasury: -6, citizens: -3, clout: 4, chaos: -5 },
      rivalEffects: { petoria: -2, turnip: 4, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'One surviving stamp just sold on eBay for more than our coast guard dinghy.'
    }
  },
  {
    id: 'eco_14',
    category: 'economy',
    speaker: 'Gig-Economy Evangelist',
    avatarType: 'techbro',
    text: 'An app startup wants to replace our entire municipal fire department with "UberFlame," where gig drivers race to house fires for 5-star ratings and optional tips.',
    conditions: { minTurn: 11, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Privatize With Surge Pricing',
      effects: { treasury: 12, citizens: -10, clout: -4, chaos: 11 },
      rivalEffects: { petoria: 10, turnip: -3, neutralia: -6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Saved $4 million, though surge pricing during a barn fire caused mild outrage.'
    },
    rightChoice: {
      label: 'Give Real Firefighters Raises',
      effects: { treasury: -10, citizens: 11, clout: 5, chaos: -7 },
      rivalEffects: { petoria: -6, turnip: 3, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Firefighters baked you a thank-you lasagna and zero barns burned down.'
    }
  },
  {
    id: 'eco_15',
    category: 'economy',
    speaker: 'Sovereign Gold Vault Guard',
    avatarType: 'bureaucrat',
    text: 'During an audit, we discovered half of our "gold bullion reserve" is actually chocolate coins wrapped in gold foil from the 1998 holiday party. A foreign inspector arrives at noon.',
    conditions: { minTurn: 12, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Crank Vault AC & Bluff Hard',
      effects: { treasury: 8, citizens: 2, clout: 4, chaos: 8 },
      rivalEffects: { petoria: 3, turnip: 2, neutralia: -8 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'He thought the faint cocoa smell was "artisanal Swiss vault polish." Phew!'
    },
    rightChoice: {
      label: 'Confess & Sell Vintage Candy',
      effects: { treasury: -7, citizens: 7, clout: 5, chaos: -4 },
      rivalEffects: { petoria: 0, turnip: -4, neutralia: 7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Painful honesty, plus collectors bought 25-year-old foil chocolate for weird reasons.'
    }
  },
  {
    id: 'eco_16',
    category: 'economy',
    speaker: 'Cheese Tariff Negotiator',
    avatarType: 'diplomat',
    text: 'Neutralia slapped a 70% tariff on our artisanal crackers right before holiday dip season. Local bakers are pleading for retaliatory tariffs on their overpriced mountain brie.',
    conditions: { minTurn: 13, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Tax Their Brie Into Orbit',
      effects: { treasury: 9, citizens: 6, clout: 6, chaos: 6 },
      rivalEffects: { petoria: 2, turnip: 5, neutralia: -13 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Charcuterie boards now cost a mortgage, yet local cracker makers are weeping with pride.'
    },
    rightChoice: {
      label: 'Subsidize Free Cracker Dip',
      effects: { treasury: -9, citizens: 8, clout: 4, chaos: -3 },
      rivalEffects: { petoria: 0, turnip: 0, neutralia: 8 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Trade war averted via aggressive hummus generosity.'
    }
  },
  {
    id: 'eco_17',
    category: 'economy',
    speaker: 'Cryptid Real Estate Agent',
    avatarType: 'banker',
    text: 'Someone discovered our abandoned lighthouse is legally zoned as "Luxury Haunted Loft," and foreign investors want to flip it for $18 million—even though a very real foghorn ghost lives upstairs.',
    conditions: { minTurn: 14, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Sell Lighthouse As-Is (Ghost Included)',
      effects: { treasury: 13, citizens: -4, clout: 5, chaos: 7 },
      rivalEffects: { petoria: 6, turnip: 0, neutralia: -3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'No refunds! The contract clearly said "spirited ambiance."'
    },
    rightChoice: {
      label: 'Make Ghost a Salaried Guide',
      effects: { treasury: 6, citizens: 8, clout: 6, chaos: 3 },
      rivalEffects: { petoria: 0, turnip: 2, neutralia: 3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Barnaby the Phantom earned Employee of the Month three times straight.'
    }
  },
  {
    id: 'eco_18',
    category: 'economy',
    speaker: 'National Airline Pilot',
    avatarType: 'citizen',
    text: 'Our flag-carrier airline consists of one propeller plane and a very enthusiastic flight attendant. To cut fuel costs, management wants to charge passengers by how much emotional baggage they bring.',
    conditions: { minTurn: 15, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Charge Emotional Baggage Fees',
      effects: { treasury: 11, citizens: -8, clout: -3, chaos: 6 },
      rivalEffects: { petoria: 5, turnip: 0, neutralia: -4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Everyone claimed to be "totally over their ex" at check-in just to save $35.'
    },
    rightChoice: {
      label: 'Offer Free In-Flight Therapy',
      effects: { treasury: -8, citizens: 10, clout: 8, chaos: -5 },
      rivalEffects: { petoria: 2, turnip: -3, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Passengers land weeping tears of closure and leave glowing five-star reviews.'
    }
  },
  {
    id: 'eco_19',
    category: 'economy',
    speaker: 'Treasury Printer Technician',
    avatarType: 'banker',
    text: 'The national money printer jammed overnight and accidentally spit out a single $1 Trillion novelty banknote with your face winking on it. Technically, it is legal tender if we stamp it.',
    conditions: { minTurn: 16, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Try Buying Coffee With It',
      effects: { treasury: 14, citizens: -5, clout: 6, chaos: 11 },
      rivalEffects: { petoria: 4, turnip: -3, neutralia: -9 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The barista didn\'t have change, so she just handed us the whole espresso shop.'
    },
    rightChoice: {
      label: 'Frame It in the Museum',
      effects: { treasury: 4, citizens: 5, clout: 6, chaos: -6 },
      rivalEffects: { petoria: 0, turnip: 2, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Inflation avoided, and tourists love taking photos beside "The Big Wink."'
    }
  },
  {
    id: 'eco_20',
    category: 'economy',
    speaker: 'Artisanal Salt Baron',
    avatarType: 'citizen',
    text: 'A mega-corporation offered $20 million for exclusive rights to mine the giant pile of leftover pretzel salt beneath our stadium bleachers. Locals worry it will disrupt the stadium\'s "historic crunch."',
    conditions: { minTurn: 17, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Sign the Pretzel Mining Lease',
      effects: { treasury: 13, citizens: -6, clout: 3, chaos: 5 },
      rivalEffects: { petoria: 5, turnip: 2, neutralia: -2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Who knew thirty years of dropped snacks was a tier-one mineral deposit?'
    },
    rightChoice: {
      label: 'Keep Bleachers Crunchy',
      effects: { treasury: -5, citizens: 9, clout: 2, chaos: -4 },
      rivalEffects: { petoria: -3, turnip: 0, neutralia: 3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Fans cheered so hard three more pretzels fell into the strategic reserve.'
    }
  },
  {
    id: 'eco_21',
    category: 'economy',
    speaker: 'International Credit Assessor',
    avatarType: 'banker',
    text: 'Global rating agencies noticed our GDP spiked 400% last Tuesday because two citizens kept Venmo-ing the same $50 bill back and forth for a dare. They are asking for our official explanation.',
    conditions: { minTurn: 18, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Call It High-Velocity FinTech',
      effects: { treasury: 10, citizens: 4, clout: 8, chaos: 8 },
      rivalEffects: { petoria: 9, turnip: -2, neutralia: -6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Wall Street bought it hook, line, and sinker—we are now a "Fintech Tiger."'
    },
    rightChoice: {
      label: 'Issue a Sheepish Footnote',
      effects: { treasury: -6, citizens: 3, clout: 4, chaos: -6 },
      rivalEffects: { petoria: -4, turnip: 0, neutralia: 8 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Neutralia\'s bankers applauded our candor while gently lowering our credit line.'
    }
  },
  {
    id: 'eco_22',
    category: 'economy',
    speaker: 'Sovereign Pension Trustee',
    avatarType: 'banker',
    text: 'Our retirement fund has a rare surplus! Advisors are split between investing in boring government bonds or cornering the global market on vintage rubber ducks before summer.',
    conditions: { minTurn: 20, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Corner the Rubber Duck Market',
      effects: { treasury: 13, citizens: 5, clout: 5, chaos: 9 },
      rivalEffects: { petoria: 4, turnip: -3, neutralia: -5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We control 84% of the world\'s bath-toy supply. Kneel before the Quack Reserve!'
    },
    rightChoice: {
      label: 'Buy Boring Safe Bonds',
      effects: { treasury: 6, citizens: 6, clout: 4, chaos: -8 },
      rivalEffects: { petoria: -3, turnip: 0, neutralia: 7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Retirees can sleep soundly, even if the finance podcast calls us cowards.'
    }
  }
];

export default economyEvents;
