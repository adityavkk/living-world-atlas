// Interactive *Maps*-Caliber Living Country Storybook Stage
// Coordinates the dual-canvas zero-copy 60 FPS Illustrated Story-Map (static parchment plate
// + transparent ambient live overlay), Discovery Counter, Field Card, and 3D Extruded Country Island.

import { INK_PRIMARY, VIGNETTE_CATEGORIES } from './art-bible.js';
import { resolveLivingCountryWorld } from './world-synthesizer.js';
import { CountryTabletop3D } from './country-tabletop-3d.js';
import { layoutPhoneVignettes } from './story-map-layout.js';
import {
  buildStoryMapProjection,
  computeHeroGeoLabels,
  layoutStoryVignettes,
  resolveLivingRoutes,
  paintStoryMapPlate
} from './story-map-renderer.js';
import {
  createAmbientEntities,
  spawnClickBurstParticles,
  drawLiveOverlayFrame
} from './story-live-layer.js';
import { fitTwoLinePillLabel } from './pill-label-fit.js';
import {
  loadDiscoveryState,
  saveDiscoveryState,
  prefersReducedMotion,
  resolveGeoEntryByIso,
  getFlagSvgHtml,
  playVignetteTone,
  buildStageShellMarkup,
  queryStageElements,
  renderFieldCardEl,
  renderVignettesToLayer,
  measureRenderedVignetteRects,
  computeRealSurfaceViolations,
  auditDrawnGeoLabels
} from './story-map-stage-dom.js';

export { fitTwoLinePillLabel };

const STATIC_DPR_CAP = 2;
const LIVE_DPR_CAP = 1.5;

export class LivingWorldStage {
  constructor(rootEl, {
    flagsMap = {},
    geoData = null,
    ethnoAudio = null,
    onSelectLandmark = null,
    onVisitLandmark = null,
    onModeChange = null,
    onFullSpreadChange = null
  } = {}) {
    this.rootEl = rootEl;
    this.flagsMap = flagsMap || {};
    this.geoData = geoData;
    this.ethnoAudio = ethnoAudio;
    this.onSelectLandmark = onSelectLandmark;
    this.onVisitLandmark = onVisitLandmark;
    this.onModeChange = onModeChange;
    this.onFullSpreadChange = onFullSpreadChange;

    this._open = false;
    this._mode = 'story';
    this._fullSpread = false;
    this._activeCategory = 'all';
    this._country = null;
    this._geoEntry = null;
    this._admin1Data = null;
    this._worldPack = null;
    this._selectedVignette = null;
    this._discovered = loadDiscoveryState();
    this._muted = false;

    this._staticCanvas = null;
    this._liveCanvas = null;
    this._liveCtx = null;
    this._width = 800;
    this._height = 600;
    this._staticDpr = 1;
    this._liveDpr = 1;
    this._projection = null;
    this._placedVignettes = [];
    this._resolvedRoutes = [];
    this._plateMeta = { drawnGeoLabels: [], drawnNeighborLabels: [] };
    this._keepOutRects = [];

    this._ambientParticles = [];
    this._clouds = [];
    this._birds = [];
    this._burstParticles = [];
    this._routeBoostUntil = 0;

    this._rafId = 0;
    this._running = false;
    this._lastNow = 0;
    this._elapsed = 0;
    this._resizeObserver = null;
    this._resizeTimer = null;
    this._lastLayoutKey = '';

    this._tabletop3D = new CountryTabletop3D({
      onSelectVignette: (vig) => this._handleVignetteActivated(vig)
    });

    this._boundTick = this._tick.bind(this);
    this._initShell();
  }

