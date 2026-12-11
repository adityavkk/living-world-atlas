#!/usr/bin/env python3
"""
Replace all remaining OS/Apple TTS greeting clips in assets/audio/greetings/
with warm neural Kokoro-82M v1.0 ONNX speech (using native Kokoro voices +
espeak-ng multilingual phonemization for non-core languages), while preserving
all real human native-speaker recordings from Lingua Libre / Wikimedia Commons.
"""
import json, os, re, subprocess, tempfile, time
from pathlib import Path
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parent.parent
MANIFEST_PATH = ROOT / 'assets' / 'audio' / 'greetings' / 'manifest.json'
COUNTRIES_PATH = ROOT / 'dist' / 'data' / 'countries.json'
OUT_DIR = ROOT / 'assets' / 'audio' / 'greetings'
FFMPEG = str(ROOT / 'node_modules' / 'ffmpeg-static' / 'ffmpeg')

KOKORO_MODEL = '/Users/mini0/.t3/worktrees/solar-system-odyssey/v4-eve-odyssey-3e0f387f6225cd42/.kokoro-tts/models/kokoro-v1.0.onnx'
KOKORO_VOICES = '/Users/mini0/.t3/worktrees/solar-system-odyssey/v4-eve-odyssey-3e0f387f6225cd42/.kokoro-tts/models/voices-v1.0.bin'

# Kokoro-82M v1.0 is natively trained on ONLY these 9 language codes.
# Every other language uses espeak-ng cross-language phonetic bridging and MUST be badged
# "Neural Phonetic Guide (Kokoro-82M)", NEVER "Neural Voice (Kokoro-82M)".
KOKORO_NATIVE_LANGS = {'en-us', 'en-gb', 'es', 'fr-fr', 'hi', 'it', 'ja', 'pt-br', 'cmn'}

# Native Kokoro-82M voice families (True) + espeak-ng cross-language phonetic bridging (False)
ESPEAK_MAP = {
    'en-us': ('en-us', 'af_heart', 'Kokoro · Heart (en-US)', True),
    'en-gb': ('en-gb', 'bf_emma', 'Kokoro · Emma (en-GB)', True),
    'en-ie': ('en-gb', 'bf_alice', 'Kokoro · Alice (en-IE)', True),
    'en-au': ('en-gb', 'bf_isabella', 'Kokoro · Isabella (en-AU)', True),
    'en-nz': ('en-gb', 'bf_isabella', 'Kokoro · Isabella (en-NZ)', True),
    'en-za': ('en-gb', 'bf_alice', 'Kokoro · Alice (en-ZA)', True),
    'es':    ('es', 'ef_dora', 'Kokoro · Dora (es)', True),
    'fr':    ('fr-fr', 'ff_siwis', 'Kokoro · Siwis (fr)', True),
    'it':    ('it', 'if_sara', 'Kokoro · Sara (it)', True),
    'pt':    ('pt-br', 'pf_dora', 'Kokoro · Dora (pt)', True),
    'hi':    ('hi', 'hf_alpha', 'Kokoro · Alpha (hi)', True),
    'ja':    ('ja', 'jf_alpha', 'Kokoro · Alpha (ja)', True),
    'zh':    ('cmn', 'zf_xiaoxiao', 'Kokoro · Xiaoxiao (zh)', True),
    # Non-native espeak-ng phonetic bridging -> cross-language Kokoro voice (STRICTLY Phonetic Guide!)
    'nl':    ('nl', 'if_sara', 'Kokoro · Sara (espeak nl)', False),
    'hr':    ('hr', 'if_sara', 'Kokoro · Sara (espeak hr)', False),
    'sl':    ('sl', 'if_sara', 'Kokoro · Sara (espeak sl)', False),
    'is':    ('is', 'if_sara', 'Kokoro · Sara (espeak is)', False),
    'nb':    ('nb', 'if_sara', 'Kokoro · Sara (espeak nb)', False),
    'no':    ('nb', 'if_sara', 'Kokoro · Sara (espeak nb)', False),
    'sw':    ('sw', 'if_sara', 'Kokoro · Sara (espeak sw)', False),
    'ka':    ('ka', 'if_sara', 'Kokoro · Sara (espeak ka)', False),
    'am':    ('am', 'if_sara', 'Kokoro · Sara (espeak am)', False),
    'ti':    ('ti', 'if_sara', 'Kokoro · Sara (espeak ti)', False),
    'lt':    ('lt', 'if_sara', 'Kokoro · Sara (espeak lt)', False),
    'lv':    ('lv', 'if_sara', 'Kokoro · Sara (espeak lv)', False),
    'mt':    ('mt', 'if_sara', 'Kokoro · Sara (espeak mt)', False),
    'mk':    ('mk', 'if_sara', 'Kokoro · Sara (espeak mk)', False),
    'kk':    ('kk', 'if_sara', 'Kokoro · Sara (espeak kk)', False),
    'ky':    ('ky', 'if_sara', 'Kokoro · Sara (espeak ky)', False),
    'uz':    ('uz', 'if_sara', 'Kokoro · Sara (espeak uz)', False),
    'tk':    ('tk', 'if_sara', 'Kokoro · Sara (espeak tk)', False),
    'th':    ('th', 'if_sara', 'Kokoro · Sara (espeak th)', False),
    'ga':    ('ga', 'bf_emma', 'Kokoro · Emma (espeak ga)', False),
    'tn':    ('tn', 'if_sara', 'Kokoro · Sara (espeak tn)', False),
    'mi':    ('mi', 'if_sara', 'Kokoro · Sara (espeak mi)', False),
    'ne':    ('ne', 'hf_alpha', 'Kokoro · Alpha (espeak ne)', False),
    'si':    ('si', 'hf_alpha', 'Kokoro · Alpha (espeak si)', False),
    'my':    ('my', 'if_sara', 'Kokoro · Sara (espeak my)', False),
}

