#!/usr/bin/env node
// Living World Atlas — Real Recorded World Music & Native Studio Greeting Pipeline
//
// 1. Downloads real, open-licensed traditional world instrument & folk recordings
//    from Wikimedia Commons for all 40 canonical musical traditions, trims silence,
//    selects the richest 12-second musical excerpt, loudness-normalizes (-16 LUFS),
//    applies smooth fade-in/fade-out, encodes universal AAC (.m4a), verifies
//    non-silent amplitude & file integrity, and emits assets/audio/music/manifest.json.
//
// 2. Renders warm, human-quality spoken greetings for all 197 nations using macOS
//    native studio voices (/usr/bin/say) with authentic BCP-47/regional matching
//    and pure-vowel phonetic voice guides for languages without native OS voices,
//    deduplicates identical voice+text renders, encodes compact AAC (.m4a), verifies
//    audible loudness, and emits assets/audio/greetings/manifest.json.
//
// Usage:
//   node scripts/fetch-real-audio.js                  # Fetch music + render greetings
//   node scripts/fetch-real-audio.js --music-only     # Only fetch/verify music
//   node scripts/fetch-real-audio.js --greetings-only # Only render greetings
//   node scripts/fetch-real-audio.js --force          # Re-encode even if cached

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const musicOutDir = path.join(rootDir, 'assets', 'audio', 'music');
const greetingsOutDir = path.join(rootDir, 'assets', 'audio', 'greetings');
const rawCacheDir = path.join(rootDir, '.cache', 'audio-raw');
const countriesJsonPath = path.join(rootDir, 'dist', 'data', 'countries.json');

fs.mkdirSync(musicOutDir, { recursive: true });
fs.mkdirSync(greetingsOutDir, { recursive: true });
fs.mkdirSync(rawCacheDir, { recursive: true });

const UA = 'LivingWorldAtlas/1.0 (https://github.com/adityavkk/living-world-atlas; educational-atlas)';
const FFMPEG_BIN = fs.existsSync(path.join(rootDir, 'node_modules', 'ffmpeg-static', 'ffmpeg'))
  ? path.join(rootDir, 'node_modules', 'ffmpeg-static', 'ffmpeg')
  : 'ffmpeg';

const ARGS = new Set(process.argv.slice(2));
const FORCE = ARGS.has('--force');
const MUSIC_ONLY = ARGS.has('--music-only');
const GREETINGS_ONLY = ARGS.has('--greetings-only');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ============================================================================
// PART 1: 40 Canonical World Music Traditions (Verified Wikimedia Commons Audio)
// ============================================================================

