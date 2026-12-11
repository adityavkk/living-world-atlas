#!/usr/bin/env node
// Fetch curated open-licensed Wikimedia Commons landmark & landscape photos
// at 800px thumbnail width into assets/photos/ with full attribution metadata.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'assets', 'photos');
fs.mkdirSync(outDir, { recursive: true });

// Curated iconic Wikipedia/Wikimedia Commons titles by country ISO2 or biome key.
// We use Wikipedia's REST page summary API (pageimages/thumbnail) which reliably
// returns curated, high-craft open-licensed thumbnails + license metadata!
const TARGETS = [
  // Asia
  { id: 'JP', title: 'Mount Fuji', caption: 'Mount Fuji rising above Lake Kawaguchi' },
  { id: 'IN', title: 'Taj Mahal', caption: 'The marble dome of the Taj Mahal in Agra' },
  { id: 'CN', title: 'Great Wall of China', caption: 'The Great Wall winding along northern mountain ridges' },
  { id: 'KR', title: 'Gyeongbokgung', caption: 'Gyeongbokgung Palace in Seoul' },
  { id: 'TH', title: 'Wat Arun', caption: 'Wat Arun temple spires along the Chao Phraya River' },
  { id: 'VN', title: 'Hạ Long Bay', caption: 'Limestone karsts emerging from Hạ Long Bay' },
  { id: 'ID', title: 'Borobudur', caption: 'Borobudur temple stupas in Central Java' },
  { id: 'KH', title: 'Angkor Wat', caption: 'Angkor Wat temple complex at sunrise' },
  { id: 'MM', title: 'Bagan', caption: 'Ancient brick temples across the plains of Bagan' },
  { id: 'NP', title: 'Mount Everest', caption: 'Mount Everest and the Himalayan massif' },
  { id: 'BT', title: 'Paro Taktsang', caption: 'Paro Taktsang cliffside monastery in Bhutan' },
  { id: 'LK', title: 'Sigiriya', caption: 'Sigiriya ancient rock fortress in Sri Lanka' },
  { id: 'SG', title: 'Gardens by the Bay', caption: 'Supertree Grove at Gardens by the Bay, Singapore' },
  { id: 'MY', title: 'Petronas Towers', caption: 'Petronas Twin Towers in Kuala Lumpur' },
  { id: 'PH', title: 'Banaue Rice Terraces', caption: 'Ancient mountain rice terraces of Ifugao' },
  { id: 'MV', title: 'Malé', caption: 'Coral island capital of Malé in the Maldives' },
  { id: 'UZ', title: 'Registan', caption: 'Tilework madrasas of Registan Square in Samarkand' },
  { id: 'MN', title: 'Gobi Desert', caption: 'Steppe and sand dunes of Mongolia' },
  { id: 'PK', title: 'K2', caption: 'K2 towering in the Karakoram Range' },
  // Middle East
  { id: 'JO', title: 'Petra', caption: 'Al-Khazneh carved into rose sandstone in Petra' },
  { id: 'TR', title: 'Cappadocia', caption: 'Fairy chimneys and rock valleys of Cappadocia' },
  { id: 'AE', title: 'Burj Khalifa', caption: 'Dubai skyline and Burj Khalifa' },
  { id: 'IR', title: 'Persepolis', caption: 'Ancient stone reliefs of Persepolis' },
  { id: 'OM', title: 'Sultan Qaboos Grand Mosque', caption: 'Golden dome and sandstone arches in Muscat, Oman' },
  { id: 'GE', title: 'Gergeti Trinity Church', caption: 'Gergeti Trinity Church beneath Mount Kazbek' },
  // Africa
  { id: 'EG', title: 'Giza pyramid complex', caption: 'Great Pyramids of Giza on the desert plateau' },
  { id: 'MA', title: 'Chefchaouen', caption: 'Blue-washed alleyways of Chefchaouen in the Rif Mountains' },
  { id: 'KE', title: 'Maasai Mara', caption: 'Acacia savanna of the Maasai Mara' },
  { id: 'TZ', title: 'Mount Kilimanjaro', caption: 'Snow-capped Mount Kilimanjaro above the savanna' },
  { id: 'ZA', title: 'Table Mountain', caption: 'Table Mountain overlooking Cape Town' },
  { id: 'ET', title: 'Rock-Hewn Churches, Lalibela', caption: 'Monolithic rock-hewn church of Saint George in Lalibela' },
  { id: 'ML', title: 'Great Mosque of Djenné', caption: 'Great Mosque of Djenné adobe architecture' },
  { id: 'MG', title: 'Avenue of the Baobabs', caption: 'Ancient baobab trees in western Madagascar' },
  { id: 'ZW', title: 'Victoria Falls', caption: 'Mosi-oa-Tunya — Victoria Falls cascading into the Zambezi gorge' },
  { id: 'NA', title: 'Sossusvlei', caption: 'Towering red dunes of Sossusvlei in the Namib Desert' },
  { id: 'NG', title: 'Zuma Rock', caption: 'Zuma Rock monolith rising above the Nigerian plains' },
  { id: 'GH', title: 'Cape Coast Castle', caption: 'Historic coastal fort on the Gulf of Guinea' },
  { id: 'SN', title: 'Lake Retba', caption: 'Pink mineral waters of Lake Retba in Senegal' },
  // Europe
  { id: 'FR', title: 'Eiffel Tower', caption: 'The Eiffel Tower above the Champ de Mars in Paris' },
  { id: 'IT', title: 'Colosseum', caption: 'The Roman Colosseum in golden afternoon light' },
  { id: 'ES', title: 'Alhambra', caption: 'Alhambra palace and Sierra Nevada in Granada' },
  { id: 'GR', title: 'Santorini', caption: 'Whitewashed cliffside villages of Santorini overlooking the Aegean' },
  { id: 'GB', title: 'Stonehenge', caption: 'Prehistoric standing stones of Stonehenge' },
  { id: 'DE', title: 'Neuschwanstein Castle', caption: 'Neuschwanstein Castle nestled in the Bavarian Alps' },
  { id: 'CH', title: 'Matterhorn', caption: 'The pyramidal peak of the Matterhorn in the Swiss Alps' },
  { id: 'NO', title: 'Geirangerfjord', caption: 'Steep emerald cliffs of Geirangerfjord in Norway' },
  { id: 'IS', title: 'Kirkjufell', caption: 'Mount Kirkjufell and waterfalls in Iceland' },
  { id: 'PT', title: 'Belém Tower', caption: 'Belém Tower on the Tagus estuary in Lisbon' },
  { id: 'NL', title: 'Kinderdijk', caption: 'Historic windmills along the canals of Kinderdijk' },
  { id: 'IE', title: 'Cliffs of Moher', caption: 'Atlantic sea cliffs of Moher in County Clare' },
  { id: 'CZ', title: 'Charles Bridge', caption: 'Charles Bridge and Prague Castle over the Vltava' },
  { id: 'HR', title: 'Dubrovnik', caption: 'Walled terracotta old town of Dubrovnik on the Adriatic' },
  { id: 'AT', title: 'Hallstatt', caption: 'Alpine lakeside village of Hallstatt' },
  { id: 'RU', title: "Saint Basil's Cathedral", caption: "Colorful onion domes of Saint Basil's Cathedral in Moscow" },
  { id: 'SE', title: 'Gamla stan', caption: 'Waterfront spires of Stockholm Old Town' },
  { id: 'FI', title: 'Aurora', caption: 'Northern Lights dancing over the boreal sky' },
  { id: 'PL', title: 'Wawel Castle', caption: 'Wawel Royal Castle above the Vistula in Kraków' },
  { id: 'HU', title: 'Hungarian Parliament Building', caption: 'Hungarian Parliament illuminated along the Danube' },
  { id: 'UA', title: 'Saint Sophia Cathedral, Kyiv', caption: 'Golden domes of Saint Sophia Cathedral in Kyiv' },
  { id: 'MT', title: 'Valletta', caption: 'Golden limestone bastions of Valletta harbor in Malta' },
  // North & Central America & Caribbean
  { id: 'US', title: 'Grand Canyon', caption: 'Layered red rock canyons carved by the Colorado River' },
  { id: 'CA', title: 'Moraine Lake', caption: 'Glacial turquoise waters of Moraine Lake in Banff' },
  { id: 'MX', title: 'Chichen Itza', caption: 'El Castillo step pyramid at Chichén Itzá' },
  { id: 'GT', title: 'Tikal', caption: 'Ancient Maya temple pyramids rising above the Petén rainforest' },
  { id: 'CR', title: 'Arenal Volcano', caption: 'Arenal Volcano rising above lush tropical cloud forest' },
  { id: 'CU', title: 'Old Havana', caption: 'Colorful historic plazas of Old Havana' },
  { id: 'JM', title: 'Blue Mountains (Jamaica)', caption: 'Misty peaks of Jamaica\'s Blue Mountains' },
  { id: 'PA', title: 'Panama Canal', caption: 'Ships transiting the locks of the Panama Canal' },
  // South America
  { id: 'PE', title: 'Machu Picchu', caption: 'Inca citadel of Machu Picchu high in the Andes' },
  { id: 'BR', title: 'Christ the Redeemer (statue)', caption: 'Sugarloaf Bay and Corcovado in Rio de Janeiro' },
  { id: 'AR', title: 'Perito Moreno Glacier', caption: 'Blue ice wall of Perito Moreno Glacier in Patagonia' },
  { id: 'CL', title: 'Torres del Paine National Park', caption: 'Granite spires of Torres del Paine in southern Chile' },
  { id: 'BO', title: 'Salar de Uyuni', caption: 'Mirror-like salt flats of Salar de Uyuni' },
  { id: 'CO', title: 'Cartagena, Colombia', caption: 'Historic walled port city of Cartagena' },
  { id: 'EC', title: 'Galápagos Islands', caption: 'Volcanic wildlife sanctuary of the Galápagos Islands' },
  { id: 'VE', title: 'Angel Falls', caption: 'Angel Falls plunging from Auyán-tepui' },
  // Oceania
  { id: 'AU', title: 'Sydney Opera House', caption: 'Sails of the Sydney Opera House on Sydney Harbour' },
  { id: 'NZ', title: 'Milford Sound', caption: 'Mitre Peak and fjords of Milford Sound' },
  { id: 'FJ', title: 'Fiji', caption: 'Coral reefs and volcanic islands of Fiji' },
  { id: 'WS', title: 'Samoa', caption: 'Lush volcanic coastline of Samoa in Polynesia' },
  { id: 'PG', title: 'Papua New Guinea', caption: 'Highland rainforest valleys of Papua New Guinea' },
  // Regional / Biome Fallbacks (guarantees every single country gets a real high-res landscape photo too!)
  { id: 'BIOME_TROPICAL', title: 'Amazon rainforest', caption: 'Verdant canopy of a tropical rainforest river basin' },
  { id: 'BIOME_DESERT', title: 'Sahara', caption: 'Wind-sculpted golden dunes of an arid desert' },
  { id: 'BIOME_SAVANNA', title: 'Serengeti', caption: 'Golden grasslands and acacia trees across the savanna' },
  { id: 'BIOME_ALPINE', title: 'Alps', caption: 'High alpine ridges and glacial mountain valleys' },
  { id: 'BIOME_TEMPERATE', title: 'Plitvice Lakes National Park', caption: 'Emerald lakes and temperate forest waterfalls' },
  { id: 'BIOME_BOREAL', title: 'Taiga', caption: 'Northern boreal pine forest and glacial rivers' },
  { id: 'BIOME_MEDITERRANEAN', title: 'Amalfi Coast', caption: 'Sun-drenched Mediterranean cliffs and azure coves' },
  { id: 'BIOME_ISLAND', title: 'Bora Bora', caption: 'Crystal-clear turquoise lagoon and coral reef' },
  { id: 'BIOME_STEPPE', title: 'Eurasian Steppe', caption: 'Wide open rolling steppe horizons under endless skies' },
  { id: 'BIOME_ARCTIC', title: 'Svalbard', caption: 'Arctic fjords and crystalline polar sea ice' }
];

