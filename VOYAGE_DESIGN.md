# World Voyage Odyssey — Prior Art Research & Architecture Design (`VOYAGE_DESIGN.md`)

## 1. Vision & Product Philosophy
**World Voyage Odyssey** is an open-world 3D Earth exploration game built directly atop the **Living World Atlas v10 AAA Gold Master** engine (`living-world-atlas`). Rather than navigating Earth exclusively by clicking a tabletop globe, players physically pilot three tactile, distinct exploration crafts — an **Ocean Sailing Vessel (⛵ Caravel/Schooner)**, a **Hot-Air Balloon (🎈 Montgolfier Explorer)**, and a **Vintage Explorer Seaplane (✈️ Amphibian Propeller Craft)** — smoothly across our curved 8K living planet.

Every design decision serves one overarching creative standard: **serene, tactile wonder with zero UI overwhelm.** At least **85%+ of the viewport** remains pure living Earth, ocean, curved atmospheric horizon, sky, and your craft. Whenever curiosity draws you to a coastline, island, mountain peak, or glowing landmark beacon, a single effortless tap or keypress (`Enter`) drops anchor or touches down into the museum-grade **Port & Arrival Journal**, revealing **100% real, verified cultural, linguistic, musical, geographic, and photographic content** across all 197 sovereign nations.

---

## 2. AAA & Indie Prior Art Research & Distilled Principles

| Reference | Core Strengths Studied | Concrete Design Translation in World Voyage Odyssey |
|---|---|---|
| **The Legend of Zelda: The Wind Waker** | Kinetic sailing feel (heeling, billowing sail, foam wake), wind direction as living presence, and **horizon-first discovery** where distant silhouettes and beacons pull curiosity forward instead of mini-map staring. | Mahogany & ivory 3D Caravel with wind-responsive billowing sail, animated turquoise-ivory wake ribbon, live brass wind-vane compass, and 3D glowing horizon landmark beacons that rise over Earth's curve as you approach. |
| **80 Days (Inkle) & Sunless Sea** | Evocative **Captain's Logbook** as memory anchor, tactile brass-and-vellum diegetic craft, accordion pacing between macro global routing and intimate port arrival vignettes, and unveiling an unmapped sea. | Living **Captain's Logbook** tracking real distances sailed/drifted/flown (km & NM), straits/oceans crossed, chronological arrival entries, regional inked stamps, 3D painted voyage tracks, and dynamic **Parchment Fog-of-War** unfurling right along your route. |
| **A Short Hike, Sable & Sky: Children of the Light** | Forgiving, expressive multi-modal traversal, flow-state momentum, **zero fail-states / zero stress**, and environmental wayfinding with ultra-clean screens. | Instant, joyful switching across Ship, Hot-Air Balloon, and Seaplane with gentle physics, zero crashes or game-overs, graceful tangential coastline glide for the ship, and serene wind ribbons for the balloon. |
| **Alto's Odyssey & Monument Valley** | Exceptional aesthetic restraint, emotional lighting shifts (daylight, golden-hour twilight, starlit aurora night), reactive ambient audio, and HUD elements that get completely out of the way. | Whisper-thin obsidian-and-brass compass tape, quiet bottom craft pill, smooth Day / Live Twilight / Night lighting + 60 FPS polar auroras, subtle reactive craft & regional soundscapes, and clean collapsible panels. |
| **MSFS & Google Earth Flight Simulator** | Planetary scale, dramatic curved horizon, real-world landmark recognition, and seamless transition from low-altitude immersion to orbital scale. | Curved 3rd-person horizon Follow Camera with smooth spring damping plus 1-tap / pinch-out **Orbital Chart View** so players always appreciate Earth's true geography and scale. |
| **Barefoot World Atlas & Radio Garden** | Tactile iPad ergonomics, immediate multisensory wonder, and auditory-first cultural discovery as you glide across borders. | Real recorded regional musical whispers as you enter new nations/seas, 197 authentic spoken voices (119 human + 78 Kokoro-82M neural), 53 free-licensed world music tracks, 89 attributed Commons photos, and `>= 44px` iPad touch targets + translucent thumb rudder. |

---

## 3. Zero-Regression Integration & Entry Architecture

