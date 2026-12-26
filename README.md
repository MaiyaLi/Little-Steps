<div align="center">

# Little Steps — Cozy Town Builder & Café

A relaxing, zero-pressure 3D town-building and café life simulation built with **Three.js**, **React 19**, **Capacitor**, and **Offline PWA** support.

[![Download Android APK](https://img.shields.io/badge/Download-Android%20APK%20(v1.0.0)-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://github.com/MaiyaLi/Little-Steps/releases/download/v1.0.0/little-steps.apk)

<img src="docs/screenshots/little-steps-preview.png" alt="Little Steps Cozy Town 3D Preview" width="820" />

</div>

---

## Overview

**Little Steps** is designed as a gentle, cozy world you can drop into whenever you want a breather—no streak penalties, no timers pressuring you to open the app. Complete small real-life tasks at your own pace to earn Gold, unlock decorations, serve café regulars, care for your pet, and explore your town in 3D.

## Features

- **4 Distinct 3D Town Maps** *(switchable anytime in Settings → Town Map & Scenery)*:
  - **Meadow Valley**: Spring-green pastures, cream-sand lanes, broadleaf trees, colorful wildflowers, and bright morning skies.
  - **Forest Haven**: Mossy woodland trails, 3-tiered conifer pine groves, toadstool mushrooms, and misty forest lighting.
  - **Lakeside Retreat**: Golden sandy shores, sparkling turquoise lake water, a wooden pier with a moored rowboat, lily pads, and coconut palms.
  - **Mountain Village**: Snow-capped alpine peaks, slate-cobble paths, snow-dusted spruce trees, granite outcrops, and alpine lupines.
- **Character Dressing Room**: Smooth chibi character customization with priority-layered hairstyles, outfits, bottoms, shoes, and accessories.
- **3D Town & Café Exploration**: Walk smoothly with keyboard (`WASD` / Arrow keys) or mobile joystick, **jump** onto benches, planters, and tables (`Space` or Jump button), and step inside your customizable Café interior.
- **Cozy Café, Customers & Pets**: Manage your daily menu, serve charming neighborhood regulars, unlock town quests, and adopt a companion pet.
- **Zero-Pressure Daily Tasks & Offline Word Puzzle**: Gentle daily habit checklist plus an offline 5-letter **Daily Word** mini-game backed by a bundled 6,538-word dictionary.
- **100% Offline-Ready**: Local persistence, bundled fonts (`@fontsource`), Workbox PWA precaching (`vite-plugin-pwa`), and native **Android** & **iOS** Capacitor projects (`com.littlesteps.cozytown`).

---

## Download & Install

- **Android**: Grab the latest [`little-steps.apk`](https://github.com/MaiyaLi/Little-Steps/releases/download/v1.0.0/little-steps.apk) from the [v1.0.0 Release](https://github.com/MaiyaLi/Little-Steps/releases/tag/v1.0.0).
- **Web / PWA**: Build and serve `dist/` — works offline after first load via the generated service worker (`dist/sw.js`).
- **iOS**: Open the [`ios/`](ios) Capacitor project in Xcode after running `npm run build && npx cap sync ios`.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Motion, Lucide Icons
- **3D Engine**: Three.js (procedural towns, chibi avatars, smooth camera damping, collision & standable-surface system)
- **Offline & Mobile**: Vite + `vite-plugin-pwa` (Workbox), `@capacitor/core`, `@capacitor/android`, `@capacitor/ios`

---

## Local Development

**Prerequisites:** Node.js 20+

```bash
# 1. Install dependencies
npm install

# 2. Start the local dev server (http://localhost:3000)
npm run dev

# 3. Type-check and run unit tests
npm run lint
npm test

# 4. Build production web + PWA bundle
npm run build
```

### Building the Android APK

```bash
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
```

The generated APK is output to `android/app/build/outputs/apk/debug/app-debug.apk`.
