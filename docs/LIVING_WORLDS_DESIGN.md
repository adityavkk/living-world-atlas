# Living Country Worlds — *Maps*-Caliber Shared Art Bible & Architecture (`LIVING_WORLDS_DESIGN.md`)

## 1. Creative North Star & Prior Art Synthesis

We are transforming **Living World Atlas / World Voyage Odyssey** from a raw reference atlas into an enchanting, museum-storybook **Living Country World** experience inspired by:

| Reference | Distilled Craft & Visual Grammar | Concrete Translation in Living Country Worlds |
|---|---|---|
| ***Maps*** (Aleksandra & Daniel Mizieliński) | Warm antique cotton paper, hand-drawn sepia ink outlines (never harsh `#000000`), matte gouache color washes, curated cartouche banners, playful hand-lettered seas/mountains, and dense geographic vignettes spanning landmarks, wildlife, flora, dishes, music, costumes, festivals, local vehicles, and celebrated historical figures. | **Interactive Story-Map Stage:** Every country unfolds as a sunlit cotton-paper illustrated map built from its true Natural Earth borders, painted with biome gouache washes, sepia ink hatching, compass rose, title cartouche, and 12–16 geographically placed cohesive vector illustrations with warm field-note cards. |
| ***Barefoot World Atlas*** & ***Atlas of Adventures*** | Tactile direct discovery, joyful click/tap micro-animations (steam rising, birds flying, music playing, vehicles gliding), warm narrated curiosity, and a collectible sense of wonder without dry textbook walls. | **Playful Micro-Interactions + Real Audio:** Tapping any vignette plays a tailored animation (steam wisps, floating musical notes + real `EthnoAudioEngine` instrument phrase, animal hop + sparkles, festive confetti, zooming train/boat) and stamps the country's Explorer Discovery Counter (`✦ N / M Found`). |
| ***Tiny Glade*** & ***Dorfromantik*** | Tactile miniature tabletop relief tiles, soft rounded architectural/nature silhouettes, warm golden-hour rim lighting, drifting clouds, gentle ambient life, and zero stress. | **3D Living Country Island (`🏛️ 3D Island`):** Extrudes the country's real geographic silhouette into a sculpted bevelled miniature relief island floating on soft watercolor ripples, populated with ALL its bespoke 3D landmarks (`landmark-models.js`), sculpted 3D trees/peaks/wildlife/boats/trains, orbiting birds, and Golden Hour ↔ Lantern Night lighting. |
| ***Monument Valley*** & **Apple Maps 3D Detailed City Experience** | Iconic readable architectural silhouettes, serene visual hierarchy, uncluttered floating pills, and harmonious day/moonlit palettes. | **Unified Stage Switcher:** Effortless 1-tap switching across **`📖 Story Map`**, **`🏛️ 3D Island`**, and **`🌍 3D Globe`**, plus **`⤢ Spread`** full-bleed mode, keeping every control `>= 44×44px` with `0` HUD overlaps and `0` bare `:hover` rules. |

---

## 2. Shared Art Bible (Strict Cohesion Across All 197 Nations)

### 2.1 Color & Ink Grammar
- **Paper & Parchment Grounds:** Warm cotton paper `#F6EFE0` → `#EAE0C8` with delicate grain and subtle warm deckle vignette.
- **Sea-Chart Watercolor Bathymetry:** Muted celadon-cerulean coastal bands `#D6E7E5`, `#C4DCE0`, `#B3CED6` with hand-inked wavelets `#7C9EA6`.
- **Primary Sepia Ink:** `#4E3829` (warm walnut sepia, rounded stroke caps & joins `stroke-linecap="round" stroke-linejoin="round"` — NEVER pure `#000000`!).
- **Secondary Hatching Ink:** `#7D614B` (mountain ridge chevrons, contour lines, subtle drop shading).
- **Matte Gouache Accents:** Terracotta `#CE6849`, Vermilion `#D44D3E`, Ochre Gold `#DFAB4F`, Sage Olive `#7D9E63`, Teal Lagoon `#4E9D9B`, Indigo Slate `#466489`, Blossom Rose `#E58FA2`, Warm Cream `#FBF6EA`.

### 2.2 Typography & Layout Hierarchy
- **Cartouche Display Serif:** `"Iowan Old Style", "Palatino Linotype", Georgia, serif` with generous tracking and paired native endonym.
- **Map Labels:** Italic sepia-ink sea/mountain names (`rgba(78, 56, 41, 0.72)`) and compact parchment pill captions (`#FBF6EA` with `#4E3829` ink border) automatically relaxed so **0 captions overlap**.
- **UX Simplicity:** Clicking/arriving at any country opens the **Living Country Stage** smoothly alongside the Dossier drawer (left on Desktop/iPad Landscape; upper half on iPad Portrait above the swipeable sheet) — bringing the country alive immediately on click while keeping all Dossier tabs (Voice, Music, Gallery, Wonders), Port Banner (`Descend Here` / `Resume Voyage`), and 4-Vantage Earth 100% accessible.

---

## 3. Modular File Architecture (Zero-Conflict Parallel Ownership)