- **Living World Atlas (`index.html`) stays 100% intact:** All existing Atlas features, shaders, quests, dossiers, and verification passes remain untouched. A single unobtrusive `"⛵ Voyage"` entry pill lets users jump into Voyage Odyssey cleanly without affecting responsive layouts on Desktop or iPad.
- **Dedicated First-Class Entry (`voyage.html`):**
  - Source shell: `src/voyage.html` → built to `dist/voyage.html`
  - Source bundle entry: `src/voyage/voyage-main.js` → bundled via esbuild to `dist/voyage.bundle.js`
  - Stylesheet: `src/styles/voyage.css` (layered cleanly on top of `./atlas.css` so `DossierUI` and `MediaTheater` reuse 100% of their battle-tested museum-grade styling, RTL scripts, audio visualizers, and 8-pad scale studio).
  - Clean `"🌍 Atlas"` button in the top-left corner returns seamlessly to `./index.html`.
- **Offline PWA Support:** `sw.js` precaches `./voyage.html`, `./voyage.bundle.js`, and `./voyage.css` alongside all shared JSON datasets, 8K Earth textures, icons, and runtime-cached media/audio.

---

## 4. Core Engine & Physics Architecture

### 4.1 Surgical `GlobeEngine` Extension Hooks (Backwards-Compatible)
To reuse the battle-tested 8K NASA Blue/Black Marble shaders, 60 FPS polar-cap aurora, Rayleigh atmosphere, Milky Way skybox, 60 FPS antique parchment Fog-of-War, Natural Earth borders, and `isOceanAtLatLon` picking with zero duplication:
- `setExternalFrameHook(fn)` — runs Voyage simulation, craft transforms, trails, and camera update inside `GlobeEngine._renderFrame()` immediately before `renderer.render()` for zero 1-frame lag.
- `setCustomCameraPose(posVec3, lookAtVec3, upVec3, meta)` / `clearCustomCameraPose()` — switches seamlessly between Atlas orbital camera and Voyage 3rd-person curved-horizon follow camera (with `camera.near = 0.08` so close craft details never clip, and camera radius strictly `>= 10.90 > ATMO_RADIUS 10.65` so the BackSide Rayleigh limb renders flawlessly).
- `revealFogTrailPoint(lat, lon, radiusDeg)` & `revealFogTrailBatch(points)` — paints soft warm radial clearings onto `_fogCanvas` (properly scaled by `1 / cos(lat)` and wrapped across `±180°`) with throttled GPU texture uploads (`<= 10 Hz`) so Fog-of-War literally unfurls behind your craft at a locked 60 FPS.
- `getWorldRefs()` — exposes `scene`, `camera`, `renderer`, `globeGroup`, `countryByIso`, `geoByIso` cleanly.

### 4.2 Three Tactile Exploration Crafts (`src/voyage/craft-models.js` & `src/voyage/voyage-physics.js`)
All movement is integrated on the unit sphere via exact spherical tangent displacement (great-circle stepping on `R = GLOBE_RADIUS = 10`, strictly clamped to `lat ∈ [-83°, 83°]` with seamless `±180°` antimeridian wrapping — zero polar gimbal lock!).

| Craft | Altitude (`R`) | Cruise / Boost Speed | Turning & Feel | Environment Rules | Signature Visuals & Trails |
|---|---|---|---|---|---|
| **⛵ Sailing Caravel** | `10.025` (surface) | `4.2°/s` (~470 km/s game-scale) · wind-assisted `+35%` | Graceful helm turn (`92°/s`), wave pitch/roll heave, heel opposite wind | Cruises oceans, seas, & navigable maritime strait corridors (Gibraltar, Suez, Panama, Malacca, Bosphorus, Hormuz, Bering, Drake). Glides tangentially along coastlines & offers instant Anchor (`Enter`) or Lift-Off to Balloon/Plane. | Sculpted mahogany hull, brass bowsprit, curved ivory billowing sail reacting to wind vector, fluttering pennant, warm deck lantern at night, pre-allocated GPU V-wake foam ribbon. |
| **🎈 Hot-Air Balloon** | `10.14–10.34` (variable) | `3.2°/s` base + real latitude trade-wind drift | Calm, meditative drift (`78°/s`), gentle gondola pendulum sway, climb/descend controls | Floats effortlessly over oceans, continents, Himalayas, Sahara, and rivers. Touch down anywhere to explore. | Crimson-ivory-brass striated Montgolfier envelope with warm flickering burner glow, wicker basket, pre-allocated translucent wind-stream ribbons drifting past. |
| **✈️ Explorer Seaplane** | `10.22–10.38` | `9.2°/s` cruise · `13.5°/s` boost | Crisp banked turns (`115°/s`) with aerodynamic roll (`±32°`) and slight climb pitch | Soars across oceans, continents, islands & poles; twin floats allow touching down on both coasts and inland wonders. | Golden-age ivory-and-teal twin-float seaplane, brass nose cowl, spinning propeller disk, red/green navigation beacons at night, twin curving wingtip contrail ribbons. |