const MUSIC_TRACKS = [
  {
    trackId: 'sitar_raga',
    title: 'Raga Yaman — Classical Hindustani Sitar',
    region: 'South Asia',
    preferredFiles: [
      'File:Sitar sample yaman.ogg',
      'File:RanjitMakkuniRagaBagBhim.ogg',
      'File:RanjitMakkuniRagaKaushiKanra.ogg'
    ],
    searchQueries: ['sitar raga', 'indian sitar music'],
    seekSec: 12
  },
  {
    trackId: 'tabla_rhythm',
    title: 'Hindustani Tabla — Classical Percussion',
    region: 'South Asia',
    preferredFiles: [
      'File:Tabla drums demo.oga',
      'File:Sitar and tabla rendition - Freedom Jam, 2015.oga'
    ],
    searchQueries: ['tabla rhythm', 'tabla solo'],
    seekSec: 10
  },
  {
    trackId: 'koto_japan',
    title: 'Koto — Traditional Japanese 13-String Zither',
    region: 'East Asia',
    preferredFiles: [
      'File:Koto performance.ogg',
      'File:Kojonotsuki.ogg'
    ],
    searchQueries: ['koto performance', 'japanese koto music'],
    seekSec: 3
  },
  {
    trackId: 'shakuhachi_japan',
    title: 'Shika no Tone — Bamboo Shakuhachi Flute',
    region: 'East Asia',
    preferredFiles: [
      'File:Shikanotoone new.ogg',
      'File:Shikanotoone.ogg'
    ],
    searchQueries: ['shakuhachi flute', 'japanese bamboo flute'],
    seekSec: 18
  },
  {
    trackId: 'guzheng_china',
    title: 'Yangguan Sandie — Classical Chinese Zither',
    region: 'East Asia',
    preferredFiles: [
      'File:Guqin-Yangguan Sandie.ogg',
      'File:Guqin-Zuiyu Changwan.ogg'
    ],
    searchQueries: ['guqin traditional', 'guzheng chinese music'],
    seekSec: 16
  },
  {
    trackId: 'erhu_china',
    title: 'Erquan Yingyue — Expressive Chinese Erhu',
    region: 'East Asia',
    preferredFiles: [
      'File:二泉映月.ogg',
      'File:江河水.ogg',
      'File:雨打芭蕉.ogg'
    ],
    searchQueries: ['erhu chinese', 'chinese traditional erhu'],
    seekSec: 18
  },
  {
    trackId: 'gayageum_korea',
    title: 'Gayageum — Traditional Korean 12-String Zither',
    region: 'East Asia',
    preferredFiles: [
      'File:Traditional gayageum play.ogg',
      'File:Janggu.ogg'
    ],
    searchQueries: ['gayageum', 'korean traditional music'],
    seekSec: 4
  },
  {
    trackId: 'morin_khuur_mongolia',
    title: 'Steppe Overtone & Khoomei — Mongolia & Tuva',
    region: 'Inner Asia',
    preferredFiles: [
      'File:Overtone singing - Tuvan Sygyt.ogg',
      'File:Throat singing - Tuvan Chylandyk style.ogg',
      'File:Zuun Langiin Joroo Luus.ogg'
    ],
    searchQueries: ['tuvan throat singing', 'mongolian folk music'],
    seekSec: 2
  },
  {
    trackId: 'oud_arabic',
    title: 'Maqam Taqsim — Classical Arabic Oud',
    region: 'Middle East & North Africa',
    preferredFiles: [
      'File:Oud music by Andy R. Jordan 2v2.mp3',
      'File:OUD.ogg',
      'File:Oud music by Andy R. Jordan 1V2 long.mp3'
    ],
    searchQueries: ['oud arabic music', 'oud maqam'],
    seekSec: 6
  },
  {
    trackId: 'darbuka_middle_east',
    title: 'Darbuka — Middle Eastern Goblet Drum Rhythms',
    region: 'Middle East & North Africa',
    preferredFiles: [
      'File:Darbuka.ogg',
      'File:Baladi Ejemplo.ogg',
      'File:Ayub Ejemplo.ogg'
    ],
    searchQueries: ['darbuka rhythm', 'goblet drum arabic'],
    seekSec: 0
  },
  {
    trackId: 'santoor_persia',
    title: 'Concertino for Santur — Persian Hammered Dulcimer',
    region: 'Persia & Iranian Plateau',
    preferredFiles: [
      'File:Sadeghi-Dehlavi-Concertino for Santur.ogg',
      'File:Soroode Shahanshahi Iran (santoor).ogg',
      'File:Payvar-Dehlavi-Concertino for Santur.ogg'
    ],
    searchQueries: ['persian santur', 'santoor iran'],
    seekSec: 12
  },
  {
    trackId: 'duduk_armenia',
    title: 'Apricot-Wood Duduk — Armenian Soul Melody',
    region: 'Caucasus',
    preferredFiles: [
      'File:Sound of Armenian Duduk.ogg',
      'File:SERGO.TEL - April - duduk-improvisation2.ogg'
    ],
    searchQueries: ['armenian duduk', 'duduk music'],
    seekSec: 10
  },
  {
    trackId: 'saz_turkey',
    title: 'Bağlama Saz — Anatolian Long-Necked Lute',
    region: 'Anatolia',
    preferredFiles: [
      'File:Saz (sonido del instrumento).ogg',
      'File:Husseyni Saz Semayissi .ogg'
    ],
    searchQueries: ['turkish saz baglama', 'turkish folk music'],
    seekSec: 6
  },
  {
    trackId: 'komuz_central_asia',
    title: 'Silk Road Ensemble — Central Asian Lutes & Percussion',
    region: 'Central Asia',
    preferredFiles: [
      'File:Uzbek music.ogg',
      'File:Ustad Gada Mohammad - Rababa.ogg'
    ],
    searchQueries: ['uzbek music', 'central asian rubab komuz'],
    seekSec: 16
  },
  {
    trackId: 'gamelan_indonesia',
    title: 'Balinese Gamelan — Shimmering Bronze Metallophones',
    region: 'Southeast Asia',
    preferredFiles: [
      'File:Bali xylophone.ogg',
      'File:Gendér Wayang (1928).ogg'
    ],
    searchQueries: ['balinese gamelan', 'javanese gamelan'],
    seekSec: 12
  },
  {
    trackId: 'khaen_southeast_asia',
    title: 'Piphat Temple Ensemble — Mainland Southeast Asia',
    region: 'Southeast Asia',
    preferredFiles: [
      'File:Piphat in Wat Khung Taphao.ogg',
      'File:Kaen吃.ogg'
    ],
    searchQueries: ['thai piphat music', 'khaen southeast asia'],
    seekSec: 22
  },
  {
    trackId: 'dan_bau_vietnam',
    title: 'Lên Ngàn — Vietnamese Đàn Bầu Monochord',
    region: 'Southeast Asia',
    preferredFiles: [
      'File:Len ngan - Thanh Tung.ogg',
      'File:Những Hạt Giống Mới.ogg'
    ],
    searchQueries: ['vietnamese monochord', 'vietnamese traditional music'],
    seekSec: 16
  },
  {
    trackId: 'kora_west_africa',
    title: 'Mandé Griot Instrumental — West African Balafon & Strings',
    region: 'West Africa',
    preferredFiles: [
      'File:Le son du balafon de Neba Solo.ogg',
      'File:Le son de balafon sénoufo.ogg',
      'File:Allada (ISRC USUAN1500001).mp3'
    ],
    searchQueries: ['west african balafon', 'west african kora'],
    seekSec: 8
  },
  {
    trackId: 'djembe_balafon_africa',
    title: 'Sénoufo Djembe & Balafon — West African Polyrhythm',
    region: 'West & Central Africa',
    preferredFiles: [
      'File:Performance musicale sénoufo, balafon accompagné du djembé.ogg',
      'File:Djembee2.ogg',
      'File:Djembe accompaniment.ogg'
    ],
    searchQueries: ['djembe rhythm', 'west african balafon djembe'],
    seekSec: 4
  },
  {
    trackId: 'mbira_southern_africa',
    title: 'Shona Mbira (Saungweme & Nyamaropa Tuning)',
    region: 'Southern & East Africa',
    preferredFiles: [
      'File:Kalimba Saungweme.ogg',
      'File:Kalimba Mavembe (C Phrygian Mode).ogg',
      'File:Kalimba Nyamaropa (C Mixolydian mode).ogg'
    ],
    searchQueries: ['mbira shona', 'kalimba nyamaropa'],
    seekSec: 0
  },
  {
    trackId: 'krar_ethiopia',
    title: 'East African Acoustic Pluck & Groove',
    region: 'Horn & East Africa',
    preferredFiles: [
      'File:John Bartmann - 07 - African Moon.ogg',
      'File:John Bartmann - 02 - Happy African Village.ogg',
      'File:John Bartmann - 15 - West in Africa.ogg'
    ],
    searchQueries: ['african acoustic music', 'ethiopian folk music'],
    seekSec: 14
  },
  {
    trackId: 'valiha_madagascar',
    title: 'Iny Hono Izy Ravorona — Malagasy Bamboo Valiha',
    region: 'Madagascar & Indian Ocean',
    preferredFiles: [
      'File:Old Lullaby - Iny Hono Izy Ravorona - Take Him-Her With You O Bird (Bamboo Valiha).ogg',
      'File:OldMalagasyFolkSongDiavolanaSteelStringValiha.ogg'
    ],
    searchQueries: ['bamboo valiha madagascar', 'malagasy folk music'],
    seekSec: 8
  },
  {
    trackId: 'bagpipes_celtic',
    title: 'Skye Boat Song — Scottish Highland Bagpipes',
    region: 'Celtic & British Isles',
    preferredFiles: [
      'File:Skye Boat Song.ogg',
      'File:Ladmirault - Variation sur des airs de biniou trégorois.flac'
    ],
    searchQueries: ['highland bagpipes', 'celtic bagpipes'],
    seekSec: 4
  },
  {
    trackId: 'celtic_harp',
    title: 'Achaidh Cheide — Traditional Irish Acoustic Air',
    region: 'Ireland & Atlantic Europe',
    preferredFiles: [
      'File:Achaidh Cheide (ISRC USUAN1100340).mp3',
      'File:Balletto detto Il conte Orlando.ogg'
    ],
    searchQueries: ['irish folk music', 'celtic harp'],
    seekSec: 10
  },
  {
    trackId: 'flamenco_guitar',
    title: 'Tango de Triana — Andalusian Flamenco Guitar',
    region: 'Iberia & Mediterranean',
    preferredFiles: [
      'File:Tango de triana.ogg',
      'File:JCZA - JCzarnecki-Flamenco.ogg',
      'File:VerdialesSerak.ogg'
    ],
    searchQueries: ['flamenco guitar', 'andalusian flamenco'],
    seekSec: 4
  },
  {
    trackId: 'nyckelharpa_nordic',
    title: 'Swedish Nyckelharpa — Nordic Keyed Fiddle',
    region: 'Nordic & Baltic Europe',
    preferredFiles: [
      'File:Sound example Nyckelharpa - SMV - X5361.wav',
      'File:Sound example Nyckelharpa - SMV - M3522.wav'
    ],
    searchQueries: ['nyckelharpa', 'nordic folk fiddle'],
    seekSec: 6
  },
  {
    trackId: 'alphorn_alpine',
    title: 'Mountain Tulnic & Alpine Wooden Horn',
    region: 'Alpine Europe',
    preferredFiles: [
      'File:Anica Drăgoi - A porcilor (Tulnic).ogg',
      'File:The original German yodel ZS V78-0637.wav'
    ],
    searchQueries: ['alphorn', 'tulnic mountain horn'],
    seekSec: 1
  },
  {
    trackId: 'accordion_musette',
    title: 'Parisian — French Solo Accordion Musette',
    region: 'Western Europe',
    preferredFiles: [
      'File:Parisian (ISRC USUAN1100120).mp3',
      'File:Duet Musette (ISRC USUAN1100250).mp3',
      'File:Paul De Bra - Vivaldi\'s Spring, RV 269 - III. Allegro (Accordion Orchestra).ogg'
    ],
    searchQueries: ['solo accordion french', 'musette accordion'],
    seekSec: 3
  },
  {
    trackId: 'balalaika_slavic',
    title: 'Korobeiniki — Eastern European Folk Ensemble',
    region: 'Slavic & Eastern Europe',
    preferredFiles: [
      'File:Nikolaj Alekseevič Nekrasov - Korobeiniki.ogg',
      'File:Tumbalalaika.ogg'
    ],
    searchQueries: ['balalaika folk', 'korobeiniki folk'],
    seekSec: 12
  },
  {
    trackId: 'bouzouki_greek',
    title: 'Tha Se Klepso — Greek Rebetiko Bouzouki',
    region: 'Greece & Eastern Mediterranean',
    preferredFiles: [
      'File:Tha Se Klepso, Rebetiko.ogg',
      'File:Neo Hasapaki, Rebetiko.ogg',
      'File:The Mountain Road - Medium - Bouzouki.ogg'
    ],
    searchQueries: ['rebetiko bouzouki', 'greek bouzouki'],
    seekSec: 8
  },
  {
    trackId: 'balkan_folk',
    title: 'Oj Javore i Kolo — Traditional Balkan Dance',
    region: 'Balkans & Southeastern Europe',
    preferredFiles: [
      'File:Oj javore i kolo - Cicvarici.ogg',
      'File:USAFB Czardas.ogg'
    ],
    searchQueries: ['balkan folk kolo', 'balkan traditional music'],
    seekSec: 14
  },
  {
    trackId: 'bandoneon_tango',
    title: 'Solo Bandoneón — Rioplatense Tango Bellows',
    region: 'Southern Cone (Argentina & Uruguay)',
    preferredFiles: [
      'File:Ettore Petrolini «Gastone» (versione strumentale per bandoneon).ogg',
      'File:Bandoneón.ogg',
      'File:Tango de Manzana (ISRC USUAN1100404).mp3'
    ],
    searchQueries: ['bandoneon tango', 'argentine tango'],
    seekSec: 10
  },
  {
    trackId: 'zampona_andean',
    title: 'Sikus Malta — Andean Zampoña Panpipe Ensemble',
    region: 'Central Andes',
    preferredFiles: [
      'File:Interpretación del tema "29 de setiembre" ejecutada con sikus Malta - Sonido conjunto de Ira y Arka.wav',
      'File:Registro sonoro del Bombo que acompaña a los Sikus en el Sikuri.wav'
    ],
    searchQueries: ['andean sikus panpipe', 'zampona andean'],
    seekSec: 10
  },
  {
    trackId: 'charango_andean',
    title: 'Peras Peras — Cusco Andean Folk Strings',
    region: 'Andean Highlands',
    preferredFiles: [
      'File:04 Peras peras.wav',
      'File:La Ñusta - Huaynito - Velarde y Medina - Lima 23 Septiembre 1913.ogg'
    ],
    searchQueries: ['andean huayno', 'charango andean'],
    seekSec: 5
  },
  {
    trackId: 'samba_brazil',
    title: 'Choro Carioca — Brazilian Acoustic Strings & Rhythm',
    region: 'Brazil',
    preferredFiles: [
      'File:03 - Cinus Laurent - Choro n°1.ogg',
      'File:Samba de fato 1932.ogg',
      'File:1 x 0 Pixinguinha e Benedito.ogg'
    ],
    searchQueries: ['brazilian choro', 'brazilian samba'],
    seekSec: 10
  },
  {
    trackId: 'marimba_latin',
    title: 'Las Chiapanecas — Latin American Wooden Marimba',
    region: 'Mesoamerica & Central America',
    preferredFiles: [
      'File:Chiapanecas marimba.ogg',
      'File:Attraction Marimba.ogg',
      'File:Exemple marimba.ogg'
    ],
    searchQueries: ['marimba chiapanecas', 'marimba music'],
    seekSec: 10
  },
  {
    trackId: 'steelpan_caribbean',
    title: 'Calypso Rhythm — Caribbean Island Groove',
    region: 'Caribbean',
    preferredFiles: [
      'File:Court House Scandal, Calypso.ogg',
      'File:Calypso (moon).ogg',
      'File:Jimbyá Ingratitude, Calypso.ogg'
    ],
    searchQueries: ['caribbean calypso', 'steelpan calypso'],
    seekSec: 6
  },
  {
    trackId: 'banjo_north_america',
    title: 'Appalachian Old-Time Banjo',
    region: 'North America',
    preferredFiles: [
      'File:Don\'tLetYourDealGoDown2.ogg',
      'File:Banjo.ogg',
      'File:Tom Turpin - Vess L. Ossman - The Buffalo Rag.ogg'
    ],
    searchQueries: ['appalachian banjo', 'old time banjo'],
    seekSec: 12
  },
  {
    trackId: 'didgeridoo_australia',
    title: 'Eucalyptus Didgeridoo — Australian Circular Drone',
    region: 'Australia',
    preferredFiles: [
      'File:Didgeridoo sound.ogg',
      'File:Hidden Tribe - Didgeridoo 1 Live.ogg',
      'File:Hangklang Didgeridoospiel.ogg'
    ],
    searchQueries: ['didgeridoo live', 'australian didgeridoo'],
    seekSec: 4
  },
  {
    trackId: 'polynesian_pacific',
    title: 'Pacific Island Ukulele — Sunlit Oceanic Melody',
    region: 'Polynesia & Pacific Islands',
    preferredFiles: [
      'File:Ukulele playing.ogg',
      'File:Madam Alapai, Henry N. Clark - Aloha Oe.ogg',
      'File:Ukulele exemple resonateur.ogg'
    ],
    searchQueries: ['ukulele playing', 'hawaiian polynesian music'],
    seekSec: 2
  }
];