| File | Responsibility |
|---|---|
| `src/worlds/art-bible.js` | Shared palette tokens, 10 biome watercolor themes, atmosphere particle configs, category metadata & icons |
| `src/worlds/art-library.js` + `art-builders-*.js` | 168 handcrafted multi-layered Mizieliński sepia-ink + gouache vector illustrations (`renderVignetteSvg(artKey, opts)`) split cleanly across places, life, and culture builders |
| `src/worlds/world-props-3d.js` | Sculpted 3D miniature trees, mountain peaks, boats, trains, wildlife figures, clouds, birds & lantern particles |
| `src/worlds/country-tabletop-3d.js` | Interactive 3D Extruded Country Island viewer (lazily instantiated WebGL context strictly mutually paused with `LandmarkDioramaViewer`) |
| `src/worlds/story-map-renderer.js` | Cartographic projection, muted neighboring country landmass painting, land-anchored full-rectangle anti-collision layout solver, Mizieliński warm sepia leader lines + pin dots, ocean/land-verified geography labels & exact capital coordinate footer stamp |
| `src/worlds/living-world-stage.js` | Main interactive Story-Map + 3D Island stage controller: 60 FPS ambient life & click micro-interactions, `prefers-reduced-motion` support, Discovery Counter (`+N in Spread` honest portrait indicator) & Storybook Field Card |
| `src/worlds/world-synthesizer.js` | Intelligent zero-contradiction synthesizer generating bespoke-feeling Living Country Worlds for ALL 197 nations and merging handcrafted country packs |
| `src/worlds/country-registry.js` | Aggregator merging all 7 regional bespoke country modules (78 flagship nations) |
| `src/worlds/countries/east-asia.js` | 12 bespoke worlds: JP, CN, KR, MN, TW, VN, TH, ID, PH, MY, SG, KH |
| `src/worlds/countries/south-west-asia.js` | 12 bespoke worlds: IN, NP, LK, PK, TR, JO, AE, SA, OM, IR, IL, UZ |
| `src/worlds/countries/west-south-europe.js` | 12 bespoke worlds: FR, ES, IT, PT, GR, GB, IE, DE, CH, NL, BE, AT |
| `src/worlds/countries/north-east-europe.js` | 12 bespoke worlds: IS, NO, SE, FI, DK, PL, CZ, HU, HR, RO, UA, RU |
| `src/worlds/countries/africa.js` | 12 bespoke worlds: MA, EG, KE, TZ, ZA, ET, NG, GH, SN, MG, NA, BW |
| `src/worlds/countries/americas.js` | 12 bespoke worlds: US, CA, MX, BR, PE, AR, CL, CO, CR, CU, JM, EC |
| `src/worlds/countries/oceania.js` | 6 bespoke worlds: AU, NZ, FJ, PG, WS, TO |

---

## 4. Strict Country Pack Authoring Contract (for Parallel Subagents)

Every country object exported in `src/worlds/countries/<region>.js` MUST satisfy:
1. `iso2` (uppercase 2-letter ISO code), `tagline` (evocative 3–6 words), `subtitle` (1 crisp evocative phrase).
2. `palette`: `{ land, landShade, sea, accent, secondary, ink }` — warm gouache values harmonized with the Shared Art Bible (no neon `#00ff00` or harsh `#000000`).
3. `atmosphere`: `{ particle, birds, skyMood, clouds }` using valid keys from `art-bible.js`.
4. `geographyLabels`: 2–4 real sea/ocean/mountain/river/desert labels `{ text, x, y, kind: 'sea'|'range'|'river'|'region', rotate }`.
5. `terrainFeatures`: 3–6 geographic terrain motifs `{ kind, lat, lon, scale }` (or normalized `x, y`) painted subtly inside the country silhouette.
6. `livingRoutes`: 1–2 animated local craft/transport paths `{ kind, label, points: [[x,y], ...], speed, mode: 'rail'|'sea'|'road'|'sky' }`.
7. `tabletop3d`: `{ elevationScale, propTypes, coastCraft, landCraft, wildlife3d, nightLanternColor }`.
8. `vignettes`: **12–14 authentic, geographically placed interactive vignettes** covering **all 7 pillars** (at least 2 landmarks, 2 wildlife/flora, 2 dishes/culinary, 1–2 musical instruments, 1–2 festivals/costumes/crafts, 1–2 historical/cultural figures, 1 local transport/vessel):
   - Every `art` key MUST exist in `ART_KEYS` from `src/worlds/art-library.js`!
   - Every `lat, lon` MUST be real geographic coordinates for that site/region inside/bordering the country!
   - `story` (1–2 vivid, respectful, factually verified sentences) and `funFact` (1 memorable discovery fact) — ZERO stereotypes, ZERO geographic contradictions!

---

## 5. Performance, Ergonomics & Zero-Regression Guarantees
- **60 FPS Locked:** 2D Story-Map renders on a crisp capped-DPR canvas (`Math.min(dpr, 2)`) with cached static map parchment layer (so each animation frame only composites the cached terrain + ~20 lightweight moving clouds/birds/vehicles/particles in `< 1.2ms`!).
- **Bounded WebGL Context Budget (3 total, strictly paused when hidden):** Main 3D Globe + Dossier Landmark Diorama + lazy-initialized `CountryTabletop3D`. `CountryTabletop3D` and `LandmarkDioramaViewer` are strictly mutually paused (Diorama pauses whenever 3D Island or Full-Bleed Spread is active; 3D Island pauses whenever Story Map or 3D Globe is active), maintaining constant context count (`<= 3`) across arbitrary open/close cycles and locked 60 FPS.
- **iPad & Tablet P1 Ergonomics:** Every toolbar pill, map hotspot (`>= 44×44px`), field-card button, and close button meets `>= 44×44px`; **0 bare `:hover` rules** across all CSS; native `pan-y` scrolling inside cards; `0px` horizontal overflow across all 9 iPad form factors + Desktop `1440×900`.