  _initShell() {
    if (!this.rootEl) return;
    this.rootEl.className = 'lw-stage';
    this.rootEl.setAttribute('aria-hidden', 'true');
    this.rootEl.innerHTML = buildStageShellMarkup();
    this._el = queryStageElements(this.rootEl);

    this._staticCanvas = this._el.staticCanvas;
    this._liveCanvas = this._el.liveCanvas;
    this._liveCtx = this._liveCanvas?.getContext('2d') || null;
    this._bindEvents();

    if (typeof ResizeObserver !== 'undefined' && this._el.frame) {
      this._resizeObserver = new ResizeObserver(() => {
        if (!this._open) return;
        clearTimeout(this._resizeTimer);
        this._resizeTimer = setTimeout(() => this._layoutAndRenderStoryMap(), 40);
      });
      this._resizeObserver.observe(this._el.frame);
    }
  }

  _bindEvents() {
    this.rootEl.addEventListener('click', (e) => {
      const modeBtn = e.target.closest('[data-lw-mode]');
      if (modeBtn) {
        this.setMode(modeBtn.dataset.lwMode);
        if (this._mode === 'globe') {
          document.querySelector('[data-action="open-living-world"]')?.focus({ preventScroll: true });
        }
        return;
      }

      const catBtn = e.target.closest('[data-lw-cat]');
      if (catBtn) {
        this._activeCategory = catBtn.dataset.lwCat || 'all';
        this.rootEl.querySelectorAll('[data-lw-cat]').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.lwCat === this._activeCategory);
        });
        this._layoutAndRenderStoryMap();
        return;
      }

      const actBtn = e.target.closest('[data-lw-action]');
      if (actBtn) {
        const act = actBtn.dataset.lwAction;
        if (act === 'toggle-spread') this.setFullSpread(!this._fullSpread);
        else if (act === 'toggle-night') {
          this._tabletop3D.setNightMode(!this._tabletop3D.getNightMode());
          this._syncLightingButton();
        } else if (act === 'next-undiscovered') this._discoverNextWonder();
        else if (act === 'close-card') this._closeFieldCard();
        else if (act === 'card-next') this._cycleNextVignette();
        else if (act === 'card-sound') this._playAudio(this._selectedVignette, true);
        else if (act === 'card-visit') {
          // A touch activation doesn't reliably focus its button on WebKit.
          actBtn.focus({ preventScroll: true });
          this.onVisitLandmark?.(this._country, this._selectedVignette?.landmarkIndex);
        } else if (act === 'card-inspect-3d') {
          this.setMode('3d');
          if (Number.isInteger(this._selectedVignette?.landmarkIndex)) {
            this._tabletop3D.triggerFocusLandmark(this._selectedVignette.landmarkIndex);
          }
        }
        return;
      }