**Seamless Craft Switching (`1 / 2 / 3` or Craft Pill):**
- Ship → Balloon / Plane: Smooth vertical lift-off transition with tactile audio cue.
- Balloon / Plane → Ship: Over ocean/coastline, splashes smoothly onto the waves. Over deep inland land, smoothly glides to the nearest coastal harbor waters within `<= 650ms` with a quiet status whisper (*"Gliding to nearest coast to launch vessel…"*), ensuring switching never traps or blocks the player.

### 4.3 Follow Camera & Orbital Chart Mode (`src/voyage/voyage-camera.js`)
- **Follow Camera (Default):** Anchored behind and above the craft in its local spherical orthonormal frame (`up = P_hat`, `forward = heading_hat`, `right = forward × up`), looking smoothly ahead along Earth's curved horizon. Zoom factor adjusts smoothly via scroll wheel or 2-finger pinch (`0.75×` cinematic close-up → `1.0×` balanced horizon → `3.5×` Orbital Chart pull-back).
- **Camera Orbit Offset:** Dragging on the canvas orbits around the craft (`yawOffset`, `pitchOffset`) and gently relaxes back behind the craft when you resume steering (or stays free in **Orbital Chart View**, toggleable via `V` or HUD pill).
- **Port Arrival Framing:** When the Port/Arrival Journal opens, the camera shifts via `globe.setViewportOffset()` so your anchored/landed craft gently orbits in the open half of the screen with zero UI occlusion on Desktop (`1440×900`), iPad Landscape (`1024×768`), and iPad Portrait (`768×1024`).

---

## 5. Living World Sensing, Real Winds, Sightings & Audio

### 5.1 Real-Time World Sensor (`src/voyage/world-sensor.js`)
- **Spatial Grid Index (`10°×10°` buckets):** Pre-indexes all **988 real landmarks**, **197 capitals**, and **78 physical geography features** once at boot for `< 0.05ms` per-frame proximity queries.
- **Planetary Wind Model:** Real meteorological bands (`0°–5°` Equatorial Doldrums, `5°–30°` NE/SE Trade Winds, `30°–35°` Horse Latitudes, `35°–60°` Prevailing Westerlies / Roaring Forties, `60°–90°` Polar Easterlies) with gentle longitude wave variation. Drives the brass wind-vane, Caravel sail fill & speed bonus, Balloon drift feel, and wind-belt sighting whispers.
- **Approaching Landmark Beacons & Sightings:** Projects subtle golden/emerald 3D surface beacons for landmarks within `16°` ahead of the craft and surfaces serene, rate-limited horizon whispers (*"🏔 Sighting ahead: Mount Fuji — 140 km NE"*, *"🌊 Crossing Strait of Gibraltar"*, *"💨 Entering the Roaring Forties"*).
- **Smart Port / Anchor Detection:**
  - Over land: active nation is immediately explorable (`Descend & Explore` / `Touch Down & Explore`).
  - Over water (Ship or amphibious landing): detects nearest coastal nation within `3.6°` (~400 km visual coastal harbor zone) so you can drop anchor near any seaside nation or microstate island (e.g., Japan, Italy, Fiji, Malta, Singapore, Iceland, Gibraltar/Spain, Morocco)!

### 5.2 Ambient Living World Audio (`src/voyage/voyage-audio.js`)
- **Real World Music Integration:** Uses `EthnoAudioEngine` and our **53 verifiably free-licensed recorded world music tracks** (exact 4-tier honest provenance). Optional gentle **Regional Music Whispers** softly cue an authentic local tradition when entering a new nation/region (never overriding or colliding with Port Journal audio!).
- **Subtle Procedural Craft Ambience (Web Audio):** Delicate, whisper-quiet noise-filtered ocean breeze (Ship), airy altitude hush + gentle burner puff on climb (Balloon), and warm muted distant prop hum (Seaplane), plus soft brass ship's bell / wooden chime cues on sighting, anchor drop, and stamp collection. Completely silenced by Mute and cleanly ducked during spoken greetings (`LanguageSpeechEngine` — 119 human + 78 Kokoro-82M neural voices, zero OS TTS!).

