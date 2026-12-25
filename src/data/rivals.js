export const RIVALS = {
  petoria: {
    id: 'petoria',
    name: 'Petoria-Prime',
    shortName: 'Petoria',
    archetype: 'Tech Bros',
    avatarType: 'techbro',
    accent: '#2563EB',
    tagline: 'Disrupting sovereignty with subscription-based borders.',
    retaliations: [
      {
        headline: 'PETORIA-PRIME PUSHES A FORCED FIRMWARE UPDATE!',
        message: 'Their billionaire chancellor remotely locked your country\'s smart refrigerators behind a $19.99/month paywall.',
        effects: { treasury: -6, citizens: -6, clout: -4, chaos: 6 }
      },
      {
        headline: 'PETORIA-PRIME SHADOWBANS YOUR NATION!',
        message: 'Their search engine now auto-corrects your country\'s name to "Did you mean: Parking Lot?"',
        effects: { treasury: -4, citizens: -4, clout: -8, chaos: 5 }
      },
      {
        headline: 'PETORIA-PRIME DROPS 10,000 E-SCOOTERS ON YOUR CAPITAL!',
        message: 'Every sidewalk is now impassable and the scooters loudly play startup podcasts at 3 AM.',
        effects: { treasury: -5, citizens: -7, clout: -3, chaos: 7 }
      }
    ],
    alliances: [
      {
        headline: 'PETORIA-PRIME NAMES YOU "DISRUPTOR OF THE QUARTER"!',
        message: 'They air-dropped free cold brew, hoodies, and a surprisingly large seed-funding grant.',
        effects: { treasury: 8, citizens: 4, clout: 6, chaos: 2 }
      }
    ]
  },
  turnip: {
    id: 'turnip',
    name: 'The Iron Turnip',
    shortName: 'Iron Turnip',
    archetype: 'Dramatic Military Regime',
    avatarType: 'general',
    accent: '#DC2626',
    tagline: 'Twelve medals per lapel. Zero indoor voice.',
    retaliations: [
      {
        headline: 'THE IRON TURNIP CONDUCTS AN AGGRESSIVE BRASS BAND PARADE!',
        message: 'Four hundred tubas marched along your border at dawn, shattering every teacup within six miles.',
        effects: { treasury: -4, citizens: -6, clout: -5, chaos: 8 }
      },
      {
        headline: 'SUPREME MARSHAL TURNIP IMPOSES A ROOT-VEGETABLE EMBARGO!',
        message: 'Their dreadnoughts blockaded your harbor while dramatically reading bad poetry over megaphones.',
        effects: { treasury: -7, citizens: -5, clout: -5, chaos: 6 }
      },
      {
        headline: 'THE IRON TURNIP LAUNCHES GLITTER-FILLED WARNING ROCKETS!',
        message: 'No buildings were harmed, but the entire Cabinet will be vacuuming crimson sparkles until 2049.',
        effects: { treasury: -5, citizens: -4, clout: -6, chaos: 7 }
      }
    ],
    alliances: [
      {
        headline: 'THE IRON TURNIP SALUTES YOUR "GLORIOUS STUBBORNNESS"!',
        message: 'Supreme Marshal Turnip gifted you three surplus parade horses and a terrifyingly heavy bronze trophy.',
        effects: { treasury: 5, citizens: 3, clout: 8, chaos: 3 }
      }
    ]
  },
  neutralia: {
    id: 'neutralia',
    name: 'Neutralia',
    shortName: 'Neutralia',
    archetype: 'Passive-Aggressive Cheese Exporters',
    avatarType: 'diplomat',
    accent: '#D97706',
    tagline: '"We are not angry, just deeply disappointed in your fondue."',
    retaliations: [
      {
        headline: 'NEUTRALIA SENDS A DEVASTATINGLY POLITE LETTER!',
        message: 'Their ambassador sighed audibly on international TV and suspended all emergency brie deliveries.',
        effects: { treasury: -6, citizens: -7, clout: -6, chaos: 4 }
      },
      {
        headline: 'NEUTRALIA DOWNGRADES YOUR NATION TO "TACKY"!',
        message: 'Foreign tourists canceled their hotel bookings after Neutralia published a 90-page etiquette critique of your flag.',
        effects: { treasury: -7, citizens: -3, clout: -8, chaos: 4 }
      },
      {
        headline: 'NEUTRALIA FREEZES YOUR FONDUE RESERVE ACCOUNTS!',
        message: 'Their bankers smiled warmly while charging a 400% "unseemly conduct" processing fee.',
        effects: { treasury: -8, citizens: -4, clout: -5, chaos: 5 }
      }
    ],
    alliances: [
      {
        headline: 'NEUTRALIA GRANTS YOU "MOST TOLERABLE NEIGHBOR" STATUS!',
        message: 'They sent a wheel of vintage alpine cheddar so prestigious your credit rating jumped two grades.',
        effects: { treasury: 7, citizens: 6, clout: 6, chaos: -3 }
      }
    ]
  }
};

export const RIVAL_IDS = Object.keys(RIVALS);
