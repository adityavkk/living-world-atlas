# Living World Atlas — Prior Art Research & Architecture Design (`DESIGN.md`)

## 1. Vision & Product Philosophy
**Living World Atlas** is an immersive, tactile, realistic 3D educational World Atlas and cultural explorer built for both Desktop and iPad. Rather than attempting Street View photogrammetry, it delivers **museum-grade physical & cultural cartography**: spin a sunlit, cloud-swept, physically lit 3D Earth with accurate Natural Earth borders for ~195 sovereign nations, click or tap any country (including microstates and island nations), and bring its language, traditional musical instruments, landscapes, wildlife, cuisine, and neighbors to life.

---

## 2. Prior Art Research & Distilled Design Principles

| Reference | Key Strengths Studied | How Living World Atlas Adapts It |
|---|---|---|
| **Google Earth & Voyager** | Great-circle parabolic fly-to arcs; altitude-aware LOD decluttering; Rayleigh atmospheric limb glow; card-based guided stories where players can break away anytime. | Parabolic slerp fly-to camera that automatically scales framing altitude to each nation's angular span and shifts focus to the unobstructed viewport area when the Dossier opens. Guided World Tour with instant free-roam breakaway. |
| **Barefoot World Atlas** | Gold-standard iPad tactile globe feel; inertial spin momentum; joyful multisensory cards (greetings, regional music, animals, foods) without dry textbook walls. | High-inertia 1-finger spin + Apple Maps-style logarithmic 2-finger pinch zoom; 44px+ touch targets; responsive right-side drawer (landscape) / bottom-sheet (portrait); Explorer / Navigator / Scholar depth tiers. |
| **Radio Garden** | Immediate spatial audio joy when spinning a 3D Earth — rotating the planet feels like tuning a living cultural instrument. | Optional **Radio Spin Mode**: a subtle center reticle tracks the country passing beneath it, showing a live cultural tuner pill and gently playing soft regional musical whispers as you glide across continents. |
| **Apple Maps 3D Globe & National Geographic World Atlas** | Harmonious cartographic palettes, relief hillshading, non-colliding typographic hierarchy, crisp borders without neon clutter. | Custom GLSL Earth shader combining NASA Blue Marble daylight, NASA Black Marble night-side city lights, elevation relief shading, ocean specular sun-glint, twilight terminator band, and 6 switchable Cartographic Data Lenses with 2D AABB collision-free label rendering. |
| **GeoGuessr / Worldle / Travle / Carmen Sandiego** | High-agency discovery quests: deducing locations from audio/flag/cultural clues, distance & compass bearing feedback, land-border adjacency puzzles, and collectible passport stamps. | **World Passport & Artistic Stamp Book** (unique vector stamps per nation + continental mastery rings + ranks), **Audio & Flag Mystery Quests** with Haversine distance/bearing feedback, **Border-Hop Journeys** lighting glowing overland arcs on the 3D globe, **Instrument Trails**, and optional **Fog-of-War Illumination Mode**. |
| **Smithsonian Folkways & Musical Instrument Museum (MIM)** | Ethnomusicology taxonomy by instrument family (Aerophone, Chordophone, Membranophone, Idiophone, Lamellophone) and regional modal scales (Raga, Maqam, Pelog, Yo, Polyrhythm, Andean, Celtic). | 30+ physically modeled Web Audio traditional instruments (Karplus-Strong plucked strings, modal bronze metallophones, breath-filtered formant winds, tuned hand drums) tuned to 16+ authentic regional scales — with both automated traditional phrases and an interactive 8-pad playable studio inside every country dossier. |

---

## 3. Open Data & Zero-Broken-Asset Strategy

| Asset Layer | Source | Delivery & Reliability |
|---|---|---|
| **3D Vector Country Borders** | Natural Earth 1:50m via `world-atlas` (`countries-50m.json`) + `topojson-client` | Pre-processed at build time into compact `dist/data/world-geo.json` (quantized rings + bounding boxes + centroids + microstate pins). Zero runtime CDN dependency. |
| **ISO-3166 Country Metadata** | `world-countries` (names, native endonyms, capitals, lat/lng, land borders, area, currencies, regions) + curated 195-nation cultural/educational dataset | Bundled cleanly in `dist/data/countries.json` — **zero stubs**, every sovereign nation has Explorer/Navigator/Scholar content, native greeting, 2–3 instruments, wildlife, cuisine, UNESCO/wonder highlights. |
| **Vector Country Flags** | `country-flag-icons` (3:2 SVG flags) | Bundled into local `dist/data/flags.json` map (inline SVG / data URI) so all ~195 flags render razor-sharp with **0 external HTTP requests** and **0 broken images**. |
| **Earth Surface Textures** | NASA Blue Marble Next Generation & NASA Black Marble (Public Domain) + ocean specular, topographic normal/bump & clouds | Local static assets in `assets/textures/` copied into `dist/assets/textures/` (with procedural GLSL fallback while loading). |
| **Country Landmark & Culture Photography** | Curated Wikimedia Commons / NASA open-licensed photographs + bespoke procedural SVG Travel Postcards | Local optimized JPEGs in `assets/photos/` (attributed in `CREDITS.md` and in-app captions) plus rich generated cartographic & landmark travel postcards for instant zero-error secondary slides & universal offline resilience. |
| **Interactive Documentary Viewer** | Built-in **Atlas Filmstrip Theater** (Ken Burns animated photography + synchronized regional music + depth-adapted captions) | Zero fragile third-party YouTube iframes; 100% offline-safe and console-error-free on `file://`, `localhost`, and GitHub Pages. |
| **Spoken Language Audio** | Native script + romanization + translation spoken via `SpeechSynthesis` BCP-47 voice matching + guaranteed Web Audio formant-prosody syllable synth fallback | Clicking "Hear Language" ALWAYS produces clear, audible playback with animated waveform and karaoke phrase highlighting — even when OS voices are absent. |

