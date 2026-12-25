import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const RES_DIR = path.join(ROOT_DIR, 'android', 'app', 'src', 'main', 'res');
const STORE_ASSETS_DIR = path.join(ROOT_DIR, 'store', 'assets');

/**
 * Comic-editorial Micro-Nation Chaos emblem artwork (safe-zone centered for adaptive icons).
 * Designed on a 1024x1024 canvas where the central 66% (approx 174..850) holds all key art.
 */
function buildForegroundSVG() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <defs>
    <filter id="hardShadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="14" dy="14" stdDeviation="0" flood-color="#18181B" flood-opacity="1"/>
    </filter>
  </defs>

  <!-- Central comic badge inside Android adaptive safe zone -->
  <g filter="url(#hardShadow)">
    <!-- Tilted editorial stamp shield -->
    <rect x="228" y="256" width="568" height="536" rx="76" fill="#FFFDF7" stroke="#18181B" stroke-width="26"/>
    <!-- Flag stripes inside shield -->
    <clipPath id="shieldClip">
      <rect x="241" y="269" width="542" height="510" rx="64"/>
    </clipPath>
    <g clip-path="url(#shieldClip)">
      <rect x="228" y="256" width="568" height="178" fill="#DC2626"/>
      <rect x="228" y="434" width="568" height="178" fill="#FFFDF7"/>
      <rect x="228" y="612" width="568" height="180" fill="#2563EB"/>
      <line x1="228" y1="434" x2="796" y2="434" stroke="#18181B" stroke-width="14"/>
      <line x1="228" y1="612" x2="796" y2="612" stroke="#18181B" stroke-width="14"/>
    </g>
    <rect x="228" y="256" width="568" height="536" rx="76" fill="none" stroke="#18181B" stroke-width="26"/>
  </g>

  <!-- Jaunty golden crown perched on top -->
  <g transform="translate(512 246) rotate(-7)">
    <path d="M -150 56 L -176 -84 L -68 -12 L 0 -112 L 68 -12 L 176 -84 L 150 56 Z"
          fill="#FACC15" stroke="#18181B" stroke-width="24" stroke-linejoin="round"/>
    <rect x="-152" y="34" width="304" height="36" rx="12" fill="#F59E0B" stroke="#18181B" stroke-width="20"/>
    <circle cx="-176" cy="-94" r="22" fill="#EF4444" stroke="#18181B" stroke-width="14"/>
    <circle cx="0" cy="-124" r="26" fill="#EF4444" stroke="#18181B" stroke-width="14"/>
    <circle cx="176" cy="-94" r="22" fill="#EF4444" stroke="#18181B" stroke-width="14"/>
  </g>

  <!-- Center medallion with dramatic starburst & chaotic monogram -->
  <g transform="translate(512 528)">
    <!-- Comic starburst behind medallion -->
    <polygon points="0,-168 38,-126 94,-144 104,-88 160,-74 136,-22 174,22 126,56 138,112 82,118 62,170 10,142 -40,170 -68,120 -126,118 -118,62 -168,26 -132,-20 -158,-72 -102,-88 -92,-144 -36,-126"
             fill="#FACC15" stroke="#18181B" stroke-width="18" stroke-linejoin="round"/>
    <circle cx="0" cy="0" r="108" fill="#18181B"/>
    <circle cx="0" cy="0" r="90" fill="#FFFDF7"/>
    <!-- Stylized Rubber Chicken / Micro-Nation Crest silhouette -->
    <path d="M -18 54 C -48 48 -62 20 -52 -12 C -46 -32 -28 -44 -20 -66 C -14 -82 8 -88 22 -74 C 34 -62 30 -40 18 -28 C 36 -20 56 -8 54 20 C 52 46 24 62 -18 54 Z"
          fill="#FACC15" stroke="#18181B" stroke-width="14" stroke-linejoin="round"/>
    <!-- Beak -->
    <polygon points="24,-58 64,-48 26,-34" fill="#EA580C" stroke="#18181B" stroke-width="10" stroke-linejoin="round"/>
    <!-- Comb -->
    <path d="M -12 -74 C -14 -96 4 -96 8 -78 C 14 -94 28 -88 22 -70" fill="#DC2626" stroke="#18181B" stroke-width="10" stroke-linecap="round"/>
    <!-- Googly eye -->
    <circle cx="8" cy="-54" r="13" fill="#FFFFFF" stroke="#18181B" stroke-width="7"/>
    <circle cx="12" cy="-54" r="6" fill="#18181B"/>
    <!-- Chaos lightning accents -->
    <polygon points="-86,-72 -62,-72 -74,-46 -56,-46 -84,-10 -76,-36 -94,-36" fill="#DC2626" stroke="#18181B" stroke-width="7" stroke-linejoin="round"/>
    <polygon points="68,26 92,26 78,52 96,52 68,86 76,60 58,60" fill="#DC2626" stroke="#18181B" stroke-width="7" stroke-linejoin="round"/>
  </g>
