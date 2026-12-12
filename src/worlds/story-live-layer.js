// Lightweight Transparent Live-Overlay Renderer & Field Card Builder for Story-Map Stage.
// Draws ONLY moving clouds, soaring birds, ambient particles, route craft & click bursts
// on a dedicated transparent overlay canvas (< 0.4ms/frame — ZERO static plate copy!).

import { INK_PRIMARY, VIGNETTE_CATEGORIES, ATMOSPHERE_PARTICLES } from './art-bible.js';
import { voyageIcon } from '../voyage/voyage-icons.js';
import { renderVignetteSvg } from './art-library.js';

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function seededRand(seed) {
  let s = (seed >>> 0) || 1234567;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function hashCode(str) {
  let h = 2166136261;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createAmbientEntities(country, worldPack) {
  const ambientParticles = [];
  const clouds = [];
  const birds = [];
  const atmo = worldPack?.atmosphere || {};
  const cfg = ATMOSPHERE_PARTICLES[atmo.particle] || ATMOSPHERE_PARTICLES.sparkles;
  const rand = seededRand(hashCode((country?.iso2 || 'XX') + '_live'));

  for (let i = 0; i < cfg.count; i++) {
    ambientParticles.push({
      x: rand(), y: rand(), size: 3 + rand() * 4.5,
      phase: rand() * Math.PI * 2, speedMul: 0.7 + rand() * 0.65,
      color: cfg.colors[i % cfg.colors.length], shape: cfg.shape
    });
  }
  const cloudCount = atmo.clouds ?? 3;
  for (let c = 0; c < cloudCount; c++) {
    clouds.push({
      x: rand(), y: 0.16 + (c / Math.max(1, cloudCount)) * 0.60,
      scale: 0.70 + rand() * 0.42, speed: 0.008 + rand() * 0.006
    });
  }
  for (let b = 0; b < 4; b++) {
    birds.push({
      x: rand(), y: 0.18 + rand() * 0.56,
      speed: 0.024 + rand() * 0.015, flapPhase: rand() * Math.PI * 2, scale: 0.75 + rand() * 0.35
    });
  }
  return { ambientParticles, clouds, birds };
}

export function spawnClickBurstParticles(burstParticles, x, y, interaction) {
  const colors = interaction === 'confetti'
    ? ['#DE5D4E', '#EBB94B', '#4CA69E', '#E58FA2', '#5A84B5']
    : interaction === 'petals'
      ? ['#F5B5C5', '#FCE0E8', '#98C47E', '#DFAB4F']
      : interaction === 'steam'
        ? ['#FFFDF8', '#F2E7D2', '#E5D3B3']
        : ['#EBB94B', '#FAF3DC', '#DE6E52', '#52B2A8'];
  const count = interaction === 'steam' ? 7 : interaction === 'music' ? 6 : 12;
  for (let i = 0; i < count; i++) {
    const a = interaction === 'steam' || interaction === 'music'
      ? -Math.PI * 0.5 + (Math.random() - 0.5) * 0.85
      : (i / count) * Math.PI * 2 + Math.random() * 0.3;
    const spd = interaction === 'steam' ? 24 + Math.random() * 20 : 38 + Math.random() * 48;
    burstParticles.push({
      x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - (interaction === 'confetti' ? 24 : 8),
      age: 0, dur: interaction === 'steam' ? 1.25 : 0.95,
      size: interaction === 'music' ? 14 : 4 + Math.random() * 4,
      color: colors[i % colors.length], kind: interaction,
      symbol: interaction === 'music' ? (i % 2 === 0 ? '♪' : '♫') : (interaction === 'hop' ? '✦' : '')
    });
  }
}

export function drawLiveOverlayFrame(ctx, {
  canvasW,
  canvasH,
  width,
  height,
  dpr,
  dt,
  elapsed,
  reduced,
  worldPack,
  resolvedRoutes,
  geoLabels = [],
  clouds,
  birds,
  ambientParticles,
  ambientLand,
  burstParticles,
  routeBoostUntil
}) {
  if (!ctx || !width || !height) return;

  const stepDt = reduced ? 0 : dt;
  const atmo = worldPack?.atmosphere || {};
  const cfg = ATMOSPHERE_PARTICLES[atmo.particle] || ATMOSPHERE_PARTICLES.sparkles;

  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvasW, canvasH);
  ctx.scale(dpr, dpr);

  // Fade the whole puff as it approaches ink, rather than cutting a
  // rectangular hole in it. Both layers use CSS pixels at this point.
  function clearance(x, y, radius) {
    let alpha = 1;
    for (const {rect} of geoLabels) {
      const gap = Math.max(rect.left - x, x - rect.right, rect.top - y, y - rect.bottom);
      alpha = Math.min(alpha, Math.max(0, (gap - radius) / 12));
    }
    return alpha;
  }

  const boost = performance.now() < routeBoostUntil ? 2.6 : 1.0;
  for (const route of (resolvedRoutes || [])) {
    const screenPts = route.screenPts || [];
    if (screenPts.length < 2) continue;
    ctx.save();
    ctx.strokeStyle = route.mode === 'sea' ? 'rgba(62, 120, 134, 0.34)' : 'rgba(110, 74, 48, 0.32)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.moveTo(screenPts[0][0], screenPts[0][1]);
    for (let i = 1; i < screenPts.length; i++) ctx.lineTo(screenPts[i][0], screenPts[i][1]);
    ctx.stroke();
    ctx.setLineDash([]);

    const rawT = reduced ? 0.5 : (elapsed * (route.speed || 0.08) * boost) % 2;
    const u = rawT <= 1 ? rawT : 2 - rawT;
    const segF = u * (screenPts.length - 1);
    const segIdx = Math.min(screenPts.length - 2, Math.floor(segF));
    const localT = segF - segIdx;
    const p0 = screenPts[segIdx], p1 = screenPts[segIdx + 1];
    const cx = p0[0] + (p1[0] - p0[0]) * localT;
    const cy = p0[1] + (p1[1] - p0[1]) * localT;
    const angle = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) + (rawT > 1 ? Math.PI : 0);
    ctx.translate(cx, cy);
    if (route.mode === 'sea') {
      const dir = Math.cos(angle) < 0 ? -1 : 1;
      ctx.scale(dir, 1);
      // Crisp miniature storybook sailboat (warm hull + upright billowing sail)
      ctx.fillStyle = '#A0653B';
      ctx.strokeStyle = INK_PRIMARY;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-7.5, 1.5);
      ctx.lineTo(7.5, 1.5);
      ctx.lineTo(5, 5.2);
      ctx.lineTo(-5.5, 5.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FAF6EE';
      ctx.beginPath();
      ctx.moveTo(0, 1.2);
      ctx.lineTo(0, -8.5);
      ctx.quadraticCurveTo(5.8, -4.5, 5.2, 1.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = worldPack?.palette?.accent || '#D44D3E';
      ctx.beginPath();
      ctx.moveTo(-0.8, 1.2);
      ctx.lineTo(-0.8, -6.2);
      ctx.lineTo(-5.2, 1.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.rotate(angle);
      // Crisp miniature storybook rail carriage with glowing cream windows
      ctx.fillStyle = worldPack?.palette?.accent || '#D44D3E';
      ctx.strokeStyle = INK_PRIMARY;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.roundRect(-8, -3.8, 16, 7.6, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FAF6EE';
      ctx.fillRect(-5, -1.8, 3.6, 2.8);
      ctx.fillRect(1.4, -1.8, 3.6, 2.8);
    }
    ctx.restore();
  }

  if (!reduced) {
    for (const c of clouds) {
      c.x = (c.x + c.speed * stepDt) % 1.18;
      const cx = (c.x - 0.09) * width, cy = c.y * height;
      ctx.save();
      ctx.globalAlpha = clearance(cx, cy, 23 * c.scale);
      ctx.translate(cx, cy);
      ctx.scale(c.scale, c.scale);
      ctx.fillStyle = 'rgba(78, 56, 41, 0.03)';
      ctx.beginPath(); ctx.ellipse(4, 14, 22, 5.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255, 252, 244, 0.36)';
      ctx.beginPath(); ctx.arc(-10, 0, 10, 0, Math.PI * 2); ctx.arc(2, -5, 13, 0, Math.PI * 2); ctx.arc(14, 0, 9, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    ctx.strokeStyle = 'rgba(78, 56, 41, 0.54)';
    ctx.lineWidth = 1.45;
    ctx.lineCap = 'round';
    for (const b of birds) {
      b.x = (b.x + b.speed * stepDt) % 1.12;
      const bx = (b.x - 0.06) * width;
      const by = b.y * height + Math.sin(elapsed * 2.2 + b.flapPhase) * 6;
      const wingY = Math.sin(elapsed * 7.5 + b.flapPhase) * 4 * b.scale;
      ctx.beginPath();
      ctx.moveTo(bx - 7 * b.scale, by - wingY);
      ctx.quadraticCurveTo(bx - 3 * b.scale, by - 3 * b.scale, bx, by);
      ctx.quadraticCurveTo(bx + 3 * b.scale, by - 3 * b.scale, bx + 7 * b.scale, by - wingY);
      ctx.stroke();
    }

    ctx.save();
    if (ambientLand) ctx.clip(ambientLand);
    for (const p of ambientParticles) {
      p.x = (p.x + ((cfg.driftX || 10) * 0.0009 * p.speedMul) * stepDt + 1) % 1;
      p.y = (p.y + ((cfg.speedY || 10) * 0.0012 * p.speedMul) * stepDt + 1) % 1;
      const px = p.x * width + Math.sin(elapsed * 1.6 + p.phase) * 10;
      const py = p.y * height;
      if (clearance(px, py, p.size) < 1) continue;
      ctx.save();
      ctx.translate(px, py);
      if (p.shape === 'aurora_ribbon') {
        ctx.globalAlpha = 0.22 + Math.sin(elapsed * 1.4 + p.phase) * 0.1;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-45, 0);
        ctx.quadraticCurveTo(0, -18 * Math.sin(elapsed + p.phase), 45, 4);
        ctx.stroke();
      } else if (p.shape === 'petal' || p.shape === 'leaf') {
        ctx.rotate(elapsed * 1.2 + p.phase);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.78;
        ctx.beginPath(); ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2); ctx.fill();
      } else if (p.shape === 'lantern') {
        ctx.globalAlpha = 0.82;
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.ellipse(0, 0, p.size * 0.75, p.size, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF6CF';
        ctx.beginPath(); ctx.arc(0, 1, p.size * 0.35, 0, Math.PI * 2); ctx.fill();
      } else if (p.shape === 'butterfly') {
        const wing = 2.5 + Math.abs(Math.sin(elapsed * 9 + p.phase)) * p.size;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.ellipse(-wing * 0.5, 0, wing * 0.65, p.size * 0.6, 0, 0, Math.PI * 2);
        ctx.ellipse(wing * 0.5, 0, wing * 0.65, p.size * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.globalAlpha = p.shape === 'firefly' ? 0.55 + Math.sin(elapsed * 4 + p.phase) * 0.4 : 0.72;
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  for (let i = burstParticles.length - 1; i >= 0; i--) {
    const bp = burstParticles[i];
    bp.age += dt;
    if (bp.age >= bp.dur) { burstParticles.splice(i, 1); continue; }
    const u = bp.age / bp.dur;
    bp.x += bp.vx * dt;
    bp.y += bp.vy * dt;
    if (bp.kind === 'confetti') bp.vy += 65 * dt;
    if (bp.kind === 'steam') bp.x += Math.sin(bp.age * 8) * 14 * dt;
    ctx.save();
    ctx.globalAlpha = (1 - u) * 0.92 * clearance(bp.x, bp.y, bp.size * (1 + u * 1.4));
    if (bp.symbol) {
      ctx.fillStyle = bp.kind === 'music' ? INK_PRIMARY : bp.color;
      ctx.font = `700 ${Math.round(bp.size)}px Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.fillText(bp.symbol, bp.x, bp.y);
    } else if (bp.kind === 'steam') {
      ctx.fillStyle = bp.color;
      ctx.beginPath(); ctx.arc(bp.x, bp.y, bp.size * (1 + u * 1.4), 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.translate(bp.x, bp.y);
      ctx.rotate(bp.age * 5);
      ctx.fillStyle = bp.color;
      ctx.fillRect(-bp.size * 0.5, -bp.size * 0.5, bp.size, bp.size);
    }
    ctx.restore();
  }

  ctx.restore();
}

export function buildFieldCardHtml(vignette, { worldPack, photo, show3DBtn, destination }) {
  const cat = VIGNETTE_CATEGORIES[vignette.category] || VIGNETTE_CATEGORIES.landmark;
  const pal = worldPack?.palette || {};
  const artHtml = renderVignetteSvg(vignette.art, {
    ink: pal.ink || INK_PRIMARY,
    accent: pal.accent || '#CE6849',
    secondary: pal.secondary || '#DFAB4F',
    size: 68,
    className: 'lw-card-art-svg'
  });

  return `
    <div class="lw-card-inner">
      <div class="lw-card-visual">
        ${photo
          ? `<div class="lw-card-photo-wrap">
               <img class="lw-card-photo" src="${escapeHtml(photo.src)}" alt="${escapeHtml(vignette.title)}" decoding="async" draggable="false" />
               <div class="lw-card-art-badge">${artHtml}</div>
             </div>`
          : `<div class="lw-card-art-medallion">${artHtml}</div>`}
      </div>
      <div class="lw-card-body">
        <div class="lw-card-top">
          <span class="lw-card-ribbon" style="background:${escapeHtml(cat.ribbonBg)};color:${escapeHtml(cat.ribbonInk)}">${escapeHtml(cat.label)}</span>
          ${vignette.localName ? `<span class="lw-card-local" dir="auto">${escapeHtml(vignette.localName)}</span>` : ''}
          <button type="button" class="lw-card-close" data-lw-action="close-card" aria-label="Close wonder story card" title="Close">${voyageIcon('close')}</button>
        </div>
        <h4 class="lw-card-title">${escapeHtml(vignette.title)}</h4>
        <p class="lw-card-story">${escapeHtml(vignette.story)}</p>
        ${vignette.funFact ? `<p class="lw-card-fact"><strong>✦ Field Note:</strong> ${escapeHtml(vignette.funFact)}</p>` : ''}
        <div class="lw-card-actions">
          ${destination ? `
            <button type="button" class="lw-card-btn is-accent" data-lw-action="card-visit"
              title="${escapeHtml(destination)}" aria-label="Visit ${escapeHtml(destination)}" aria-haspopup="dialog">
              Visit <span aria-hidden="true">→</span>
            </button>
          ` : ''}
          <button type="button" class="lw-card-btn is-sound" data-lw-action="card-sound" aria-label="Play sound">
            <span aria-hidden="true">${voyageIcon('sound',16)}</span><span>Sound</span>
          </button>
          ${show3DBtn ? `
            <button type="button" class="lw-card-btn" data-lw-action="card-inspect-3d">
              <span>Miniature</span>
            </button>
          ` : ''}
          <button type="button" class="lw-card-btn is-next" data-lw-action="card-next" aria-label="Next wonder">
            <span>Next</span><span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  `;
}