# Countries with indigenous, creole, or majority-language phrases needing explicit Kokoro voice specs.
# STRICT PURE-NATIVE RULE (v7 R6 P2-1):
# Only 100% pure standard phrases in Kokoro-82M's 9 trained languages may set is_native=True
# ("Neural Voice (Kokoro-82M)"). Any entry containing indigenous, creole, or patois words
# (even code-switched alongside es/pt/fr/en) MUST set is_native=False ("Neural Phonetic Guide (Kokoro-82M)").
INDIGENOUS_ESPEAK_OVERRIDE = {
    'IE': ('ga', 'bf_emma', 'Kokoro · Emma (Phonetic Irish ga)', False, 'Dia dhuit! Fáilte go hÉirinn!'),
    'LK': ('si', 'hf_alpha', 'Kokoro · Alpha (Phonetic Sinhala si-LK)', False, 'ආයුබෝවන්! ශ්‍රී ලංකාවට සාදරයෙන් පිළිගනිමු!'),
    'TH': ('th', 'if_sara', 'Kokoro · Sara (espeak th)', False, 'สวัสดีค่ะ!'),
    'ZA': ('en-gb', 'bf_alice', 'Kokoro · Alice (Zulu/SA)', False, None),
    'BW': ('tn', 'if_sara', 'Kokoro · Sara (Phonetic Setswana)', False, None),
    'AO': ('pt-br', 'pf_dora', 'Kokoro · Dora (Phonetic Kimbundu/pt)', False, None),
    'MZ': ('pt-br', 'pf_dora', 'Kokoro · Dora (Phonetic Xichangana/pt)', False, None),
    'CV': ('pt-br', 'pf_dora', 'Kokoro · Dora (Phonetic Kabuverdianu/pt)', False, None),
    'GW': ('pt-br', 'pf_dora', 'Kokoro · Dora (Phonetic Kriol/pt)', False, None),
    'ST': ('pt-br', 'pf_dora', 'Kokoro · Dora (Phonetic Forro/pt)', False, None),
    'SR': ('nl', 'if_sara', 'Kokoro · Sara (Phonetic nl/Sranan)', False, None),
    'CM': ('fr-fr', 'ff_siwis', 'Kokoro · Siwis (Phonetic Fang/fr)', False, None),
    'GA': ('fr-fr', 'ff_siwis', 'Kokoro · Siwis (Phonetic Fang/fr)', False, None),
    'HT': ('fr-fr', 'ff_siwis', 'Kokoro · Siwis (Phonetic Kreyòl/fr)', False, None),
    'VA': ('it', 'if_sara', 'Kokoro · Sara (it)', True, None),
    'BO': ('es', 'ef_dora', 'Kokoro · Dora (Phonetic Aymara/es)', False, None),
    'CR': ('es', 'ef_dora', 'Kokoro · Dora (es-CR)', True, None),
    'GQ': ('es', 'ef_dora', 'Kokoro · Dora (Phonetic Fang/Bubi/es)', False, None),
    'PY': ('es', 'ef_dora', 'Kokoro · Dora (Phonetic Guaraní/es)', False, None),
    'JM': ('en-gb', 'bf_alice', 'Kokoro · Alice (Phonetic Patois/en)', False, None),
    'BB': ('en-gb', 'bf_alice', 'Kokoro · Alice (Phonetic Bajan/en)', False, None),
    'AG': ('en-gb', 'bf_alice', 'Kokoro · Alice (Phonetic Antiguan Creole/en)', False, None),
    'LC': ('en-gb', 'bf_alice', 'Kokoro · Alice (Phonetic Kwéyòl/en)', False, None),
    'BZ': ('en-us', 'af_heart', 'Kokoro · Heart (Phonetic Kriol/en)', False, None),
    'DM': ('en-gb', 'bf_alice', 'Kokoro · Alice (Phonetic Kwéyòl/en)', False, None),
}