</svg>`;
}

/**
 * Full 1024x1024 icon (background + halftone + foreground) for Play Store 512x512 & legacy icons.
 */
function buildFullIconSVG() {
  const inner = buildForegroundSVG()
    .replace(/^<\?xml[^>]*>\s*/, '')
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <defs>
    <radialGradient id="bgGrad" cx="50%" cy="42%" r="65%">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="100%" stop-color="#EAB308"/>
    </radialGradient>
    <pattern id="halftone" width="32" height="32" patternUnits="userSpaceOnUse">
      <circle cx="16" cy="16" r="4" fill="#18181B" fill-opacity="0.1"/>
    </pattern>
  </defs>
  <rect width="1024" height="1024" fill="url(#bgGrad)"/>
  <rect width="1024" height="1024" fill="url(#halftone)"/>
  <!-- Comic sunburst rays -->
  <g fill="#FFFFFF" fill-opacity="0.22" transform="translate(512 512)">
    <polygon points="0,0 -120,-750 120,-750"/>
    <polygon points="0,0 530,-530 690,-330"/>
    <polygon points="0,0 750,-120 750,120"/>
    <polygon points="0,0 530,530 330,690"/>
    <polygon points="0,0 -120,750 120,750"/>
    <polygon points="0,0 -530,530 -690,330"/>
    <polygon points="0,0 -750,-120 -750,120"/>
    <polygon points="0,0 -530,-530 -330,-690"/>
  </g>
  ${inner}
</svg>`;
}

