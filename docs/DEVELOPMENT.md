# RushTube — development

## Requirements

- Node.js 22+ and npm
- JDK 21 (Gradle for the app); Android SDK 36
- Windows PowerShell 5.1 for the core sync script

## Run as a web app

```bash
npm install
npm run dev        # http://localhost:5173 — UI only; YouTube needs the Android app
npm test           # Vitest (tests/)
```

## Build the Android APK

```bash
npm ci
npm run build                  # web bundle → dist/
npx cap sync android           # copy dist/ into the Android project
cd android
./gradlew clean assembleRelease
```

Output: `android/app/build/outputs/apk/release/app-release.apk`

- Test builds for the emulator: `./gradlew assembleDebug -PtestAbi=x86_64` (one CPU type, small APK). **Never** pass `-PtestAbi` for a release: releases carry all four ABIs.
- `android/local.properties` must point at your SDK.
- Release signing needs `android/keystore.properties` (**never committed**). RushTube is signed with the **same key as Rush Flix** (`rush-flix-release.jks`). The app ID is different (`com.rushtube.app`), so the two apps install side by side. Check before publishing:
  ```bash
  apksigner verify --print-certs app-release.apk   # SHA-256 must start 63cfea24
  ```
  Every future update must be signed with this key, or Android refuses it over the installed app.

## YouTube (shared `rush-youtube-core`)

The engine (SmartTube's, MIT), the native player and the JS bridge are shared with **Rush Flix** and live in the `rush-youtube-core` project next to this one. This repo holds a **synced copy**; never edit these files here:

- `android/app/src/main/java/com/rush/youtube/` (`YouTubeBridge` → `window.RushYouTube`, `YouTubePlayerActivity` on SmartTube's ExoPlayer 2.10 fork with SABR, `StreamCache`, `PlaybackService` for phone background play, SABR / DASH error policies)
- `android/app/libs/youtube/` (engine and player `.aar` files, `ENGINE.txt`, `LICENSE-SmartTube.txt`, `LICENSE-ExoPlayer.txt`)
- `android/app/youtube-core.gradle` (engine dependencies, OkHttp 3.12.13 pin, compressed native libs)
- `src/youtube-core/youtube.js`
- `youtube-core.lock` (core version + file hashes)

To change them: edit `rush-youtube-core`, bump its `CORE_VERSION`, run `npm run core:sync` here **and** the same in Rush Flix, then test both. `npm run core:check` fails if this copy has drifted.

RushTube's own parts: everything in `src/` except `src/youtube-core/`, `MainActivity` (`window.RushTubeApp`: exit, open links / the YouTube app), `ApkUpdaterPlugin` (`window.RushTubeUpdater`), the manifest (the player may rotate: `fullUser`; picture-in-picture; the `PlaybackService` with `mediaPlayback` type, `FOREGROUND_SERVICE*`, `POST_NOTIFICATIONS`, `WAKE_LOCK`) and the backup rules (the YouTube sign-in never leaves the phone).

## Updates

Same mechanism as Rush Flix: `src/utils/updateChecker.js` reads `api.github.com/repos/Rushikesh-Nivalkar/Rush-Tube/releases/latest` (native HTTP on Android) and looks for the asset named exactly `Rush-Tube_VX.Y.Z.apk`. It checks at start-up (at most every 6 h) and from You → Check for updates. `ApkUpdaterPlugin` downloads with HTTP Range resume and quick retries, then opens Android's installer.

## Release process

1. Start from GitHub `main`.
2. Bump the version in `package.json`, `package-lock.json` (both fields), `android/app/build.gradle` (`versionCode` +1 and `versionName`) and the fallback `APP_VERSION` in `src/utils/updateChecker.js`.
3. `npm test`: it also fails if those disagree or the updater points at the wrong repo or file.
4. `npm run core:check` must pass.
5. Build the APK (clean, all ABIs) and verify it: signature `63cfea24`, `aapt2 dump badging` shows the new `versionCode`, `lib/` has all four ABIs.
6. Commit, tag `vX.Y.Z`, push, and create the GitHub release with the APK named exactly `Rush-Tube_VX.Y.Z.apk`.
7. `npm run check:updater` (expects `v<package.json version>`): the real update check in headless Chrome must find the release and its APK.

## Project structure

```
rush-tube/
├── brand/                 # logos, colour sheet, BRAND.md (RushTube only)
├── src/
│   ├── App.jsx            # shell: top bar, chips, feeds, dock, sheets, Back
│   ├── components/        # Feed, Sheets (sign-in, accounts), YouPage, UpdateSheet, Icons
│   ├── hooks/useApkUpdater.js
│   ├── utils/             # feed, native bridge, updateChecker
│   ├── youtube-core/      # synced from rush-youtube-core
│   └── styles/app.css     # tokens from BRAND.md
├── android/               # Capacitor Android project
├── scripts/check-updater.mjs
└── tests/
```