const BAD_TITLE_RE = /^File:([a-z]{2,3}(-[a-z]{2,4})?[-_]|LL-Q)|pronunciation|spoken|wikipedia|interview|lecture|speech|declaration|proclamation|navy band|anthem|audiobook|chapter|\.(mid|midi|webm|ogv|svg|jpg|png|pdf|djvu)$/i;
const GOOD_EXT_RE = /\.(ogg|oga|opus|mp3|wav|flac|m4a)$/i;
const OPEN_LICENSE_RE = /(cc0|cc[- ]?by|public domain|^pd$|gfdl|free art|fal|gpl)/i;

function cleanHtmlText(val, maxLen = 100) {
  return String(val || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

async function fetchCommonsFileInfo(titles) {
  if (!titles || !titles.length) return [];
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&titles=' +
    encodeURIComponent(titles.join('|')) +
    '&prop=imageinfo&iiprop=url|extmetadata|mime|size|duration&format=json&redirects=1';
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`Commons imageinfo HTTP ${res.status}`);
  const json = await res.json();
  const pages = Object.values(json?.query?.pages || {});
  const byTitle = new Map();
  for (const p of pages) {
    const ii = p.imageinfo?.[0];
    if (!ii || !ii.url) continue;
    byTitle.set(p.title, {
      title: p.title,
      url: ii.url,
      size: Number(ii.size || 0),
      mime: String(ii.mime || ''),
      duration: Number(ii.duration || 0),
      artist: cleanHtmlText(ii.extmetadata?.Artist?.value, 80) || 'Wikimedia Commons Contributor',
      license: cleanHtmlText(ii.extmetadata?.LicenseShortName?.value, 48) || 'CC BY-SA / Public Domain'
    });
  }
  // Preserve requested preference order
  const ordered = [];
  for (const t of titles) {
    if (byTitle.has(t)) ordered.push(byTitle.get(t));
  }
  for (const [k, v] of byTitle.entries()) {
    if (!ordered.some((o) => o.title === k)) ordered.push(v);
  }
  return ordered;
}

async function searchCommonsAudio(query) {
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=12&gsrsearch=' +
    encodeURIComponent(`${query} filetype:audio`) +
    '&prop=imageinfo&iiprop=url|extmetadata|mime|size|duration&format=json';
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) return [];
  const json = await res.json();
  const out = [];
  for (const p of Object.values(json?.query?.pages || {})) {
    const ii = p.imageinfo?.[0];
    if (!ii || !ii.url) continue;
    const info = {
      title: p.title,
      url: ii.url,
      size: Number(ii.size || 0),
      mime: String(ii.mime || ''),
      duration: Number(ii.duration || 0),
      artist: cleanHtmlText(ii.extmetadata?.Artist?.value, 80) || 'Wikimedia Commons Contributor',
      license: cleanHtmlText(ii.extmetadata?.LicenseShortName?.value, 48) || 'Open License'
    };
    if (!isAcceptableAudioCandidate(info)) continue;
    out.push(info);
  }
  return out;
}