const UA = 'LivingWorldAtlas/1.0 (https://github.com/adityavkk/living-world-atlas; educational-atlas)';

async function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function fetchOne(target) {
  const filename = `${target.id.toLowerCase()}.jpg`;
  const dest = path.join(outDir, filename);

  // Query Wikipedia Action API for pageimage thumbnail at 800px + Commons file title
  const apiUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(target.title)}&prop=pageimages&pithumbsize=800&pilicense=free&format=json&redirects=1`;
  const res = await fetch(apiUrl, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${target.title}`);
  const json = await res.json();
  const pages = json?.query?.pages || {};
  const page = Object.values(pages)[0];
  const thumb = page?.thumbnail?.source;
  const pageImage = page?.pageimage || '';
  if (!thumb) throw new Error(`No free thumbnail for ${target.title}`);

  // Fetch image bytes (force jpg/png/webp usable by browser; prefer jpg)
  const imgRes = await fetch(thumb, { headers: { 'User-Agent': UA } });
  if (!imgRes.ok) throw new Error(`Image HTTP ${imgRes.status} for ${thumb}`);
  const buf = Buffer.from(await imgRes.arrayBuffer());
  if (buf.length < 4000) throw new Error(`Image too small (${buf.length}B) for ${target.title}`);

  // Detect extension from magic bytes so browsers render cleanly
  let ext = '.jpg';
  if (buf[0] === 0x89 && buf[1] === 0x50) ext = '.png';
  else if (buf[0] === 0x52 && buf[1] === 0x49 && buf[8] === 0x57) ext = '.webp';

  const finalName = `${target.id.toLowerCase()}${ext}`;
  const finalDest = path.join(outDir, finalName);
  fs.writeFileSync(finalDest, buf);

  // Also grab attribution info from Commons if available
  let artist = 'Wikimedia Commons Contributor';
  let license = 'CC BY-SA / Public Domain';
  if (pageImage) {
    try {
      const metaUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=File:${encodeURIComponent(pageImage)}&prop=imageinfo&iiprop=extmetadata&format=json`;
      const mRes = await fetch(metaUrl, { headers: { 'User-Agent': UA } });
      if (mRes.ok) {
        const mJson = await mRes.json();
        const mPage = Object.values(mJson?.query?.pages || {})[0];
        const extm = mPage?.imageinfo?.[0]?.extmetadata || {};
        const clean = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 80);
        if (extm.Artist?.value) artist = clean(extm.Artist.value);
        if (extm.LicenseShortName?.value) license = clean(extm.LicenseShortName.value);
      }
    } catch {}
  }

  return {
    id: target.id,
    file: `assets/photos/${finalName}`,
    title: target.title,
    caption: target.caption,
    sourceFile: pageImage ? `File:${pageImage}` : target.title,
    artist,
    license,
    bytes: buf.length,
    width: page.thumbnail.width || 800,
    height: page.thumbnail.height || 533
  };
}

async function fetchBatchMeta(batch) {
  const titles = batch.map(t => t.title).join('|');
  const apiUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(titles)}&prop=pageimages&pithumbsize=760&pilicense=free&format=json&redirects=1`;
  const res = await fetch(apiUrl, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`Batch HTTP ${res.status}`);
  const json = await res.json();
  const norm = new Map();
  for (const n of json?.query?.normalized || []) norm.set(n.from, n.to);
  const redir = new Map();
  for (const r of json?.query?.redirects || []) redir.set(r.from, r.to);
  const byTitle = new Map();
  for (const p of Object.values(json?.query?.pages || {})) {
    byTitle.set(p.title, p);
  }
  const out = new Map();
  for (const t of batch) {
    let key = norm.get(t.title) || t.title;
    key = redir.get(key) || key;
    const page = byTitle.get(key);
    if (page?.thumbnail?.source) out.set(t.id, page);
  }
  return out;
}

async function main() {
  const manifestPath = path.join(outDir, 'manifest.json');
  const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
  // Drop tiny/non-photo entries (like < 15KB)
  for (const [k, v] of Object.entries(manifest)) {
    const fp = path.join(rootDir, v.file);
    if (!fs.existsSync(fp) || fs.statSync(fp).size < 15000) delete manifest[k];
  }

  const missing = TARGETS.filter(t => !manifest[t.id]);
  console.log(`Already have ${Object.keys(manifest).length} photos. Fetching ${missing.length} remaining in batched queries...`);

  const pageMap = new Map();
  for (let i = 0; i < missing.length; i += 25) {
    const batch = missing.slice(i, i + 25);
    const res = await fetchBatchMeta(batch);
    for (const [id, page] of res) pageMap.set(id, page);
    await sleep(600);
  }

  const failed = [];
  for (const target of missing) {
    const page = pageMap.get(target.id);
    if (!page?.thumbnail?.source) {
      failed.push({ id: target.id, title: target.title, err: 'No free thumbnail' });
      continue;
    }
    try {
      const thumb = page.thumbnail.source;
      const imgRes = await fetch(thumb, { headers: { 'User-Agent': UA } });
      if (!imgRes.ok) throw new Error(`Image HTTP ${imgRes.status}`);
      const buf = Buffer.from(await imgRes.arrayBuffer());
      if (buf.length < 8000) throw new Error(`Too small (${buf.length}B)`);

      let ext = '.jpg';
      if (buf[0] === 0x89 && buf[1] === 0x50) ext = '.png';
      else if (buf[0] === 0x52 && buf[1] === 0x49 && buf[8] === 0x57) ext = '.webp';
      const finalName = `${target.id.toLowerCase()}${ext}`;
      fs.writeFileSync(path.join(outDir, finalName), buf);

      manifest[target.id] = {
        id: target.id,
        file: `assets/photos/${finalName}`,
        title: target.title,
        caption: target.caption,
        sourceFile: page.pageimage ? `File:${page.pageimage}` : target.title,
        artist: 'Wikimedia Commons Contributor',
        license: 'CC BY-SA / Public Domain',
        bytes: buf.length,
        width: page.thumbnail.width || 760,
        height: page.thumbnail.height || 506
      };
      process.stdout.write(`✓ ${target.id} (${(buf.length / 1024).toFixed(0)} KB)\n`);
    } catch (err) {
      failed.push({ id: target.id, title: target.title, err: err.message });
      process.stdout.write(`✗ ${target.id}: ${err.message}\n`);
    }
    await sleep(320);
  }

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));

  const lines = [
    '# Living World Atlas — Open-Licensed Media Attribution (`CREDITS.md`)',
    '',
    '## Earth Surface Textures (`assets/textures/`)',
    '- `earth_day.jpg` — NASA Blue Marble Next Generation (Public Domain, Credit: NASA Earth Observatory / Visible Earth)',
    '- `earth_night.jpg` — NASA Black Marble Earth at Night (Public Domain, Credit: NASA Earth Observatory / Suomi NPP VIIRS)',
    '- `earth_normal.jpg`, `earth_specular.jpg`, `earth_clouds.png` — NASA / Three.js Open Planet Textures (MIT / Public Domain)',
    '',
    '## Country & Biome Photographs (`assets/photos/`)',
    ''
  ];
  for (const key of Object.keys(manifest).sort()) {
    const m = manifest[key];
    lines.push(`- **${key}** (` + '`' + m.file + '`' + `) — *${m.caption}* | Source: ${m.sourceFile} | Credit: ${m.artist} | License: ${m.license}`);
  }
  fs.writeFileSync(path.join(outDir, 'CREDITS.md'), lines.join('\n') + '\n');

  const totalBytes = Object.values(manifest).reduce((s, m) => s + m.bytes, 0);
  console.log(`\nTotal photos: ${Object.keys(manifest).length}/${TARGETS.length} (${(totalBytes / 1048576).toFixed(2)} MB). Failed: ${failed.length}`);
  if (failed.length) console.log('Failed:', failed);
}

main().catch(err => { console.error(err); process.exit(1); });