function buildSplashSVG(width, height) {
  const minDim = Math.min(width, height);
  const cardW = Math.round(minDim * 0.68);
  const cardH = Math.round(cardW * 0.86);
  const cx = Math.round(width / 2);
  const cy = Math.round(height / 2);
  const scale = minDim / 1080;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <pattern id="diag" width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="18" height="36" fill="#24201C"/>
      <rect x="18" width="18" height="36" fill="#1D1A17"/>
    </pattern>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#diag)"/>
  <circle cx="${Math.round(width * 0.2)}" cy="${Math.round(height * 0.2)}" r="${Math.round(minDim * 0.45)}" fill="#EAB308" fill-opacity="0.12"/>
  <circle cx="${Math.round(width * 0.8)}" cy="${Math.round(height * 0.8)}" r="${Math.round(minDim * 0.45)}" fill="#DC2626" fill-opacity="0.12"/>

  <g transform="translate(${cx} ${cy}) scale(${scale.toFixed(4)})">
    <!-- Paper newspaper splash card -->
    <rect x="-340" y="-290" width="680" height="580" rx="44" fill="#18181B" transform="translate(14 14)"/>
    <rect x="-340" y="-290" width="680" height="580" rx="44" fill="#F7F1E1" stroke="#18181B" stroke-width="14"/>

    <!-- Top pill -->
    <rect x="-210" y="-232" width="420" height="44" rx="22" fill="#18181B"/>
    <text x="0" y="-202" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="22" letter-spacing="3" fill="#FACC15">OFFICIAL STATE EDITION</text>

    <!-- Flag miniature -->
    <g transform="translate(-145 -154)">
      <rect x="8" y="8" width="290" height="174" rx="16" fill="#18181B"/>
      <rect x="0" y="0" width="290" height="58" fill="#DC2626"/>
      <rect x="0" y="58" width="290" height="58" fill="#FFFDF7"/>
      <rect x="0" y="116" width="290" height="58" fill="#2563EB"/>
      <rect x="0" y="0" width="290" height="174" rx="14" fill="none" stroke="#18181B" stroke-width="10"/>
      <circle cx="145" cy="87" r="40" fill="#FACC15" stroke="#18181B" stroke-width="8"/>
      <polygon points="145,58 154,78 175,80 159,94 164,114 145,103 126,114 131,94 115,80 136,78" fill="#DC2626" stroke="#18181B" stroke-width="4"/>
    </g>

    <!-- Title -->
    <text x="0" y="102" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-weight="900" font-size="76" fill="#18181B" letter-spacing="2">MICRO-NATION</text>
    <text x="5" y="206" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-weight="900" font-size="116" fill="#18181B" letter-spacing="5">CHAOS</text>
    <text x="0" y="200" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-weight="900" font-size="116" fill="#DC2626" stroke="#18181B" stroke-width="5" letter-spacing="5">CHAOS</text>
    <text x="0" y="252" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="26" fill="#52525B">Survive 40 Turns of Geopolitical Nonsense</text>
  </g>
</svg>`;
}

/**
 * Play Store Feature Graphic (1024x500)
 */
function buildFeatureGraphicSVG() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="500" viewBox="0 0 1024 500">
  <defs>
    <pattern id="bgStripes" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="14" height="28" fill="#24201C"/>
      <rect x="14" width="14" height="28" fill="#1D1A17"/>
    </pattern>
    <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
      <circle cx="9" cy="9" r="2" fill="#18181B" fill-opacity="0.08"/>
    </pattern>
  </defs>
  <rect width="1024" height="500" fill="url(#bgStripes)"/>
  <circle cx="180" cy="100" r="260" fill="#FACC15" fill-opacity="0.16"/>
  <circle cx="880" cy="420" r="260" fill="#DC2626" fill-opacity="0.18"/>

  <!-- Left newspaper hero panel -->
  <g transform="translate(56 46)">
    <rect x="10" y="10" width="560" height="408" rx="28" fill="#18181B"/>
    <rect x="0" y="0" width="560" height="408" rx="28" fill="#F7F1E1" stroke="#18181B" stroke-width="8"/>
    <rect x="4" y="4" width="552" height="400" rx="24" fill="url(#dots)"/>

    <rect x="34" y="30" width="330" height="32" rx="16" fill="#18181B"/>
    <text x="199" y="51" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="15" letter-spacing="2" fill="#FACC15">GEOPOLITICAL COMEDY RPG</text>

    <text x="34" y="132" font-family="Impact, Arial Black, sans-serif" font-weight="900" font-size="68" fill="#18181B" letter-spacing="1">MICRO-NATION</text>
    <text x="39" y="230" font-family="Impact, Arial Black, sans-serif" font-weight="900" font-size="108" fill="#18181B" letter-spacing="4">CHAOS</text>
    <text x="34" y="224" font-family="Impact, Arial Black, sans-serif" font-weight="900" font-size="108" fill="#DC2626" stroke="#18181B" stroke-width="4" letter-spacing="4">CHAOS</text>

    <line x1="34" y1="252" x2="526" y2="252" stroke="#18181B" stroke-width="5"/>
    <text x="34" y="294" font-family="Arial, sans-serif" font-weight="800" font-size="22" fill="#18181B">Swipe left or right through 141 absurd crises.</text>
    <text x="34" y="326" font-family="Arial, sans-serif" font-weight="700" font-size="19" fill="#52525B">Design your flag • Hire rogue ministers • Survive Kaijus</text>

    <!-- Feature badges -->
    <g transform="translate(34 346)">
      <rect width="140" height="36" rx="10" fill="#FACC15" stroke="#18181B" stroke-width="4"/>
      <text x="70" y="24" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="14" fill="#18181B">141 EVENTS</text>

      <rect x="154" width="154" height="36" rx="10" fill="#BAE6FD" stroke="#18181B" stroke-width="4"/>
      <text x="231" y="24" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="14" fill="#18181B">FLAG BUILDER</text>

      <rect x="322" width="170" height="36" rx="10" fill="#FECACA" stroke="#18181B" stroke-width="4"/>
      <text x="407" y="24" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="14" fill="#18181B">100% OFFLINE</text>
    </g>
  </g>

  <!-- Right tilted event card preview -->
  <g transform="translate(664 58) rotate(5)">
    <rect x="10" y="10" width="290" height="378" rx="24" fill="#18181B"/>
    <rect x="0" y="0" width="290" height="378" rx="24" fill="#FFFDF7" stroke="#18181B" stroke-width="8"/>

    <!-- Category badge -->
    <rect x="20" y="20" width="166" height="28" rx="8" fill="#DC2626" stroke="#18181B" stroke-width="3"/>
    <text x="103" y="39" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="13" fill="#FFFFFF">MILITARY &amp; KAIJU</text>

    <!-- Mini flag crest -->
    <g transform="translate(20 66)">
      <rect width="250" height="132" rx="14" fill="#FACC15" stroke="#18181B" stroke-width="5"/>
      <rect x="18" y="18" width="214" height="32" fill="#DC2626"/>
      <rect x="18" y="50" width="214" height="32" fill="#FFFDF7"/>
      <rect x="18" y="82" width="214" height="32" fill="#2563EB"/>
      <rect x="18" y="18" width="214" height="96" fill="none" stroke="#18181B" stroke-width="5"/>
      <circle cx="125" cy="66" r="30" fill="#FACC15" stroke="#18181B" stroke-width="5"/>
      <polygon points="125,44 132,60 149,61 136,72 140,88 125,79 110,88 114,72 101,61 118,60" fill="#DC2626" stroke="#18181B" stroke-width="3"/>
    </g>

    <text x="20" y="232" font-family="Arial, sans-serif" font-weight="900" font-size="16" fill="#18181B">URGENT DISPATCH</text>
    <text x="20" y="260" font-family="Georgia, serif" font-weight="700" font-size="15" fill="#18181B">"A 90-foot seagull demands</text>
    <text x="20" y="282" font-family="Georgia, serif" font-weight="700" font-size="15" fill="#18181B">control of our harbor."</text>

    <!-- Swipe pills -->
    <rect x="20" y="308" width="118" height="48" rx="12" fill="#FEE2E2" stroke="#18181B" stroke-width="4"/>
    <text x="79" y="337" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="13" fill="#B91C1C">← TAX IT</text>

    <rect x="152" y="308" width="118" height="48" rx="12" fill="#DCFCE7" stroke="#18181B" stroke-width="4"/>
    <text x="211" y="337" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="13" fill="#15803D">CROWN IT →</text>
  </g>
</svg>`;
}