---

## 6. Minimalist Diegetic HUD, iPad Ergonomics & Port Journal

### 6.1 Screen-Space Discipline (>= 85% Open World)
1. **Top-Center Compass & Location Strip** (`44px` tall, obsidian-glass with hairline antique brass border):
   - Live scrolling cardinal compass (`W · NW · N · NE · E`) with brass lubber line & numeric heading (`078° E`), live wind arrow, and quiet place readout (`Strait of Gibraltar · Approaching Spain & Morocco`).
2. **Top-Left Compact Controls:** `"🌍 Atlas"` link + compact icon pills for Sun (`Day / Live / Night`), Parchment Fog-of-War, and Audio Mute.
3. **Top-Right Compact Controls:** `"📖 Logbook"` (with discovered count badge `N/197`), `"🧭 Voyages"` (Grand Voyages selector), and `"🎥 Orbit"` (Follow / Orbital toggle).
4. **Horizon Sighting Whisper (transient, below compass):** Single translucent pill fading in/out gently for 4.5s on landmark sighting, strait crossing, or wind-belt entry.
5. **Bottom-Center Craft Switcher & Contextual Arrival Bar:**
   - Quiet 3-craft pill (`⛵ Ship | 🎈 Balloon | ✈️ Plane`) with subtle speed/altitude telemetry readout (`18 kt · Trade Winds` or `Alt 2.4 km · Westerlies`).
   - Directly above it ONLY when near a port/nation/landmark: glowing obsidian-brass **Arrival Prompt Pill** with the nation's inline SVG flag and 1-tap button (`⚓ Drop Anchor · Explore Spain [Enter]`).
6. **iPad & Touch Ergonomics:**
   - Translucent bottom-left **Virtual Brass Rudder / Thumbstick** (`112×112px`) for smooth 360° analog steering + speed control (shown automatically on coarse/touch pointers and optionally toggleable).
   - **Tap-to-Steer** anywhere on the 3D Earth sets a soft golden waypoint ripple and glides the craft smoothly toward it.
   - **2-finger pinch** seamlessly zooms between Follow Horizon and Orbital Chart view.
   - **All interactive buttons strictly `>= 44×44px`** across Desktop (`1440×900`), iPad Landscape (`1024×768`), and iPad Portrait (`768×1024`), with zero overlaps!

### 6.2 Port / Arrival Journal & Captain's Logbook
- **Port / Arrival Journal:** Reuses the museum-grade `DossierUI` + `MediaTheater` + `AudioVisualizer` + `EthnoAudioEngine` + `LanguageSpeechEngine` with all 197 nations, 3,758 Admin-1 subdivisions, 988 landmarks, 89 real Commons photos, 53 real music tracks, 27 scales + Guided Motif, and 197 real spoken voices! Includes a subtle Voyage Arrival Banner (*"Arrived via ⛵ Caravel · Stamp #4 Earned · Resume Voyage"*) and one-click `"Set Course"` on neighboring countries & landmarks!
- **Captain's Logbook (`src/voyage/voyage-logbook.js`) & Grand Voyages (`src/voyage/grand-voyages.js`):**
  - Tracks real distances per craft (`shipKm`, `balloonKm`, `planeKm` + nautical miles), nations anchored/landed in, straits/seas/mountains/rivers sighted, chronological journal entries, and collectible regional stamps — persisted in `localStorage`.
  - Paints a live **3D Voyage Route Ribbon** across Earth (color-coded by craft) with pre-allocated GPU buffers.
  - Features **5 Curated Grand Voyages** (optional, break-away anytime):
    1. *Magellan's Strait & Pacific Isles* (⛵ Maritime Circumnavigation)
    2. *Sahara & Silk Road Wind Drift* (🎈 Continental Balloon Odyssey)
    3. *Ring of Fire Volcanic Arc* (✈️ Seaplane Island & Caldera Tour)
    4. *Around the World in 80° of Wonder* (🌍 Multi-Craft Grand Circuit)
    5. *Aurora & Polar Horizons* (❄️ Twilight & Northern Lights Expedition)

