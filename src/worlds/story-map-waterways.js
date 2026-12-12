// Hand-Inked Mizieliński Watercolor Waterways (Signature Rivers & Freshwater Lakes)
// Painted inside each nation's clipped land polygon before terrain motifs & labels
// so iconic rivers (Tigris & Euphrates, Mekong, Nile, Amazon, Mississippi, Ganges, Danube,
// Yangtze, Rhine, Volga) and lakes (Tonlé Sap, Baikal, Balaton, Titicaca, Victoria) are visibly drawn!

const SIGNATURE_WATERWAYS = {
  IQ: {
    rivers: [
      [[37.05, 42.38], [36.34, 43.13], [35.47, 43.25], [34.20, 43.87], [33.31, 44.37], [32.51, 45.82], [31.01, 47.44], [30.51, 47.78], [29.95, 48.46]], // Tigris
      [[34.37, 40.98], [34.14, 42.38], [33.43, 43.30], [32.47, 44.42], [31.99, 44.92], [31.05, 46.25], [31.01, 47.44]] // Euphrates
    ]
  },
  KH: {
    rivers: [[[13.93, 105.95], [13.52, 105.97], [12.60, 106.02], [12.00, 105.46], [11.56, 104.93], [10.95, 105.12]]], // Mekong
    lakes: [{ lat: 12.88, lon: 104.08, rx: 0.44, ry: 0.22, rot: 36 }] // Tonlé Sap Lake
  },
  EG: {
    rivers: [[[22.05, 31.35], [24.09, 32.90], [25.69, 32.64], [27.18, 31.18], [29.07, 31.10], [30.04, 31.24], [31.42, 31.81]]] // Nile
  },
  US: {
    rivers: [
      [[47.24, -95.21], [44.98, -93.26], [41.51, -90.58], [38.63, -90.18], [35.15, -90.05], [32.35, -90.88], [29.95, -90.07], [29.15, -89.25]], // Mississippi
      [[45.93, -111.50], [47.50, -104.00], [44.37, -100.35], [41.26, -95.93], [38.82, -90.12]] // Missouri
    ]
  },
  BR: {
    rivers: [
      [[-4.23, -69.94], [-3.46, -64.72], [-3.12, -60.02], [-2.44, -54.71], [-1.45, -51.50], [0.05, -49.20]], // Amazon
      [[-14.50, -56.00], [-11.50, -53.00], [-7.50, -52.50], [-2.60, -51.90]] // Xingu / Tapajós
    ]
  },
  IN: {
    rivers: [
      [[30.10, 78.30], [27.50, 79.60], [25.43, 81.85], [25.32, 83.01], [25.61, 85.14], [24.80, 87.90], [22.57, 88.36]], // Ganges
      [[27.95, 95.30], [26.75, 93.80], [26.18, 91.74], [25.80, 89.95]] // Brahmaputra
    ]
  },
  CN: {
    rivers: [
      [[33.50, 95.00], [29.50, 99.00], [28.76, 104.64], [29.56, 106.55], [30.69, 111.29], [30.59, 114.30], [32.06, 118.80], [31.35, 121.65]], // Yangtze
      [[35.50, 102.50], [36.06, 103.83], [37.50, 105.20], [38.48, 106.28], [39.67, 106.82], [40.75, 107.40], [40.60, 109.80], [40.20, 111.30], [37.50, 110.60], [34.62, 110.30], [34.75, 113.65], [36.68, 117.00], [37.75, 119.15]] // Yellow River (full western & eastern Ordos Loop)
    ]
  },
  VN: {
    rivers: [
      [[22.50, 103.95], [21.30, 105.40], [21.03, 105.85], [20.30, 106.55]], // Red River
      [[10.90, 105.12], [10.35, 105.60], [9.95, 106.45]] // Mekong Delta
    ]
  },
  FR: {
    rivers: [
      [[47.49, 4.72], [48.30, 3.30], [48.86, 2.35], [49.44, 1.09], [49.49, 0.11]], // Seine
      [[44.84, 4.22], [46.99, 3.16], [47.90, 1.90], [47.39, 0.69], [47.22, -1.55], [47.27, -2.18]] // Loire
    ]
  },
  DE: {
    rivers: [
      [[47.56, 7.59], [49.01, 8.33], [50.00, 8.27], [50.94, 6.96], [51.84, 6.12]], // Rhine
      [[48.00, 8.50], [48.40, 9.99], [49.02, 12.10], [48.57, 13.46]] // Danube
    ]
  },
  RU: {
    rivers: [[[57.25, 32.47], [56.86, 35.92], [56.33, 44.00], [55.79, 49.12], [53.20, 50.10], [48.71, 44.51], [46.35, 48.04]]], // Volga
    lakes: [{ lat: 53.50, lon: 108.00, rx: 0.65, ry: 2.35, rot: 26 }] // Lake Baikal
  },
  PL: {
    rivers: [[[49.65, 18.90], [50.06, 19.94], [51.20, 21.85], [52.23, 21.01], [53.01, 18.60], [54.35, 18.95]]] // Vistula
  },
  HU: {
    rivers: [[[47.80, 17.65], [47.80, 18.75], [47.50, 19.05], [46.18, 18.95]]], // Danube
    lakes: [{ lat: 46.85, lon: 17.75, rx: 0.42, ry: 0.09, rot: -22 }] // Lake Balaton
  },
  AT: {
    rivers: [[[48.57, 13.46], [48.31, 14.29], [48.36, 15.60], [48.21, 16.37], [48.14, 17.02]]] // Danube
  },
  AR: {
    rivers: [[[-25.60, -54.60], [-27.47, -58.83], [-31.73, -60.52], [-32.95, -60.64], [-34.60, -58.38]]] // Paraná
  },
  CO: {
    rivers: [[[1.95, -76.50], [4.30, -74.80], [7.06, -73.85], [9.24, -74.43], [11.00, -74.80]]] // Magdalena
  },
  ET: {
    rivers: [[[11.60, 37.38], [10.40, 38.20], [10.10, 36.20], [11.20, 35.00]]], // Blue Nile
    lakes: [{ lat: 12.00, lon: 37.32, rx: 0.34, ry: 0.36, rot: 0 }] // Lake Tana
  },
  NG: {
    rivers: [
      [[11.65, 3.60], [9.90, 4.60], [7.80, 6.74], [6.15, 6.77], [4.80, 6.20]], // Niger
      [[9.20, 12.48], [7.73, 8.53], [7.80, 6.74]] // Benue
    ]
  },
  CD: {
    rivers: [[[-9.00, 26.50], [-2.50, 25.90], [0.51, 25.20], [2.15, 21.50], [0.05, 18.26], [-4.32, 15.31], [-5.90, 12.60]]] // Congo
  },
  ZM: {
    rivers: [[[-11.37, 24.31], [-14.00, 23.20], [-16.50, 23.50], [-17.92, 25.86], [-16.52, 28.76], [-15.62, 30.42]]] // Zambezi
  },
  PE: {
    rivers: [[[-9.50, -74.90], [-6.00, -75.00], [-4.45, -73.45], [-3.75, -73.25], [-4.15, -70.00]]], // Ucayali / Amazon
    lakes: [{ lat: -15.84, lon: -69.50, rx: 0.42, ry: 0.62, rot: -32 }] // Lake Titicaca
  },
  CA: {
    rivers: [[[44.23, -76.48], [45.50, -73.57], [46.81, -71.21], [48.85, -67.50]]] // St. Lawrence
  },
  AU: {
    rivers: [[[-36.20, 148.10], [-36.10, 144.75], [-34.18, 142.16], [-34.18, 139.98], [-35.55, 138.88]]] // Murray
  },
  FI: {
    lakes: [{ lat: 61.50, lon: 28.30, rx: 0.72, ry: 0.56, rot: 22 }] // Lake Saimaa
  },
  CH: {
    lakes: [
      { lat: 46.44, lon: 6.55, rx: 0.32, ry: 0.08, rot: -10 }, // Lake Geneva
      { lat: 47.62, lon: 9.38, rx: 0.25, ry: 0.08, rot: 25 } // Lake Constance
    ]
  },
  GH: {
    lakes: [{ lat: 7.45, lon: -0.05, rx: 0.36, ry: 1.05, rot: -18 }] // Lake Volta
  },
  KE: {
    lakes: [{ lat: -0.40, lon: 34.30, rx: 0.42, ry: 0.52, rot: 12 }] // Lake Victoria (Kenyan gulf)
  },
  TZ: {
    lakes: [
      { lat: -1.80, lon: 32.90, rx: 0.90, ry: 0.80, rot: 0 }, // Lake Victoria
      { lat: -6.10, lon: 29.75, rx: 0.28, ry: 1.55, rot: -14 } // Lake Tanganyika
    ]
  },
  UG: {
    lakes: [{ lat: -0.30, lon: 32.80, rx: 0.75, ry: 0.58, rot: 10 }] // Lake Victoria
  },
  BW: {
    lakes: [{ lat: -19.25, lon: 22.80, rx: 0.68, ry: 0.46, rot: 24 }] // Okavango Delta
  },
  NL: {
    rivers: [[[51.84, 6.12], [51.88, 5.40], [51.92, 4.48], [51.98, 4.10]]] // Rhine-Meuse
  }
};

