<div align="center">

# Little Steps — Cozy Town Builder & Café

A relaxing, zero-pressure 3D town-building and café life simulation. **No setup required — download and play offline anytime.**

<a href="https://github.com/MaiyaLi/Little-Steps/releases/download/v1.0.0/little-steps.apk">
  <img src="https://img.shields.io/badge/⬇_Download_Little_Steps_APK-One--Click_Install_(6.0_MB)-3DDC84?style=for-the-badge&logo=android&logoColor=white" alt="Download Little Steps APK" />
</a>

<br /><br />

<img src="docs/screenshots/little-steps-preview.png" alt="Little Steps Cozy Town 3D Preview" width="820" />

</div>

---

## Overview

**Little Steps** is a cozy, zero-pressure 3D town & café companion game designed for whenever you want a calm break—no streak penalties, no timers pressuring you to open the app. Complete small real-life tasks at your own pace to earn Gold, unlock decorations, run your neighborhood café, care for your pet, and explore your village in 3D—**100% offline-ready** right after installing.

---

## Game Features

### 1. 3D Town Exploration & Jumping
- **Free 3D Roaming**: Walk around your neighborhood using `WASD` / Arrow keys on desktop or the smooth touch joystick on mobile.
- **Jump & Platform**: Press `Space` (or tap the mobile **Jump** button) to hop onto benches, tables, planters, and low props around town and inside your café.
- **Smooth Camera & Zen Mode**: Damped third-person follow camera with aerial build mode, zoom controls, and a clutter-free Zen Mode.

### 2. 4 Distinct 3D Town Maps
Switch your town's landscape anytime in **Settings → Town Map & Scenery** without losing any placed buildings or items:
- **Meadow Valley**: Bright spring-green pastures, cream-sand lanes, broadleaf trees, colorful wildflower clusters, and warm morning skies.
- **Forest Haven**: Mossy woodland floor, earthy dirt trails, 3-tiered conifer pine groves, red-capped toadstool mushrooms, and misty forest lighting.
- **Lakeside Retreat**: Golden sandy shoreline, sparkling turquoise lake water, a wooden pier with a moored rowboat, floating lily pads, and coconut palms.
- **Mountain Village**: Towering snow-capped alpine peaks, slate-cobble paths, snow-dusted spruce trees, faceted granite outcrops, and alpine lupines.

### 3. Character Dressing Room
- **Smooth Chibi Avatars**: Feminine and Masculine silhouettes with customizable skin tones, eyes, eyebrows, and expressions.
- **Priority-Layered Wardrobe**: Mix and match hairstyles (`Bob Cut`, `Soft Curls`, `Fluffy Afro`, `Side Ponytail`, etc.), tops (`Dungarees`, `Turtleneck`, `Long Sleeve Tee`, `Cozy Cardigan`, etc.), bottoms (`Sunny Shorts`, `Short Dungarees`, `Classic Jeans`, skirts), shoes (`Sturdy Boots`, sneakers), and accessories (`Fluffy Earmuffs`, `Cat Ears Headband`, `Hair Ribbon Bow`, `Slouchy Beanie`, `Artist Beret`, `Cozy Scarf`) without clipping.

### 4. Cozy Café & Regular Customers
- **Walk-In Café Interior**: Step inside your own customizable café with themed flooring, wallpapers, lighting ambiance, and furniture.
- **Menu & Daily Specials**: Unlock drinks and pastries, brew orders for visiting townsfolk, and earn Gold & tips.
- **Neighborhood Regulars**: Meet recurring customers with unique personalities, dialogue, and favorite orders.

### 5. Town Building, Shop & Collection Bag
- **24×18 Exterior & 9×7 Interior Grids**: Buy outdoor structures, trees, lamps, seating, fences, and café furniture in the **Build** shop, then place, rotate, move, or store them anytime.
- **Persistent Inventory**: Stored items stay safely in your **Collection & Bag** across separate Town Exterior and Café Interior inventories.

### 6. Pet Sanctuary & Companions
- **Adopt & Care**: Choose from companion species (`Cat`, `Dog`, `Rabbit`, `Hamster`, and more), give them love, snacks, and playtime, and watch them hang out at your Pet Sanctuary.

### 7. Zero-Pressure Daily Habits, Quests & Word Puzzle
- **Today Checklist**: Log small everyday steps at your own pace with zero guilt or lost streaks—new features introduce themselves gently as you play.
- **Town Quests & Milestones**: Complete friendly NPC quests and unlock permanent town achievements.
- **Offline Daily Word**: Play a cozy 5-letter word puzzle every day, powered by a bundled **6,538-word** offline dictionary.

---

<details>
<summary>For Developers: Tech Stack & Building from Source</summary>

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Motion, Lucide Icons
- **3D Engine**: Three.js
- **Offline & Mobile**: Vite + `vite-plugin-pwa` (Workbox), Capacitor 9 (`android/`, `ios/`)

```bash
npm install
npm run dev      # Local dev server (http://localhost:3000)
npm run lint     # Type-check
npm test         # Unit tests
npm run build    # Production web + offline PWA bundle
```

</details>