function isAcceptableAudioCandidate(info) {
  if (!info || !info.url || !info.title) return false;
  if (!GOOD_EXT_RE.test(info.title)) return false;
  if (BAD_TITLE_RE.test(info.title)) return false;
  if (/midi/i.test(info.mime)) return false;
  if (info.mime && !/^(audio\/|application\/ogg)/i.test(info.mime)) return false;
  if (info.size <= 40000 || info.size > 45_000_000) return false;
  if (info.duration > 0 && info.duration < 8) return false;
  if (info.license && !OPEN_LICENSE_RE.test(info.license)) return false;
  return true;
}

async function downloadWithRetry(url, destPath, retries = 5) {
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 40000) {
    return destPath;
  }
  let lastErr;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (res.status === 429 || res.status >= 500) {
        const retryAfter = Number(res.headers.get('retry-after'));
        const waitMs = Number.isFinite(retryAfter) && retryAfter > 0
          ? Math.min(15000, retryAfter * 1000)
          : Math.min(12000, 2200 * attempt);
        lastErr = new Error(`HTTP ${res.status}`);
        await sleep(waitMs);
        continue;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length <= 40000) throw new Error(`Downloaded file too small (${buf.length}B)`);
      fs.writeFileSync(destPath, buf);
      return destPath;
    } catch (err) {
      lastErr = err;
      await sleep(1500 * attempt);
    }
  }
  throw lastErr;
}

function analyzeAudioFile(filePath) {
  const res = spawnSync(
    FFMPEG_BIN,
    ['-hide_banner', '-i', filePath, '-af', 'volumedetect', '-f', 'null', '-'],
    { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 }
  );
  const stderr = res.stderr || '';
  const meanMatch = stderr.match(/mean_volume:\s*(-?\d+(?:\.\d+)?)\s*dB/);
  const maxMatch = stderr.match(/max_volume:\s*(-?\d+(?:\.\d+)?)\s*dB/);
  const durMatch = stderr.match(/Duration:\s*(\d{2}):(\d{2}):(\d{2}\.\d+)/);
  const durationSec = durMatch
    ? parseInt(durMatch[1], 10) * 3600 + parseInt(durMatch[2], 10) * 60 + parseFloat(durMatch[3])
    : 0;
  return {
    ok: res.status === 0,
    meanVolumeDb: meanMatch ? parseFloat(meanMatch[1]) : -99,
    maxVolumeDb: maxMatch ? parseFloat(maxMatch[1]) : -99,
    durationSec: Math.round(durationSec * 100) / 100
  };
}

function encodeMusicSnippet(rawPath, outPath, seekSec = 0) {
  const probe = analyzeAudioFile(rawPath);
  const srcDur = probe.durationSec || 20;
  // Choose a safe musical start offset that always leaves >= 12s when available
  let startOffset = 0;
  if (srcDur > 20 && seekSec > 0) {
    startOffset = Math.min(seekSec, Math.max(0, srcDur - 13.5));
  }
  const available = Math.max(8, srcDur - startOffset);
  const targetDur = Math.min(12, available);
  const fadeOutStart = Math.max(0.5, Number((targetDur - 1.2).toFixed(2)));

  const filterChain = [
    'silenceremove=start_periods=1:start_threshold=-42dB:start_duration=0.1',
    `atrim=0:${targetDur.toFixed(2)}`,
    'asetpts=PTS-STARTPTS',
    'loudnorm=I=-16:TP=-1.5:LRA=11',
    `afade=t=in:st=0:d=0.25`,
    `afade=t=out:st=${fadeOutStart}:d=1.2`
  ].join(',');

  const args = [
    '-y',
    '-hide_banner',
    '-loglevel', 'error'
  ];
  if (startOffset > 0.5) {
    args.push('-ss', startOffset.toFixed(2));
  }
  args.push(
    '-i', rawPath,
    '-vn',
    '-t', (targetDur + 1.5).toFixed(2),
    '-af', filterChain,
    '-c:a', 'aac',
    '-b:a', '64k',
    '-ar', '44100',
    '-ac', '2',
    '-movflags', '+faststart',
    outPath
  );

  execFileSync(FFMPEG_BIN, args, { stdio: 'pipe', timeout: 45000 });

  const stats = fs.statSync(outPath);
  const check = analyzeAudioFile(outPath);
  if (stats.size < 30000) {
    throw new Error(`Encoded .m4a too small (${stats.size} bytes)`);
  }
  if (!check.ok || check.meanVolumeDb <= -35 || check.durationSec < 6.5) {
    throw new Error(
      `Verification failed (mean=${check.meanVolumeDb}dB, dur=${check.durationSec}s)`
    );
  }
  return {
    bytes: stats.size,
    durationSec: check.durationSec,
    meanVolumeDb: check.meanVolumeDb
  };
}

