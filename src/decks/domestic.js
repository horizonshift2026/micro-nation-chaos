const domesticEvents = [
  {
    id: 'dom_01',
    category: 'domestic',
    speaker: 'Chief Pigeon Magistrate',
    avatarType: 'bureaucrat',
    text: 'Four thousand urban pigeons have formed a union outside Parliament and are demanding tax-exempt noble titles. Their lawyer is a surprisingly articulate seagull holding a tiny briefcase.',
    conditions: { minTurn: 1, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Crown Them Viscounts',
      effects: { treasury: -6, citizens: 8, clout: 5, chaos: 7 },
      rivalEffects: { petoria: 0, turnip: -4, neutralia: 3 },
      unlockEventId: null,
      setFlag: 'pigeon_nobility',
      ministerQuip: 'Honestly, Viscount Breadcrumb polls 18 points higher than Parliament.'
    },
    rightChoice: {
      label: 'Audit Their Breadcrumbs',
      effects: { treasury: 8, citizens: -6, clout: -3, chaos: 4 },
      rivalEffects: { petoria: 2, turnip: 3, neutralia: 0 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Bold move—just remember to wear a helmet whenever you step outdoors.'
    }
  },
  {
    id: 'dom_02',
    category: 'domestic',
    speaker: 'Minister of Urban Vibes',
    avatarType: 'bureaucrat',
    text: 'The Department of Transportation wants to rip out every traffic light in the capital and replace intersections with "mutual eye contact and good vibes." Commuters are both terrified and weirdly intrigued.',
    conditions: { minTurn: 1, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Vibe-Based Intersections',
      effects: { treasury: 9, citizens: -5, clout: 4, chaos: 11 },
      rivalEffects: { petoria: 5, turnip: -3, neutralia: -6 },
      unlockEventId: null,
      setFlag: 'vibe_traffic',
      ministerQuip: 'Who needs red lights when everyone can just honk in C-major?'
    },
    rightChoice: {
      label: 'Install Politer Stoplights',
      effects: { treasury: -8, citizens: 7, clout: 2, chaos: -6 },
      rivalEffects: { petoria: -2, turnip: 0, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Now the crosswalk signs whisper "take your time, sweetie" at rush hour.'
    }
  },
  {
    id: 'dom_03',
    category: 'domestic',
    speaker: 'Exhausted Barista Union',
    avatarType: 'citizen',
    text: 'A grassroots petition with 98% public support demands you legally abolish Monday mornings from the national calendar. Employers warn that Tuesday will simply absorb the misery like a sponge.',
    conditions: { minTurn: 1, maxTurn: 30, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Outlaw Monday Mornings',
      effects: { treasury: -9, citizens: 12, clout: 6, chaos: 6 },
      rivalEffects: { petoria: -4, turnip: -5, neutralia: 2 },
      unlockEventId: null,
      setFlag: 'no_mondays',
      ministerQuip: 'Technically we now jump straight from Sunday night to Pre-Tuesday Noon.'
    },
    rightChoice: {
      label: 'Subsidize Espresso Shots',
      effects: { treasury: -4, citizens: 4, clout: 0, chaos: 3 },
      rivalEffects: { petoria: 3, turnip: 0, neutralia: 0 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Productivity spiked 40%, though half the Senate can now hear colors.'
    }
  },
  {
    id: 'dom_04',
    category: 'domestic',
    speaker: 'Royal Conservatory Dean',
    avatarType: 'bureaucrat',
    text: 'To elevate national culture on a shoestring budget, the Arts Council proposes mandatory kazoo proficiency for every citizen seeking a driver\'s license or mortgage. Music stores are already hoarding plastic.',
    conditions: { minTurn: 1, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Mandate Kazoo Fluency',
      effects: { treasury: 5, citizens: 6, clout: -5, chaos: 8 },
      rivalEffects: { petoria: -2, turnip: -4, neutralia: -5 },
      unlockEventId: null,
      setFlag: 'kazoo_nation',
      ministerQuip: 'The DMV waiting room now sounds like a swarm of patriotic hornets.'
    },
    rightChoice: {
      label: 'Fund Serious Opera Instead',
      effects: { treasury: -10, citizens: -3, clout: 9, chaos: -5 },
      rivalEffects: { petoria: 0, turnip: 2, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Twelve critics wept with joy while everyone else snuck out at intermission.'
    }
  },
  {
    id: 'dom_05',
    category: 'domestic',
    speaker: 'Suburban HOA Warlord',
    avatarType: 'citizen',
    text: 'A rogue Homeowners Association has declared its cul-de-sac an independent micro-micro-nation because someone painted a mailbox "unauthorized eggshell." They have built a cardboard tollbooth across the driveway.',
    conditions: { minTurn: 2, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Recognize Their Cul-de-Sac',
      effects: { treasury: -3, citizens: 5, clout: -7, chaos: 9 },
      rivalEffects: { petoria: 4, turnip: -6, neutralia: 2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Great, now we need a passport just to borrow a lawnmower.'
    },
    rightChoice: {
      label: 'Paint Their Curb Neon Pink',
      effects: { treasury: 4, citizens: 6, clout: 5, chaos: 5 },
      rivalEffects: { petoria: 0, turnip: 5, neutralia: -3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The HOA president fainted into a hydrangea bush. Total tactical victory.'
    }
  },
  {
    id: 'dom_06',
    category: 'domestic',
    speaker: 'National Weather Anchor',
    avatarType: 'celebrity',
    text: 'Citizens are furious about three straight weeks of drizzle and are demanding Parliament formally criminalize umbrellas as "defeatist propaganda." Local poncho billionaires are lobbying furiously.',
    conditions: { minTurn: 2, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Ban Cowardly Umbrellas',
      effects: { treasury: 7, citizens: -8, clout: -4, chaos: 7 },
      rivalEffects: { petoria: 0, turnip: 4, neutralia: -4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Nothing builds national grit like soggy socks and suspicious poncho kickbacks.'
    },
    rightChoice: {
      label: 'Build Giant City Awning',
      effects: { treasury: -11, citizens: 10, clout: 6, chaos: 3 },
      rivalEffects: { petoria: 3, turnip: 0, neutralia: 2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We are now the world\'s largest indoor patio—sunlight sold separately.'
    }
  },
  {
    id: 'dom_07',
    category: 'domestic',
    speaker: 'Chief Archivist of Snacks',
    avatarType: 'bureaucrat',
    text: 'A bitter civil schism has erupted over whether a hot dog counts as a sandwich, a taco, or a sovereign pastry. Two cabinet interns already came to blows using stale baguettes.',
    conditions: { minTurn: 1, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Decree It a Legal Taco',
      effects: { treasury: 4, citizens: -4, clout: 5, chaos: 8 },
      rivalEffects: { petoria: 2, turnip: -2, neutralia: -3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Every deli in the country is now filing emergency zoning injunctions.'
    },
    rightChoice: {
      label: 'Create a 10-Year Study Panel',
      effects: { treasury: -6, citizens: 4, clout: 2, chaos: -7 },
      rivalEffects: { petoria: 0, turnip: 0, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Nothing cools public passion faster than a 600-page mustard subcommittee report.'
    }
  },
  {
    id: 'dom_08',
    category: 'domestic',
    speaker: 'Mayor of Roundabout City',
    avatarType: 'citizen',
    text: 'To fix gridlock, engineers accidentally built a seven-ring concentric roundabout with no marked exits. Drivers have been circling since Thursday and have elected a Honda Civic as their tribal elder.',
    conditions: { minTurn: 3, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Turn It Into a Theme Park',
      effects: { treasury: 10, citizens: -5, clout: 4, chaos: 9 },
      rivalEffects: { petoria: 4, turnip: 0, neutralia: -3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Tourists pay $25 for the thrill of merging forever into eternity.'
    },
    rightChoice: {
      label: 'Bulldoze an Escape Ramp',
      effects: { treasury: -8, citizens: 9, clout: 3, chaos: -5 },
      rivalEffects: { petoria: 0, turnip: 2, neutralia: 3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The commuters wept with relief, though three refused to leave the middle lane.'
    }
  },
  {
    id: 'dom_09',
    category: 'domestic',
    speaker: 'Postmaster General',
    avatarType: 'bureaucrat',
    text: 'The postal service lost 40% of its vans and wants to deliver parcels via catapults calibrated by high school physics students. Delivery times would drop to eleven seconds, assuming nobody orders glassware.',
    conditions: { minTurn: 4, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Launch Ballistic Mail',
      effects: { treasury: 9, citizens: -7, clout: 5, chaos: 10 },
      rivalEffects: { petoria: 3, turnip: 6, neutralia: -6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Prime Same-Minute Delivery! Just please ignore the crater in your porch.'
    },
    rightChoice: {
      label: 'Buy Regular Mail Trucks',
      effects: { treasury: -9, citizens: 7, clout: 1, chaos: -6 },
      rivalEffects: { petoria: -1, turnip: -2, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Boring, functional, and tragically low on viral helmet-cam footage.'
    }
  },
  {
    id: 'dom_10',
    category: 'domestic',
    speaker: 'Grand Duchess of Brunch',
    avatarType: 'celebrity',
    text: 'Influencers are demanding a brand-new national holiday called "Avocado Equinox," featuring mandatory mimosas and a ban on speaking before 11 AM. The treasury hates the lost workday, but the polls are electric.',
    conditions: { minTurn: 2, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Proclaim Avocado Equinox',
      effects: { treasury: -8, citizens: 11, clout: 7, chaos: 4 },
      rivalEffects: { petoria: 5, turnip: -5, neutralia: 2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Bottomless pastries for all! GDP can catch up on Thursday.'
    },
    rightChoice: {
      label: 'Tax Fancy Toast 300%',
      effects: { treasury: 10, citizens: -9, clout: -3, chaos: 3 },
      rivalEffects: { petoria: -5, turnip: 4, neutralia: 2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Influencers are staging a dramatic ring-light vigil outside your window.'
    }
  },
  {
    id: 'dom_11',
    category: 'domestic',
    speaker: 'Head Librarian',
    avatarType: 'bureaucrat',
    text: 'An overdue library book from 1974 titled "How to Knit a Hovercraft" has racked up $1.4 million in compounded late fees. The borrower is a sweet 89-year-old grandma who refuses to apologize.',
    conditions: { minTurn: 3, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Forgive & Knight Grandma',
      effects: { treasury: -5, citizens: 10, clout: 6, chaos: -3 },
      rivalEffects: { petoria: 0, turnip: -2, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'She accepted the medal and immediately checked out three more books.'
    },
    rightChoice: {
      label: 'Seize Her Hovercraft Yarn',
      effects: { treasury: 9, citizens: -10, clout: -5, chaos: 5 },
      rivalEffects: { petoria: 3, turnip: 4, neutralia: -4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Congratulations—you just balanced the budget by mugging a knitting circle.'
    }
  },
  {
    id: 'dom_12',
    category: 'domestic',
    speaker: 'Chief Parks Ranger',
    avatarType: 'citizen',
    text: 'Raccoons have mastered the combination locks on every municipal recycling bin and are running a rival scrap-metal cartel out of Central Park. They even pay their taxes in shiny bottle caps.',
    conditions: { minTurn: 4, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Contract Them for Sanitation',
      effects: { treasury: 8, citizens: 4, clout: 5, chaos: 8 },
      rivalEffects: { petoria: 2, turnip: 0, neutralia: -3 },
      unlockEventId: null,
      setFlag: 'raccoon_sanitation',
      ministerQuip: 'Zero union complaints, and the streets are spotless except for missing spoons.'
    },
    rightChoice: {
      label: 'Install Biometric Trash Cans',
      effects: { treasury: -9, citizens: 5, clout: 3, chaos: -4 },
      rivalEffects: { petoria: 5, turnip: 0, neutralia: 2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The raccoons are annoyed, and citizens now need Face ID to throw out banana peels.'
    }
  },
  {
    id: 'dom_13',
    category: 'domestic',
    speaker: 'Parliamentary Janitor',
    avatarType: 'citizen',
    text: 'While mopping behind the throne, staff discovered a 200-year-old constitutional clause stating anyone who can juggle four turnips automatically becomes Vice President. A street clown is already warming up outside.',
    conditions: { minTurn: 5, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Honor the Clown Clause',
      effects: { treasury: -2, citizens: 9, clout: 6, chaos: 10 },
      rivalEffects: { petoria: 3, turnip: 4, neutralia: -5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Vice President Honkles already vetoed two bills with a seltzer bottle.'
    },
    rightChoice: {
      label: 'Quickly Erase It With White-Out',
      effects: { treasury: 3, citizens: -6, clout: -4, chaos: -5 },
      rivalEffects: { petoria: 0, turnip: 3, neutralia: 2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Constitutional law scholars are furious, mostly because you used glitter ink.'
    }
  },
  {
    id: 'dom_14',
    category: 'domestic',
    speaker: 'National Transit Chief',
    avatarType: 'bureaucrat',
    text: 'The single metro train we own broke down, so commuters built a 200-seat tandem bicycle along the subway tracks. It moves twice as fast as the old train whenever everyone agrees on a playlist.',
    conditions: { minTurn: 6, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Adopt the Mega-Tandem',
      effects: { treasury: 8, citizens: 7, clout: 7, chaos: 6 },
      rivalEffects: { petoria: 4, turnip: -3, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Carbon neutral, fiercely aerobic, and terrifying on downhill turns.'
    },
    rightChoice: {
      label: 'Import Luxury Bullet Trains',
      effects: { treasury: -12, citizens: 9, clout: 8, chaos: -6 },
      rivalEffects: { petoria: 2, turnip: 0, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We are broke again, but we arrive at bankruptcy at 300 kilometers per hour.'
    }
  },
  {
    id: 'dom_15',
    category: 'domestic',
    speaker: 'Youth Slang Commissioner',
    avatarType: 'celebrity',
    text: 'Teenagers invented a new slang word—"skibidi-florp"—that nobody over 22 understands, yet they insist on writing it on official tax forms. Revenue agents are having existential meltdowns.',
    conditions: { minTurn: 5, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Use It in Your Next Speech',
      effects: { treasury: 2, citizens: -6, clout: 7, chaos: 7 },
      rivalEffects: { petoria: 5, turnip: -4, neutralia: -3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Teens immediately retired the phrase out of pure secondhand embarrassment.'
    },
    rightChoice: {
      label: 'Fine Unclear Slang $50',
      effects: { treasury: 9, citizens: -7, clout: -4, chaos: -4 },
      rivalEffects: { petoria: -3, turnip: 4, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Boomers cheered while high schools erected underground dictionary speakeasies.'
    }
  },
  {
    id: 'dom_16',
    category: 'domestic',
    speaker: 'Civic Monument Sculptor',
    avatarType: 'celebrity',
    text: 'The new 60-foot bronze statue of you was unveiled today, except the sculptor accidentally modeled your face after an angry pug wearing a crown. Tourists are lining up around the block for selfies.',
    conditions: { minTurn: 7, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Keep the Royal Pug Statue',
      effects: { treasury: 8, citizens: 9, clout: 8, chaos: 4 },
      rivalEffects: { petoria: 3, turnip: -3, neutralia: 3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Keychain sales alone just funded the Ministry of Snacks for two quarters.'
    },
    rightChoice: {
      label: 'Melt It Into Something Flattering',
      effects: { treasury: -9, citizens: -6, clout: -4, chaos: -3 },
      rivalEffects: { petoria: -2, turnip: 5, neutralia: -2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'You got chiseled abs in bronze, and a 12-point drop in likability.'
    }
  },
  {
    id: 'dom_17',
    category: 'domestic',
    speaker: 'Department of Daylight',
    avatarType: 'bureaucrat',
    text: 'Tired of Daylight Saving Time arguments, the Clock Committee proposes moving our country\'s time zone forward by 17 minutes every Friday so nobody knows if they are late. Chaos purists love it.',
    conditions: { minTurn: 8, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Approve Chaotic Time Zone',
      effects: { treasury: -4, citizens: 5, clout: 6, chaos: 11 },
      rivalEffects: { petoria: -6, turnip: -4, neutralia: -7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'International airlines refuse to land here because our clocks read "ish."'
    },
    rightChoice: {
      label: 'Lock Clocks to Permanent Noon',
      effects: { treasury: 4, citizens: 4, clout: -2, chaos: -6 },
      rivalEffects: { petoria: 2, turnip: 2, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Simple, predictable, and surprisingly calming for the watchmakers.'
    }
  },
  {
    id: 'dom_18',
    category: 'domestic',
    speaker: 'Guild of Tired Parents',
    avatarType: 'citizen',
    text: 'A nationwide epidemic of toddlers insisting on wearing dinosaur capes to school has prompted elders to demand a strict beige uniform code. The kids are threatening a coordinated juice-box boycott.',
    conditions: { minTurn: 6, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Require Capes for Adults Too',
      effects: { treasury: -4, citizens: 10, clout: 6, chaos: 6 },
      rivalEffects: { petoria: 4, turnip: -2, neutralia: -2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Parliament looks like a medieval comic convention, and morale is soaring.'
    },
    rightChoice: {
      label: 'Enforce Mandatory Beige',
      effects: { treasury: 6, citizens: -8, clout: -3, chaos: -8 },
      rivalEffects: { petoria: -2, turnip: 5, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Order has been restored at the cost of every ounce of whimsy.'
    }
  },
  {
    id: 'dom_19',
    category: 'domestic',
    speaker: 'Supreme Court Bailiff',
    avatarType: 'bureaucrat',
    text: 'The courts are backlogged by nine years, so the Chief Justice suggests settling all civil disputes under $5,000 via best-of-three Rock-Paper-Scissors on live TV. Ratings projections are astronomical.',
    conditions: { minTurn: 9, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Televise Trial by RPS',
      effects: { treasury: 10, citizens: 7, clout: 6, chaos: 9 },
      rivalEffects: { petoria: 5, turnip: 2, neutralia: -5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Justice is swift, ad-supported, and completely defeated by throwing Scissors twice.'
    },
    rightChoice: {
      label: 'Hire 200 Actual Judges',
      effects: { treasury: -10, citizens: 6, clout: 5, chaos: -8 },
      rivalEffects: { petoria: 0, turnip: 0, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Expensive, dignified, and deeply disappointing to the reality-TV sponsors.'
    }
  },
  {
    id: 'dom_20',
    category: 'domestic',
    speaker: 'Municipal Bee Whisperer',
    avatarType: 'citizen',
    text: 'A giant swarm of unusually polite bees built a hive inside the Parliament chandelier and began humming along to budget debates. Honey output is booming, though senators refuse to stop swatting.',
    conditions: { minTurn: 10, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Grant Bees Honorary Seats',
      effects: { treasury: 7, citizens: 6, clout: 5, chaos: 7 },
      rivalEffects: { petoria: 2, turnip: -3, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Filibusters dropped 90% now that rambling speakers get gently buzzed offstage.'
    },
    rightChoice: {
      label: 'Relocate Hive to Royal Garden',
      effects: { treasury: -6, citizens: 5, clout: 2, chaos: -5 },
      rivalEffects: { petoria: 0, turnip: 2, neutralia: 3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The bees negotiated a luxury gazebo and three acres of organic lavender.'
    }
  },
  {
    id: 'dom_21',
    category: 'domestic',
    speaker: 'National Anthem Composer',
    avatarType: 'celebrity',
    text: 'Nobody remembers the second verse of our national anthem, so citizens just hum aggressively and clap off-beat at stadiums. A synth-pop producer offers a 9-second remix that slaps impossibly hard.',
    conditions: { minTurn: 11, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Drop the 9-Second Remix',
      effects: { treasury: 5, citizens: 9, clout: 8, chaos: 5 },
      rivalEffects: { petoria: 6, turnip: -6, neutralia: -3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We are #1 on global dance charts and banned from four traditionalist embassies.'
    },
    rightChoice: {
      label: 'Quiz Citizens on Verse Two',
      effects: { treasury: -3, citizens: -7, clout: 2, chaos: -5 },
      rivalEffects: { petoria: -2, turnip: 5, neutralia: 3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Even the Speaker of the House failed and had to write "glorious turnip" 50 times.'
    }
  },
  {
    id: 'dom_22',
    category: 'domestic',
    speaker: 'Deputy of Public Naps',
    avatarType: 'bureaucrat',
    text: 'Sleep researchers found our entire workforce is running on fumes and recommend a legally enforced 2 PM blanket fort siesta. Factory owners are panicking while pillow makers pop champagne.',
    conditions: { minTurn: 12, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Enforce 2 PM Blanket Forts',
      effects: { treasury: -8, citizens: 12, clout: 5, chaos: -4 },
      rivalEffects: { petoria: -4, turnip: -4, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Crime dropped to zero between 2 and 3 PM because even burglars need cozy time.'
    },
    rightChoice: {
      label: 'Replace Chairs With Treadmills',
      effects: { treasury: 9, citizens: -9, clout: 3, chaos: 5 },
      rivalEffects: { petoria: 6, turnip: 3, neutralia: -2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Output is up, calves are sculpted, and everyone hates your guts.'
    }
  },
  {
    id: 'dom_23',
    category: 'domestic',
    speaker: 'Census Taker General',
    avatarType: 'bureaucrat',
    text: 'The national census revealed 14,000 citizens listed their occupation as "Full-Time Guy Who Watches Construction Sites." Technically, their commentary has prevented three crane collapses this year.',
    conditions: { minTurn: 14, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Pay Them as Safety Inspectors',
      effects: { treasury: -7, citizens: 9, clout: 4, chaos: -5 },
      rivalEffects: { petoria: 0, turnip: 2, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Give a dad a thermos and a clipboard and bridge failures vanish overnight.'
    },
    rightChoice: {
      label: 'Charge Sidewalk Viewing Fees',
      effects: { treasury: 9, citizens: -8, clout: -3, chaos: 4 },
      rivalEffects: { petoria: 4, turnip: 2, neutralia: -2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'They immediately built bleachers across the street just outside city jurisdiction.'
    }
  },
  {
    id: 'dom_24',
    category: 'domestic',
    speaker: 'Chief Fire Marshal',
    avatarType: 'citizen',
    text: 'A neighborhood chili cook-off reached such violent Scoville levels that the local fire alarm summoned three counties and melted a bronze mailbox. Residents want it designated a protected heritage site.',
    conditions: { minTurn: 16, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Bottle It as Riot Deterrent',
      effects: { treasury: 8, citizens: -4, clout: 6, chaos: 8 },
      rivalEffects: { petoria: 2, turnip: 6, neutralia: -5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The Iron Turnip just asked to import 500 barrels for "culinary defense."'
    },
    rightChoice: {
      label: 'Mandate Mild Salsa Only',
      effects: { treasury: -4, citizens: -7, clout: -3, chaos: -9 },
      rivalEffects: { petoria: 0, turnip: -3, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Fire calls plummeted, though underground habanero speakeasies are booming.'
    }
  },
  {
    id: 'dom_25',
    category: 'domestic',
    speaker: 'Grand Architect of Suburbs',
    avatarType: 'bureaucrat',
    text: 'To solve the housing crunch, developers proposed stacking miniature medieval castles on top of grocery stores. Tenants would get drawbridges, moats, and immediate access to rotisserie chicken.',
    conditions: { minTurn: 18, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Approve Supermarket Castles',
      effects: { treasury: 7, citizens: 10, clout: 8, chaos: 7 },
      rivalEffects: { petoria: 5, turnip: 3, neutralia: -2 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Rent is affordable and everyone lowers buckets for midnight snacks.'
    },
    rightChoice: {
      label: 'Stick to Sensible Duplexes',
      effects: { treasury: -7, citizens: 5, clout: 1, chaos: -7 },
      rivalEffects: { petoria: -2, turnip: 0, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Architecturally sound, deeply respectable, and entirely devoid of moats.'
    }
  }
];

export default domesticEvents;
