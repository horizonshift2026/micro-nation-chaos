function wrapPortrait(bg, inner, className = 'avatar-svg') {
  return `
    <svg class="${className}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="3" y="3" width="94" height="94" rx="16" fill="${bg}" stroke="#18181B" stroke-width="4" />
      <circle cx="80" cy="22" r="14" fill="#FFFFFF" opacity="0.22" />
      ${inner}
    </svg>
  `.trim();
}

export function renderAvatarSVG(avatarType = 'bureaucrat', className = 'avatar-svg') {
  switch (avatarType) {
    case 'kaiju':
      return wrapPortrait('#DCFCE7', `
        <polygon points="22,30 14,18 32,24" fill="#FACC15" stroke="#18181B" stroke-width="3" stroke-linejoin="round" />
        <polygon points="36,20 34,8 48,18" fill="#FACC15" stroke="#18181B" stroke-width="3" stroke-linejoin="round" />
        <polygon points="52,18 58,7 64,20" fill="#FACC15" stroke="#18181B" stroke-width="3" stroke-linejoin="round" />
        <path d="M22,90 L26,42 C28,24 58,20 72,32 L88,42 L85,54 L66,54 L84,64 L78,74 L56,66 L62,90 Z" fill="#16A34A" stroke="#18181B" stroke-width="3.5" stroke-linejoin="round" />
        <polygon points="69,54 73,60 77,54" fill="#FFFFFF" stroke="#18181B" stroke-width="1.8" />
        <polygon points="77,54 81,60 84,54" fill="#FFFFFF" stroke="#18181B" stroke-width="1.8" />
        <circle cx="56" cy="37" r="6" fill="#FEF08A" stroke="#18181B" stroke-width="2.5" />
        <circle cx="58" cy="37" r="2.4" fill="#DC2626" />
        <line x1="48" y1="30" x2="64" y2="33" stroke="#18181B" stroke-width="3.5" stroke-linecap="round" />
      `, className);

    case 'alien':
      return wrapPortrait('#E0E7FF', `
        <ellipse cx="50" cy="18" rx="22" ry="6" fill="#94A3B8" stroke="#18181B" stroke-width="2.5" />
        <path d="M40,16 C42,8 58,8 60,16 Z" fill="#38BDF8" stroke="#18181B" stroke-width="2.5" />
        <path d="M26,92 C28,74 36,68 50,68 C64,68 72,74 74,92 Z" fill="#6366F1" stroke="#18181B" stroke-width="3" />
        <path d="M24,48 C24,26 76,26 76,48 C76,66 61,76 50,76 C39,76 24,66 24,48 Z" fill="#4ADE80" stroke="#18181B" stroke-width="3.5" />
        <ellipse cx="38" cy="50" rx="8" ry="11" transform="rotate(-18 38 50)" fill="#18181B" />
        <ellipse cx="62" cy="50" rx="8" ry="11" transform="rotate(18 62 50)" fill="#18181B" />
        <circle cx="36" cy="46" r="2.5" fill="#FFFFFF" />
        <circle cx="60" cy="46" r="2.5" fill="#FFFFFF" />
        <path d="M44,65 Q50,69 56,65" fill="none" stroke="#18181B" stroke-width="2.5" stroke-linecap="round" />
      `, className);

    case 'general':
      return wrapPortrait('#FEE2E2', `
        <path d="M18,92 C22,70 32,66 50,66 C68,66 78,70 82,92 Z" fill="#166534" stroke="#18181B" stroke-width="3.5" />
        <rect x="28" y="74" width="12" height="5" fill="#FACC15" stroke="#18181B" stroke-width="1.8" />
        <rect x="28" y="81" width="12" height="5" fill="#EF4444" stroke="#18181B" stroke-width="1.8" />
        <circle cx="66" cy="80" r="5" fill="#FACC15" stroke="#18181B" stroke-width="2" />
        <circle cx="50" cy="52" r="20" fill="#FDBA74" stroke="#18181B" stroke-width="3.5" />
        <path d="M24,36 L76,36 L82,22 C66,14 34,14 18,22 Z" fill="#991B1B" stroke="#18181B" stroke-width="3.5" stroke-linejoin="round" />
        <rect x="26" y="34" width="48" height="6" rx="2" fill="#18181B" />
        <circle cx="50" cy="25" r="5" fill="#FACC15" stroke="#18181B" stroke-width="2" />
        <circle cx="42" cy="48" r="2.6" fill="#18181B" />
        <circle cx="58" cy="48" r="2.6" fill="#18181B" />
        <line x1="36" y1="43" x2="46" y2="45" stroke="#18181B" stroke-width="3" stroke-linecap="round" />
        <line x1="64" y1="43" x2="54" y2="45" stroke="#18181B" stroke-width="3" stroke-linecap="round" />
        <path d="M28,60 C34,53 45,55 50,59 C55,55 66,53 72,60 C66,65 56,64 50,61 C44,64 34,65 28,60 Z" fill="#18181B" />
      `, className);

    case 'techbro':
      return wrapPortrait('#DBEAFE', `
        <path d="M18,92 C22,68 32,64 50,64 C68,64 78,68 82,92 Z" fill="#2563EB" stroke="#18181B" stroke-width="3.5" />
        <line x1="42" y1="68" x2="42" y2="88" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" />
        <line x1="58" y1="68" x2="58" y2="88" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="50" cy="48" r="20" fill="#FDE68A" stroke="#18181B" stroke-width="3.5" />
        <path d="M30,42 C30,22 72,22 70,40 C60,32 42,32 30,42 Z" fill="#78350F" stroke="#18181B" stroke-width="3" />
        <rect x="31" y="42" width="38" height="11" rx="5" fill="#06B6D4" stroke="#18181B" stroke-width="3" />
        <line x1="37" y1="47" x2="63" y2="47" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" />
        <path d="M42,60 Q50,65 60,58" fill="none" stroke="#18181B" stroke-width="2.8" stroke-linecap="round" />
      `, className);

    case 'diplomat':
      return wrapPortrait('#FEF3C7', `
        <path d="M18,92 C22,70 32,66 50,66 C68,66 78,70 82,92 Z" fill="#334155" stroke="#18181B" stroke-width="3.5" />
        <polygon points="41,70 50,76 59,70 59,80 50,76 41,80" fill="#DC2626" stroke="#18181B" stroke-width="2" />
        <circle cx="50" cy="48" r="20" fill="#FFEDD5" stroke="#18181B" stroke-width="3.5" />
        <path d="M30,44 C30,25 70,25 70,44 C64,34 36,34 30,44 Z" fill="#94A3B8" stroke="#18181B" stroke-width="3" />
        <circle cx="42" cy="48" r="2.5" fill="#18181B" />
        <circle cx="58" cy="48" r="6" fill="#E0F2FE" stroke="#F59E0B" stroke-width="2.6" />
        <circle cx="58" cy="48" r="2.2" fill="#18181B" />
        <line x1="64" y1="52" x2="67" y2="70" stroke="#F59E0B" stroke-width="2" />
        <path d="M44,60 Q50,56 56,60" fill="none" stroke="#18181B" stroke-width="2.6" stroke-linecap="round" />
      `, className);

    case 'banker':
      return wrapPortrait('#FEF9C3', `
        <path d="M18,92 C22,70 32,66 50,66 C68,66 78,70 82,92 Z" fill="#1E293B" stroke="#18181B" stroke-width="3.5" />
        <polygon points="46,68 54,68 52,88 48,88" fill="#16A34A" stroke="#18181B" stroke-width="2" />
        <circle cx="50" cy="52" r="19" fill="#FED7AA" stroke="#18181B" stroke-width="3.5" />
        <rect x="26" y="32" width="48" height="6" rx="2" fill="#18181B" />
        <rect x="34" y="12" width="32" height="22" rx="3" fill="#18181B" />
        <rect x="34" y="27" width="32" height="5" fill="#FACC15" />
        <circle cx="42" cy="50" r="2.6" fill="#18181B" />
        <circle cx="58" cy="50" r="2.6" fill="#18181B" />
        <path d="M40,61 Q50,68 60,60" fill="none" stroke="#18181B" stroke-width="2.8" stroke-linecap="round" />
      `, className);

    case 'scientist':
      return wrapPortrait('#CCFBF1', `
        <path d="M18,92 C22,70 32,66 50,66 C68,66 78,70 82,92 Z" fill="#FFFFFF" stroke="#18181B" stroke-width="3.5" />
        <circle cx="29" cy="38" r="10" fill="#E2E8F0" stroke="#18181B" stroke-width="3" />
        <circle cx="71" cy="38" r="10" fill="#E2E8F0" stroke="#18181B" stroke-width="3" />
        <circle cx="42" cy="24" r="10" fill="#E2E8F0" stroke="#18181B" stroke-width="3" />
        <circle cx="59" cy="24" r="10" fill="#E2E8F0" stroke="#18181B" stroke-width="3" />
        <circle cx="50" cy="50" r="19" fill="#FDE68A" stroke="#18181B" stroke-width="3.5" />
        <circle cx="41" cy="48" r="7" fill="#A3E635" stroke="#18181B" stroke-width="2.8" />
        <circle cx="59" cy="48" r="7" fill="#A3E635" stroke="#18181B" stroke-width="2.8" />
        <circle cx="41" cy="48" r="2.4" fill="#18181B" />
        <circle cx="59" cy="48" r="2.4" fill="#18181B" />
        <path d="M43,61 Q50,66 57,61" fill="none" stroke="#18181B" stroke-width="2.6" stroke-linecap="round" />
      `, className);

    case 'celebrity':
      return wrapPortrait('#FCE7F3', `
        <path d="M18,92 C22,70 32,66 50,66 C68,66 78,70 82,92 Z" fill="#EC4899" stroke="#18181B" stroke-width="3.5" />
        <circle cx="50" cy="48" r="20" fill="#FDBA74" stroke="#18181B" stroke-width="3.5" />
        <path d="M27,42 C25,18 75,18 73,42 C64,28 36,28 27,42 Z" fill="#FACC15" stroke="#18181B" stroke-width="3" />
        <polygon points="34,44 47,44 45,54 36,54" fill="#18181B" />
        <polygon points="53,44 66,44 64,54 55,54" fill="#18181B" />
        <line x1="47" y1="47" x2="53" y2="47" stroke="#18181B" stroke-width="3" />
        <path d="M42,60 Q50,67 58,60" fill="#FFFFFF" stroke="#18181B" stroke-width="2.5" />
      `, className);

    case 'minister_vibes':
      return wrapPortrait('#FCE7F3', `
        <path d="M20,92 C24,70 32,66 50,66 C68,66 76,70 80,92 Z" fill="#EC4899" stroke="#18181B" stroke-width="3.5" />
        <path d="M24,48 C24,20 76,20 76,48" fill="none" stroke="#18181B" stroke-width="5" />
        <rect x="18" y="40" width="11" height="20" rx="5" fill="#FACC15" stroke="#18181B" stroke-width="3" />
        <rect x="71" y="40" width="11" height="20" rx="5" fill="#FACC15" stroke="#18181B" stroke-width="3" />
        <circle cx="50" cy="50" r="19" fill="#C27849" stroke="#18181B" stroke-width="3.5" />
        <rect x="32" y="43" width="36" height="10" rx="4" fill="#18181B" />
        <rect x="35" y="46" width="12" height="4" fill="#EC4899" />
        <rect x="53" y="46" width="12" height="4" fill="#38BDF8" />
        <path d="M42,61 Q50,67 58,61" fill="none" stroke="#18181B" stroke-width="2.8" stroke-linecap="round" />
      `, className);

    case 'minister_crypto':
      return wrapPortrait('#FEF3C7', `
        <path d="M18,92 C22,68 32,64 50,64 C68,64 78,68 82,92 Z" fill="#F59E0B" stroke="#18181B" stroke-width="3.5" />
        <circle cx="50" cy="48" r="20" fill="#FDE68A" stroke="#18181B" stroke-width="3.5" />
        <path d="M30,40 C34,20 68,20 70,40 C58,31 42,31 30,40 Z" fill="#92400E" stroke="#18181B" stroke-width="3" />
        <circle cx="42" cy="48" r="4.5" fill="#EF4444" stroke="#18181B" stroke-width="2" />
        <circle cx="58" cy="48" r="4.5" fill="#EF4444" stroke="#18181B" stroke-width="2" />
        <line x1="12" y1="48" x2="37" y2="48" stroke="#EF4444" stroke-width="3" />
        <line x1="63" y1="48" x2="88" y2="48" stroke="#EF4444" stroke-width="3" />
        <path d="M41,60 Q50,66 59,59" fill="none" stroke="#18181B" stroke-width="2.8" stroke-linecap="round" />
      `, className);

    case 'minister_petty':
      return wrapPortrait('#EDE9FE', `
        <path d="M18,92 C22,68 32,64 50,64 C68,64 78,68 82,92 Z" fill="#7C3AED" stroke="#18181B" stroke-width="3.5" />
        <circle cx="50" cy="50" r="19" fill="#FFEDD5" stroke="#18181B" stroke-width="3.5" />
        <polygon points="36,30 42,16 50,24 58,16 64,30" fill="#FACC15" stroke="#18181B" stroke-width="2.6" stroke-linejoin="round" />
        <polygon points="31,44 47,46 45,54 33,52" fill="#EC4899" stroke="#18181B" stroke-width="2.5" />
        <polygon points="69,44 53,46 55,54 67,52" fill="#EC4899" stroke="#18181B" stroke-width="2.5" />
        <path d="M43,62 Q52,60 58,64" fill="none" stroke="#18181B" stroke-width="2.8" stroke-linecap="round" />
      `, className);

    case 'minister_ductTape':
      return wrapPortrait('#E0F2FE', `
        <path d="M18,92 C22,68 32,64 50,64 C68,64 78,68 82,92 Z" fill="#0284C7" stroke="#18181B" stroke-width="3.5" />
        <circle cx="50" cy="52" r="19" fill="#FDBA74" stroke="#18181B" stroke-width="3.5" />
        <path d="M29,39 C31,24 69,24 71,39 Z" fill="#DC2626" stroke="#18181B" stroke-width="3" />
        <rect x="26" y="36" width="52" height="6" rx="3" fill="#B91C1C" stroke="#18181B" stroke-width="2.6" />
        <circle cx="42" cy="49" r="2.6" fill="#18181B" />
        <circle cx="58" cy="49" r="2.6" fill="#18181B" />
        <rect x="37" y="56" width="26" height="6" rx="2" fill="#94A3B8" stroke="#18181B" stroke-width="2" transform="rotate(-4 50 59)" />
      `, className);

    case 'minister_conspiracy':
      return wrapPortrait('#D1FAE5', `
        <path d="M18,92 C22,68 32,64 50,64 C68,64 78,68 82,92 Z" fill="#059669" stroke="#18181B" stroke-width="3.5" />
        <circle cx="50" cy="54" r="18" fill="#FDE68A" stroke="#18181B" stroke-width="3.5" />
        <polygon points="26,42 50,11 74,42" fill="#CBD5E1" stroke="#18181B" stroke-width="3.5" stroke-linejoin="round" />
        <line x1="50" y1="14" x2="43" y2="41" stroke="#64748B" stroke-width="2" />
        <line x1="50" y1="14" x2="58" y2="41" stroke="#64748B" stroke-width="2" />
        <circle cx="42" cy="52" r="5" fill="#FFFFFF" stroke="#18181B" stroke-width="2.5" />
        <circle cx="58" cy="52" r="5" fill="#FFFFFF" stroke="#18181B" stroke-width="2.5" />
        <circle cx="43" cy="52" r="2" fill="#18181B" />
        <circle cx="57" cy="52" r="2" fill="#18181B" />
        <line x1="44" y1="64" x2="56" y2="62" stroke="#18181B" stroke-width="2.6" stroke-linecap="round" />
      `, className);

    case 'citizen':
      return wrapPortrait('#FFEDD5', `
        <path d="M18,92 C22,70 32,66 50,66 C68,66 78,70 82,92 Z" fill="#EA580C" stroke="#18181B" stroke-width="3.5" />
        <circle cx="50" cy="50" r="19" fill="#FDE68A" stroke="#18181B" stroke-width="3.5" />
        <path d="M30,43 C32,23 68,23 70,43 Z" fill="#0F766E" stroke="#18181B" stroke-width="3" />
        <circle cx="50" cy="22" r="5" fill="#FACC15" stroke="#18181B" stroke-width="2.5" />
        <circle cx="42" cy="50" r="2.6" fill="#18181B" />
        <circle cx="58" cy="50" r="2.6" fill="#18181B" />
        <path d="M43,60 Q50,65 57,60" fill="none" stroke="#18181B" stroke-width="2.8" stroke-linecap="round" />
      `, className);

    case 'bureaucrat':
    default:
      return wrapPortrait('#E2E8F0', `
        <path d="M18,92 C22,70 32,66 50,66 C68,66 78,70 82,92 Z" fill="#475569" stroke="#18181B" stroke-width="3.5" />
        <polygon points="46,68 54,68 53,88 47,88" fill="#EF4444" stroke="#18181B" stroke-width="2" />
        <circle cx="50" cy="48" r="19" fill="#FED7AA" stroke="#18181B" stroke-width="3.5" />
        <path d="M31,41 C31,26 69,26 69,41 C58,34 42,34 31,41 Z" fill="#64748B" stroke="#18181B" stroke-width="3" />
        <rect x="33" y="43" width="14" height="10" rx="3" fill="#FFFFFF" stroke="#18181B" stroke-width="2.5" />
        <rect x="53" y="43" width="14" height="10" rx="3" fill="#FFFFFF" stroke="#18181B" stroke-width="2.5" />
        <line x1="47" y1="48" x2="53" y2="48" stroke="#18181B" stroke-width="2.5" />
        <circle cx="40" cy="48" r="2" fill="#18181B" />
        <circle cx="60" cy="48" r="2" fill="#18181B" />
        <line x1="44" y1="60" x2="56" y2="60" stroke="#18181B" stroke-width="2.6" stroke-linecap="round" />
      `, className);
  }
}
