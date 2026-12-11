import { HALF_PI, addBox, addCyl, addCone, addPyramid, addDome, addOnionDome, addSphere, addTorus, addPoly, addStrut, addArchedWall, addGableRoof, addTree } from './primitives.js';
import { getTimberVillageVariant } from './variants.js';

export const builders = {
  // 4. Historic Multi-Arched Stone Bridge & Aqueduct (Stari Most, Charles Bridge, Chapel Bridge, Segovia)
  aqueduct_bridge(ctx) {
    const hi = ctx.hi;
    // Shimmering turquoise river flowing beneath the historic bridge
    addCyl(ctx, 0.142, 0.148, 0.012, hi ? 20 : 12, 'turquoise', 0, 0, 0);
    // Rocky stone river embankments on both banks
    addBox(ctx, 0.058, 0.054, 0.142, 'emerald', -0.102, 0.010, 0);
    addBox(ctx, 0.058, 0.054, 0.142, 'emerald',  0.102, 0.010, 0);

    // 3 graceful real arched masonry spans arching gracefully over the river (humpback bridge profile!)
    const segs = hi ? 7 : 4;
    addArchedWall(ctx, 0.064, 0.086, 0.038, 0.044, 0.064, 'limestone', -0.056, 0.010, 0, 0, 1, 1, 1, { segs });
    addArchedWall(ctx, 0.072, 0.108, 0.038, 0.052, 0.084, 'marbleWarm', 0.000, 0.010, 0, 0, 1, 1, 1, { segs });
    addArchedWall(ctx, 0.064, 0.086, 0.038, 0.044, 0.064, 'limestone',  0.056, 0.010, 0, 0, 1, 1, 1, { segs });

    // Stone bridge parapets & warm glowing historic streetlamps
    addBox(ctx, 0.074, 0.010, 0.044, 'travertineLt', 0, 0.114, 0);
    addBox(ctx, 0.066, 0.010, 0.044, 'travertine', -0.056, 0.092, 0, 0, 0,  0.24);
    addBox(ctx, 0.066, 0.010, 0.044, 'travertine',  0.056, 0.092, 0, 0, 0, -0.24);

    // Twin medieval stone bridgehead gate towers with terracotta roofs (like Stari Most / Charles Bridge!)
    for (const tx of [-0.094, 0.094]) {
      addBox(ctx, 0.040, 0.132, 0.044, 'travertine', tx, 0.056, 0);
      addPyramid(ctx, 0.028, 0.052, 'terracotta', tx, 0.188, 0);
      addBox(ctx, 0.018, 0.022, 0.048, 'windowAmber', tx, 0.128, 0);
    }
    addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', 0, 0.134, 0.020);
    addTree(ctx, 'cypress', -0.106, 0.064, 0.052, 0.85);
    addTree(ctx, 'cypress',  0.106, 0.064, -0.048, 0.85);
  },

  // 5. Nomadic Steppe Yurt / Ger & Golden Highlands (Mongolia, Kazakhstan, Kyrgyzstan, Uzbekistan!)
  steppe_yurt(ctx) {
    const hi = ctx.hi;
    // Sweeping sunlit golden-olive Central Asian steppe plateau
    addCyl(ctx, 0.144, 0.150, 0.014, hi ? 20 : 12, 'steppeGrass', 0, 0, 0);
    // Rolling golden Altai/steppe hills framing the horizon
    addDome(ctx, 0.078, 0.72, hi ? 12 : 8, 5, 'olive',      -0.066, 0.010, -0.062);
    addDome(ctx, 0.070, 0.82, hi ? 12 : 8, 5, 'steppeGrass', 0.064, 0.010, -0.068);
    addCone(ctx, 0.054, 0.138, 6, 'graniteLt', 0.008, 0.010, -0.076);
    addCone(ctx, 0.032, 0.080, 6, 'snow',      0.008, 0.072, -0.076);

    // HERO MONGOLIAN / KYRGYZ WHITE FELT YURT (GER)!
    const ySegs = hi ? 18 : 12;
    const gx = -0.012;
    const gz =  0.024;
    // White circular felt drum wall + decorative crimson & gold woven lattice belt bands!
    addCyl(ctx, 0.068, 0.070, 0.064, ySegs, 'whitewash', gx, 0.014, gz);
    addCyl(ctx, 0.071, 0.071, 0.009, ySegs, 'crimson',   gx, 0.042, gz);
    addCyl(ctx, 0.0705, 0.0705, 0.006, ySegs, 'gold',    gx, 0.072, gz);
    // Sloped conical felt roof + carved wooden TOONO crown smoke-ring!
    addCone(ctx, 0.073, 0.056, ySegs, 'marbleWarm', gx, 0.076, gz);
    addCyl(ctx, 0.016, 0.018, 0.014, ySegs, 'vermilion', gx, 0.124, gz);
    addTorus(ctx, 0.016, 0.003, 4, ySegs, 'gold', gx, 0.138, gz, HALF_PI, 0, 0);
    // Painted orange-vermilion wooden yurt doorway & warm hearth glow!
    addBox(ctx, 0.022, 0.046, 0.012, 'vermilion',   gx, 0.014, gz + 0.066);
    addBox(ctx, 0.014, 0.032, 0.014, 'windowAmber', gx, 0.020, gz + 0.068);

    // Companion smaller family yurt beside it + wooden hitching post with fluttering steppe banner!
    addCyl(ctx, 0.036, 0.038, 0.036, 12, 'whitewash', 0.074, 0.014, 0.044);
    addCyl(ctx, 0.039, 0.039, 0.006, 12, 'cobalt',    0.074, 0.030, 0.044);
    addCone(ctx, 0.040, 0.032, 12, 'marbleWarm',      0.074, 0.050, 0.044);
    addCyl(ctx, 0.003, 0.004, 0.098, 5, 'woodWarm',  -0.088, 0.014, 0.048);
    addBox(ctx, 0.024, 0.012, 0.003, 'cobalt',       -0.076, 0.096, 0.048);
    addSphere(ctx, 0.007, 6, 4, 'lanternWarm', gx + 0.026, 0.024, gz + 0.072);
  },

  // 6. Historic Colonial Plaza & Bell Tower (Colonia del Sacramento, Havana, Cartagena, Quito, Pelourinho)
  colonial_plaza(ctx) {
    const hi = ctx.hi;
    // Sun-warmed cobbled limestone town plaza
    addCyl(ctx, 0.142, 0.148, 0.014, hi ? 20 : 12, 'travertineLt', 0, 0, 0);
    // Central circular turquoise plaza fountain!
    addCyl(ctx, 0.026, 0.028, 0.012, 10, 'marbleWarm', 0.004, 0.014, 0.056);
    addCyl(ctx, 0.020, 0.020, 0.010, 10, 'turquoise',  0.004, 0.018, 0.056);
    addCyl(ctx, 0.004, 0.006, 0.024, 6,  'marble',     0.004, 0.020, 0.056);

    // Iconic whitewashed & ochre BAROQUE CHURCH BELL TOWER anchoring the plaza (back-left)!
    addBox(ctx, 0.082, 0.084, 0.068, 'whitewash', -0.024, 0.014, -0.036);
    addGableRoof(ctx, 0.086, 0.072, 0.028, 'terracotta', -0.024, 0.098, -0.036, 0);
    addBox(ctx, 0.036, 0.156, 0.036, 'ochrePlaza', -0.056, 0.014, -0.022);
    addBox(ctx, 0.039, 0.024, 0.039, 'windowAmber', -0.056, 0.128, -0.022);
    addDome(ctx, 0.020, 1.15, hi ? 12 : 8, 5, 'terracotta', -0.056, 0.170, -0.022);
    addCyl(ctx, 0.002, 0.003, 0.022, 4, 'gold', -0.056, 0.192, -0.022);

    // Colorful arcaded colonial townhomes framing the cobbled square (coral, pastel-blue, ochre)!
    addBox(ctx, 0.064, 0.068, 0.054, 'pastelCoral', 0.056, 0.014, -0.024);
    addGableRoof(ctx, 0.068, 0.058, 0.022, 'terracottaDk', 0.056, 0.082, -0.024, 0);
    addBox(ctx, 0.044, 0.018, 0.058, 'windowAmber', 0.056, 0.048, -0.024);
    // Real front arched colonnade loggia on the colonial townhouse!
    for (const ax of [0.038, 0.056, 0.074]) {
      addArchedWall(ctx, 0.019, 0.034, 0.008, 0.012, 0.024, 'marbleWarm', ax, 0.014, 0.006, 0, 1, 1, 1, { segs: 4 });
    }

    addBox(ctx, 0.044, 0.058, 0.056, 'pastelBlue', -0.078, 0.014, 0.034);
    addGableRoof(ctx, 0.048, 0.060, 0.020, 'terracotta', -0.078, 0.072, 0.034, HALF_PI);
    addBox(ctx, 0.048, 0.016, 0.034, 'windowAmber', -0.078, 0.042, 0.034);

    // Plaza royal palm & warm colonial street lantern
    addTree(ctx, 'palm', 0.076, 0.014, 0.058, 1.15);
    addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', -0.018, 0.042, 0.010);
  },

  // --- 16 REFINED & UPGRADED EXISTING ARCHETYPES ---

  // 7. Mosque & Twin Minarets
  mosque_minaret(ctx, { biome }) {
    const hi = ctx.hi;
    const domeMat = biome === 'steppe' ? 'cobalt' : biome === 'desert' ? 'turquoise' : 'gold';
    const wallMat = biome === 'desert' ? 'marbleWarm' : 'marble';
    addBox(ctx, 0.204, 0.018, 0.172, 'limestone', 0, 0, 0);
    addBox(ctx, 0.132, 0.084, 0.112, wallMat, 0, 0.018, 0);
    addArchedWall(ctx, 0.054, 0.076, 0.012, 0.032, 0.058, wallMat, 0, 0.018, 0.058, 0, 1, 1, 1, { pointed: true, segs: hi ? 6 : 4 });
    addBox(ctx, 0.032, 0.048, 0.010, 'windowAmber', 0, 0.022, 0.052);
    const dSegs = hi ? 16 : 10;
    addCyl(ctx, 0.050, 0.052, 0.024, dSegs, wallMat, 0, 0.102, 0);
    addOnionDome(ctx, 0.056, 0.108, dSegs, domeMat, 0, 0.122, 0);
    addCyl(ctx, 0.0025, 0.004, 0.028, 6, 'gold', 0, 0.226, 0);
    for (const mx of [-0.086, 0.086]) {
      addCyl(ctx, 0.010, 0.013, 0.192, hi ? 10 : 8, wallMat, mx, 0.018, 0.050);
      addCyl(ctx, 0.016, 0.016, 0.009, hi ? 10 : 8, 'lanternWarm', mx, 0.162, 0.050);
      addCone(ctx, 0.012, 0.058, hi ? 10 : 8, domeMat, mx, 0.210, 0.050);
    }
  },

  // 8. Gothic Cathedral & Twin Spires
  cathedral_spire(ctx) {
    const hi = ctx.hi;
    addBox(ctx, 0.176, 0.018, 0.196, 'limestone', 0, 0, 0);
    addBox(ctx, 0.106, 0.098, 0.152, 'travertine', 0, 0.018, -0.008);
    addBox(ctx, 0.152, 0.082, 0.050, 'limestone',  0, 0.018, -0.018);
    addGableRoof(ctx, 0.148, 0.108, 0.056, 'slateRoof', 0, 0.116, -0.008, HALF_PI);
    addCone(ctx, 0.011, 0.102, 6, 'gold', 0, 0.168, -0.018);
    addCyl(ctx, 0.024, 0.024, 0.010, hi ? 14 : 10, 'windowAmber', 0, 0.094, 0.072, HALF_PI, 0, 0);
    addBox(ctx, 0.030, 0.040, 0.012, 'windowAmber', 0, 0.022, 0.070);
    for (const sx of [-0.044, 0.044]) {
      addBox(ctx, 0.036, 0.178, 0.036, 'limestone', sx, 0.018, 0.052);
      addCone(ctx, 0.023, 0.128, 6, 'slateBlue', sx, 0.196, 0.052);
    }
  },

  // 9. East / Southeast Asian Pagoda Temple
  pagoda_temple(ctx) {
    addBox(ctx, 0.182, 0.022, 0.182, 'graniteLt', 0, 0, 0);
    const levels = [
      { w: 0.108, h: 0.056, rw: 0.098, y: 0.022 },
      { w: 0.082, h: 0.048, rw: 0.078, y: 0.092 },
      { w: 0.058, h: 0.042, rw: 0.060, y: 0.154 }
    ];
    for (const lv of levels) {
      addBox(ctx, lv.w, lv.h, lv.w, 'crimson', 0, lv.y, 0);
      addBox(ctx, lv.w * 0.56, lv.h * 0.48, lv.w * 1.04, 'windowAmber', 0, lv.y + lv.h * 0.22, 0);
      addPyramid(ctx, lv.rw, 0.036, 'gold', 0, lv.y + lv.h - 0.004, 0);
    }
    addCyl(ctx, 0.003, 0.006, 0.070, 6, 'gold', 0, 0.226, 0);
    addSphere(ctx, 0.010, 6, 5, 'torchGold', 0, 0.296, 0);
  },

  // 10. Classical Ancient Ruins & Colonnade
  ancient_ruins(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.136, 0.142, 0.016, hi ? 18 : 12, 'sandLight', 0, 0, 0);
    addBox(ctx, 0.192, 0.030, 0.136, 'travertine', 0, 0.014, 0);
    const cols = [
      [-0.072, -0.042, 0.152], [-0.025, -0.042, 0.152], [0.025, -0.042, 0.152], [0.072, -0.042, 0.152],
      [-0.072,  0.042, 0.152], [-0.025,  0.042, 0.152], [0.025,  0.042, 0.102], [0.072,  0.042, 0.062]
    ];
    for (const [cx, cz, ch] of cols) {
      addCyl(ctx, 0.010, 0.012, ch, hi ? 10 : 8, 'marbleWarm', cx, 0.044, cz);
    }
    addBox(ctx, 0.176, 0.022, 0.032, 'travertine', 0, 0.196, -0.042);
    addBox(ctx, 0.084, 0.022, 0.032, 'travertine', -0.046, 0.196, 0.042);
    addBox(ctx, 0.032, 0.022, 0.110, 'travertine', -0.072, 0.196, 0);
    addGableRoof(ctx, 0.096, 0.056, 0.036, 'limestone', -0.032, 0.218, -0.042, 0);
    addCyl(ctx, 0.012, 0.012, 0.042, 8, 'marbleWarm', 0.054, 0.046, 0.030, HALF_PI, 0.4, 0);
    addSphere(ctx, 0.008, 6, 5, 'lanternWarm', 0, 0.052, 0.014);
  },

  // 11. Medieval Stone Fortress & Castle
  fortress_castle(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.022, hi ? 18 : 10, 'emerald', 0, 0, 0);
    addBox(ctx, 0.178, 0.078, 0.154, 'limestone', 0, 0.020, 0);
    addBox(ctx, 0.088, 0.158, 0.084, 'graniteLt', 0, 0.020, -0.014);
    addGableRoof(ctx, 0.092, 0.088, 0.054, 'terracotta', 0, 0.178, -0.014, 0);
    addBox(ctx, 0.028, 0.028, 0.088, 'windowAmber', 0, 0.122, -0.014);
    for (const [tx, tz, th] of [[-0.080, 0.062, 0.152], [0.080, 0.062, 0.152], [-0.076, -0.066, 0.176]]) {
      addCyl(ctx, 0.025, 0.028, th, hi ? 10 : 8, 'limestone', tx, 0.020, tz);
      addCone(ctx, 0.032, 0.072, hi ? 10 : 8, 'slateBlue', tx, 0.020 + th, tz);
    }
    addBox(ctx, 0.030, 0.040, 0.012, 'lanternWarm', 0, 0.022, 0.074);
  },

  // 12. Stepped Stone Pyramid / Ziggurat
  stepped_pyramid(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.140, 0.146, 0.012, hi ? 18 : 10, 'emerald', 0, 0, 0);
    for (let i = 0; i < 6; i++) {
      const w = 0.194 - i * 0.025;
      addBox(ctx, w, 0.034, w, i % 2 === 0 ? 'sandstone' : 'travertine', 0, 0.012 + i * 0.034, 0);
    }
    addBox(ctx, 0.042, 0.212, 0.024, 'marbleWarm', 0, 0.012, 0.058, -0.34, 0, 0);
    addBox(ctx, 0.060, 0.050, 0.060, 'limestone', 0, 0.216, 0);
    addBox(ctx, 0.050, 0.024, 0.016, 'travertine', 0, 0.266, -0.012);
    addBox(ctx, 0.022, 0.028, 0.064, 'lanternWarm', 0, 0.224, 0);
  },

  // 13. Adobe Mudbrick Ksar & Red Sea Coral-Stone Citadel (MENA / Sahel / Arabia!)
  adobe_citadel(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 18 : 10, 'sandLight', 0, 0, 0);
    addBox(ctx, 0.176, 0.074, 0.142, 'adobe', 0, 0.014, -0.008);
    addBox(ctx, 0.094, 0.184, 0.086, 'terracotta', 0, 0.014, -0.018);
    addCyl(ctx, 0.023, 0.036, 0.066, 4, 'adobe', 0, 0.196, -0.018, 0, Math.PI * 0.25, 0);
    addCone(ctx, 0.025, 0.030, 4, 'sandstone', 0, 0.260, -0.018, 0, Math.PI * 0.25, 0);
    addBox(ctx, 0.028, 0.032, 0.012, 'windowAmber', 0, 0.118, 0.024);
    for (const [tx, tz, th] of [[-0.078, 0.052, 0.140], [0.078, 0.052, 0.140], [-0.072, -0.068, 0.178], [0.072, -0.068, 0.178]]) {
      addCyl(ctx, 0.017, 0.025, th, 4, 'adobe', tx, 0.014, tz, 0, Math.PI * 0.25, 0);
      addCone(ctx, 0.016, 0.028, 4, 'sandstone', tx, 0.014 + th, tz, 0, Math.PI * 0.25, 0);
    }
    addBox(ctx, 0.122, 0.006, 0.006, 'woodDark', 0, 0.154, 0.026);
    addTree(ctx, 'palm', 0.080, 0.014, 0.078, 1.00);
    addBox(ctx, 0.026, 0.032, 0.012, 'lanternWarm', 0, 0.016, 0.062);
  },

  // 21. Modern Architectural Skyline
  modern_skyline(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.138, 0.144, 0.014, hi ? 18 : 12, 'graniteLt', 0, 0, 0);
    addBox(ctx, 0.060, 0.240, 0.060, 'glassSky', -0.012, 0.014, -0.012);
    addBox(ctx, 0.042, 0.052, 0.042, 'titanium', -0.012, 0.254, -0.012);
    addCone(ctx, 0.007, 0.060, 6, 'titanium', -0.012, 0.306, -0.012);
    addSphere(ctx, 0.0075, 6, 4, 'beaconCyan', -0.012, 0.366, -0.012);
    addBox(ctx, 0.064, 0.017, 0.064, 'windowAmber', -0.012, 0.110, -0.012);
    addBox(ctx, 0.064, 0.017, 0.064, 'beaconCyan',  -0.012, 0.188, -0.012);
    addBox(ctx, 0.048, 0.178, 0.048, 'marbleWarm', 0.054, 0.014, 0.026);
    addBox(ctx, 0.052, 0.015, 0.052, 'windowAmber', 0.054, 0.124, 0.026);
    addCyl(ctx, 0.025, 0.028, 0.140, hi ? 12 : 8, 'steel', -0.066, 0.014, 0.034);
    addDome(ctx, 0.025, 0.9, hi ? 12 : 8, 5, 'glassSky', -0.066, 0.154, 0.034);
  },

  // 26. Classical Cultural Hall, Opera, Library & Museum (Trinity College, Odesa Opera, Monaco Museum, Teatro Colón!)
  historic_hall(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 22 : 12;

    // 1. Warm sunlit limestone civic plaza & elevated classical stone podium
    addCyl(ctx, 0.144, 0.150, 0.014, segs, 'travertineLt', 0, 0, 0);
    addBox(ctx, 0.204, 0.022, 0.136, 'travertine', 0, 0.014, -0.006);

    // Wide ceremonial 3-step marble grand staircase leading up to the classical portico
    addBox(ctx, 0.106, 0.008, 0.034, 'marbleWarm', 0, 0.014, 0.074);
    addBox(ctx, 0.096, 0.008, 0.024, 'marbleWarm', 0, 0.022, 0.068);
    addBox(ctx, 0.086, 0.006, 0.016, 'marble',     0, 0.030, 0.062);

    // 2. Symmetrical Cream-Limestone Beaux-Arts Pavilion + Balanced Flanking Gallery Wings
    addBox(ctx, 0.114, 0.086, 0.096, 'limestone',  0,      0.036, -0.010);
    addBox(ctx, 0.048, 0.074, 0.084, 'marbleWarm', -0.074, 0.036, -0.010);
    addBox(ctx, 0.048, 0.074, 0.084, 'marbleWarm',  0.074, 0.036, -0.010);

    // Crisp classical projecting stone cornices & roofline balustrades
    addBox(ctx, 0.122, 0.007, 0.104, 'travertineLt', 0,      0.120, -0.010);
    addBox(ctx, 0.204, 0.006, 0.090, 'marble',       0,      0.108, -0.010);
    // Low classical slate roofs over the flanking gallery wings
    addGableRoof(ctx, 0.050, 0.086, 0.018, 'slateRoof', -0.074, 0.114, -0.010, HALF_PI);
    addGableRoof(ctx, 0.050, 0.086, 0.018, 'slateRoof',  0.074, 0.114, -0.010, HALF_PI);

    // 3. Recessed Arched Gallery Windows with Warm Amber Night Glow across Central Hall & Wings!
    const wingXs = [-0.084, -0.064, 0.064, 0.084];
    for (const wx of wingXs) {
      // Lower & upper classical arched window bays on front & back
      addBox(ctx, 0.011, 0.020, 0.087, 'archShadow',  wx, 0.046, -0.010);
      addBox(ctx, 0.0075, 0.016, 0.089, 'windowAmber', wx, 0.048, -0.010);
      addBox(ctx, 0.011, 0.020, 0.087, 'archShadow',  wx, 0.078, -0.010);
      addBox(ctx, 0.0075, 0.016, 0.089, 'windowAmber', wx, 0.080, -0.010);
    }
    // Central grand arched foyer doorways & upper gallery windows
    for (const cx of [-0.024, 0, 0.024]) {
      addBox(ctx, 0.014, 0.028, 0.100, 'archShadow',  cx, 0.042, -0.010);
      addBox(ctx, 0.010, 0.022, 0.102, 'windowAmber', cx, 0.045, -0.010);
      if (hi) {
        addBox(ctx, 0.012, 0.020, 0.100, 'archShadow',  cx, 0.082, -0.010);
        addBox(ctx, 0.0085, 0.016, 0.102, 'windowAmber', cx, 0.084, -0.010);
      }
    }

    // 4. Classical Symmetrical Front Colonnade Portico + Carved Triangular Pediment!
    const colXs = [-0.044, -0.026, -0.009, 0.009, 0.026, 0.044];
    for (const cx of colXs) {
      addCyl(ctx, 0.0046, 0.0054, 0.076, hi ? 10 : 6, 'marble', cx, 0.036, 0.052);
    }
    addBox(ctx, 0.104, 0.010, 0.026, 'travertineLt', 0, 0.112, 0.046);
    addGableRoof(ctx, 0.106, 0.028, 0.026, 'marbleWarm', 0, 0.122, 0.046, 0);
    if (hi) {
      addBox(ctx, 0.068, 0.008, 0.004, 'travertine', 0, 0.124, 0.060);
    }

    // 5. Elegant Patinated Copper-Teal Classical Cupola Dome Crowning the Center!
    const dSegs = hi ? 18 : 12;
    addCyl(ctx, 0.038, 0.040, 0.032, dSegs, 'marbleWarm', 0, 0.126, -0.010);
    addCyl(ctx, 0.041, 0.041, 0.006, dSegs, 'travertineLt', 0, 0.156, -0.010);
    addCyl(ctx, 0.039, 0.039, 0.012, dSegs, 'windowAmber', 0, 0.136, -0.010);
    addDome(ctx, 0.039, 1.12, dSegs, hi ? 8 : 5, 'verdigris', 0, 0.160, -0.010);
    // Classical cupola lantern & gilded finial spire
    addCyl(ctx, 0.009, 0.010, 0.016, 8, 'marble', 0, 0.200, -0.010);
    addDome(ctx, 0.010, 0.90, 8, 4, 'verdigris', 0, 0.215, -0.010);
    addCyl(ctx, 0.0020, 0.0032, 0.022, 6, 'gold', 0, 0.223, -0.010);

    // 6. Classical plaza globe lamps & flanking manicured cypresses
    for (const lx of [-0.062, 0.062]) {
      addCyl(ctx, 0.0020, 0.0026, 0.026, 5, 'ironDark', lx, 0.014, 0.084);
      addSphere(ctx, 0.0060, 6, 4, 'lanternWarm', lx, 0.042, 0.084);
    }
    addTree(ctx, 'cypress', -0.106, 0.014, 0.056, 0.86);
    addTree(ctx, 'cypress',  0.106, 0.014, 0.056, 0.86);
  },

  // --- 2 BRAND-NEW v19 SPECIALIZED ARCHETYPES ---

  // 27. Ancient Stone Monoliths & Megaliths (Diquís Spheres, Yap Rai Stones, Lelu/Nan Madol Basalt Ruins,
  //     Badrulchau Monoliths, Plain of Jars, Wassu Stone Circles, Göbekli Tepe, Tiwanaku, Ġgantija!)
  //     ZERO Greek Parthenon columns, ZERO coral lagoon!
  megalith_monoliths(ctx) {
    const hi = ctx.hi;
    const segs = hi ? 24 : 14;

    // 1. Sculpted Sacred Mossy Grass Clearing & Low Weathered Stone-Flagged Ceremonial Mound
    addCyl(ctx, 0.144, 0.150, 0.014, segs, 'emerald', 0, 0, 0);
    addCyl(ctx, 0.118, 0.124, 0.006, hi ? 20 : 12, 'olive', 0, 0.012, -0.004);
    addDome(ctx, 0.094, 0.18, hi ? 14 : 8, 4, 'emerald', -0.004, 0.014, -0.018);

    // 2. Stepped Prismatic Basalt-Log Altar & Sacred Ceremonial Platform (Lelu / Nan Madol / Tiwanaku motif!)
    addBox(ctx, 0.116, 0.016, 0.072, 'basalt',    0, 0.016, -0.044);
    addBox(ctx, 0.092, 0.016, 0.056, 'granite',   0, 0.032, -0.044);
    // Stacked horizontal prismatic basalt logs forming the iconic Pacific/megalithic masonry courses
    if (hi) {
      for (const lz of [-0.068, -0.020]) {
        addBox(ctx, 0.098, 0.007, 0.010, 'basalt',   0, 0.048, lz);
        addBox(ctx, 0.092, 0.007, 0.009, 'granite',  0, 0.055, lz);
      }
    }
    // Weathered flat sacrificial/solar altar slab + glowing ceremonial dusk ember
    addBox(ctx, 0.056, 0.012, 0.034, 'graniteLt', 0, 0.048, -0.044);
    addSphere(ctx, 0.0068, 6, 4, 'lanternWarm', 0, 0.065, -0.036);

    // 3. Semicircular Arc of Weathered Carved Mossy Basalt & Granite Standing Megaliths!
    //    (Asymmetric tapering carved pillars & T-monolith honoring Badrulchau, Göbekli Tepe, Wassu, Aksum!)
    const monoliths = [
      // [x, z, w, h, d, ry, rz, mat, hasCap]
      [-0.088, -0.022, 0.024, 0.132, 0.018,  0.34,  0.04, 'basalt',    false],
      [-0.048, -0.076, 0.028, 0.178, 0.022,  0.16, -0.03, 'granite',   true],  // Tall carved T-cap / face monolith!
      [ 0.004, -0.084, 0.032, 0.214, 0.024, -0.04,  0.02, 'basalt',    true],  // Hero central standing basalt monolith!
      [ 0.054, -0.072, 0.026, 0.162, 0.020, -0.22, -0.04, 'graniteLt', false],
      [ 0.088, -0.018, 0.022, 0.118, 0.018, -0.40,  0.05, 'granite',   false]
    ];
    for (const [mx, mz, mw, mh, md, mry, mrz, mmat, hasCap] of monoliths) {
      // Tapering carved weathered stone standing pillar
      addBox(ctx, mw, mh * 0.62, md, mmat, mx, 0.016, mz, 0, mry, mrz);
      addBox(ctx, mw * 0.84, mh * 0.42, md * 0.86, mmat === 'basalt' ? 'granite' : 'graniteLt', mx, 0.016 + mh * 0.58, mz, 0, mry, mrz);
      // Carved prehistoric horizontal lintel/T-pillar cap or recessed geometric face notch
      if (hasCap) {
        addBox(ctx, mw * 1.24, 0.018, md * 1.12, 'graniteLt', mx, 0.016 + mh - 0.008, mz, 0, mry, mrz);
      }
      if (hi) {
        addBox(ctx, mw * 0.44, 0.012, md + 0.003, 'archShadow', mx, 0.016 + mh * 0.68, mz, 0, mry, mrz);
      }
      // Moss tuft hugging the weathered stone foot
      addPoly(ctx, 'icosa', 0.012, 'forestDark', mx + 0.008, 0.022, mz + 0.010, 1.25, 0.55, 1.15);
    }

    // 4. Two Iconic Polished Prehistoric Stone Spheres on Low Ceremonial Pedestals (Diquís Stone Spheres!)
    addCyl(ctx, 0.028, 0.032, 0.010, 10, 'travertine', -0.056, 0.014, 0.052);
    addSphere(ctx, 0.028, hi ? 16 : 10, hi ? 12 : 8, 'graniteLt', -0.056, 0.050, 0.052);
    addCyl(ctx, 0.019, 0.022, 0.008, 10, 'travertine', -0.096, 0.014, 0.036);
    addSphere(ctx, 0.018, hi ? 14 : 8, hi ? 10 : 6, 'granite',   -0.096, 0.038, 0.036);

    // 5. Two Iconic Carved Circular Rai Stone Money Discs with Central Holes (Yap Rai Stones!)
    //    Upright thick travertine-aragonite stone wheels leaning subtly along the right ceremonial path!
    addTorus(ctx, 0.028, 0.0125, hi ? 8 : 5, hi ? 18 : 10, 'travertineLt', 0.052, 0.052, 0.048, 0.14, -0.36, 0);
    addBox(ctx, 0.026, 0.010, 0.022, 'granite', 0.052, 0.014, 0.048, 0, -0.36, 0);
    addTorus(ctx, 0.019, 0.0085, hi ? 7 : 5, hi ? 14 : 8,  'marbleWarm',   0.090, 0.038, 0.032, 0.18, -0.58, 0);
    addBox(ctx, 0.018, 0.008, 0.018, 'granite', 0.090, 0.014, 0.032, 0, -0.58, 0);

    // 6. Carved Monolithic Sandstone Jar / Ritual Vessel on Center-Front Path (Plain of Jars!)
    addCyl(ctx, 0.016, 0.014, 0.032, hi ? 10 : 7, 'sandstone', -0.004, 0.016, 0.068);
    addTorus(ctx, 0.014, 0.0038, 5, hi ? 12 : 8, 'travertine', -0.004, 0.048, 0.068, HALF_PI, 0, 0);

    // 7. Lush Native Ferns, Mossy Boulders & Sacred Clearing Foliage
    const ferns = [
      [-0.112, 0.024, -0.006, 0.018, 'forestDark'],
      [-0.078, 0.022,  0.082, 0.015, 'emeraldLt'],
      [ 0.026, 0.020,  0.092, 0.014, 'emerald'],
      [ 0.106, 0.024,  0.056, 0.016, 'forestDark'],
      [ 0.104, 0.024, -0.054, 0.017, 'emerald'],
      [-0.088, 0.024, -0.072, 0.016, 'emeraldLt']
    ];
    for (const [fx, fy, fz, fr, fm] of ferns) {
      addPoly(ctx, 'icosa', fr, fm, fx, fy, fz, 1.35, 0.62, 1.25);
    }
    if (hi) {
      addTree(ctx, 'tropical', -0.108, 0.014, -0.052, 0.72);
      addTree(ctx, 'tropical',  0.106, 0.014, -0.062, 0.68);
    }
  },

  // 28. Biome-Aware Traditional Wooden Wharf, Arctic Cabin & Ceremonial Island Village
  //     - 'nordic_wharf':   Colorful steep-gabled Nordic/Hanseatic wooden houses along a timber harbor quay (Bryggen, L'Anse aux Meadows, Rauma, Nyhavn!)
  //     - 'arctic_cabin':   Snow-mantled Lapland timber log cabins, glowing amber windows, snowy spruces & Arctic Circle signpost — ZERO ocean fjord! (Rovaniemi!)
  //     - 'island_village': Handcrafted tropical thatched ceremonial pavilion/carbet + tall lashed bamboo/timber Nagol tower in lush island greenery! (Pentecost, Kalinago, Maneapa!)
  timber_village(ctx, { biome, country, landmark } = {}) {
    const hi = ctx.hi;
    const variant = getTimberVillageVariant({ biome, country, landmark });
    const segs = hi ? 22 : 12;

    if (variant === 'arctic_cabin') {
      // ZERO ocean fjord! Pure snow-mantled inland Lapland boreal timber cabin village!
      addCyl(ctx, 0.144, 0.150, 0.014, segs, 'snow', 0, 0, 0);
      // Soft rolling winter snowdrifts & frosted tundra hillock
      addDome(ctx, 0.084, 0.36, hi ? 14 : 8, 5, 'snow',    -0.056, 0.012, -0.048);
      addDome(ctx, 0.076, 0.32, hi ? 14 : 8, 5, 'iceBlue',  0.062, 0.012, -0.054);
      addDome(ctx, 0.054, 0.22, hi ? 12 : 7, 4, 'snow',     0.074, 0.012,  0.044);

      // 1. Hero Cozy Lapland Timber Log Lodge Cabin (center-left) with thick snow-blanketed gable roof!
      const c1x = -0.024;
      const c1z =  0.008;
      const c1y =  0.016;
      addBox(ctx, 0.092, 0.056, 0.072, 'woodWarm', c1x, c1y, c1z, 0, 0.12, 0);
      // Horizontal dark log trim bands & rustic stone foundation
      addBox(ctx, 0.096, 0.010, 0.076, 'granite',  c1x, c1y, c1z, 0, 0.12, 0);
      if (hi) {
        addBox(ctx, 0.098, 0.005, 0.078, 'woodDark', c1x, c1y + 0.024, c1z, 0, 0.12, 0);
        addBox(ctx, 0.098, 0.005, 0.078, 'woodDark', c1x, c1y + 0.044, c1z, 0, 0.12, 0);
      }
      // Warm glowing amber cabin windows & welcoming hearth doorway
      addBox(ctx, 0.022, 0.022, 0.076, 'windowAmber', c1x - 0.022, c1y + 0.022, c1z, 0, 0.12, 0);
      addBox(ctx, 0.022, 0.022, 0.076, 'windowAmber', c1x + 0.022, c1y + 0.022, c1z, 0, 0.12, 0);
      addBox(ctx, 0.096, 0.018, 0.024, 'windowAmber', c1x,         c1y + 0.024, c1z, 0, 0.12, 0);
      // Dark wood eaves + thick snowy pitched Lapland roof!
      addGableRoof(ctx, 0.104, 0.084, 0.044, 'woodDark', c1x, c1y + 0.054, c1z, 0.12);
      addGableRoof(ctx, 0.106, 0.086, 0.046, 'snow',     c1x, c1y + 0.058, c1z, 0.12);
      // Cozy stone chimney + curling hearth woodsmoke puffs!
      addBox(ctx, 0.015, 0.036, 0.015, 'granite', c1x - 0.020, c1y + 0.082, c1z - 0.014);
      addPoly(ctx, 'dodeca', 0.011, 'marbleWarm', c1x - 0.018, c1y + 0.130, c1z - 0.016, 1.15, 0.85, 1.10);
      addPoly(ctx, 'icosa',  0.014, 'snow',       c1x - 0.008, c1y + 0.148, c1z - 0.022, 1.30, 0.80, 1.15);

      // 2. Companion Smaller Timber Sauna / Reindeer Herder Cabin (right-back)
      const c2x =  0.068;
      const c2z = -0.024;
      addBox(ctx, 0.058, 0.042, 0.050, 'woodDark',    c2x, 0.016, c2z, 0, -0.28, 0);
      addBox(ctx, 0.028, 0.016, 0.054, 'windowAmber', c2x, 0.028, c2z, 0, -0.28, 0);
      addGableRoof(ctx, 0.066, 0.060, 0.032, 'snow',  c2x, 0.058, c2z, -0.28);

      // 3. Iconic Wooden ARCTIC CIRCLE Signpost & Warm Lantern Beside Snowy Path (front-right)!
      const sx = 0.044;
      const sz = 0.072;
      addCyl(ctx, 0.0042, 0.0052, 0.088, 6, 'woodDark', sx, 0.014, sz);
      addBox(ctx, 0.042, 0.010, 0.005, 'whitewash', sx + 0.012, 0.076, sz, 0,  0.24, 0);
      addBox(ctx, 0.038, 0.010, 0.005, 'ochrePlaza', sx - 0.010, 0.062, sz, 0, -0.32, 0);
      addSphere(ctx, 0.0072, 6, 4, 'torchGold', sx, 0.106, sz);
      // Warm glowing porch lantern beside main cabin door
      addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', c1x + 0.008, c1y + 0.036, c1z + 0.044);

      // 4. Five Snow-Laden Boreal Lapland Spruces Framing the Cozy Clearing!
      addTree(ctx, 'snowPine', -0.096, 0.016, -0.042, 1.38);
      addTree(ctx, 'snowPine', -0.086, 0.014,  0.066, 1.12);
      addTree(ctx, 'snowPine',  0.004, 0.018, -0.088, 1.48);
      addTree(ctx, 'snowPine',  0.098, 0.014,  0.038, 1.18);
      addTree(ctx, 'snowPine', -0.044, 0.016, -0.082, 1.24);
      if (hi) {
        // Tiny wooden Arctic sledge & timber fence rails
        addBox(ctx, 0.032, 0.006, 0.014, 'crimson', -0.046, 0.018, 0.084, 0, 0.30, 0);
        addBox(ctx, 0.038, 0.003, 0.003, 'woodWarm', -0.046, 0.015, 0.078, 0, 0.30, 0);
        addBox(ctx, 0.038, 0.003, 0.003, 'woodWarm', -0.046, 0.015, 0.090, 0, 0.30, 0);
      }
      return;
    }

    if (variant === 'island_village') {
      // Handcrafted tropical ceremonial pavilion (carbet / maneapa) + soaring lashed bamboo/timber Nagol tower!
      // ZERO coral-only lagoon, ZERO generic forest canopy!
      addCyl(ctx, 0.144, 0.150, 0.014, segs, 'emerald', 0, 0, 0);
      // Packed warm earthy ceremonial dance plaza in the emerald village clearing
      addCyl(ctx, 0.106, 0.112, 0.005, hi ? 20 : 12, 'sandstone', 0, 0.012, 0.006);
      addDome(ctx, 0.074, 0.36, hi ? 12 : 8, 4, 'emeraldLt',  -0.068, 0.012, -0.056);
      addDome(ctx, 0.068, 0.34, hi ? 12 : 8, 4, 'forestDark',  0.072, 0.012, -0.052);

      // 1. Handcrafted Tropical Wooden Ceremonial Pavilion / Thatched Carbet & Maneapa Meeting House (left-center)
      const hx = -0.046;
      const hz =  0.006;
      // Elevated carved timber platform & open hardwood post colonnade
      addBox(ctx, 0.096, 0.012, 0.074, 'woodDark', hx, 0.016, hz, 0, 0.14, 0);
      for (const [px, pz] of [[-0.040, -0.028], [0, -0.028], [0.040, -0.028], [-0.040, 0.028], [0, 0.028], [0.040, 0.028]]) {
        addCyl(ctx, 0.0038, 0.0046, 0.044, 6, 'woodWarm', hx + px, 0.026, hz + pz);
      }
      // Warm glowing ceremonial hearth & woven interior bamboo screen
      addBox(ctx, 0.058, 0.032, 0.042, 'adobe',       hx, 0.028, hz - 0.004, 0, 0.14, 0);
      addBox(ctx, 0.034, 0.022, 0.046, 'windowAmber', hx, 0.032, hz - 0.004, 0, 0.14, 0);
      // Sweeping steep woven palm-thatch gabled ceremonial roof + carved ridge crest poles!
      addGableRoof(ctx, 0.112, 0.094, 0.062, 'savannaGrass', hx, 0.066, hz, 0.14);
      addBox(ctx, 0.122, 0.007, 0.008, 'woodDark', hx, 0.126, hz, 0, 0.14, 0);

      // 2. Soaring Hand-Lashed Timber & Bamboo Ceremonial Nagol Land-Diving Tower (right-center, topY ~ 0.242!)
      const tx = 0.058;
      const tz = 0.004;
      const towerH = 0.214;
      const bOff = 0.026;
      const tOff = 0.014;
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      // 4 tapering lashed timber corner posts climbing skyward
      for (const [sx, sz] of corners) {
        addStrut(
          ctx,
          [tx + sx * bOff, 0.016, tz + sz * bOff],
          [tx + sx * tOff, 0.016 + towerH, tz + sz * tOff],
          0.0056, 0.0056, 'woodWarm'
        );
      }
      // 5 tiered lashed horizontal scaffold platforms + diagonal X-lashing struts + projecting diving boards!
      const levels = [0.056, 0.098, 0.140, 0.180, 0.214];
      for (let li = 0; li < levels.length; li++) {
        const ly = 0.016 + levels[li];
        const frac = levels[li] / towerH;
        const w = (bOff + (tOff - bOff) * frac) * 2.15;
        addBox(ctx, w, 0.0055, w, 'woodDark', tx, ly, tz);
        // Projecting cantilevered wooden diving platforms stepping out toward the front clearing!
        if (li >= 1 && li <= 3) {
          addBox(ctx, 0.012, 0.0045, 0.032, 'savannaGrass', tx, ly + 0.002, tz + w * 0.5 + 0.010);
        }
        // Diagonal timber cross-bracing between tiers
        if (hi && li > 0) {
          const prevY = 0.016 + levels[li - 1];
          const prevW = (bOff + (tOff - bOff) * (levels[li - 1] / towerH));
          const curW  = (bOff + (tOff - bOff) * frac);
          addStrut(ctx, [tx - prevW, prevY, tz + prevW], [tx + curW, ly, tz + curW], 0.0030, 0.0030, 'woodDark');
          addStrut(ctx, [tx + prevW, prevY, tz - prevW], [tx - curW, ly, tz - curW], 0.0030, 0.0030, 'woodDark');
        }
      }
      // Lush leafy ceremonial crest & warm torch crowning the Nagol tower
      addPoly(ctx, 'icosa', 0.016, 'emeraldLt', tx, 0.016 + towerH + 0.012, tz, 1.30, 0.72, 1.30);
      addSphere(ctx, 0.0062, 6, 4, 'lanternWarm', tx, 0.016 + levels[2] + 0.012, tz + 0.034);

      // 3. Carved Wooden Ceremonial Drum / Totem Post + Glowing Ceremonial Firepit in Plaza Foreground!
      addCyl(ctx, 0.007, 0.009, 0.056, 7, 'woodDark', -0.002, 0.016, 0.068);
      addBox(ctx, 0.010, 0.012, 0.010, 'terracotta', -0.002, 0.066, 0.068);
      addCyl(ctx, 0.015, 0.018, 0.005, 8, 'basalt', 0.016, 0.016, 0.062);
      addSphere(ctx, 0.0075, 6, 4, 'torchGold', 0.016, 0.025, 0.062);

      // 4. Lush Native Tropical Island Palms, Broadleaf Trees & Hibiscus Blooms
      addTree(ctx, 'palm',     -0.104, 0.014, -0.036, 1.35);
      addTree(ctx, 'tropical', -0.072, 0.014, -0.088, 1.15);
      addTree(ctx, 'palm',      0.102, 0.014, -0.048, 1.28);
      addTree(ctx, 'tropical',  0.094, 0.014,  0.056, 1.05);
      addTree(ctx, 'palm',     -0.084, 0.014,  0.068, 1.12);
      if (hi) {
        addPoly(ctx, 'icosa', 0.010, 'coralPink', -0.044, 0.024, 0.078, 1.2, 0.7, 1.2);
        addPoly(ctx, 'icosa', 0.009, 'coralPink',  0.072, 0.024, 0.078, 1.2, 0.7, 1.2);
      }
      return;
    }

    // Default 'nordic_wharf': Charming Row of Colorful Steep-Gabled Nordic/Hanseatic Wooden Houses + Timber Harbor Quay!
    // 1. Deep Nordic fjord/harbor water base + planked timber wharf deck supported on dark harbor pilings
    addCyl(ctx, 0.144, 0.150, 0.012, segs, 'oceanDeep', 0, 0, 0);
    addTorus(ctx, 0.124, 0.0028, 4, hi ? 20 : 12, 'waterFoam', 0, 0.013, 0.028, HALF_PI, 0, 0.18, Math.PI * 0.72);
    // Stone & emerald hillside bank behind the harbor row
    addBox(ctx, 0.232, 0.022, 0.128, 'granite',  0, 0.010, -0.032);
    // Sturdy planked wooden harbor wharf/quay overhanging the front water (+Z)!
    addBox(ctx, 0.236, 0.010, 0.058, 'woodWarm', 0, 0.022,  0.044);
    addBox(ctx, 0.238, 0.005, 0.008, 'woodDark', 0, 0.029,  0.070);
    for (const px of [-0.102, -0.052, 0, 0.052, 0.102]) {
      addCyl(ctx, 0.0042, 0.0046, 0.016, 6, 'woodDark', px, 0.010, 0.068);
    }

    // 2. Iconic Tightly-Packed Row of 4 Colorful Steep-Gabled Nordic/Hanseatic Wooden Houses (Bryggen / Rauma / Nyhavn!)
    const houses = [
      // [x, w, h, d, wallMat, roofMat, gableH, trimMat]
      [-0.086, 0.048, 0.084, 0.092, 'ochrePlaza',  'terracottaDk', 0.048, 'whitewash'],
      [-0.030, 0.052, 0.102, 0.096, 'crimson',     'slateRoof',    0.056, 'marbleWarm'],
      [ 0.028, 0.050, 0.090, 0.094, 'marbleWarm',  'terracotta',   0.050, 'woodDark'],
      [ 0.084, 0.048, 0.080, 0.090, 'pastelBlue',  'slateRoof',    0.046, 'whitewash']
    ];
    for (const [hx, hw, hh, hd, wallMat, roofMat, gH, trimMat] of houses) {
      const yBase = 0.032;
      const hz = -0.024;
      // Timber clapboard merchant warehouse body
      addBox(ctx, hw, hh, hd, wallMat, hx, yBase, hz);
      // Crisp Nordic painted trim stringcourse & white gable-bargeboard accent
      addBox(ctx, hw + 0.002, 0.0045, hd + 0.003, trimMat, hx, yBase + hh * 0.48, hz);
      // Steep pitched Hanseatic gable roof facing the harbor (ridge running along Z -> ry = HALF_PI!)
      addGableRoof(ctx, hd + 0.006, hw + 0.006, gH, roofMat, hx, yBase + hh, hz, HALF_PI);
      // Warm glowing amber multi-story timber windows facing the waterfront quay!
      for (const wy of [0.22, 0.62]) {
        addBox(ctx, hw * 0.24, 0.015, 0.005, 'archShadow',  hx - hw * 0.20, yBase + hh * wy, hz + hd * 0.5 + 0.001);
        addBox(ctx, hw * 0.18, 0.011, 0.006, 'windowAmber', hx - hw * 0.20, yBase + hh * wy + 0.002, hz + hd * 0.5 + 0.0015);
        addBox(ctx, hw * 0.24, 0.015, 0.005, 'archShadow',  hx + hw * 0.20, yBase + hh * wy, hz + hd * 0.5 + 0.001);
        addBox(ctx, hw * 0.18, 0.011, 0.006, 'windowAmber', hx + hw * 0.20, yBase + hh * wy + 0.002, hz + hd * 0.5 + 0.0015);
      }
      // Classic Hanseatic loft attic window & wooden pulley crane beam poking out of gable peak!
      addBox(ctx, hw * 0.22, 0.014, 0.006, 'windowAmber', hx, yBase + hh + gH * 0.26, hz + hd * 0.5 + 0.002);
      if (hi) {
        addBox(ctx, 0.004, 0.004, 0.018, 'woodDark', hx, yBase + hh + gH * 0.72, hz + hd * 0.5 + 0.009);
      }
    }

    // 3. Moored Miniature Nordic Wooden Harbor Boat, Wharf Crates & Warm Streetlamp!
    addBox(ctx, 0.048, 0.010, 0.018, 'woodDark',  0.036, 0.012, 0.094, 0, -0.18, 0);
    addBox(ctx, 0.034, 0.005, 0.013, 'woodWarm',  0.036, 0.020, 0.094, 0, -0.18, 0);
    addCyl(ctx, 0.0018, 0.0022, 0.042, 5, 'woodWarm', 0.038, 0.020, 0.094);
    // Warm harbor quay lantern post & merchant cargo barrels
    addCyl(ctx, 0.0022, 0.0028, 0.034, 5, 'ironDark', -0.056, 0.032, 0.058);
    addSphere(ctx, 0.0065, 6, 4, 'lanternWarm', -0.056, 0.068, 0.058);
    addCyl(ctx, 0.007, 0.007, 0.014, 7, 'woodDark', -0.082, 0.032, 0.052);
    addCyl(ctx, 0.007, 0.007, 0.014, 7, 'woodWarm', -0.094, 0.032, 0.046);

    // Boreal hillside pines tucked cleanly behind the wooden gable rooflines
    addTree(ctx, 'pine', -0.096, 0.030, -0.088, 0.92);
    addTree(ctx, 'pine',  0.088, 0.030, -0.088, 0.88);
  }
};