async function buildMusicAssets() {
  const manifestPath = path.join(musicOutDir, 'manifest.json');
  const existing = fs.existsSync(manifestPath)
    ? JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
    : {};
  const manifest = {};

  console.log(`\n[music] Preparing ${MUSIC_TRACKS.length} authentic recorded world music tracks...`);

  // Batch fetch preferred Wikimedia Commons imageinfo to minimize API calls
  const allPreferred = [];
  for (const t of MUSIC_TRACKS) {
    for (const f of t.preferredFiles) allPreferred.push(f);
  }
  const infoMap = new Map();
  for (let i = 0; i < allPreferred.length; i += 25) {
    const batch = allPreferred.slice(i, i + 25);
    const items = await fetchCommonsFileInfo(batch);
    for (const it of items) infoMap.set(it.title, it);
    await sleep(250);
  }

  let fetchedNow = 0;
  let reused = 0;
  const failures = [];

  for (const track of MUSIC_TRACKS) {
    const outFile = `assets/audio/music/${track.trackId}.m4a`;
    const outAbs = path.join(rootDir, outFile);

    if (!FORCE && existing[track.trackId] && fs.existsSync(outAbs) && fs.statSync(outAbs).size > 30000) {
      const check = analyzeAudioFile(outAbs);
      if (check.ok && check.meanVolumeDb > -35 && check.durationSec >= 6.5) {
        manifest[track.trackId] = existing[track.trackId];
        reused += 1;
        console.log(`  [cached] ${track.trackId} (${Math.round(fs.statSync(outAbs).size / 1024)} KB, ${check.durationSec}s, ${check.meanVolumeDb} dB)`);
        continue;
      }
    }

    // Build prioritized candidate list: curated preferred files first, then live Commons search
    const candidates = [];
    for (const pref of track.preferredFiles) {
      const info = infoMap.get(pref);
      if (info && isAcceptableAudioCandidate(info)) {
        candidates.push(info);
      }
    }
    if (candidates.length === 0) {
      for (const q of track.searchQueries || []) {
        const more = await searchCommonsAudio(q);
        for (const m of more) {
          if (!candidates.some((c) => c.title === m.title)) candidates.push(m);
        }
        await sleep(200);
      }
    }

    let succeeded = false;
    for (const cand of candidates) {
      try {
        const ext = path.extname(cand.title) || '.ogg';
        const hash = crypto.createHash('sha1').update(cand.title).digest('hex').slice(0, 10);
        const rawAbs = path.join(rawCacheDir, `${track.trackId}_${hash}${ext}`);
        await downloadWithRetry(cand.url, rawAbs);

        // Try preferred seek offset first, then fallback to startOffset = 0 if quiet
        let encoded;
        try {
          encoded = encodeMusicSnippet(rawAbs, outAbs, track.seekSec || 0);
        } catch {
          encoded = encodeMusicSnippet(rawAbs, outAbs, 0);
        }

        manifest[track.trackId] = {
          trackId: track.trackId,
          file: outFile,
          title: track.title,
          region: track.region,
          performer: cand.artist,
          sourceFile: cand.title,
          license: cand.license,
          durationSec: encoded.durationSec,
          bytes: encoded.bytes,
          meanVolumeDb: encoded.meanVolumeDb
        };
        fetchedNow += 1;
        succeeded = true;
        console.log(
          `  [ok]     ${track.trackId} <= ${cand.title} (${Math.round(encoded.bytes / 1024)} KB, ${encoded.durationSec}s, ${encoded.meanVolumeDb} dB, ${cand.license})`
        );
        await sleep(220);
        break;
      } catch (err) {
        console.warn(`  [retry]  ${track.trackId} candidate ${cand.title} failed: ${err.message}`);
      }
    }

    if (!succeeded) {
      failures.push(track.trackId);
      console.error(`  [FAIL]   ${track.trackId} — no verified candidate succeeded!`);
    }
  }

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
  const totalBytes = Object.values(manifest).reduce((sum, m) => sum + (m.bytes || 0), 0);
  console.log(
    `[music] Done: ${Object.keys(manifest).length}/${MUSIC_TRACKS.length} tracks verified (${fetchedNow} new, ${reused} cached, ${failures.length} failed), total ${(totalBytes / (1024 * 1024)).toFixed(2)} MB.`
  );
  if (failures.length) {
    throw new Error(`Failed music tracks: ${failures.join(', ')}`);
  }
  return manifest;
}

// ============================================================================
// PART 2: Native Studio Voice Spoken Greetings for All 197 Nations
// ============================================================================

// Transliterate Serbian Cyrillic -> Serbian Latin so Croatian/Serbian studio voice Lana speaks natively
const SERBIAN_CYR_MAP = {
  А: 'A', Б: 'B', В: 'V', Г: 'G', Д: 'D', Ђ: 'Đ', Е: 'E', Ж: 'Ž', З: 'Z', И: 'I',
  Ј: 'J', К: 'K', Л: 'L', Љ: 'Lj', М: 'M', Н: 'N', Њ: 'Nj', О: 'O', П: 'P', Р: 'R',
  С: 'S', Т: 'T', Ћ: 'Ć', У: 'U', Ф: 'F', Х: 'H', Ц: 'C', Ч: 'Č', Џ: 'Dž', Ш: 'Š',
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ђ: 'đ', е: 'e', ж: 'ž', з: 'z', и: 'i',
  ј: 'j', к: 'k', л: 'l', љ: 'lj', м: 'm', н: 'n', њ: 'nj', о: 'o', п: 'p', р: 'r',
  с: 's', т: 't', ћ: 'ć', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'č', џ: 'dž', ш: 'š'
};

function transliterateSerbian(str) {
  return String(str || '').replace(/./g, (ch) => SERBIAN_CYR_MAP[ch] ?? ch);
}