# Transparent multilingual metadata for countries with multiple official languages
EXTRA_MANIFEST_FIELDS = {
    'LK': {
        'spokenLanguage': 'Sinhala',
        'secondaryOfficialLanguage': 'Tamil',
    },
}

def clean_text(s):
    s = str(s or '').strip()
    s = s.replace('—', ', ').replace('–', ', ').replace('’', "'").replace('‘', "'")
    s = re.sub(r'\s+,', ',', s)
    s = re.sub(r'\s+', ' ', s)
    return s

def classify_clip_scope(spoken_text, is_human=False):
    clean = str(spoken_text or '').strip()
    if not clean:
        return 'greeting'
    words = [w for w in clean.split() if re.search(r'\w', w, re.UNICODE)]
    if len(words) >= 4:
        return 'phrase'
    if is_human:
        return 'greeting'
    clauses = [
        [w for w in part.strip().split() if re.search(r'\w', w, re.UNICODE)]
        for part in re.split(r'[!?।.]+', clean)
    ]
    clauses = [c for c in clauses if c]
    if len(clauses) >= 2 and any(len(c) >= 2 for c in clauses):
        return 'phrase'
    return 'greeting'

def pick_kokoro_spec(iso2, country):
    g = country.get('greeting', {})
    lang_tag = str(g.get('langTag') or 'en-US').lower()
    native = clean_text(g.get('native') or '')
    romanized = clean_text(g.get('romanized') or '')
    phrase_native = clean_text(g.get('phraseNative') or '')

    if iso2 in INDIGENOUS_ESPEAK_OVERRIDE:
        lang, voice, label, is_native, forced_text = INDIGENOUS_ESPEAK_OVERRIDE[iso2]
        text = forced_text or native or romanized
        return lang, voice, label, is_native, text

    if lang_tag in ESPEAK_MAP:
        lang, voice, label, is_native = ESPEAK_MAP[lang_tag]
        # Prefer native script when espeak supports the script directly
        text = native or romanized
        # For English-tagged Pacific/African indigenous greetings (FJ, WS, TO, GH, NG, etc.), check if text is non-English
        if lang_tag.startswith('en-') and not re.search(r'\b(hello|welcome|good|g\'day|cheers|howdy)\b', native.lower()):
            return 'it', 'if_sara', f'Kokoro · Sara (Phonetic {g.get("languageName", iso2)})', False, romanized or native
        return lang, voice, label, is_native, text

    prefix = lang_tag.split('-')[0]
    if prefix in ESPEAK_MAP:
        lang, voice, label, is_native = ESPEAK_MAP[prefix]
        # If native script works with espeak (ka, am, ti, th, kk, ky, mk, etc.), pass native; else romanized
        text = native or romanized
        if prefix in ('fr', 'pt', 'es') and not re.search(r'\b(bonjour|salut|hola|olá|bem|bienven)\b', native.lower()):
            return 'it', 'if_sara', f'Kokoro · Sara (Phonetic {g.get("languageName", iso2)})', False, romanized or native
        return lang, voice, label, is_native, text

    # Fallback: open 5-vowel Italian Kokoro neural voice reading clean romanized greeting
    return 'it', 'if_sara', f'Kokoro · Sara (Phonetic {g.get("languageName", iso2)})', False, romanized or native or phrase_native

def probe_m4a_duration(path, fallback_dur):
    try:
        res = subprocess.run(
            [FFMPEG, '-hide_banner', '-i', str(path), '-f', 'null', '-'],
            capture_output=True, text=True, timeout=15
        )
        m = re.search(r'Duration:\s*(\d{2}):(\d{2}):(\d{2}\.\d+)', res.stderr or '')
        if m:
            sec = int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))
            if sec > 0.1:
                return round(sec, 2)
    except Exception:
        pass
    return round(fallback_dur, 2)

def load_countries():
    countries = {c['iso2']: c for c in json.loads(COUNTRIES_PATH.read_text('utf8'))}
    # Overlay live greeting definitions from src/data/regions/*.js so edits apply even before build
    loader = r"""
import { AFRICA_DATA } from './src/data/regions/africa.js';
import { AMERICAS_OCEANIA_DATA } from './src/data/regions/americas-oceania.js';
import { ASIA_DATA } from './src/data/regions/asia.js';
import { EUROPE_DATA } from './src/data/regions/europe.js';
const all = { ...AFRICA_DATA, ...AMERICAS_OCEANIA_DATA, ...ASIA_DATA, ...EUROPE_DATA };
const out = {};
for (const [iso, val] of Object.entries(all)) {
  if (val && val.greeting) out[iso] = val.greeting;
}
process.stdout.write(JSON.stringify(out));
"""
    try:
        res = subprocess.run(
            ['node', '--input-type=module', '-e', loader],
            cwd=str(ROOT), capture_output=True, text=True, check=True, timeout=15
        )
        live_greetings = json.loads(res.stdout)
        for iso, g in live_greetings.items():
            if iso in countries:
                countries[iso]['greeting'] = g
    except Exception as e:
        print(f'[warn] Could not overlay live src/data/regions/*.js greetings: {e}')
    return countries