---

## 4. Technical Architecture & Module Ownership

The codebase is organized cleanly under `src/` and compiled via `scripts/build.js` into `dist/` (and root `index.html` / `gh-pages` static bundle):

1. **Data Pipeline (`scripts/prepare-data.js`, `src/data/cultural-db.js`)**
   - Merges `world-atlas` 50m Natural Earth polygons + `world-countries` ISO metadata + curated 195-country cultural, linguistic, ethnomusicological, biome, wildlife, cuisine, and media records.
   - Emits `dist/data/world-geo.json`, `dist/data/countries.json`, and `dist/data/flags.json`.
   - Runs a strict automated integrity check: ~195 sovereign countries, 0 missing capitals/greetings/instruments/flags, exact `latLonToVec3` inverse roundtrip precision `< 0.001°`.

2. **3D Globe Engine & Cartography (`src/globe/earth-shaders.js`, `src/globe/globe-engine.js`, `src/globe/label-engine.js`)**
   - Three.js WebGL2 renderer (`ACESFilmicToneMapping`, DPR capped at `2`), 128×64 high-precision Earth mesh, custom GLSL shader (Blue/Black Marble, solar terminator, relief bump, ocean specular glint, Data Lens overlay texture, Fog-of-War veil), drifting cloud sphere, Rayleigh/Fresnel atmospheric shell, multi-tier starfield.
   - Single-draw-call merged Natural Earth country borders (`LineSegments`), dynamic hover & selected glowing extruded borders, pulsing 3D capital beacon + light spire, glowing microstate pearl pins with generous screen-adaptive hit radius, animated great-circle travel & border-hop arcs.
   - Exact raycast → `(lat, lon)` → bbox-accelerated spherical point-in-polygon + microstate proximity snapping.
   - Smooth parabolic great-circle fly-to camera with drawer-aware viewport framing offset, inertial drag spin, logarithmic 2-finger pinch zoom.
   - 2D screen-space LOD label renderer with AABB collision rejection (oceans, continents, countries, capitals).

3. **Ethnomusicology & Spoken Language Audio Engine (`src/audio/ethno-audio.js`, `src/audio/speech-engine.js`)**
   - 30+ physical-modeling Web Audio instrument voices (Karplus-Strong plucked strings, sympathetic sitar drones, modal Gamelan/Steelpan/Mbira idiophones, breath formant winds, tuned hand drums).
   - 16+ authentic world musical scales & rhythmic phrase sequencers + interactive 8-pad playable scale studio + gentle Radio Spin ambient tuner.
   - Multi-tier spoken language playback (`SpeechSynthesis` locale matching + expressive Web Audio formant fallback + live waveform visualizer).

4. **Atlas UI, Country Dossier, Media Theater & Data Lenses (`src/ui/atlas-ui.js`, `src/ui/dossier-ui.js`, `src/ui/media-theater.js`, `src/styles/atlas.css`)**
   - Clean, museum-grade translucent dark-cartographic HUD with warm brass & ocean-teal accents.
   - Instant country/capital/instrument search, 3-tier Depth switcher (`Explorer` / `Navigator` / `Scholar`), 6 Data Lenses + dynamic color legend, Day/Night/Real-Time Sun toggle, Fog-of-War toggle, Radio Spin tuner pill.
   - Rich Country Atlas Dossier with animated SVG flag crest, live local clock, distance from previous stop, clickable neighbor border-hop chips, Hear Language card, Interactive Instrument Studio & Playable Pad, Photo Gallery + Ken Burns Documentary Filmstrip Theater, and Depth-tailored Wonder Cards.

5. **Open-World Game Loop & Progression (`src/game/passport-quests.js`)**
   - World Passport & Artistic Vector Stamp Book (region-styled stamps, continental mastery rings, Explorer Ranks, `localStorage` persistence).
   - Audio & Flag Mystery Quests (progressive hints + Haversine distance & compass direction feedback).
   - Border-Hop Overland Challenges (shortest-path BFS solver on real land-border graph + live 3D glowing overland trail).
   - Ethnomusicology Instrument Trails & Guided World Tour (Voyager-style auto-pilot with free breakaway).

6. **Touch Ergonomics, PWA & Verification Harness (`src/input/touch-controller.js`, `manifest.json`, `sw.js`, `scripts/cdp-verify.js`)**
   - Unified pointer router with Apple Maps-style logarithmic 2-finger pinch zoom, post-pinch lift guard, 44px+ touch targets, Desktop (`1440×900`), iPad Landscape (`1024×768`), and iPad Portrait (`768×1024`) responsive layouts.
   - Offline-ready Service Worker & Web App Manifest.
   - Real Metal-GPU headless Chromium CDP harness capturing visual verification screenshots and checking FPS, picking accuracy across continents & microstates, audio activation, image load integrity, and zero console/page errors.