/**
 * Monochrome vector drawable for Android 13+ themed icons (ic_launcher_monochrome.xml).
 */
function buildMonochromeVectorXML() {
  return `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <group
        android:pivotX="54"
        android:pivotY="54"
        android:scaleX="0.62"
        android:scaleY="0.62">
        <!-- Crown -->
        <path
            android:fillColor="#000000"
            android:pathData="M24,36 L18,16 L38,28 L54,10 L70,28 L90,16 L84,36 Z"/>
        <!-- Shield body -->
        <path
            android:fillColor="#000000"
            android:pathData="M24,42 L84,42 C88.4,42 92,45.6 92,50 L92,84 C92,88.4 88.4,92 84,92 L24,92 C19.6,92 16,88.4 16,84 L16,50 C16,45.6 19.6,42 24,42 Z M54,52 L59,64 L72,65 L62,74 L65,86 L54,79 L43,86 L46,74 L36,65 L49,64 Z"/>
    </group>
</vector>
`;
}

async function renderCircleMaskedPNG(svgBuffer, size, outPath) {
  const circleMask = Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`
  );
  const base = await sharp(svgBuffer).resize(size, size).png().toBuffer();
  await sharp(base)
    .composite([{ input: circleMask, blend: 'dest-in' }])
    .png()
    .toFile(outPath);
}

async function run() {
  await fs.mkdir(STORE_ASSETS_DIR, { recursive: true });

  const fgSvg = buildForegroundSVG();
  const fullSvg = buildFullIconSVG();
  const featureSvg = buildFeatureGraphicSVG();

  await fs.writeFile(path.join(STORE_ASSETS_DIR, 'icon-master.svg'), fullSvg, 'utf8');
  await fs.writeFile(path.join(STORE_ASSETS_DIR, 'feature-graphic.svg'), featureSvg, 'utf8');

  const fgBuf = Buffer.from(fgSvg);
  const fullBuf = Buffer.from(fullSvg);
  const featureBuf = Buffer.from(featureSvg);

  // 1. Play Store 512x512 Hi-Res Icon & 1024x500 Feature Graphic
  await sharp(fullBuf).resize(512, 512).png().toFile(path.join(STORE_ASSETS_DIR, 'play-store-icon-512.png'));
  await sharp(featureBuf).resize(1024, 500).png().toFile(path.join(STORE_ASSETS_DIR, 'feature-graphic-1024x500.png'));

  // 2. Android mipmap launcher icons across all densities
  const densities = [
    { name: 'mdpi', legacy: 48, fg: 108 },
    { name: 'hdpi', legacy: 72, fg: 162 },
    { name: 'xhdpi', legacy: 96, fg: 216 },
    { name: 'xxhdpi', legacy: 144, fg: 324 },
    { name: 'xxxhdpi', legacy: 192, fg: 432 }
  ];

  for (const d of densities) {
    const dir = path.join(RES_DIR, `mipmap-${d.name}`);
    await fs.mkdir(dir, { recursive: true });
    await sharp(fullBuf).resize(d.legacy, d.legacy).png().toFile(path.join(dir, 'ic_launcher.png'));
    await renderCircleMaskedPNG(fullBuf, d.legacy, path.join(dir, 'ic_launcher_round.png'));
    await sharp(fgBuf).resize(d.fg, d.fg).png().toFile(path.join(dir, 'ic_launcher_foreground.png'));
  }

  // 3. Adaptive icon background color & monochrome themed icon
  await fs.writeFile(
    path.join(RES_DIR, 'values', 'ic_launcher_background.xml'),
    `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#FACC15</color>\n</resources>\n`,
    'utf8'
  );

  await fs.writeFile(
    path.join(RES_DIR, 'drawable', 'ic_launcher_monochrome.xml'),
    buildMonochromeVectorXML(),
    'utf8'
  );

  const adaptiveXml = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
    <monochrome android:drawable="@drawable/ic_launcher_monochrome"/>