def main():
    t0 = time.time()
    manifest = json.loads(MANIFEST_PATH.read_text('utf8'))
    countries = load_countries()
    kokoro = Kokoro(KOKORO_MODEL, KOKORO_VOICES)

    old_files_to_check = set()
    replaced = 0
    kept_human = 0

    with tempfile.TemporaryDirectory(prefix='lwa-kokoro-') as tmp:
        for iso2, entry in sorted(manifest.items()):
            src = entry.get('voiceSource', '')
            if 'Human' in src or 'Lingua Libre' in src or 'Wikimedia Commons' in src:
                entry['clipScope'] = classify_clip_scope(entry.get('spokenText', ''), is_human=True)
                kept_human += 1
                continue

            old_file = entry.get('file')
            if old_file:
                old_files_to_check.add(old_file)

            c = countries[iso2]
            lang, voice, label, is_native_phon, spoken = pick_kokoro_spec(iso2, c)
            # Enforce strict Kokoro-82M 9-language native rule
            is_native_phon = bool(is_native_phon and lang in KOKORO_NATIVE_LANGS)
            # Keep greeting concise & crisp (first sentence / up to 90 chars)
            spoken = spoken.split('!')[0].strip() + '!' if '!' in spoken and len(spoken) > 75 else spoken
            spoken = spoken[:110].strip()

            try:
                samples, sr = kokoro.create(spoken, voice=voice, speed=0.92, lang=lang)
            except Exception:
                # Graceful fallback to Italian open-vowel Kokoro on romanized text
                fallback_txt = clean_text(c.get('greeting', {}).get('romanized') or spoken)
                samples, sr = kokoro.create(fallback_txt, voice='if_sara', speed=0.92, lang='it')
                spoken = fallback_txt
                is_native_phon = False
                label = f'Kokoro · Sara (Phonetic {c.get("greeting", {}).get("languageName", iso2)})'

            wav_path = os.path.join(tmp, f'{iso2.lower()}.wav')
            sf.write(wav_path, samples, sr)

            out_name = f'kokoro_{iso2.lower()}.m4a'
            out_path = OUT_DIR / out_name
            subprocess.run([
                FFMPEG, '-y', '-loglevel', 'error', '-i', wav_path,
                '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,loudnorm=I=-16:TP=-1.5:LRA=11',
                '-c:a', 'aac', '-b:a', '32k', '-ar', '24000', '-ac', '1',
                '-movflags', '+faststart', str(out_path)
            ], check=True)

            dur = probe_m4a_duration(out_path, len(samples) / sr)
            new_entry = {
                'file': f'assets/audio/greetings/{out_name}',
                'voiceLabel': label,
                'voiceSource': 'Neural Voice (Kokoro-82M)' if is_native_phon else 'Neural Phonetic Guide (Kokoro-82M)',
                'langTag': c.get('greeting', {}).get('langTag', 'en-US'),
                'spokenText': spoken,
                'clipScope': classify_clip_scope(spoken, is_human=False),
                'speaker': label,
                'license': 'Apache 2.0 (Kokoro-82M)',
                'sourceFile': None,
                'durationSec': dur
            }
            if iso2 in EXTRA_MANIFEST_FIELDS:
                new_entry.update(EXTRA_MANIFEST_FIELDS[iso2])
            manifest[iso2] = new_entry
            replaced += 1

    # Prune old Apple TTS files no longer referenced in manifest
    referenced = {e['file'] for e in manifest.values()}
    removed = 0
    for fp in OUT_DIR.glob('*.m4a'):
        rel = f'assets/audio/greetings/{fp.name}'
        if rel not in referenced:
            fp.unlink()
            removed += 1

    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + '\n', 'utf8')
    total_bytes = sum(fp.stat().st_size for fp in OUT_DIR.glob('*.m4a'))
    counts = {}
    for e in manifest.values():
        counts[e['voiceSource']] = counts.get(e['voiceSource'], 0) + 1
    print(f'Done in {time.time()-t0:.1f}s: kept {kept_human} real human speakers, rendered {replaced} Kokoro-82M neural clips, pruned {removed} Apple TTS files.')
    print('Voice provenance breakdown:', counts)
    print(f'Total greetings archive: {total_bytes/1048576:.2f} MB ({len(list(OUT_DIR.glob("*.m4a")))} files)')

if __name__ == '__main__':
    main()