      const vigBtn = e.target.closest('[data-vignette-id]');
      if (vigBtn) {
        const found = (this._worldPack?.vignettes || []).find((v) => v.id === vigBtn.dataset.vignetteId);
        if (found) this._handleVignetteActivated(found);
      }
    });
  }

  setMuted(muted) { this._muted = Boolean(muted); }
  isOpen() { return this._open; }
  getMode() { return this._mode; }
  isFullSpread() { return this._fullSpread; }

  open(country, { mode = 'story', fullSpread = false } = {}) {
    if (!country || !this.rootEl) return;
    const isNew = this._country?.iso2 !== country.iso2;
    this._country = country;
    this._geoEntry = resolveGeoEntryByIso(this.geoData, country.iso2);
    this._worldPack = resolveLivingCountryWorld(country);
    this._open = true;
    this._activeCategory = 'all';
    if (isNew) {
      this._selectedVignette = null;
      this._admin1Data = null;
      this._closeFieldCard();
    }

    this.rootEl.querySelectorAll('[data-lw-cat]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.lwCat === 'all');
    });

    if (this._el.cartoucheFlag) this._el.cartoucheFlag.innerHTML = getFlagSvgHtml(this.flagsMap, country.iso2, country.name);
    if (this._el.cartoucheTitle) this._el.cartoucheTitle.textContent = country.name || '';
    if (this._el.cartoucheEndonym) {
      const endonym = country.endonym || country.nativeName || '';
      this._el.cartoucheEndonym.textContent = endonym && endonym !== country.name ? endonym : '';
      this._el.cartoucheEndonym.hidden = !endonym || endonym === country.name;
    }
    if (this._el.cartoucheTagline) {
      this._el.cartoucheTagline.textContent = this._worldPack?.tagline || country.biomeLabel || '';
    }

    const pal = this._worldPack?.palette || {};
    this.rootEl.style.setProperty('--lw-accent', pal.accent || '#CE6849');
    this.rootEl.style.setProperty('--lw-secondary', pal.secondary || '#DFAB4F');
    this.rootEl.style.setProperty('--lw-ink', pal.ink || INK_PRIMARY);

    this.rootEl.classList.add('is-open');
    this.rootEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('living-world-open');

    const entities = createAmbientEntities(this._country, this._worldPack);
    this._ambientParticles = entities.ambientParticles;
    this._clouds = entities.clouds;
    this._birds = entities.birds;
    this._burstParticles = [];

    this.setFullSpread(Boolean(fullSpread), { silent: true });
    this._lastLayoutKey = '';
    this.setMode(mode || 'story');
    this._updateDiscoveryPill();
    if (!this._lastLayoutKey && this._mode === 'story') {
      requestAnimationFrame(() => {
        if (this._open && this._mode === 'story') this._layoutAndRenderStoryMap();
      });
    }
  }

  close() {
    if (!this._open) return;
    this._open = false;
    this._fullSpread = false;
    this._pauseLoop();
    this._tabletop3D.pause();
    this._closeFieldCard();
    this.rootEl.classList.remove('is-open', 'is-full-spread', 'is-globe-peek', 'has-field-card');
    this.rootEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('living-world-open', 'living-world-spread', 'living-world-globe-peek');
    this.onFullSpreadChange?.(false);
  }

  setAdmin1Data(iso2, admin1) {
    const code = String(iso2 || '').trim().toUpperCase();
    if (!this._open || !this._country || String(this._country.iso2 || '').toUpperCase() !== code) return;
    this._admin1Data = admin1 || null;
    if (this._mode === 'story' && this._projection) this._paintStaticPlate();
  }

  setMode(mode) {
    const next = mode === '3d' ? '3d' : mode === 'globe' ? 'globe' : 'story';
    this._mode = next;
    if (this.rootEl) this.rootEl.dataset.mode = next;

    this.rootEl.querySelectorAll('[data-lw-mode]').forEach((b) => {
      const active = b.dataset.lwMode === next;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const isGlobe = next === 'globe';
    const is3D = next === '3d';
    const isStory = next === 'story';

    this.rootEl.classList.toggle('is-globe-peek', isGlobe);
    document.body.classList.toggle('living-world-globe-peek', isGlobe);
    if (isGlobe && this._fullSpread) this.setFullSpread(false, { silent: true });

    if (this._el.storySurface) this._el.storySurface.hidden = !isStory;
    if (this._el.surface3D) this._el.surface3D.hidden = !is3D;
    if (this._el.lightingBtn) this._el.lightingBtn.hidden = !is3D;
    if (this._el.filterStrip) this._el.filterStrip.hidden = !isStory;
    if (this._el.spreadBtn) this._el.spreadBtn.hidden = isGlobe;

    if (isStory) {
      this._tabletop3D.pause();
      this._layoutAndRenderStoryMap();
      this._resumeLoop();
    } else if (is3D) {
      this._pauseLoop();
      this._tabletop3D.mount(this._el.host3D);
      this._tabletop3D.loadCountryWorld(this._country, this._geoEntry, this._worldPack);
      this._syncLightingButton();
      this._tabletop3D.resume();
    } else {
      this._pauseLoop();
      this._tabletop3D.pause();
      this._closeFieldCard();
    }

    if (this._selectedVignette && !isGlobe) this._renderFieldCard(this._selectedVignette);
    this.onModeChange?.(next);
  }

  // Preserve the open field card and its focus target across a visit.
  suspendForVisit(suspended) {
    if (!this._open || this._mode === 'globe') return;
    if (this._mode === '3d') {
      if (suspended) this._tabletop3D.pause();
      else this._tabletop3D.resume();
    } else if (suspended) this._pauseLoop();
    else this._resumeLoop();
  }

  setFullSpread(expanded, { silent = false } = {}) {
    this._fullSpread = Boolean(expanded);
    this.rootEl.classList.toggle('is-full-spread', this._fullSpread);
    document.body.classList.toggle('living-world-spread', this._fullSpread);
    if (this._el.spreadBtn) this._el.spreadBtn.setAttribute('aria-pressed', this._fullSpread ? 'true' : 'false');
    if (this._el.spreadBtn) this._el.spreadBtn.title = this._fullSpread ? 'Show journal alongside map' : 'Expand map';
    if (this._el.spreadLabel) this._el.spreadLabel.textContent = this._fullSpread ? 'Split' : 'Spread';
    if (!silent) this.onFullSpreadChange?.(this._fullSpread);
    if (this._open) {
      setTimeout(() => {
        if (this._mode === 'story') this._layoutAndRenderStoryMap();
        if (this._mode === '3d') this._tabletop3D.resize();
      }, 60);
    }
  }

  _syncLightingButton() {
    const isNight = this._tabletop3D.getNightMode();
    if (this._el.lightingIcon) this._el.lightingIcon.textContent = isNight ? '☾' : '☀';
    if (this._el.lightingLabel) this._el.lightingLabel.textContent = isNight ? 'Lanterns' : 'Golden';
    if (this._el.surface3D) this._el.surface3D.classList.toggle('is-night', isNight);
  }

  _getDiscoveredSet(iso2 = this._country?.iso2) {
    const code = String(iso2 || '').toUpperCase();
    return new Set(Array.isArray(this._discovered[code]) ? this._discovered[code] : []);
  }

  _markDiscovered(vignetteId) {
    const code = String(this._country?.iso2 || '').toUpperCase();
    if (!code || !vignetteId) return false;
    const set = this._getDiscoveredSet(code);
    const isNew = !set.has(vignetteId);
    set.add(vignetteId);
    this._discovered[code] = Array.from(set);
    saveDiscoveryState(this._discovered);
    this._updateDiscoveryPill();
    const total = (this._worldPack?.vignettes || []).length;
    if (isNew && total > 0 && set.size >= total && this._mode === 'story' && !prefersReducedMotion()) {
      spawnClickBurstParticles(this._burstParticles, this._width * 0.5, this._height * 0.38, 'confetti');
      spawnClickBurstParticles(this._burstParticles, this._width * 0.36, this._height * 0.44, 'sparkle');
      spawnClickBurstParticles(this._burstParticles, this._width * 0.64, this._height * 0.44, 'sparkle');
    }
    return isNew;
  }

  _updateDiscoveryPill() {
    if (!this._el.discoveryCount || !this._worldPack) return;
    const total = (this._worldPack.vignettes || []).length;
    const visibleCount = this._placedVignettes.length || total;
    const found = Math.min(total, this._getDiscoveredSet().size);
    const hiddenExtra = !this._fullSpread && this._activeCategory === 'all' && visibleCount < total ? total - visibleCount : 0;
    if (found >= total && total > 0) this._el.discoveryCount.textContent = `★ All ${total} Found!`;
    else if (hiddenExtra > 0) this._el.discoveryCount.textContent = `${found} / ${total} (+${hiddenExtra} in Spread)`;
    else this._el.discoveryCount.textContent = `${found} / ${total} Found`;
  }

  _discoverNextWonder() {
    const list = this._worldPack?.vignettes || [];
    if (!list.length) return;
    const found = this._getDiscoveredSet();
    const target = list.find((v) => !found.has(v.id)) || list[0];
    if (this._mode === 'globe') this.setMode('story');
    this._handleVignetteActivated(target);
  }

  _cycleNextVignette() {
    const list = this._worldPack?.vignettes || [];
    if (!list.length) return;
    const curIdx = this._selectedVignette ? list.findIndex((v) => v.id === this._selectedVignette.id) : -1;
    this._handleVignetteActivated(list[(curIdx + 1) % list.length]);
  }

  _playAudio(vignette, forceMusic = false) {
    playVignetteTone(this.ethnoAudio, this._country, vignette, {
      muted: this._muted,
      forceMusic,
      isStillOpen: () => !this._muted && this._open && Boolean(this._country)
    });
  }

  _handleVignetteActivated(vignette) {
    if (!vignette) return;
    this._selectedVignette = vignette;
    this._markDiscovered(vignette.id);

    if (this._el.vignetteLayer) {
      this._el.vignetteLayer.querySelectorAll('.lw-vignette').forEach((el) => {
        const isSel = el.dataset.vignetteId === vignette.id;
        el.classList.toggle('is-selected', isSel);
        if (isSel) {
          el.classList.add('is-discovered');
          el.classList.remove('is-popping');
          void el.offsetWidth;
          el.classList.add('is-popping');
        }
      });
    }

    const placed = this._placedVignettes.find((p) => p.vignette.id === vignette.id);
    if (placed && this._mode === 'story' && !prefersReducedMotion()) {
      const catMeta = VIGNETTE_CATEGORIES[vignette.category] || VIGNETTE_CATEGORIES.landmark;
      const interaction = vignette.interaction || catMeta.defaultInteraction || 'sparkle';
      // A selected phone dish is a small location seal. Steam above
      // that seal would hide the coastline and nearby waterways.
      if (interaction !== 'steam' || !this.rootEl.classList.contains('is-phone-map')) {
        spawnClickBurstParticles(this._burstParticles, placed.px, placed.py - 12, interaction);
      }
      if (interaction === 'zoom') this._routeBoostUntil = performance.now() + 2600;
    }

    setTimeout(() => {
      if (this._open && this._selectedVignette?.id === vignette.id) {
        this._playAudio(vignette, vignette.category === 'music');
      }
    }, 0);
    if (Number.isInteger(vignette.landmarkIndex) && this._country?.landmarks?.[vignette.landmarkIndex]) {
      this.onSelectLandmark?.(this._country.landmarks[vignette.landmarkIndex], vignette.landmarkIndex);
    }
    this._renderFieldCard(vignette);
  }

  _renderFieldCard(vignette) {
    renderFieldCardEl(this._el.fieldCard, this.rootEl, vignette, {
      country: this._country,
      worldPack: this._worldPack,
      mode: this._mode
    });
    if (this._mode === 'story' && window.innerWidth < 600) this._layoutAndRenderStoryMap();
  }

  _closeFieldCard() {
    if (!this._el.fieldCard) return;
    const wasOpen = !this._el.fieldCard.hidden;
    this._el.fieldCard.classList.remove('is-visible');
    this._el.fieldCard.hidden = true;
    this.rootEl.classList.remove('has-field-card');
    this._selectedVignette = null;
    this._el.vignetteLayer?.querySelectorAll('.lw-vignette.is-selected').forEach((el) => el.classList.remove('is-selected'));
    if (wasOpen && this._mode === 'story' && window.innerWidth < 600) this._layoutAndRenderStoryMap();
  }

  _layoutAndRenderStoryMap() {
    if (!this._open || !this._worldPack || !this._el.storySurface || !this._staticCanvas || !this._liveCanvas) return;
    const rect = this._el.storySurface.getBoundingClientRect();
    if (rect.width < 80 || rect.height < 80) return;

    const nextWidth = Math.round(rect.width);
    const nextHeight = Math.round(rect.height);
    const phoneMap = window.innerWidth < 600 && nextHeight > nextWidth;
    const cardHeight = phoneMap && !this._el.fieldCard.hidden ? this._el.fieldCard.offsetHeight + 16 : 0;
    const cardKey = phoneMap ? `${cardHeight}:${this._selectedVignette?.id || ''}` : '';
    const layoutKey = `${this._country?.iso2 || ''}|${this._activeCategory}|${this._fullSpread ? 1 : 0}|${nextWidth}x${nextHeight}|${cardKey}`;
    if (layoutKey === this._lastLayoutKey && this._projection) return;
    this._lastLayoutKey = layoutKey;

    this._width = nextWidth;
    this._height = nextHeight;
    const devDpr = window.devicePixelRatio || 1;
    this._staticDpr = Math.min(devDpr, STATIC_DPR_CAP);
    this._liveDpr = Math.min(devDpr, LIVE_DPR_CAP);
    this._staticCanvas.width = Math.round(this._width * this._staticDpr);
    this._staticCanvas.height = Math.round(this._height * this._staticDpr);
    this._liveCanvas.width = Math.round(this._width * this._liveDpr);
    this._liveCanvas.height = Math.round(this._height * this._liveDpr);

    const compact = this._height < 560 || this._width < 760;
    const veryCompact = this._height < 420;
    this.rootEl.classList.toggle('is-compact', compact);
    this.rootEl.classList.toggle('is-phone-map', phoneMap);
    const pad = phoneMap ? {
      top: 128, bottom: cardHeight ? cardHeight + 26 : 56, left: 25, right: 25,
      focus: this._selectedVignette || this._worldPack.vignettes?.[0]
    } : {
      top: veryCompact ? 80 : compact ? 92 : 136,
      bottom: veryCompact ? 40 : compact ? 44 : 52,
      left: compact ? 48 : 58,
      right: compact ? 48 : 58
    };

    this._projection = buildStoryMapProjection(this._country, this._geoEntry, this.geoData, this._width, this._height, pad);

    // Drifting leaves and lanterns belong over the country. Cache the
    // silhouette with its projection so it stays aligned after a resize.
    const land = this._ambientLand = new Path2D();
    for (const ring of this._projection.polygons) {
      if (ring.length < 3) continue;
      land.moveTo(...ring[0]);
      for (let i=1; i<ring.length; i++) land.lineTo(...ring[i]);
      land.closePath();
    }

    const allVigs = this._worldPack.vignettes || [];
    const filtered = this._activeCategory === 'all' ? allVigs : allVigs.filter((v) => v.category === this._activeCategory);
    let visible = filtered;
    const maxCount = this._fullSpread ? 16 : veryCompact ? 8 : compact ? 12 : 14;
    if (visible.length > maxCount) {
      const picked = [];
      const seenCats = new Set();
      for (const v of visible) {
        if (!seenCats.has(v.category) && picked.length < maxCount) { picked.push(v); seenCats.add(v.category); }
      }
      for (const v of visible) {
        if (picked.length >= maxCount) break;
        if (!picked.includes(v)) picked.push(v);
      }
      visible = picked;
    }

    const toLocalRect = (el, padPx = 8) => {
      if (!el) return null;
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || el.hidden) return null;
      const er = el.getBoundingClientRect();
      if (er.width < 2 || er.height < 2) return null;
      return { left: er.left - rect.left - padPx, top: er.top - rect.top - padPx, right: er.right - rect.left + padPx, bottom: er.bottom - rect.top + padPx };
    };

    const filterRect = toLocalRect(this._el.filterStrip, compact ? 8 : 10);
    const cartoucheRect = toLocalRect(this.rootEl.querySelector('[data-role="cartouche"]'), compact ? 8 : 12);
    this._keepOutRects = [
      cardHeight ? { left: 0, right: this._width, top: this._height - cardHeight, bottom: this._height } : null,
      toLocalRect(this.rootEl.querySelector('.lw-toolbar'), compact ? 6 : 8),
      { left: 0, top: 0, right: this._width, bottom: compact ? 58 : 64 },
      cartoucheRect || { left: 0, top: 52, right: compact ? 250 : 300, bottom: compact ? 116 : 148 },
      filterRect || (!compact ? { left: 300, top: 56, right: this._width, bottom: 118 } : null),
      { left: this._width - (compact ? 84 : 98), top: this._height - (compact ? 84 : 98), right: this._width, bottom: this._height },
      { left: 0, top: this._height - 34, right: Math.min(260, this._width * 0.44), bottom: this._height }
    ].filter(Boolean);

    const dynamicDrift = Math.max(compact ? 96 : 104, Math.min(148, Math.round(Math.min(this._width, this._height) * (this._fullSpread ? 0.19 : 0.175))));
    const bounds = {
      stageW: this._width,
      stageH: this._height,
      left: compact ? 60 : 68,
      right: this._width - (compact ? 60 : 68),
      top: veryCompact ? 84 : compact ? 92 : 138,
      bottom: this._height - (veryCompact ? 40 : compact ? 44 : 62),
      minDx: compact ? 108 : 126,
      minDy: veryCompact ? 70 : compact ? 73 : 84,
      maxDrift: dynamicDrift
    };

    this._resolvedRoutes = resolveLivingRoutes(this._worldPack, this._projection, this._width, this._height);

    const phoneLayout = phoneMap && layoutPhoneVignettes(
      filtered, this._selectedVignette, this._projection, this._width, this._height, this._keepOutRects
    );
    const measureCtx = this._liveCtx || this._staticCanvas?.getContext?.('2d') || null;
    if (measureCtx) {
      measureCtx.save();
      measureCtx.font = 'italic 600 11.5px "Iowan Old Style", "Palatino Linotype", Georgia, serif';
    }
    const measureLabelW = measureCtx ? (s) => measureCtx.measureText(s).width : (s) => s.length * 6.5;
    this._heroGeoLabels = computeHeroGeoLabels({
      worldPack: this._worldPack,
      projection: this._projection,
      keepOutRects: phoneLayout ? phoneLayout.reserved : this._keepOutRects,
      resolvedRoutes: this._resolvedRoutes,
      width: this._width,
      height: this._height,
      measureWidth: measureLabelW
    });
    if (measureCtx) measureCtx.restore();

    const labelCorridors = this._heroGeoLabels.map((g) => ({
      left: g.rect.left - 2, right: g.rect.right + 2, top: g.rect.top - 2, bottom: g.rect.bottom + 2
    }));

    this._placedVignettes = phoneLayout ? phoneLayout.placed : layoutStoryVignettes(visible, this._projection, bounds, this._keepOutRects, labelCorridors);
    const focusedId = phoneMap && document.activeElement?.dataset.vignetteId;
    renderVignettesToLayer(this._el.vignetteLayer, {
      worldPack: this._worldPack,
      placedVignettes: this._placedVignettes,
      discoveredSet: this._getDiscoveredSet(),
      selectedVignetteId: this._selectedVignette?.id || null,
      measureCtx: this._liveCtx || this._staticCanvas?.getContext?.('2d') || null,
      compact,
      phoneMap
    });
    if (focusedId) this._el.vignetteLayer.querySelector(`[data-vignette-id="${CSS.escape(focusedId)}"]`)?.focus({ preventScroll: true });
    this._measuredVigRects = measureRenderedVignetteRects(this._el.vignetteLayer, rect);
    this._paintStaticPlate();
    this._updateDiscoveryPill();
    this._renderLiveFrame(0);
  }

  _paintStaticPlate() {
    this._plateMeta = paintStoryMapPlate(this._staticCanvas, {
      width: this._width,
      height: this._height,
      dpr: this._staticDpr,
      country: this._country,
      worldPack: this._worldPack,
      admin1Data: this._admin1Data,
      projection: this._projection,
      placedVignettes: this._placedVignettes,
      actualVigRects: this._measuredVigRects,
      prePlacedGeoLabels: this._heroGeoLabels,
      resolvedRoutes: this._resolvedRoutes,
      keepOutRects: this._keepOutRects
    }) || { drawnGeoLabels: [], drawnNeighborLabels: [] };
  }

  _renderLiveFrame(dt) {
    drawLiveOverlayFrame(this._liveCtx, {
      canvasW: this._liveCanvas?.width || 0,
      canvasH: this._liveCanvas?.height || 0,
      width: this._width,
      height: this._height,
      dpr: this._liveDpr,
      dt,
      elapsed: this._elapsed,
      reduced: prefersReducedMotion(),
      worldPack: this._worldPack,
      resolvedRoutes: this._resolvedRoutes,
      geoLabels: this._plateMeta.drawnGeoLabelRects,
      clouds: this._clouds,
      birds: this._birds,
      ambientParticles: this._ambientParticles,
      ambientLand: this._ambientLand,
      burstParticles: this._burstParticles,
      routeBoostUntil: this._routeBoostUntil
    });
  }

  _tick(now) {
    if (!this._running) return;
    this._rafId = requestAnimationFrame(this._boundTick);
    const dt = Math.min(0.05, Math.max(0.004, (now - (this._lastNow || now)) / 1000));
    this._lastNow = now;
    this._elapsed += dt;
    this._renderLiveFrame(dt);
  }

  _resumeLoop() {
    if (this._running) return;
    this._running = true;
    this._lastNow = performance.now();
    this._rafId = requestAnimationFrame(this._boundTick);
  }

  _pauseLoop() {
    this._running = false;
    if (this._rafId) { cancelAnimationFrame(this._rafId); this._rafId = 0; }
  }

  getStageInfo() {
    const drawnGeoLabelRects = this._plateMeta?.drawnGeoLabelRects || [];
    const capitalPin = this._plateMeta?.capitalPin || null;
    return {
      open: this._open,
      mode: this._mode,
      fullSpread: this._fullSpread,
      iso2: this._country?.iso2 || null,
      isBespoke: Boolean(this._worldPack?.isBespoke),
      vignetteCount: this._placedVignettes.length,
      totalVignettes: (this._worldPack?.vignettes || []).length,
      leaderLinesCount: this._placedVignettes.filter((n) => Math.hypot(n.px - n.trueX, n.py - n.trueY) > 16).length,
      renderedNeighborCount: this._projection?.renderedNeighborIso2s?.length || 0,
      drawnGeoLabels: this._plateMeta?.drawnGeoLabels || [],
      drawnNeighborLabels: this._plateMeta?.drawnNeighborLabels || [],
      drawnGeoLabelRects,
      drawnNeighborLabelRects: this._plateMeta?.drawnNeighborLabelRects || [],
      capitalPin,
      surfaceViolations: computeRealSurfaceViolations({
        projection: this._projection,
        vignetteLayer: this._el.vignetteLayer,
        storySurface: this._el.storySurface,
        placedVignettes: this._placedVignettes
      }),
      geoLabelAudits: auditDrawnGeoLabels({
        projection: this._projection,
        drawnGeoLabelRects,
        placedVignettes: this._placedVignettes,
        resolvedRoutes: this._resolvedRoutes,
        capitalPin
      }),
      discoveredCount: this._getDiscoveredSet().size,
      cardOpen: Boolean(this._selectedVignette && this._el.fieldCard && !this._el.fieldCard.hidden),
      selectedTitle: this._selectedVignette?.title || null
    };
  }

  clickFirstVignette() {
    const first = this._placedVignettes[0]?.vignette || this._worldPack?.vignettes?.[0];
    if (!first) return null;
    this._handleVignetteActivated(first);
    return first.title;
  }

  dispose() {
    this.close();
    this._tabletop3D.dispose();
    if (this._resizeObserver) { this._resizeObserver.disconnect(); this._resizeObserver = null; }
  }
}