</adaptive-icon>
`;
  await fs.writeFile(path.join(RES_DIR, 'mipmap-anydpi-v26', 'ic_launcher.xml'), adaptiveXml, 'utf8');
  await fs.writeFile(path.join(RES_DIR, 'mipmap-anydpi-v26', 'ic_launcher_round.xml'), adaptiveXml, 'utf8');

  // 4. Android splash screens (portrait, landscape, and default)
  const splashTargets = [
    { dir: 'drawable', w: 1080, h: 1920 },
    { dir: 'drawable-port-mdpi', w: 320, h: 480 },
    { dir: 'drawable-port-hdpi', w: 480, h: 800 },
    { dir: 'drawable-port-xhdpi', w: 720, h: 1280 },
    { dir: 'drawable-port-xxhdpi', w: 960, h: 1600 },
    { dir: 'drawable-port-xxxhdpi', w: 1280, h: 1920 },
    { dir: 'drawable-land-mdpi', w: 480, h: 320 },
    { dir: 'drawable-land-hdpi', w: 800, h: 480 },
    { dir: 'drawable-land-xhdpi', w: 1280, h: 720 },
    { dir: 'drawable-land-xxhdpi', w: 1600, h: 960 },
    { dir: 'drawable-land-xxxhdpi', w: 1920, h: 1280 }
  ];

  for (const target of splashTargets) {
    const outDir = path.join(RES_DIR, target.dir);
    await fs.mkdir(outDir, { recursive: true });
    const splashBuf = Buffer.from(buildSplashSVG(target.w, target.h));
    await sharp(splashBuf).png().toFile(path.join(outDir, 'splash.png'));
  }

  console.log('Generated all Android adaptive icons, splash screens, and Play Store graphics!');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
