# Google Play Store Deployment Guide — *Micro-Nation Chaos*

Your game is packaged as a native **Capacitor 9 Android** project targeting modern Google Play requirements (`compileSdk 37` / `targetSdk 37`, `minSdk 26`, Android 15+ edge-to-edge UI, R8 minification, adaptive & monochrome launcher icons, and signed `.aab` bundle output).

---

## 1. Before You Build (Optional Customization)

If you want to use your own developer domain for the Play Store package ID (currently `com.micronationchaos.game`):
1. Update `appId` in `capacitor.config.json`.
2. Update `namespace` and `applicationId` in `android/app/build.gradle`.
3. Update `package_name` in `android/app/src/main/res/values/strings.xml` and the Java package folder under `android/app/src/main/java/...`.
4. Replace the placeholder email in `store/privacy-policy.html` with your Play Console support email and host that HTML file publicly (e.g., GitHub Pages).

---

## 2. Build a Signed Play Store `.aab`

### Option A: Build Locally on Windows (requires Android Studio or JDK 21 + Android SDK)
1. Install **Android Studio** (includes both JDK 21 JBR and the Android SDK).
2. Generate your permanent Google Play upload keystore once:
   ```powershell
   powershell -ExecutionPolicy Bypass -File scripts\generateKeystore.ps1
   ```
   > **Back up `android/upload-keystore.jks` and your password immediately!** Google Play requires the same upload key for all future app updates.
3. Build the signed Android App Bundle (`.aab`):
   ```powershell
   npm.cmd run android:release
   ```
4. Upload the generated bundle to Google Play Console:
   ```text
   android/app/build/outputs/bundle/release/app-release.aab
   ```
   To sideload a test build on your own Android phone first, run `npm.cmd run android:debug` and install `android/app/build/outputs/apk/debug/app-debug.apk`.

### Option B: Build in the Cloud with GitHub Actions (No Android Studio Needed!)
This repo includes `.github/workflows/android-release.yml`.
1. Push this repo to GitHub.
2. Convert your `upload-keystore.jks` to base64:
   ```powershell
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("android\upload-keystore.jks")) | Set-Clipboard
   ```
3. Add four Repository Secrets in **GitHub → Settings → Secrets and variables → Actions**:
   - `ANDROID_KEYSTORE_BASE64`
   - `ANDROID_KEYSTORE_PASSWORD`
   - `ANDROID_KEY_ALIAS` (e.g. `micronation-upload`)
   - `ANDROID_KEY_PASSWORD`
4. Run the **Android Play Store Build** workflow from the **Actions** tab and download `micro-nation-chaos-playstore-aab` (`.aab`).

---

## 3. Ready-to-Paste Google Play Store Listing Copy

- **App Name** *(30 chars max)*: `Micro-Nation Chaos`
- **Short Description** *(80 chars max)*:
  `Swipe through 141 absurd crises to keep your chaotic micro-nation alive!`
- **Full Description**:
  > Congratulations! You just declared independence on a mildly questionable patch of land. Now survive **40 turns** of diplomatic disasters, rogue cabinet ministers, unhinged economic schemes, and the occasional 90-foot harbor seagull.
  >
  > **Micro-Nation Chaos** is a fast, punchy, 100% offline geopolitical comedy card-swipe RPG.
  >
  > **FEATURES**
  > • **141 Hand-Written Events** across 6 chaotic decks: Domestic Chaos, Petty Diplomacy, Unhinged Economy, Rogue Science, Cabinet Story Chains, and Military & Kaiju.
  > • **Custom SVG Flag & Nation Builder**: Pick your absurd country name, motto, heraldry, colors, and national emblem.
  > • **Hire 2 of 5 Questionable Ministers**: Every cabinet perk comes with a hilarious passive drawback (like duct-taping over one of your UI meters).
  > • **Balance 4 Volatile Meters**: Keep Treasury, Citizens, Clout, and Chaos between 1 and 99—hit 0 or 100 on any meter and face one of 8 satirical front-page newspaper endings!
  > • **Petty Rival Nations**: Keep Petoria, General Turnip, and Neutralia happy—or suffer dramatic diplomatic retaliation cables.
  > • **Compendium, 8 Trophies & Endless Dictator Mode**: Track every event you discover and push past Turn 40 if you survive.
  > • **Zero Ads, Zero Trackers, 100% Offline**: Play anywhere with instant tactile haptics and synthesized retro audio.
- **Category**: Games → Simulation (or Role Playing)
- **Tags**: `Offline`, `Single player`, `Card`, `Stylized`, `Comedy`, `Strategy`

---

## 4. Play Store Graphic Assets (Already Generated)

| Play Console Asset | File Path | Dimensions |
|---|---|---|
| App Icon | `store/assets/play-store-icon-512.png` | 512 × 512 PNG |
| Feature Graphic | `store/assets/feature-graphic-1024x500.png` | 1024 × 500 PNG |
| Phone Screenshots | Capture 2–8 portrait screenshots (`1080×1920`) from the running app (Title, Flag Builder, Cabinet, Card Swipe, Newspaper Ending) | 9:16 portrait |

---

## 5. Play Console Compliance Cheat Sheet

- **App Access**: All functionality is available without login or special access.
- **Ads**: No, my app does not contain ads.
- **Data Safety**: Does your app collect or share any of the required user data types? **No** (all save data stays strictly on-device).
- **Privacy Policy URL**: Host `store/privacy-policy.html` on GitHub Pages / Netlify and paste its public HTTPS URL.
- **Content Rating (IARC)**: Satirical/cartoon political comedy, mild fantasy/cartoon danger (kaijus), no realistic violence, no profanity, no gambling, no user-generated content sharing → typically rates **E / PEGI 3–7 / Everyone 10+**.
- **Release Track**: For personal Google Play accounts created after Nov 2023, Google Play requires a **14-day Closed Testing** track with at least 12 opted-in testers before unlocking Production release.
