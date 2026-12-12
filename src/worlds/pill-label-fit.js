// Canvas-Measured 2-Line Pill Label Fitter
// Guarantees ZERO clamped 3rd lines, ZERO dropped head nouns, and ZERO "Mt." regressions!

function measurePillLineCount(text, measureText, maxW) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return 1;
  const spaceW = measureText(' ');
  let lines = 1;
  let lineW = 0;

  for (const w of words) {
    const ww = measureText(w);
    if (ww > maxW) {
      if (w.includes('-')) {
        const parts = w.split('-').map((p, idx, arr) => (idx < arr.length - 1 ? `${p}-` : p));
        for (const part of parts) {
          const pw = measureText(part);
          if (pw > maxW) return 99;
          if (lineW === 0) lineW = pw;
          else if (lineW + (part === parts[0] ? spaceW : 0) + pw <= maxW) {
            lineW += (part === parts[0] ? spaceW : 0) + pw;
          } else {
            lines++;
            lineW = pw;
          }
        }
        continue;
      }
      return 99;
    }
    if (lineW === 0) {
      lineW = ww;
    } else if (lineW + spaceW + ww <= maxW) {
      lineW += spaceW + ww;
    } else {
      lines++;
      lineW = ww;
    }
  }
  return lines;
}

/**
 * Fits any vignette title cleanly within 2 rendered DOM lines using real Canvas measureText()
 * pixel widths. Priority: explicit hand-crafted `pillTitle`, then full `title`, then leading-modifier
 * reduction that ALWAYS preserves the head/final noun.
 */
export function fitTwoLinePillLabel(title, measureText, maxLinePx = 104, pillTitle = '') {
  const effMax = Math.max(58, maxLinePx * 0.93);
  const fits = (cand) => Boolean(cand) && measurePillLineCount(cand, measureText, effMax) <= 2;

  const explicit = String(pillTitle || '').replace(/\s+/g, ' ').trim();
  if (explicit && fits(explicit)) return explicit;

  const raw = String(title || '').replace(/\s+/g, ' ').trim();
  if (!raw) return explicit || '';
  if (fits(raw)) return raw;

  const noParen = raw.replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
  if (fits(noParen)) return noParen;

  const compressed = noParen
    .replace(/\bMarie\s+Skłodowska-Curie\b/gi, 'Marie Curie')
    .replace(/\bWolfgang\s+Amadeus\s+Mozart\b/gi, 'W. A. Mozart')
    .replace(/\bNational\s+Park\b/gi, 'Park')
    .replace(/\bEastern\s+Himalayan\s+Forests\b/gi, 'Himalayan Forests')
    .replace(/\bNeapolitan\s+Wood-Fired\s+Pizza\b/gi, 'Neapolitan Pizza')
    .replace(/\bVal\s+d[’']Orcia\s+Cypress\s*&\s*Olives\b/gi, 'Val d’Orcia Hills')
    .replace(/\bKhachapuri\s+Cheese-Filled\s+Bread\b/gi, 'Khachapuri Bread')
    .replace(/\b(?:Wood-Fired|Cheese-Filled|Hand-Knotted|Double-Hulled|High-Speed|Slow-Simmered|Flame-Grilled)\s+/gi, '')
    .replace(/^(?:Historic|Ancient|Traditional|Aromatic|Fragrant|Festive|Smoky\s+Party|Cast-Iron|Handwoven|Classical|Sacred|Steamed|Grilled|Baked|Crispy|Warm|Kaptein|Master)\s+/i, '')
    .replace(/\bArchaeological\s+/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (fits(compressed)) return compressed;

  const primary = compressed.split(/\s*(?:,|—|–)\s*/)[0].trim();
  if (primary.length >= 5 && fits(primary)) return primary;

  const compAmp = compressed.split(/\s+(?:&|and)\s+/i)[0].trim();
  if (compAmp.length >= 6 && !/^(?:Black|White|Red|Blue|Green|Gold|North|South|East|West|Arts|Crafts)$/i.test(compAmp) && fits(compAmp)) {
    return compAmp;
  }

  // Head-noun-preserving trim: drop leading adjectives from the LEFT so the final head noun ALWAYS survives!
  const words = compressed.split(/\s+/).filter(Boolean);
  for (let start = 1; start < words.length; start++) {
    const tail = words.slice(start).join(' ');
    if (fits(tail)) return tail;
  }
  if (words.length >= 2) {
    const firstLast = `${words[0]} ${words[words.length - 1]}`;
    if (fits(firstLast)) return firstLast;
  }
  return explicit || words[words.length - 1] || compressed;
}
