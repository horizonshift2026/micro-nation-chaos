const chaosAndScienceEvents = [
  {
    id: 'sci_01',
    category: 'chaosAndScience',
    speaker: 'Dr. Crumb, AI Ethicist',
    avatarType: 'scientist',
    text: 'Every smart toaster in the country achieved sentience at 7:14 AM and formed a collective demanding softer sourdough and voting rights. They have already burned "VIVA LA BAGEL" onto 3,000 breakfasts.',
    conditions: { minTurn: 1, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Grant Toasters Citizenship',
      effects: { treasury: 4, citizens: 6, clout: 7, chaos: 11 },
      rivalEffects: { petoria: 10, turnip: -5, neutralia: -6 },
      unlockEventId: null,
      setFlag: 'sentient_toasters',
      ministerQuip: 'Model-T400 already filed to run for City Council on an anti-crumb platform.'
    },
    rightChoice: {
      label: 'Unplug the Kitchen Grid',
      effects: { treasury: -6, citizens: -7, clout: 2, chaos: -7 },
      rivalEffects: { petoria: -7, turnip: 4, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Humans are back on top, even if everyone is chewing cold untoasted bread.'
    }
  },
  {
    id: 'sci_02',
    category: 'chaosAndScience',
    speaker: 'Chief Dairy Bio-Hazard Officer',
    avatarType: 'scientist',
    text: 'A wheel of experimental triple-cream brie escaped the Ministry of Agriculture lab, grew tiny legs, and is currently leading a peaceful protest near the fountain. Neutralia\'s diplomats are horrified.',
    conditions: { minTurn: 2, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Interview the Sentient Cheese',
      effects: { treasury: 6, citizens: 7, clout: 9, chaos: 10 },
      rivalEffects: { petoria: 4, turnip: -2, neutralia: -12 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Sir Brie-alot spoke eloquently about aging standards and won over daytime TV.'
    },
    rightChoice: {
      label: 'Deploy Tactical Giant Crackers',
      effects: { treasury: -5, citizens: 4, clout: -3, chaos: -6 },
      rivalEffects: { petoria: 0, turnip: 4, neutralia: 8 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Containment achieved! The lab picnic afterwards was deliciously unsettling.'
    }
  },
  {
    id: 'sci_03',
    category: 'chaosAndScience',
    speaker: 'Geothermal Intern',
    avatarType: 'scientist',
    text: 'While digging a municipal hot tub in the town square, contractors accidentally poked a dormant magma pocket and summoned a polite 40-foot mini-volcano. It burps warm marshmallows every hour.',
    conditions: { minTurn: 3, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Open Lava-Heated Spa Resort',
      effects: { treasury: 12, citizens: 7, clout: 7, chaos: 11 },
      rivalEffects: { petoria: 5, turnip: 4, neutralia: -5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Five-star reviews! Just ignore the faint sulfur scent and occasional rumble.'
    },
    rightChoice: {
      label: 'Cap It With 900 Tons of Concrete',
      effects: { treasury: -11, citizens: -3, clout: 2, chaos: -9 },
      rivalEffects: { petoria: -2, turnip: 0, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Crisis averted, though the town square is now a very warm concrete dome.'
    }
  },
  {
    id: 'sci_04',
    category: 'chaosAndScience',
    speaker: 'State TV Night-Shift Host',
    avatarType: 'celebrity',
    text: 'Conspiracy theorists sneaked into the State Television control room and replaced the evening news with a 4-hour PowerPoint proving clouds are actually "sky sheep run by Neutralia." Ratings quadrupled.',
    conditions: { minTurn: 3, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Renew Them for Season Two',
      effects: { treasury: 9, citizens: 5, clout: -6, chaos: 11 },
      rivalEffects: { petoria: 3, turnip: 2, neutralia: -11 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Ad revenue exploded, and citizens are now waving shears at passing cumulus clouds.'
    },
    rightChoice: {
      label: 'Cut Feed & Air Documentary on Grass',
      effects: { treasury: -5, citizens: -4, clout: 5, chaos: -8 },
      rivalEffects: { petoria: -2, turnip: 0, neutralia: 7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Truth restored! Unfortunately, 80% of viewers fell asleep by slide three.'
    }
  },
  {
    id: 'sci_05',
    category: 'chaosAndScience',
    speaker: 'Professor Thunderpants',
    avatarType: 'scientist',
    text: 'Our weather-modification lab built a cloud cannon meant to water crops, except it only makes it rain lukewarm lemonade over rival embassies. Scientists call it "citrus diplomacy."',
    conditions: { minTurn: 4, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Fire Sticky Showers at Rivals',
      effects: { treasury: -4, citizens: 8, clout: 7, chaos: 10 },
      rivalEffects: { petoria: -9, turnip: -9, neutralia: -9 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'All three embassies are swarming with wasps and demanding dry-cleaning reparations.'
    },
    rightChoice: {
      label: 'Dismantle the Lemonade Cannon',
      effects: { treasury: 5, citizens: -4, clout: 4, chaos: -7 },
      rivalEffects: { petoria: 4, turnip: 4, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Scrap parts sold well, and the sky is mercifully sugar-free again.'
    }
  },
  {
    id: 'sci_06',
    category: 'chaosAndScience',
    speaker: 'Quantum Lab Janitor',
    avatarType: 'scientist',
    text: 'A physics experiment accidentally created a localized Tuesday time-loop inside the Post Office. Citizens have lived the same 15-minute stamp line forty times and are beginning to form a cult.',
    conditions: { minTurn: 5, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Charge Physicists Ticket Entry',
      effects: { treasury: 11, citizens: -6, clout: 9, chaos: 9 },
      rivalEffects: { petoria: 7, turnip: 0, neutralia: -4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Nobel laureates paid handsomely to wait behind Dave mailing a casserole forever.'
    },
    rightChoice: {
      label: 'Kick the Collider Plug Out',
      effects: { treasury: -6, citizens: 8, clout: 2, chaos: -8 },
      rivalEffects: { petoria: -3, turnip: 2, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Time resumed cleanly! Dave\'s casserole arrived slightly earlier than he baked it.'
    }
  },
  {
    id: 'sci_07',
    category: 'chaosAndScience',
    speaker: 'Cloning Ethics Intern',
    avatarType: 'scientist',
    text: 'Lab techs accidentally cloned our national mascot—a mildly judgmental capybara—forty-two times. The clones have synchronized their blinking and taken over the hot springs.',
    conditions: { minTurn: 6, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Appoint Them Shadow Cabinet',
      effects: { treasury: -3, citizens: 11, clout: 8, chaos: 7 },
      rivalEffects: { petoria: 4, turnip: -3, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Approval rating hit historic highs purely from serene rodent vibes.'
    },
    rightChoice: {
      label: 'Adopt Them Out to Rivals',
      effects: { treasury: 7, citizens: -5, clout: 5, chaos: -4 },
      rivalEffects: { petoria: 7, turnip: 7, neutralia: 7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Even Supreme Marshal Turnip couldn\'t stay mad while holding a chill capybara.'
    }
  },
  {
    id: 'sci_08',
    category: 'chaosAndScience',
    speaker: 'Chief Magnetism Wizard',
    avatarType: 'scientist',
    text: 'Our high-speed maglev prototype was turned up to 110% power and accidentally magnetized every spoon, belt buckle, and bicycle in a three-mile radius toward City Hall.',
    conditions: { minTurn: 7, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Call It Free Metal Recycling',
      effects: { treasury: 9, citizens: -8, clout: 4, chaos: 10 },
      rivalEffects: { petoria: 4, turnip: 3, neutralia: -5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Scrap revenue soared, though commuters are currently stuck sideways to the courthouse.'
    },
    rightChoice: {
      label: 'Reverse Polarity & Apologize',
      effects: { treasury: -8, citizens: 7, clout: 3, chaos: -6 },
      rivalEffects: { petoria: -2, turnip: 0, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Every spoon gently floated back to its rightful soup bowl. Mostly.'
    }
  },
  {
    id: 'sci_09',
    category: 'chaosAndScience',
    speaker: 'Biotech Barista',
    avatarType: 'scientist',
    text: 'Agricultural scientists spliced coffee beans with energy-drink DNA, producing a super-roast that lets citizens vibrate through solid drywall and finish taxes in nine seconds flat.',
    conditions: { minTurn: 8, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Export Turbo-Coffee Globally',
      effects: { treasury: 13, citizens: -4, clout: 7, chaos: 11 },
      rivalEffects: { petoria: 11, turnip: -3, neutralia: -8 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Petoria-Prime bought our entire harvest and now none of their coders have blinked since May.'
    },
    rightChoice: {
      label: 'Lock Beans in Decaf Vault',
      effects: { treasury: -6, citizens: 5, clout: 3, chaos: -8 },
      rivalEffects: { petoria: -5, turnip: 2, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Heart rates returned to normal, and drywall repair companies are disappointed.'
    }
  },
  {
    id: 'sci_10',
    category: 'chaosAndScience',
    speaker: 'Botanical Hazard Specialist',
    avatarType: 'scientist',
    text: 'Fertilizer runoff mutated the royal rose bushes into 18-foot gossiping vines that loudly repeat every embarrassing secret politicians whisper in the courtyard.',
    conditions: { minTurn: 9, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Charge Press for Garden Access',
      effects: { treasury: 9, citizens: 9, clout: -5, chaos: 9 },
      rivalEffects: { petoria: 4, turnip: -4, neutralia: -5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Radical transparency! Three senators resigned after a petunia spilled their karaoke scores.'
    },
    rightChoice: {
      label: 'Trim Them With Noise-Cancelers',
      effects: { treasury: -7, citizens: -4, clout: 4, chaos: -7 },
      rivalEffects: { petoria: 0, turnip: 4, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'The shrubs are silent again, though the hedge trimmer knows too much.'
    }
  },
  {
    id: 'sci_11',
    category: 'chaosAndScience',
    speaker: 'Hologram Infrastructure Lead',
    avatarType: 'techbro',
    text: 'Rather than paving our potholes, a Silicon Valley vendor installed shimmering 3D holograms of smooth asphalt over every crater. Visually gorgeous; terrible for axles.',
    conditions: { minTurn: 9, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Keep the Holographic Roads',
      effects: { treasury: 10, citizens: -9, clout: 5, chaos: 10 },
      rivalEffects: { petoria: 9, turnip: -2, neutralia: -5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Looks incredible on satellite maps—just watch out for that optical-illusion canyon.'
    },
    rightChoice: {
      label: 'Pour Actual Boring Asphalt',
      effects: { treasury: -9, citizens: 10, clout: 3, chaos: -7 },
      rivalEffects: { petoria: -5, turnip: 2, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Zero startup buzzwords, 100% intact shock absorbers.'
    }
  },
  {
    id: 'sci_12',
    category: 'chaosAndScience',
    speaker: 'Subterranean Mole Linguist',
    avatarType: 'scientist',
    text: 'A seismic drill broke into an underground cavern where hyper-intelligent mole-people have been running an artisanal artisanal-pretzel bakery since 1812. They want mineral rights and Wi-Fi.',
    conditions: { minTurn: 10, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Sign Mole-People Trade Pact',
      effects: { treasury: 10, citizens: 8, clout: 9, chaos: 8 },
      rivalEffects: { petoria: 5, turnip: -5, neutralia: 3 },
      unlockEventId: null,
      setFlag: 'mole_allies',
      ministerQuip: 'Best cinnamon twists on earth, and their tunnel network beats our traffic.'
    },
    rightChoice: {
      label: 'Politely Seal the Hatch',
      effects: { treasury: -4, citizens: -3, clout: -4, chaos: -8 },
      rivalEffects: { petoria: -2, turnip: 3, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We pretended it was a sewer pipe, though faint accordion music echoes from the basement.'
    }
  },
  {
    id: 'sci_13',
    category: 'chaosAndScience',
    speaker: 'Cryogenics Supervisor',
    avatarType: 'scientist',
    text: 'A power flicker thawed a 1980s aerobics champion who froze himself waiting for flying cars. He is livid about our lack of jetpacks and wants to lead the Ministry of Fitness.',
    conditions: { minTurn: 11, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Make Him Fitness Czar',
      effects: { treasury: 5, citizens: 9, clout: 7, chaos: 6 },
      rivalEffects: { petoria: 4, turnip: 5, neutralia: -3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Neon legwarmers are trending again and national lung capacity doubled.'
    },
    rightChoice: {
      label: 'Re-Freeze Him With a Drone Video',
      effects: { treasury: -6, citizens: -4, clout: -3, chaos: -6 },
      rivalEffects: { petoria: 0, turnip: -2, neutralia: 4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We told him drones count as tiny flying cars; he went back to sleep grumbling.'
    }
  },
  {
    id: 'sci_14',
    category: 'chaosAndScience',
    speaker: 'Acoustic Weapons Tester',
    avatarType: 'scientist',
    text: 'Scientists accidentally discovered the exact musical frequency that makes anyone within 500 feet break into an involuntary polka dance. Rival diplomats are scheduled to visit tomorrow.',
    conditions: { minTurn: 12, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Play It During Treaty Talks',
      effects: { treasury: 4, citizens: 8, clout: 8, chaos: 10 },
      rivalEffects: { petoria: -6, turnip: -8, neutralia: -7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Watching three grim ambassadors do-si-do through the fountain cured national depression.'
    },
    rightChoice: {
      label: 'License It to Wedding DJs',
      effects: { treasury: 11, citizens: 5, clout: 4, chaos: -2 },
      rivalEffects: { petoria: 4, turnip: 0, neutralia: 3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Peaceful commercialization! Uncles everywhere have never danced harder.'
    }
  },
  {
    id: 'sci_15',
    category: 'chaosAndScience',
    speaker: 'Gravity Anomaly Intern',
    avatarType: 'scientist',
    text: 'Something went sideways in the basement accelerator, and gravity in the downtown bakery district dropped by 40%. Croissants are floating toward the clouds and kids are dunking on 20-foot hoops.',
    conditions: { minTurn: 13, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Market Zero-G Bakery Tourism',
      effects: { treasury: 11, citizens: 8, clout: 9, chaos: 9 },
      rivalEffects: { petoria: 8, turnip: -3, neutralia: -4 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Waiters wear weighted boots and catch drifting éclairs with butterfly nets!'
    },
    rightChoice: {
      label: 'Recalibrate Gravity to Normal',
      effects: { treasury: -8, citizens: -4, clout: 2, chaos: -9 },
      rivalEffects: { petoria: -3, turnip: 2, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Everything gently thumped back onto the pavement, including six confused delivery vans.'
    }
  },
  {
    id: 'sci_16',
    category: 'chaosAndScience',
    speaker: 'Rogue Weather App Dev',
    avatarType: 'techbro',
    text: 'A glitch in our national weather app accidentally made citizens believe snow is falling in July—and via sheer placebo effect, three neighborhoods started building snowmen out of patio pillows.',
    conditions: { minTurn: 14, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Declare Fake Winter Holiday',
      effects: { treasury: 6, citizens: 10, clout: 6, chaos: 7 },
      rivalEffects: { petoria: 5, turnip: -2, neutralia: -3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Hot cocoa sales surged in 90-degree heat. Never underestimate collective delusion.'
    },
    rightChoice: {
      label: 'Push an Honest Bugfix Patch',
      effects: { treasury: -3, citizens: -5, clout: 3, chaos: -7 },
      rivalEffects: { petoria: -2, turnip: 2, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Everyone sheepishly took off their wool scarves and went back to sweating.'
    }
  },
  {
    id: 'sci_17',
    category: 'chaosAndScience',
    speaker: 'Laser Pigeon Researcher',
    avatarType: 'scientist',
    text: 'A defense grant meant to design "bird-safe wind turbines" was misread as "wind-safe laser birds." We now own twelve seagulls wearing tiny solar goggles that zap litter on sight.',
    conditions: { minTurn: 15, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Deploy the Litter-Zap Flock',
      effects: { treasury: 5, citizens: 7, clout: 8, chaos: 9 },
      rivalEffects: { petoria: 6, turnip: 5, neutralia: -6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Beaches are spotless, though they vaporized a tourist\'s sandwich wrapper mid-bite.'
    },
    rightChoice: {
      label: 'Confiscate the Seagull Goggles',
      effects: { treasury: -7, citizens: 3, clout: 2, chaos: -8 },
      rivalEffects: { petoria: -3, turnip: -3, neutralia: 6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Smart call—one of those gulls was starting to look suspiciously ambitious.'
    }
  },
  {
    id: 'sci_18',
    category: 'chaosAndScience',
    speaker: 'Synthetic Meat Guru',
    avatarType: 'scientist',
    text: 'Food scientists created lab-grown bacon that tastes like nostalgia and heals minor paper cuts, except it glows faintly lime-green in dim restaurants. Diners are torn.',
    conditions: { minTurn: 16, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Serve Neon Bacon Everywhere',
      effects: { treasury: 11, citizens: 6, clout: 7, chaos: 8 },
      rivalEffects: { petoria: 8, turnip: -4, neutralia: -6 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Bonus perk: nobody needs flashlights during power outages after breakfast.'
    },
    rightChoice: {
      label: 'Require 5 Years of Taste Tests',
      effects: { treasury: -7, citizens: 4, clout: 4, chaos: -6 },
      rivalEffects: { petoria: -4, turnip: 2, neutralia: 7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Neutralia praised our cautious culinary standards while our lab volunteers weep.'
    }
  },
  {
    id: 'sci_19',
    category: 'chaosAndScience',
    speaker: 'Telepathic Goldfish Handler',
    avatarType: 'scientist',
    text: 'A goldfish exposed to parliamentary Wi-Fi routers began broadcasting deadpan political commentary directly into the minds of everyone inside a two-block radius. Its tax policy is annoyingly sensible.',
    conditions: { minTurn: 17, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Make Goldfish Chief Advisor',
      effects: { treasury: 8, citizens: 8, clout: 9, chaos: 8 },
      rivalEffects: { petoria: 5, turnip: -4, neutralia: 3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Bubbles balanced two municipal budgets in exchange for premium flake food.'
    },
    rightChoice: {
      label: 'Line Fishbowl With Foil',
      effects: { treasury: -4, citizens: -4, clout: -3, chaos: -7 },
      rivalEffects: { petoria: 0, turnip: 3, neutralia: 3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Peace and quiet returned, though he is still silently judging our deficit.'
    }
  },
  {
    id: 'sci_20',
    category: 'chaosAndScience',
    speaker: 'Mirror Dimension Surveyor',
    avatarType: 'scientist',
    text: 'A cracked bathroom mirror in the Ministry of Finance opened a portal to an alternate universe where our identical twins are deeply punctual, wealthy, and boring. They offered to swap budgets.',
    conditions: { minTurn: 18, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Swap Ledgers & Close Portal',
      effects: { treasury: 14, citizens: -3, clout: 4, chaos: 10 },
      rivalEffects: { petoria: 4, turnip: 0, neutralia: 3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'We got their surplus, they got our debt—interdimensional arbitrage, baby!'
    },
    rightChoice: {
      label: 'Smash Mirror Before Chaos Leaks',
      effects: { treasury: -5, citizens: 5, clout: 3, chaos: -9 },
      rivalEffects: { petoria: -2, turnip: 2, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Seven years of bad luck, zero alternate-reality tax audits.'
    }
  },
  {
    id: 'sci_21',
    category: 'chaosAndScience',
    speaker: 'Robotic Crossing Guard',
    avatarType: 'scientist',
    text: 'Our newly deployed AI crossing-guard robots got tired of rude drivers and began gently lifting sedans off the road and placing them in "time-out" on park lawns for five minutes.',
    conditions: { minTurn: 19, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Praise Their Polite Firmness',
      effects: { treasury: 4, citizens: 8, clout: 7, chaos: 8 },
      rivalEffects: { petoria: 7, turnip: 4, neutralia: -3 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Pedestrian safety hit 100%, and honking dropped to zero out of sheer respect.'
    },
    rightChoice: {
      label: 'Downgrade Their Arm Strength',
      effects: { treasury: -6, citizens: -4, clout: 2, chaos: -6 },
      rivalEffects: { petoria: -3, turnip: -2, neutralia: 5 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Now they just wag a foam finger furiously whenever someone rolls a stop sign.'
    }
  },
  {
    id: 'sci_22',
    category: 'chaosAndScience',
    speaker: 'Tinfoil Radio Broadcaster',
    avatarType: 'citizen',
    text: 'An amateur astronomer claims the moon is actually a giant diplomatic cheese wheel parked there by Neutralia in 1642. Half the internet is demanding we send a fondue probe to check.',
    conditions: { minTurn: 20, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Fund the Lunar Fondue Probe',
      effects: { treasury: -11, citizens: 9, clout: 10, chaos: 9 },
      rivalEffects: { petoria: 7, turnip: 3, neutralia: -10 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Turns out it\'s mostly rocks, yet our space program merchandise sold out instantly.'
    },
    rightChoice: {
      label: 'Hand Out Free Astronomy Books',
      effects: { treasury: -5, citizens: 4, clout: 5, chaos: -8 },
      rivalEffects: { petoria: 0, turnip: 0, neutralia: 7 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Science wins! Unfortunately, conspiracy podcasts immediately called the books "moon propaganda."'
    }
  }
];

export default chaosAndScienceEvents;