### 6.3 P1 Multi-Form-Factor iPad & Tablet Excellence
World Voyage Odyssey is engineered for native-iPadOS Safari and Standalone PWA perfection across **all 9 iPad form factors** at DPR 2 (`(pointer: coarse)` / `(hover: none)`):

| Device Class | Portrait Viewport | Landscape Viewport | Key Layout Guarantees |
|---|---|---|---|
| **iPad Mini (6th/7th Gen)** | `744×1133` | `1133×744` | Compact 5-icon left cluster (`236px`) + `clamp(192px, 31vw, 250px)` compass + badge right cluster (`~188px`) with zero overlap; bottom dock (`left: 138px..right: 10px`, `596px`) clears the `112×112px` rudder (`14..126px`) with zero clipping. |
| **iPad 9th/10th-Gen & iPad Air** | `768×1024`, `820×1180` | `1024×768`, `1180×820` | `>= 20px` breathing room between topbar clusters in landscape; zero collision between active Grand Voyage tracker and transient horizon sightings. |
| **iPad Pro 11" & 12.9"/13"** | `834×1194` | `1194×834`, `1366×1024` | Medium landscape breakpoint extends to `1240px` so `1194×834` keeps spacious topbar clusters; `@media (pointer: coarse)` guarantees `>= 44×44px` controls and hidden `.v-kbd` badges even at `1366×1024`! |

- **Pointer & Hover Media Discipline:** All hover-only highlight rules in `src/styles/voyage.css` are strictly gated inside `@media (hover: hover) and (pointer: fine)` to eliminate sticky tap-hover states on iPadOS, paired with crisp `:active` tactile press states (`transform: scale(0.96)` + warm brass glow) across all pointers. Touch ergonomics (`min-width: 44px; min-height: 44px`, hidden keyboard shortcut badges, touch control hints) are gated on `@media (pointer: coarse)` rather than narrow screen widths alone.
- **Native iPadOS Viewport, Safe-Area & Input Polish:** Root viewport containers (`html, body.voyage-mode, #globe-stage`) use `height: 100vh; height: 100dvh; overscroll-behavior: none; -webkit-tap-highlight-color: transparent;` so Safari's dynamic address bar and rubber-band bounce never break framing. Interactive canvas/rudder/grabber surfaces set `touch-action: none`, all buttons/pills/links/chips set `touch-action: manipulation`, scrollable drawer bodies enforce `overscroll-behavior-y: contain; -webkit-overflow-scrolling: touch;`, all 4 edges (`top`, `bottom`, `left`, `right`) of `.v-topbar`, `.v-bottom-dock`, `.v-rudder-wrap`, `.v-voyage-tracker`, `.v-port-banner`, `.v-drawer`, and `.v-welcome-overlay` respect `env(safe-area-inset-*)`, and Gazetteer search inputs enforce `font-size: 16px` to eliminate iOS Safari focus auto-zoom.
- **Zero-Latency Touch Controls, Magnetic Rudder & Finger-Follow Swipe Sheets:** Touch/pen `pointerdown` immediately triggers craft switching (`[data-craft]`) and Drop Anchor (`[data-action="dock-explore"]`) with `400ms` trailing-click deduplication (preserving full desktop click and keyboard `Enter`/`Space` support). Releasing the Virtual Brass Rudder activates `.v-rudder-puck.is-springing` (`240ms cubic-bezier(0.22, 1.35, 0.36, 1)`) for a magnetic snap-to-center feel. Portrait Captain's Logbook and Grand Voyages sheets render a `44px`-tall `.v-sheet-grabber` pill supporting 1:1 finger-follow swipe-to-dismiss (`dy > 85px` or `vy > 0.45 px/ms`) and swipe-to-expand (`dy < -40px` or `vy < -0.35 px/ms`), plus live `window.visualViewport` resizing when the iPad virtual keyboard opens during Gazetteer search.
- **Forgiving Touch Hit Cones & Safari `AudioContext` Recovery:** Coarse-pointer tap-to-steer and coastal harbor / landmark picking use forgiving angular hit cones so finger taps effortlessly target islands, capitals, and landmarks, while Web Audio engines explicitly recover from Safari/iPadOS `'interrupted'` `AudioContext` states upon foreground return or next user gesture so ocean/wind ambience and world music resume cleanly without reload.

---

## 7. Modular File Layout (100% Disjoint Subagent Ownership)

