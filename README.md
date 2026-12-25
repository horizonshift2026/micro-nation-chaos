# Micro-Nation Chaos

A mobile-first, 100% offline geopolitical comedy card-swipe RPG packaged as a deployable Android game for Google Play (`com.micronationchaos.game`).

## Highlights
- **141 hand-written events** across 6 decks (Domestic Chaos, Petty Diplomacy, Unhinged Economy, Rogue Science, Cabinet Story Chains, and Military & Kaiju)
- **Custom SVG Flag & Nation Builder** with 5 questionable Cabinet Ministers and 3 petty rival nations
- **Native Android (Capacitor 9)** with edge-to-edge layout, hardware back-button handling, tactile haptics, adaptive & monochrome icons, splash screens, and R8 release bundling (`targetSdk 37`, `minSdk 26`)
- **Zero ads, zero trackers, 100% offline**

## Quick Commands

```powershell
# Install dependencies
npm install

# Run unit tests (7/7 event & simulation checks)
npm test

# Play locally in browser
npm start

# Build web bundle & sync Android project
npm run android:sync

# Build debug APK or Play Store release AAB
npm run android:debug
npm run android:release
```

## Google Play Store Release
- Full release checklist & store copy: [`store/PLAY_STORE_RELEASE_GUIDE.md`](store/PLAY_STORE_RELEASE_GUIDE.md)
- Privacy Policy (GitHub Pages ready): [`docs/privacy-policy.html`](docs/privacy-policy.html)
- Generate your local Play Store upload keystore (gitignored): `scripts/generateKeystore.ps1` (Windows) or `scripts/generateKeystore.sh` (macOS/Linux)
- Cloud CI `.apk` & `.aab` builds: [`.github/workflows/android-release.yml`](.github/workflows/android-release.yml)
