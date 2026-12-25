import { DEFAULT_FLAG } from '../data/presets.js';

function renderLayoutMarkup(layout, primary, secondary) {
  switch (layout) {
    case 'vertical':
      return `
        <rect x="0" y="0" width="54" height="100" fill="${primary}" />
        <rect x="54" y="0" width="52" height="100" fill="#FAF3DF" />
        <rect x="106" y="0" width="54" height="100" fill="${secondary}" />
      `;
    case 'diagonal':
      return `
        <rect x="0" y="0" width="160" height="100" fill="${primary}" />
        <polygon points="0,100 160,0 160,100" fill="${secondary}" />
        <line x1="0" y1="100" x2="160" y2="0" stroke="#18181B" stroke-width="3" />
      `;
    case 'nordic':
      return `
        <rect x="0" y="0" width="160" height="100" fill="${primary}" />
        <rect x="44" y="0" width="22" height="100" fill="#FAF3DF" />
        <rect x="0" y="39" width="160" height="22" fill="#FAF3DF" />
        <rect x="49" y="0" width="12" height="100" fill="${secondary}" />
        <rect x="0" y="44" width="160" height="12" fill="${secondary}" />
      `;
    case 'horizontal':
    default:
      return `
        <rect x="0" y="0" width="160" height="33.4" fill="${primary}" />
        <rect x="0" y="33.4" width="160" height="33.3" fill="${secondary}" />
        <rect x="0" y="66.7" width="160" height="33.3" fill="${primary}" />
      `;
  }
}