export function drawWaterways(ctx, iso2, projection) {
  const code = String(iso2 || '').toUpperCase();
  const spec = SIGNATURE_WATERWAYS[code];
  if (!spec || !projection) return;

  ctx.save();
  // Soft turquoise-teal watercolor river ribbons (Mizieliński hand-inked style)
  if (Array.isArray(spec.rivers)) {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const pts of spec.rivers) {
      if (!Array.isArray(pts) || pts.length < 2) continue;
      const screen = pts.map(([lat, lon]) => projection.projectLatLonRaw(lat, lon));
      const trace = () => {
        ctx.beginPath();
        ctx.moveTo(screen[0].x, screen[0].y);
        for (let i = 1; i < screen.length - 1; i++) {
          const mx = (screen[i].x + screen[i + 1].x) * 0.5;
          const my = (screen[i].y + screen[i + 1].y) * 0.5;
          ctx.quadraticCurveTo(screen[i].x, screen[i].y, mx, my);
        }
        const last = screen[screen.length - 1];
        ctx.lineTo(last.x, last.y);
      };
      // Subtle cream-water bank halo + warm slate-teal river stream
      trace();
      ctx.strokeStyle = 'rgba(250, 245, 232, 0.42)';
      ctx.lineWidth = 4.6;
      ctx.stroke();

      trace();
      ctx.strokeStyle = 'rgba(92, 152, 168, 0.58)';
      ctx.lineWidth = 2.3;
      ctx.stroke();
    }
  }

  // Soft watercolor freshwater lakes with subtle sepia shoreline ink
  if (Array.isArray(spec.lakes)) {
    for (const lk of spec.lakes) {
      const c = projection.projectLatLonRaw(lk.lat, lk.lon);
      const eX = projection.projectLatLonRaw(lk.lat, lk.lon + lk.rx);
      const eY = projection.projectLatLonRaw(lk.lat + lk.ry, lk.lon);
      const rxPx = Math.max(7, Math.min(46, Math.hypot(eX.x - c.x, eX.y - c.y)));
      const ryPx = Math.max(5, Math.min(46, Math.hypot(eY.x - c.x, eY.y - c.y)));
      ctx.save();
      ctx.translate(c.x, c.y);
      if (lk.rot) ctx.rotate((lk.rot * Math.PI) / 180);
      ctx.fillStyle = 'rgba(130, 186, 198, 0.66)';
      ctx.strokeStyle = 'rgba(78, 56, 41, 0.36)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(0, 0, rxPx, ryPx, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }
  ctx.restore();
}