function isMostlyLatin(str) {
  const letters = String(str || '').replace(/[^a-zA-Z\u00C0-\u024F\u1E00-\u1EFF]/g, '');
  const nonSpace = String(str || '').replace(/[\s!?.,¡¿'"()\-/—–:;·]+/g, '');
  return nonSpace.length > 0 && letters.length / nonSpace.length >= 0.72;
}

function cleanPhoneticLatin(str) {
  return String(str || '')
    .replace(/ħ/g, 'h').replace(/Ħ/g, 'H')
    .replace(/ġ/g, 'gi').replace(/Ġ/g, 'Gi')
    .replace(/ə/g, 'e').replace(/Ə/g, 'E')
    .replace(/ş/g, 'sh').replace(/Ş/g, 'Sh')
    .replace(/ğ/g, 'g').replace(/Ğ/g, 'G')
    .replace(/ň/g, 'n').replace(/Ň/g, 'N')
    .replace(/’/g, "'")
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Extract the concise greeting portion (first 1–2 short greeting clauses) from romanized strings
function extractCleanRomanizedGreeting(greeting) {
  const rom = String(greeting?.romanized || '').trim();
  if (!rom) return 'Hello!';
  // Take up to first exclamation/period sentence, or first 2 short exclamations if total <= 42 chars
  const parts = rom.split(/(?<=[!?])\s+/).filter(Boolean);
  let chosen = parts[0] || rom;
  if (parts.length >= 2 && (chosen + ' ' + parts[1]).length <= 36 && !/[A-Z]{3,}/.test(parts[1])) {
    chosen = `${chosen} ${parts[1]}`;
  }
  // If hyphenated ALL-CAPS pronunciation guide (e.g. "JAHM-boh!"), normalize casing cleanly
  if (/[A-Z]{2,}/.test(chosen) && chosen.includes('-')) {
    chosen = chosen
      .replace(/-/g, '')
      .toLowerCase()
      .replace(/(^|[.!?]\s+)([a-z])/g, (_, p, c) => p + c.toUpperCase());
  }
  return cleanPhoneticLatin(chosen);
}

// Curated clean phonetic greetings for non-Latin languages lacking native macOS voices
const PHONETIC_NATIVE_OVERRIDES = {
  'am-ET': { voice: 'Alice', voiceLabel: 'Italian Phonetic · Alice', text: 'Selam!' },
  'dv-MV': { voice: 'Alice', voiceLabel: 'Italian Phonetic · Alice', text: 'Assalaamu alaikum!' },
  'dz-BT': { voice: 'Alice', voiceLabel: 'Italian Phonetic · Alice', text: 'Kuzuzangpo la!' },
  'fa-IR': { voice: 'Mónica', voiceLabel: 'Spanish Phonetic · Mónica', text: 'Salam! Khosh amadid!' },
  'fa-AF': { voice: 'Mónica', voiceLabel: 'Spanish Phonetic · Mónica', text: 'Salam! Khosh amadid!' },
  'hy-AM': { voice: 'Alice', voiceLabel: 'Italian Phonetic · Alice', text: 'Barev Dzez!' },
  'ka-GE': { voice: 'Alice', voiceLabel: 'Italian Phonetic · Alice', text: 'Gamarjoba!' },
  'km-KH': { voice: 'Mónica', voiceLabel: 'Spanish Phonetic · Mónica', text: 'Choum reap sour!' },
  'lo-LA': { voice: 'Alice', voiceLabel: 'Italian Phonetic · Alice', text: 'Sabaidee!' },
  'mn-MN': { voice: 'Alice', voiceLabel: 'Italian Phonetic · Alice', text: 'Sain bainuu!' },
  'my-MM': { voice: 'Alice', voiceLabel: 'Italian Phonetic · Alice', text: 'Mingalaba!' },
  'si-LK': { voice: 'Alice', voiceLabel: 'Italian Phonetic · Alice', text: 'Ayubowan!' },
  'tg-TJ': { voice: 'Mónica', voiceLabel: 'Spanish Phonetic · Mónica', text: 'Salom! Khush omaded!' },
  'ne-NP': { voice: 'Lekha', voiceLabel: 'Devanagari Voice · Lekha', text: 'नमस्ते!' },
  'ur-PK': { voice: 'Majed', voiceLabel: 'Arabic-Script Voice · Majed', text: 'السلام عليكم!' },
  'ky-KG': { voice: 'Aru', voiceLabel: 'Kazakh-Kyrgyz Voice · Aru', text: 'Саламатсызбы!' },
  'be-BY': { voice: 'Milena', voiceLabel: 'East Slavic Voice · Milena', text: 'Прывитанне! Витаем!' },
  'mk-MK': { voice: 'Daria', voiceLabel: 'South Slavic Voice · Daria', text: 'Здраво! Добредойдовте!' },
  'ga-IE': { voice: 'Moira', voiceLabel: 'Irish Accent · Moira', text: 'Jee-a gwit! Kayd meela fawl-cha!' }
};

const AMERICAS_SPANISH_ISO2 = new Set([
  'AR', 'BO', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'SV', 'GT', 'HN', 'MX', 'NI', 'PA', 'PY', 'PE', 'UY', 'VE'
]);

function resolveCountryVoicePlan(country) {
  const iso2 = String(country.iso2 || '').toUpperCase();
  const g = country.greeting || {};
  const langTag = String(g.langTag || 'en-US').trim();
  const lowerTag = langTag.toLowerCase();
  const baseLang = lowerTag.split('-')[0];
  const rawNative = String(g.native || 'Hello!').trim();

  // 1. Special phonetic / cross-script curated overrides
  if (PHONETIC_NATIVE_OVERRIDES[langTag]) {
    const o = PHONETIC_NATIVE_OVERRIDES[langTag];
    return {
      voice: o.voice,
      voiceLabel: o.voiceLabel,
      voiceSource: 'Phonetic Voice Guide',
      spokenText: o.text,
      langTag
    };
  }

  // 2. Indigenous / Creole greetings whose langTag uses a colonial prefix (fr-ML, fr-SN, en-GH, en-NG, etc.)
  if (lowerTag === 'fr-ml' || lowerTag === 'fr-sn' || lowerTag === 'en-gh' || lowerTag === 'en-ng') {
    return {
      voice: 'Alice',
      voiceLabel: 'Pure-Vowel Phonetic · Alice',
      voiceSource: 'Phonetic Voice Guide',
      spokenText: cleanPhoneticLatin(rawNative),
      langTag
    };
  }
  if (lowerTag === 'fr-mu' || lowerTag === 'fr-sc' || lowerTag === 'ht-ht') {
    return {
      voice: 'Thomas',
      voiceLabel: 'Creole Phonetic · Thomas',
      voiceSource: 'Phonetic Voice Guide',
      spokenText: rawNative,
      langTag
    };
  }
  if (lowerTag === 'ms-sg') {
    return {
      voice: 'Amira',
      voiceLabel: 'Malay · Amira',
      voiceSource: 'Native Studio Voice',
      spokenText: 'Selamat datang!',
      langTag
    };
  }

  // 3. Verified Native macOS Studio Voices (exact & base-language match)
  const nativeMap = {
    ja: () => ({ voice: 'Kyoko', voiceLabel: 'Japanese · Kyoko', spokenText: rawNative }),
    hi: () => ({ voice: 'Lekha', voiceLabel: 'Hindi · Lekha', spokenText: rawNative }),
    bn: () => ({ voice: 'Piya', voiceLabel: 'Bengali · Piya', spokenText: rawNative }),
    ta: () => ({ voice: 'Vani', voiceLabel: 'Tamil · Vani', spokenText: rawNative }),
    te: () => ({ voice: 'Geeta', voiceLabel: 'Telugu · Geeta', spokenText: rawNative }),
    kn: () => ({ voice: 'Soumya', voiceLabel: 'Kannada · Soumya', spokenText: rawNative }),
    ar: () => ({ voice: 'Majed', voiceLabel: 'Arabic · Majed', spokenText: rawNative }),
    zh: () => {
      if (lowerTag === 'zh-tw') return { voice: 'Meijia', voiceLabel: 'Mandarin (Taiwan) · Meijia', spokenText: rawNative };
      if (lowerTag === 'zh-hk') return { voice: 'Sinji', voiceLabel: 'Cantonese · Sinji', spokenText: rawNative };
      return { voice: 'Tingting', voiceLabel: 'Mandarin · Tingting', spokenText: rawNative };
    },
    ko: () => ({ voice: 'Yuna', voiceLabel: 'Korean · Yuna', spokenText: rawNative }),
    th: () => ({
      voice: 'Kanya',
      voiceLabel: 'Thai · Kanya',
      spokenText: rawNative.replace(/\s*\/\s*/g, ', ')
    }),
    vi: () => ({ voice: 'Linh', voiceLabel: 'Vietnamese · Linh', spokenText: rawNative }),
    id: () => ({ voice: 'Damayanti', voiceLabel: 'Indonesian · Damayanti', spokenText: rawNative }),
    ms: () => ({ voice: 'Amira', voiceLabel: 'Malay · Amira', spokenText: rawNative }),
    el: () => ({ voice: 'Melina', voiceLabel: 'Greek · Melina', spokenText: rawNative }),
    tr: () => ({ voice: 'Yelda', voiceLabel: 'Turkish · Yelda', spokenText: rawNative }),
    he: () => ({ voice: 'Carmit', voiceLabel: 'Hebrew · Carmit', spokenText: rawNative }),
    ru: () => ({ voice: 'Milena', voiceLabel: 'Russian · Milena', spokenText: rawNative }),
    uk: () => ({ voice: 'Lesya', voiceLabel: 'Ukrainian · Lesya', spokenText: rawNative }),
    kk: () => ({ voice: 'Aru', voiceLabel: 'Kazakh · Aru', spokenText: rawNative }),
    fr: () => {
      if (iso2 === 'CA' || lowerTag === 'fr-ca') {
        return { voice: 'Amélie', voiceLabel: 'French (Canada) · Amélie', spokenText: rawNative };
      }
      return { voice: 'Thomas', voiceLabel: 'French · Thomas', spokenText: rawNative };
    },
    de: () => ({ voice: 'Anna', voiceLabel: 'German · Anna', spokenText: rawNative }),
    it: () => ({ voice: 'Alice', voiceLabel: 'Italian · Alice', spokenText: rawNative }),
    es: () => {
      if (AMERICAS_SPANISH_ISO2.has(iso2) || lowerTag === 'es-mx' || lowerTag === 'es-419') {
        return { voice: 'Paulina', voiceLabel: 'Spanish (Americas) · Paulina', spokenText: rawNative };
      }
      return { voice: 'Mónica', voiceLabel: 'Spanish · Mónica', spokenText: rawNative };
    },
    pt: () => {
      if (iso2 === 'BR') return { voice: 'Luciana', voiceLabel: 'Portuguese (Brazil) · Luciana', spokenText: rawNative };
      return { voice: 'Joana', voiceLabel: 'Portuguese · Joana', spokenText: rawNative };
    },
    ca: () => ({ voice: 'Montse', voiceLabel: 'Catalan · Montse', spokenText: rawNative }),
    nl: () => {
      if (iso2 === 'BE' || lowerTag === 'nl-be') return { voice: 'Ellen', voiceLabel: 'Dutch (Belgium) · Ellen', spokenText: rawNative };
      return { voice: 'Xander', voiceLabel: 'Dutch · Xander', spokenText: rawNative };
    },
    sv: () => ({ voice: 'Alva', voiceLabel: 'Swedish · Alva', spokenText: rawNative }),
    nb: () => ({ voice: 'Nora', voiceLabel: 'Norwegian · Nora', spokenText: rawNative }),
    no: () => ({ voice: 'Nora', voiceLabel: 'Norwegian · Nora', spokenText: rawNative }),
    da: () => ({ voice: 'Sara', voiceLabel: 'Danish · Sara', spokenText: rawNative }),
    fi: () => ({ voice: 'Satu', voiceLabel: 'Finnish · Satu', spokenText: rawNative }),
    pl: () => ({ voice: 'Zosia', voiceLabel: 'Polish · Zosia', spokenText: rawNative }),
    cs: () => ({ voice: 'Zuzana', voiceLabel: 'Czech · Zuzana', spokenText: rawNative }),
    sk: () => ({ voice: 'Laura', voiceLabel: 'Slovak · Laura', spokenText: rawNative }),
    hu: () => ({ voice: 'Tünde', voiceLabel: 'Hungarian · Tünde', spokenText: rawNative }),
    ro: () => ({ voice: 'Ioana', voiceLabel: 'Romanian · Ioana', spokenText: rawNative }),
    hr: () => ({ voice: 'Lana', voiceLabel: 'Croatian · Lana', spokenText: rawNative }),
    bs: () => ({ voice: 'Lana', voiceLabel: 'Bosnian · Lana', spokenText: rawNative }),
    sr: () => ({
      voice: 'Lana',
      voiceLabel: 'Serbian · Lana',
      spokenText: transliterateSerbian(rawNative)
    }),
    bg: () => ({ voice: 'Daria', voiceLabel: 'Bulgarian · Daria', spokenText: rawNative }),
    sl: () => ({ voice: 'Tina', voiceLabel: 'Slovenian · Tina', spokenText: rawNative }),
    lt: () => ({ voice: 'Ona', voiceLabel: 'Lithuanian · Ona', spokenText: rawNative }),
    en: () => {
      if (iso2 === 'GB') return { voice: 'Daniel', voiceLabel: 'English (UK) · Daniel', spokenText: rawNative };
      if (iso2 === 'IE') return { voice: 'Moira', voiceLabel: 'English (Ireland) · Moira', spokenText: rawNative };
      if (iso2 === 'AU' || iso2 === 'NZ') return { voice: 'Karen', voiceLabel: 'English (Australia) · Karen', spokenText: rawNative };
      if (iso2 === 'ZA' || iso2 === 'ZW' || iso2 === 'NA' || iso2 === 'BW') {
        return { voice: 'Tessa', voiceLabel: 'English (South Africa) · Tessa', spokenText: rawNative };
      }
      if (iso2 === 'IN' || iso2 === 'PK' || iso2 === 'LK') {
        return { voice: 'Rishi', voiceLabel: 'English (India) · Rishi', spokenText: rawNative };
      }
      return { voice: 'Samantha', voiceLabel: 'English · Samantha', spokenText: rawNative };
    }
  };

  if (nativeMap[baseLang]) {
    const picked = nativeMap[baseLang]();
    return {
      ...picked,
      voiceSource: 'Native Studio Voice',
      langTag
    };
  }

  // 4. Sister-language & pure 5-vowel Phonetic Voice Guides for remaining world languages
  const textToSpeak = isMostlyLatin(rawNative)
    ? cleanPhoneticLatin(rawNative)
    : extractCleanRomanizedGreeting(g);

  // Sister-language phonetic mapping for super-natural pronunciation
  if (baseLang === 'et') {
    return { voice: 'Satu', voiceLabel: 'Finnic Phonetic · Satu', voiceSource: 'Phonetic Voice Guide', spokenText: rawNative, langTag };
  }
  if (baseLang === 'lv') {
    return { voice: 'Ona', voiceLabel: 'Baltic Phonetic · Ona', voiceSource: 'Phonetic Voice Guide', spokenText: rawNative, langTag };
  }
  if (baseLang === 'af') {
    return { voice: 'Xander', voiceLabel: 'Dutch-Afrikaans Phonetic · Xander', voiceSource: 'Phonetic Voice Guide', spokenText: rawNative, langTag };
  }
  if (baseLang === 'lb') {
    return { voice: 'Anna', voiceLabel: 'Germanic Phonetic · Anna', voiceSource: 'Phonetic Voice Guide', spokenText: rawNative, langTag };
  }
  if (baseLang === 'is') {
    return { voice: 'Nora', voiceLabel: 'Nordic Phonetic · Nora', voiceSource: 'Phonetic Voice Guide', spokenText: rawNative, langTag };
  }
  if (baseLang === 'az' || baseLang === 'tk' || baseLang === 'uz') {
    return { voice: 'Yelda', voiceLabel: 'Turkic Phonetic · Yelda', voiceSource: 'Phonetic Voice Guide', spokenText: textToSpeak, langTag };
  }
  if (baseLang === 'tpi' || baseLang === 'bi') {
    return { voice: 'Karen', voiceLabel: 'Pacific Phonetic · Karen', voiceSource: 'Phonetic Voice Guide', spokenText: textToSpeak, langTag };
  }
  if (baseLang === 'fil' || baseLang === 'tl' || baseLang === 'ay' || baseLang === 'gn' || baseLang === 'qu' || baseLang === 'tet') {
    return { voice: 'Mónica', voiceLabel: 'Spanish 5-Vowel Phonetic · Mónica', voiceSource: 'Phonetic Voice Guide', spokenText: textToSpeak, langTag };
  }

  // Pure Italian 5-vowel phonology (Alice) for Swahili, Zulu, Māori, Samoan, Fijian, Shona, Albanian, Maltese, Malagasy, etc.
  return {
    voice: 'Alice',
    voiceLabel: 'Pure-Vowel Phonetic · Alice',
    voiceSource: 'Phonetic Voice Guide',
    spokenText: textToSpeak,
    langTag
  };
}

function renderGreetingClip(voice, spokenText, outAbs) {
  const tmpAiff = path.join(os.tmpdir(), `lwa_say_${process.pid}_${Math.random().toString(36).slice(2)}.aiff`);
  try {
    execFileSync('/usr/bin/say', ['-v', voice, '-o', tmpAiff, '--', spokenText], {
      stdio: 'pipe',
      timeout: 15000
    });

    execFileSync(
      FFMPEG_BIN,
      [
        '-y',
        '-hide_banner',
        '-loglevel', 'error',
        '-i', tmpAiff,
        '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,loudnorm=I=-16:TP=-1.5:LRA=11',
        '-c:a', 'aac',
        '-b:a', '32k',
        '-ar', '24000',
        '-ac', '1',
        '-movflags', '+faststart',
        outAbs
      ],
      { stdio: 'pipe', timeout: 20000 }
    );

    const bytes = fs.statSync(outAbs).size;
    const check = analyzeAudioFile(outAbs);
    if (bytes < 1800 || !check.ok || check.meanVolumeDb <= -38 || check.durationSec < 0.25) {
      throw new Error(`Greeting clip check failed (bytes=${bytes}, mean=${check.meanVolumeDb}dB, dur=${check.durationSec}s)`);
    }
    return {
      bytes,
      durationSec: check.durationSec,
      meanVolumeDb: check.meanVolumeDb
    };
  } finally {
    try { fs.unlinkSync(tmpAiff); } catch {}
  }
}

async function buildGreetingAssets() {
  if (!fs.existsSync(countriesJsonPath)) {
    throw new Error(`Missing ${countriesJsonPath}. Run scripts/prepare-data.js first.`);
  }
  const raw = JSON.parse(fs.readFileSync(countriesJsonPath, 'utf8'));
  const countries = Array.isArray(raw) ? raw : (raw.countries || Object.values(raw));

  // Prioritize flagship nations first so deduplicated files get recognizable ISO2 filenames (eg.m4a, fr.m4a, us.m4a, mx.m4a)
  const PRIORITY = ['US', 'GB', 'FR', 'ES', 'MX', 'EG', 'BR', 'PT', 'DE', 'IT', 'JP', 'CN', 'IN', 'KR', 'RU', 'NL'];
  const sorted = [...countries].sort((a, b) => {
    const ia = PRIORITY.indexOf(String(a.iso2 || '').toUpperCase());
    const ib = PRIORITY.indexOf(String(b.iso2 || '').toUpperCase());
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return String(a.iso2 || '').localeCompare(String(b.iso2 || ''));
  });

  console.log(`\n[greetings] Rendering native studio greetings for ${sorted.length} nations (deduplicated)...`);

  const manifest = {};
  const hashToFile = new Map();
  const usedFiles = new Set();

  let renderedUnique = 0;
  let deduplicated = 0;
  let nativeCount = 0;
  let phoneticCount = 0;

  for (const country of sorted) {
    const iso2 = String(country.iso2 || '').toUpperCase();
    if (!iso2) continue;

    let plan = resolveCountryVoicePlan(country);
    const dedupKey = `${plan.voice}|${plan.spokenText}`;
    const hash = crypto.createHash('sha1').update(dedupKey).digest('hex').slice(0, 12);

    if (hashToFile.has(hash)) {
      const shared = hashToFile.get(hash);
      manifest[iso2] = {
        file: shared.file,
        voiceLabel: plan.voiceLabel,
        voiceSource: plan.voiceSource,
        langTag: plan.langTag,
        spokenText: plan.spokenText,
        durationSec: shared.durationSec
      };
      deduplicated += 1;
      if (plan.voiceSource === 'Native Studio Voice') nativeCount += 1;
      else phoneticCount += 1;
      continue;
    }

    const relFile = `assets/audio/greetings/${iso2.toLowerCase()}.m4a`;
    const absFile = path.join(rootDir, relFile);

    let meta;
    try {
      meta = renderGreetingClip(plan.voice, plan.spokenText, absFile);
    } catch (err) {
      // Automatic safe fallback to clean romanized text via Alice if a native script glyph stalls say
      console.warn(`  [fallback] ${iso2} (${plan.voice}) failed: ${err.message} -> retrying phonetic Alice`);
      const safeText = extractCleanRomanizedGreeting(country.greeting);
      plan = {
        voice: 'Alice',
        voiceLabel: 'Pure-Vowel Phonetic · Alice',
        voiceSource: 'Phonetic Voice Guide',
        spokenText: safeText,
        langTag: plan.langTag
      };
      meta = renderGreetingClip(plan.voice, plan.spokenText, absFile);
    }

    hashToFile.set(hash, { file: relFile, durationSec: meta.durationSec, bytes: meta.bytes });
    usedFiles.add(path.basename(relFile));
    manifest[iso2] = {
      file: relFile,
      voiceLabel: plan.voiceLabel,
      voiceSource: plan.voiceSource,
      langTag: plan.langTag,
      spokenText: plan.spokenText,
      durationSec: meta.durationSec
    };
    renderedUnique += 1;
    if (plan.voiceSource === 'Native Studio Voice') nativeCount += 1;
    else phoneticCount += 1;
  }

  // Clean up any stale orphaned .m4a files from prior runs
  for (const entry of fs.readdirSync(greetingsOutDir)) {
    if (entry.endsWith('.m4a') && !usedFiles.has(entry)) {
      try { fs.unlinkSync(path.join(greetingsOutDir, entry)); } catch {}
    }
  }

  // Write alphabetically sorted manifest for clean diffs
  const orderedManifest = {};
  for (const key of Object.keys(manifest).sort()) {
    orderedManifest[key] = manifest[key];
  }
  const manifestPath = path.join(greetingsOutDir, 'manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(orderedManifest, null, 2) + '\n');

  let totalBytes = 0;
  for (const f of usedFiles) {
    totalBytes += fs.statSync(path.join(greetingsOutDir, f)).size;
  }
  console.log(
    `[greetings] Done: ${Object.keys(orderedManifest).length} nations mapped -> ${renderedUnique} unique .m4a files (${deduplicated} deduplicated shares), ` +
    `${nativeCount} Native Studio Voice + ${phoneticCount} Phonetic Voice Guide, total ${(totalBytes / (1024 * 1024)).toFixed(2)} MB.`
  );
  return orderedManifest;
}

async function main() {
  const t0 = performance.now();
  if (!GREETINGS_ONLY) {
    await buildMusicAssets();
  }
  if (!MUSIC_ONLY) {
    await buildGreetingAssets();
  }
  const sec = ((performance.now() - t0) / 1000).toFixed(1);
  console.log(`\n[fetch-real-audio] Complete in ${sec}s.`);
}

main().catch((err) => {
  console.error('[fetch-real-audio] Fatal error:', err);
  process.exit(1);
});