| Module Path | Responsibility |
|---|---|
| `src/globe/globe-engine.js` | Backwards-compatible external frame hook, custom follow camera pose, live Fog-of-War trail painting, and world ref getters |
| `src/voyage/craft-models.js` | Procedural AAA 3D Ship, Hot-Air Balloon, and Explorer Seaplane meshes + animated sails, propeller, burner glow, nav lights, and pre-allocated GPU wake/wind/contrail trail systems |
| `src/voyage/voyage-physics.js` | Spherical great-circle movement for all 3 crafts, real planetary wind field, maritime strait passability, smooth coastline tangential sliding, seamless craft switching, and click-to-steer autopilot |
| `src/voyage/voyage-camera.js` | Curved-horizon 3rd-person follow camera, spring damping, orbit offset, Orbital Chart pull-back, and Dossier viewport-offset framing |
| `src/voyage/world-sensor.js` | `10°×10°` spatial index over 988 landmarks + 78 physical features + 197 nations/coasts, horizon landmark 3D beacons, approaching sightings, and smart harbor/port detection |
| `src/voyage/grand-voyages.js` | 5 handcrafted multi-stop Grand Voyages + 3D painted craft-coded route ribbon + next-waypoint horizon beacon & bearing calculator |
| `src/voyage/voyage-audio.js` | Subtle Web Audio craft soundscapes (ocean breeze, balloon drift/burner, soft prop hum), brass nautical micro-foley, and regional real-music whispers |
| `src/voyage/voyage-controls.js` | Unified Desktop keyboard (WASD/Arrows/1-3/Enter/V/F/D/L/G/M), mouse orbit/wheel/click-to-steer, and iPad touch translucent brass rudder + 2-finger pinch controller |
| `src/voyage/voyage-hud.js` | Minimalist diegetic HUD (compass tape, wind vane, location readout, craft switcher pill, arrival prompt, sighting whispers, welcome card) + Captain's Logbook & Grand Voyages drawers |
| `src/voyage/voyage-main.js` | Clean entry bootstrapper wiring `GlobeEngine`, `LabelEngine`, `DossierUI`, real audio/speech manifests, all Voyage subsystems, `localStorage` persistence, and `window.__voyageApp` verification handle |
| `src/voyage.html`, `src/styles/voyage.css` | Dedicated Voyage shell & obsidian-and-brass responsive stylesheet (`1440×900`, `1024×768`, `768×1024`) |
| `scripts/build.js`, `sw.js`, `src/ui/atlas-ui.js` | Dual-entry esbuild build (`atlas.bundle.js` + `voyage.bundle.js`), PWA precaching, and unobtrusive Atlas↔Voyage navigation link |
| `scripts/cdp-voyage-verify.js` | Automated Metal-GPU Chromium verification harness across Desktop, iPad Landscape, iPad Portrait, all 3 crafts, docking/landing, Logbook, Fog-of-War, Night Aurora, offline reload, and 60 FPS telemetry |

---

## 8. Verification & Quality Gate Strategy
1. **Zero Console/Page/Network/Image Errors** across both `index.html` (zero regression!) and `voyage.html`.
2. **Real Metal-GPU Headless Chromium Verification (`scripts/cdp-voyage-verify.js`)** across:
   - Desktop (`1440×900`, DPR 2): Start scene, Sailing through Strait of Gibraltar, Anchoring & Port Journal (real voice + real music + real photo + Admin-1), Balloon over Himalayas/Sahara with wind ribbons, Seaplane banking over Pacific/Mount Fuji with contrails, Parchment Fog-of-War unfurling along painted route, Night/Twilight Polar Aurora view, Captain's Logbook & Grand Voyages drawer, and Orbital Chart view.
   - iPad Landscape (`1024×768`, DPR 2 touch) & iPad Portrait (`768×1024`, DPR 2 touch): Touch rudder, `>= 44px` hit-target audit, zero HUD collisions, clean Port Journal drawer/bottom-sheet.
   - Offline PWA check (Service Worker active, cached reload succeeds with 0 errors).
   - Performance telemetry: sustained ~60 FPS across Daylight, Night Aurora, and Fog-of-War modes.
3. **Independent Claude Opus 5.5 Multi-Axis Playtest & Audit** scoring all 6 weighted axes to **`>= 9.50 / 10` PASS** with `0 P0 | 0 P1`.