function renderEmblemMarkup(emblem) {
  const badge = `<circle cx="80" cy="50" r="26" fill="#FAF3DF" stroke="#18181B" stroke-width="3" />`;
  switch (emblem) {
    case 'dumpster':
      return `
        ${badge}
        <g transform="translate(80,50)">
          <path d="M-10,-4 C-14,-13 -6,-18 -3,-11 C0,-22 10,-17 6,-9 C12,-12 13,-4 8,-2 Z" fill="#F97316" stroke="#18181B" stroke-width="2" stroke-linejoin="round" />
          <path d="M-5,-4 C-7,-10 -1,-12 0,-7 C2,-13 6,-9 4,-4 Z" fill="#FACC15" />
          <path d="M-13,-2 L13,-2 L10,14 L-10,14 Z" fill="#15803D" stroke="#18181B" stroke-width="2.2" stroke-linejoin="round" />
          <rect x="-15" y="-5" width="30" height="4" rx="1" fill="#166534" stroke="#18181B" stroke-width="2" />
          <line x1="-5" y1="1" x2="-4" y2="11" stroke="#18181B" stroke-width="1.8" />
          <line x1="5" y1="1" x2="4" y2="11" stroke="#18181B" stroke-width="1.8" />
        </g>
      `;
    case 'turnip':
      return `
        ${badge}
        <g transform="translate(80,52)">
          <path d="M0,-12 C-8,-22 -14,-18 -7,-10 M0,-12 C0,-24 6,-22 2,-10 M0,-12 C9,-21 15,-16 6,-9" fill="none" stroke="#15803D" stroke-width="3" stroke-linecap="round" />
          <path d="M-12,-4 C-12,-12 12,-12 12,-4 C12,5 5,11 0,16 C-5,11 -12,5 -12,-4 Z" fill="#A855F7" stroke="#18181B" stroke-width="2.2" />
          <path d="M-10,1 C-6,6 6,6 10,1 C8,8 3,12 0,15 C-3,12 -8,8 -10,1 Z" fill="#FEF3C7" />
          <circle cx="-4" cy="-3" r="1.5" fill="#18181B" />
          <circle cx="4" cy="-3" r="1.5" fill="#18181B" />
          <path d="M-3,2 Q0,5 3,2" fill="none" stroke="#18181B" stroke-width="1.8" stroke-linecap="round" />
        </g>
      `;
    case 'frog':
      return `
        ${badge}
        <g transform="translate(80,52)">
          <polygon points="-9,-14 -6,-21 -1,-16 4,-21 8,-14" fill="#FACC15" stroke="#18181B" stroke-width="2" stroke-linejoin="round" />
          <circle cx="-8" cy="-8" r="5" fill="#22C55E" stroke="#18181B" stroke-width="2.2" />
          <circle cx="8" cy="-8" r="5" fill="#22C55E" stroke="#18181B" stroke-width="2.2" />
          <ellipse cx="0" cy="2" rx="15" ry="11" fill="#22C55E" stroke="#18181B" stroke-width="2.2" />
          <circle cx="-8" cy="-8" r="2.2" fill="#18181B" />
          <circle cx="8" cy="-8" r="2.2" fill="#18181B" />
          <path d="M-9,3 Q0,9 9,3" fill="none" stroke="#18181B" stroke-width="2.2" stroke-linecap="round" />
          <circle cx="-8" cy="1" r="2" fill="#F472B6" opacity="0.65" />
          <circle cx="8" cy="1" r="2" fill="#F472B6" opacity="0.65" />
        </g>
      `;
    case 'plunger':
      return `
        ${badge}
        <g transform="translate(80,50) rotate(-18)">
          <rect x="-2.8" y="-19" width="5.6" height="23" rx="2" fill="#D97706" stroke="#18181B" stroke-width="2.2" />
          <path d="M-12,13 C-12,3 -6,1 0,1 C6,1 12,3 12,13 Z" fill="#DC2626" stroke="#18181B" stroke-width="2.2" stroke-linejoin="round" />
          <rect x="-14" y="12" width="28" height="4" rx="2" fill="#B91C1C" stroke="#18181B" stroke-width="2" />
        </g>
      `;
    case 'cheese':
      return `
        ${badge}
        <g transform="translate(80,51)">
          <polygon points="-15,10 -15,-5 14,-11 16,10" fill="#FACC15" stroke="#18181B" stroke-width="2.2" stroke-linejoin="round" />
          <polygon points="-15,-5 14,-11 3,-15 -15,-5" fill="#FEF08A" stroke="#18181B" stroke-width="2" stroke-linejoin="round" />
          <circle cx="-6" cy="3" r="3" fill="#D97706" stroke="#18181B" stroke-width="1.6" />
          <circle cx="5" cy="0" r="2.4" fill="#D97706" stroke="#18181B" stroke-width="1.6" />
          <circle cx="9" cy="6" r="1.8" fill="#D97706" stroke="#18181B" stroke-width="1.4" />
        </g>
      `;
    case 'chicken':
    default:
      return `
        ${badge}
        <g transform="translate(80,51)">
          <path d="M-4,-15 C-1,-21 4,-19 3,-14 C7,-17 10,-12 5,-9" fill="#EF4444" stroke="#18181B" stroke-width="2" stroke-linejoin="round" />
          <path d="M-9,15 C-11,5 -6,-1 -6,-8 C-6,-14 4,-15 6,-9 C7,-4 5,1 7,15 Z" fill="#FACC15" stroke="#18181B" stroke-width="2.2" stroke-linejoin="round" />
          <polygon points="5,-9 15,-6 5,-2" fill="#F97316" stroke="#18181B" stroke-width="2" stroke-linejoin="round" />
          <circle cx="1" cy="-9" r="2.6" fill="#FFFFFF" stroke="#18181B" stroke-width="1.6" />
          <circle cx="1.7" cy="-9" r="1.1" fill="#18181B" />
          <ellipse cx="9" cy="-6" rx="2.5" ry="1.8" fill="#18181B" />
        </g>
      `;
  }
}

export function renderFlagSVG(flagConfig = DEFAULT_FLAG, className = 'flag-svg') {
  const cfg = { ...DEFAULT_FLAG, ...flagConfig };
  const layoutMarkup = renderLayoutMarkup(cfg.layout, cfg.primary, cfg.secondary);
  const emblemMarkup = renderEmblemMarkup(cfg.emblem);

  return `
    <svg class="${className}" viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Custom Nation Flag">
      <defs>
        <clipPath id="flagClip-${cfg.layout}-${cfg.emblem}">
          <rect x="2" y="2" width="156" height="96" rx="6" />
        </clipPath>
      </defs>
      <g clip-path="url(#flagClip-${cfg.layout}-${cfg.emblem})">
        ${layoutMarkup}
        ${emblemMarkup}
        <rect x="0" y="0" width="160" height="100" fill="url(#flagShade)" opacity="0.12" />
      </g>
      <rect x="2" y="2" width="156" height="96" rx="6" fill="none" stroke="#18181B" stroke-width="4" />
    </svg>
  `.trim();
}
