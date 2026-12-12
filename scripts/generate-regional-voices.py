#!/usr/bin/env python3
"""
Generate 197 unique, studio-mastered regional neural greeting audio clips
(`assets/audio/greetings/greet_<iso2>.m4a`) and `assets/audio/greetings/manifest.json`
for Living World Atlas using Microsoft Azure regional neural voices via `edge-tts`
and `node_modules/ffmpeg-static/ffmpeg`.

Usage:
    uv run --with edge-tts python3 scripts/generate-regional-voices.py
    uv run --with edge-tts python3 scripts/generate-regional-voices.py --dry-run
    uv run --with edge-tts python3 scripts/generate-regional-voices.py --only MX,AR,JP
"""

from __future__ import annotations

import argparse
import asyncio
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
COUNTRIES_JSON = ROOT / "dist" / "data" / "countries.json"
GREETINGS_DIR = ROOT / "assets" / "audio" / "greetings"
MANIFEST_PATH = GREETINGS_DIR / "manifest.json"
FFMPEG_BIN = ROOT / "node_modules" / "ffmpeg-static" / "ffmpeg"
VOICES_CACHE = Path("/tmp/edge_voices.txt")

# Studio mastering chain:
# 1. Trim leading/trailing dead silence (keeping 30ms lead-in + 60ms room-tone tail)
#    and tighten overly long Azure inter-sentence gaps (>300ms) to a crisp 220ms breath
# 2. 2-pass calibrated EBU R128 loudness normalization (-16 LUFS, TP=-2.0 dBTP, LRA=7)
# 3. 4x oversampled (192 kHz) true-peak brickwall alimiter -> 48 kHz AAC 64k so
#    post-AAC intersample reconstruction peaks stay strictly <= -1.0 dBTP
FFMPEG_TRIM_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03:"
    "stop_periods=-1:stop_duration=0.30:stop_silence=0.22:stop_threshold=-45dB,"
    "areverse,"
    "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.06,"
    "areverse"
)
TRANSPARENT_LICENSE = "Microsoft Azure Neural TTS (pre-rendered via edge-tts)"

# Tuple schema per ISO2:
#   (voice, bcp47, voice_label, voice_source, spoken_text, english_text, romanized_text)
# voice_source is either:
#   "Regional Neural Voice"  -> native regional language / dialect neural voice
#   "Regional Neural Guide"  -> official / lingua-franca regional voice with local greeting
COUNTRY_VOICES: dict[str, tuple[str, str, str, str, str, str, str | None]] = {
    # =========================================================================
    # ALL 20 SPANISH-SPEAKING COUNTRIES (exact country-specific regional voices)
    # =========================================================================
    "ES": (
        "es-ES-AlvaroNeural",
        "es-ES",
        "Álvaro · Castilian Spanish (es-ES)",
        "Regional Neural Voice",
        "¡Hola! ¡Qué tal! Encantados de recibiros por aquí, ¡bienvenidos a España!",
        "Hello! How's it going! Delighted to welcome you here, welcome to Spain!",
        None,
    ),
    "MX": (
        "es-MX-DaliaNeural",
        "es-MX",
        "Dalia · Mexican Spanish (es-MX)",
        "Regional Neural Voice",
        "¡Hola! Qué padre recibirte, mi casa es tu casa, ¡bienvenidos a México!",
        "Hello! So awesome to welcome you, make yourself at home, welcome to Mexico!",
        None,
    ),
    "AR": (
        "es-AR-TomasNeural",
        "es-AR",
        "Tomás · Rioplatense Spanish (es-AR)",
        "Regional Neural Voice",
        "¡Hola, che! Qué lindo encontrarnos, bienvenidos a la Argentina.",
        "Hey there! So lovely to meet you, welcome to Argentina.",
        None,
    ),
    "CO": (
        "es-CO-SalomeNeural",
        "es-CO",
        "Salomé · Colombian Spanish (es-CO)",
        "Regional Neural Voice",
        "¡Hola, qué más! Qué alegría tenerte aquí, bienvenidos a Colombia.",
        "Hello, how's it going! So glad to have you here, welcome to Colombia.",
        None,
    ),
    "PE": (
        "es-PE-AlexNeural",
        "es-PE",
        "Alex · Peruvian Spanish (es-PE)",
        "Regional Neural Voice",
        "¡Hola! Allillanchu, bienvenidos al Perú.",
        "Hello! How are you (Quechua), welcome to Peru.",
        None,
    ),
    "CL": (
        "es-CL-CatalinaNeural",
        "es-CL",
        "Catalina · Chilean Spanish (es-CL)",
        "Regional Neural Voice",
        "¡Hola! ¿Cómo estai? Qué buena onda tenerte aquí, ¡bienvenidos a Chile!",
        "Hello! How are you? So great to have you here, welcome to Chile!",
        None,
    ),
    "CR": (
        "es-CR-MariaNeural",
        "es-CR",
        "María · Costa Rican Spanish (es-CR)",
        "Regional Neural Voice",
        "¡Pura vida! Qué alegría recibirte, bienvenidos a Costa Rica.",
        "Pure life! What a joy to welcome you, welcome to Costa Rica.",
        None,
    ),
    "CU": (
        "es-CU-BelkysNeural",
        "es-CU",
        "Belkys · Cuban Spanish (es-CU)",
        "Regional Neural Voice",
        "¡Hola! ¿Qué bolá? Bienvenidos a Cuba.",
        "Hello! What's up? Welcome to Cuba.",
        None,
    ),
    "DO": (
        "es-DO-RamonaNeural",
        "es-DO",
        "Ramona · Dominican Spanish (es-DO)",
        "Regional Neural Voice",
        "¡Hola! ¿Qué lo qué? Bienvenidos a República Dominicana.",
        "Hello! What's going on? Welcome to the Dominican Republic.",
        None,
    ),
    "UY": (
        "es-UY-MateoNeural",
        "es-UY",
        "Mateo · Uruguayan Spanish (es-UY)",
        "Regional Neural Voice",
        "¡Hola, bo! Qué gusto verte, bienvenidos al Uruguay.",
        "Hey there! So nice to see you, welcome to Uruguay.",
        None,
    ),
    "VE": (
        "es-VE-SebastianNeural",
        "es-VE",
        "Sebastián · Venezuelan Spanish (es-VE)",
        "Regional Neural Voice",
        "¡Hola! Qué chévere recibirte, bienvenidos a Venezuela.",
        "Hello! How wonderful to welcome you, welcome to Venezuela.",
        None,
    ),
    "EC": (
        "es-EC-AndreaNeural",
        "es-EC",
        "Andrea · Ecuadorian Spanish (es-EC)",
        "Regional Neural Voice",
        "¡Hola! Qué chévere recibirte en la mitad del mundo, ¡bienvenidos a Ecuador!",
        "Hello! How awesome to welcome you at the middle of the world, welcome to Ecuador!",
        None,
    ),
    "BO": (
        "es-BO-SofiaNeural",
        "es-BO",
        "Sofía · Bolivian Spanish (es-BO)",
        "Regional Neural Voice",
        "¡Hola! Kamisaraki, bienvenidos a Bolivia.",
        "Hello! How are you (Aymara), welcome to Bolivia.",
        None,
    ),
    "PY": (
        "es-PY-MarioNeural",
        "es-PY",
        "Mario · Paraguayan Spanish (es-PY)",
        "Regional Neural Voice",
        "¡Hola! Mba'éichapa, bienvenidos al Paraguay.",
        "Hello! How are you (Guaraní), welcome to Paraguay.",
        None,
    ),
    "GT": (
        "es-GT-MartaNeural",
        "es-GT",
        "Marta · Guatemalan Spanish (es-GT)",
        "Regional Neural Voice",
        "¡Hola! ¿Qué tal, vos? Qué chilero recibirte en la tierra del quetzal, ¡bienvenidos a Guatemala!",
        "Hello! How's it going! How wonderful to welcome you to the land of the quetzal, welcome to Guatemala!",
        None,
    ),
    "HN": (
        "es-HN-KarlaNeural",
        "es-HN",
        "Karla · Honduran Spanish (es-HN)",
        "Regional Neural Voice",
        "¡Hola! ¿Qué ondas? Qué macizo tenerte por aquí, ¡bienvenidos a Honduras!",
        "Hello! What's up! So awesome to have you here, welcome to Honduras!",
        None,
    ),
    "SV": (
        "es-SV-LorenaNeural",
        "es-SV",
        "Lorena · Salvadoran Spanish (es-SV)",
        "Regional Neural Voice",
        "¡Hola! Qué chivo verte por aquí, ¡bienvenidos a El Salvador!",
        "Hello! How cool to see you here, welcome to El Salvador!",
        None,
    ),
    "NI": (
        "es-NI-YolandaNeural",
        "es-NI",
        "Yolanda · Nicaraguan Spanish (es-NI)",
        "Regional Neural Voice",
        "¡Hola! ¿Qué tal, vos? Qué tuani recibirte en tierra de lagos y volcanes, ¡bienvenidos a Nicaragua!",
        "Hello! How's it going! How cool to welcome you to the land of lakes and volcanoes, welcome to Nicaragua!",
        None,
    ),
    "PA": (
        "es-PA-MargaritaNeural",
        "es-PA",
        "Margarita · Panamanian Spanish (es-PA)",
        "Regional Neural Voice",
        "¡Hola! ¿Qué xopá? Qué pritty recibirte en el puente del mundo, ¡bienvenidos a Panamá!",
        "Hello! What's up! So awesome to welcome you to the bridge of the world, welcome to Panama!",
        None,
    ),
    "GQ": (
        "es-GQ-TeresaNeural",
        "es-GQ",
        "Teresa · Equatoguinean Spanish (es-GQ)",
        "Regional Neural Voice",
        "¡Hola! ¡Mbolo! Qué alegría recibirte en la tierra del bosque verde, ¡bienvenidos a Guinea Ecuatorial!",
        "Hello! Mbolo! What a joy to welcome you to the land of green forests, welcome to Equatorial Guinea!",
        None,
    ),
    # =========================================================================
    # ARABIC-SPEAKING COUNTRIES (20 distinct regional Arabic voices)
    # =========================================================================
    "EG": (
        "ar-EG-SalmaNeural",
        "ar-EG",
        "Salma · Egyptian Arabic (ar-EG)",
        "Regional Neural Voice",
        "أهلاً وسهلاً! يا مرحباً بكم في مصر، أرض النيل.",
        "Welcome! Warm greetings to Egypt, land of the Nile.",
        "Ahlan wa sahlan! Ya marhaban bikum fi Misr, ard an-Nil.",
    ),
    "SD": (
        "ar-EG-ShakirNeural",
        "ar-EG",
        "Shakir · Egyptian Arabic Guide (ar-EG)",
        "Regional Neural Guide",
        "سلام! حبابكم ألف في السودان، ملتقى النيلين.",
        "Peace! A thousand welcomes to Sudan, meeting place of the two Niles.",
        "Salam! Hababkum alf fi as-Sudan, multaqa an-Nilayn.",
    ),
    "LY": (
        "ar-LY-OmarNeural",
        "ar-LY",
        "Omar · Libyan Arabic (ar-LY)",
        "Regional Neural Voice",
        "مرحباً! أهلاً وسهلاً بكم في ليبيا الحبيبة.",
        "Hello! A warm welcome to beloved Libya.",
        "Marhaban! Ahlan wa sahlan bikum fi Libiya al-habiba.",
    ),
    "TN": (
        "ar-TN-ReemNeural",
        "ar-TN",
        "Reem · Tunisian Arabic (ar-TN)",
        "Regional Neural Voice",
        "عسلامة! مرحباً بكم في تونس، بلاد الياسمين.",
        "Warm greetings! Welcome to Tunisia, land of jasmine.",
        "As-slema! Marhaban bikum fi Tunis, bilad al-yasmin.",
    ),
    "DZ": (
        "ar-DZ-IsmaelNeural",
        "ar-DZ",
        "Ismael · Algerian Arabic (ar-DZ)",
        "Regional Neural Voice",
        "السلام عليكم! مرحباً بكم في الجزائر.",
        "Peace be upon you! Welcome to Algeria.",
        "As-salamu alaykum! Marhaban bikum fi al-Jaza'ir.",
    ),
    "MA": (
        "ar-MA-MounaNeural",
        "ar-MA",
        "Mouna · Moroccan Arabic (ar-MA)",
        "Regional Neural Voice",
        "أهلاً وسهلاً! مرحباً بكم في المغرب.",
        "Warm greetings! Welcome to Morocco.",
        "Ahlan wa sahlan! Marhaban bikum fi al-Maghrib.",
    ),
    "MR": (
        "ar-MA-JamalNeural",
        "ar-MA",
        "Jamal · Moroccan Arabic Guide (ar-MA)",
        "Regional Neural Guide",
        "السلام عليكم! يا مرحباً بكم في موريتانيا.",
        "Peace be upon you! A warm welcome to Mauritania.",
        "As-salamu alaykum! Ya marhaban bikum fi Muritanya.",
    ),
    "TD": (
        "ar-LY-ImanNeural",
        "ar-LY",
        "Iman · Libyan Arabic Guide (ar-LY)",
        "Regional Neural Guide",
        "السلام عليكم! أهلاً ومرحباً بكم في تشاد، قلب أفريقيا.",
        "Peace be upon you! Warm welcome to Chad, heart of Africa.",
        "As-salamu alaykum! Ahlan wa marhaban bikum fi Tchad, qalb Ifriqiya.",
    ),
    "LB": (
        "ar-LB-LaylaNeural",
        "ar-LB",
        "Layla · Lebanese Arabic (ar-LB)",
        "Regional Neural Voice",
        "مرحباً! أهلاً وسهلاً بكم في لبنان، بلد الأرز.",
        "Hello! Welcome to Lebanon, land of the cedars.",
        "Marhaban! Ahlan wa sahlan bikum fi Lubnan, balad al-arz.",
    ),
    "SY": (
        "ar-SY-LaithNeural",
        "ar-SY",
        "Laith · Syrian Arabic (ar-SY)",
        "Regional Neural Voice",
        "أهلاً وسهلاً! يا مية مرحباً بكم في سوريا.",
        "Welcome! A hundred welcomes to Syria.",
        "Ahlan wa sahlan! Ya miyat marhaban bikum fi Suriya.",
    ),
    "JO": (
        "ar-JO-TaimNeural",
        "ar-JO",
        "Taim · Jordanian Arabic (ar-JO)",
        "Regional Neural Voice",
        "أهلاً وسهلاً! حياكم الله في الأردن.",
        "Welcome! Warmest greetings to Jordan.",
        "Ahlan wa sahlan! Hayyakum Allah fi al-Urdunn.",
    ),
    "PS": (
        "ar-JO-SanaNeural",
        "ar-JO",
        "Sana · Levantine Arabic Guide (ar-JO)",
        "Regional Neural Guide",
        "أهلاً وسهلاً! يا مرحباً بكم في فلسطين.",
        "Welcome! Warm greetings to Palestine.",
        "Ahlan wa sahlan! Ya marhaban bikum fi Filastin.",
    ),
    "IQ": (
        "ar-IQ-RanaNeural",
        "ar-IQ",
        "Rana · Iraqi Arabic (ar-IQ)",
        "Regional Neural Voice",
        "هلا والله! أهلاً بكم في العراق، بلاد الرافدين.",
        "Warm welcome! Welcome to Iraq, land of the two rivers.",
        "Hala wallah! Ahlan bikum fi al-Iraq, bilad ar-Rafidayn.",
    ),
    "KW": (
        "ar-KW-FahedNeural",
        "ar-KW",
        "Fahed · Kuwaiti Arabic (ar-KW)",
        "Regional Neural Voice",
        "هلا والله! حياكم الله في الكويت.",
        "Warm welcome! Welcome to Kuwait.",
        "Hala wallah! Hayyakum Allah fi al-Kuwayt.",
    ),
    "SA": (
        "ar-SA-ZariyahNeural",
        "ar-SA",
        "Zariyah · Saudi Arabic (ar-SA)",
        "Regional Neural Voice",
        "السلام عليكم! أهلاً وسهلاً بكم في السعودية.",
        "Peace be upon you! Welcome to Saudi Arabia.",
        "As-salamu alaykum! Ahlan wa sahlan bikum fi as-Su'udiyya.",
    ),
    "BH": (
        "ar-BH-AliNeural",
        "ar-BH",
        "Ali · Bahraini Arabic (ar-BH)",
        "Regional Neural Voice",
        "يا هلا! أهلاً وسهلاً بكم في البحرين.",
        "Warm welcome! Welcome to Bahrain.",
        "Ya hala! Ahlan wa sahlan bikum fi al-Bahrayn.",
    ),
    "QA": (
        "ar-QA-AmalNeural",
        "ar-QA",
        "Amal · Qatari Arabic (ar-QA)",
        "Regional Neural Voice",
        "يا هلا ومرحباً! أهلاً بكم في قطر.",
        "Warm welcome! Welcome to Qatar.",
        "Ya hala wa marhaban! Ahlan bikum fi Qatar.",
    ),
    "AE": (
        "ar-AE-HamdanNeural",
        "ar-AE",
        "Hamdan · Emirati Arabic (ar-AE)",
        "Regional Neural Voice",
        "يا مرحباً الساع! أهلاً بكم في الإمارات.",
        "A warm Emirati welcome! Welcome to the Emirates.",
        "Ya marhaban as-sa'! Ahlan bikum fi al-Imarat.",
    ),
    "OM": (
        "ar-OM-AyshaNeural",
        "ar-OM",
        "Aysha · Omani Arabic (ar-OM)",
        "Regional Neural Voice",
        "السلام عليكم! أهلاً وسهلاً بكم في عُمان.",
        "Peace be upon you! Welcome to Oman.",
        "As-salamu alaykum! Ahlan wa sahlan bikum fi Uman.",
    ),
    "YE": (
        "ar-YE-SalehNeural",
        "ar-YE",
        "Saleh · Yemeni Arabic (ar-YE)",
        "Regional Neural Voice",
        "حياك الله! أهلاً وسهلاً بكم في اليمن السعيد.",
        "May God bless you! Welcome to Yemen.",
        "Hayyak Allah! Ahlan wa sahlan bikum fi al-Yaman as-Sa'id.",
    ),
    # =========================================================================
    # EUROPE (non-Spanish)
    # =========================================================================
    "AD": (
        "ca-ES-JoanaNeural",
        "ca-ES",
        "Joana · Catalan Guide (ca-ES)",
        "Regional Neural Guide",
        "Hola! Benvinguts a Andorra, al cor dels Pirineus.",
        "Hello! Welcome to Andorra, in the heart of the Pyrenees.",
        None,
    ),
    "AL": (
        "sq-AL-AnilaNeural",
        "sq-AL",
        "Anila · Albanian (sq-AL)",
        "Regional Neural Voice",
        "Përshëndetje! Mirë se vini në Shqipëri.",
        "Hello! Welcome to Albania.",
        None,
    ),
    "XK": (
        "sq-AL-IlirNeural",
        "sq-AL",
        "Ilir · Albanian Guide (sq-AL)",
        "Regional Neural Guide",
        "Përshëndetje! Mirë se vini në Kosovë.",
        "Hello! Welcome to Kosovo.",
        None,
    ),
    "AT": (
        "de-AT-JonasNeural",
        "de-AT",
        "Jonas · Austrian German (de-AT)",
        "Regional Neural Voice",
        "Grüß Gott! Servus und herzlich willkommen in Österreich.",
        "Warm greetings! Welcome to Austria.",
        None,
    ),
    "DE": (
        "de-DE-TanjaNeural",
        "de-DE",
        "Tanja · German (de-DE)",
        "Regional Neural Voice",
        "Hallo! Schön, dich zu begrüßen, herzlich willkommen in Deutschland.",
        "Hello! Lovely to greet you, a warm welcome to Germany.",
        None,
    ),
    "CH": (
        "de-CH-JanNeural",
        "de-CH",
        "Jan · Swiss German (de-CH)",
        "Regional Neural Voice",
        "Grüezi wohl! Herzlich willkommen in der Schweiz.",
        "Warm greetings! Welcome to Switzerland.",
        None,
    ),
    "LI": (
        "de-CH-LeniNeural",
        "de-CH",
        "Leni · Swiss German Guide (de-CH)",
        "Regional Neural Guide",
        "Hoi! Grüezi und herzlich willkommen in Liechtenstein.",
        "Hi! Warm greetings and welcome to Liechtenstein.",
        None,
    ),
    "LU": (
        "de-DE-ChristophNeural",
        "de-DE",
        "Christoph · Official German with Luxembourgish Greeting (de-DE)",
        "Regional Neural Guide",
        "Moien! Herzlich willkommen in Luxemburg.",
        "Hello! A warm welcome to Luxembourg.",
        None,
    ),
    "BE": (
        "nl-BE-DenaNeural",
        "nl-BE",
        "Dena · Flemish Dutch (nl-BE)",
        "Regional Neural Voice",
        "Hallo! Welkom in België, fijn je te ontmoeten.",
        "Hello! Welcome to Belgium, lovely to meet you.",
        None,
    ),
    "NL": (
        "nl-NL-MaartenNeural",
        "nl-NL",
        "Maarten · Dutch (nl-NL)",
        "Regional Neural Voice",
        "Hallo! Wat leuk je te zien, welkom in Nederland.",
        "Hello! So nice to see you, welcome to the Netherlands.",
        None,
    ),
    "FR": (
        "fr-FR-YvetteNeural",
        "fr-FR",
        "Yvette · French (fr-FR)",
        "Regional Neural Voice",
        "Bonjour ! Quelle joie de vous accueillir, bienvenue en France.",
        "Hello! What a joy to welcome you, welcome to France.",
        None,
    ),
    "MC": (
        "fr-FR-YvesNeural",
        "fr-FR",
        "Yves · French Guide (fr-FR)",
        "Regional Neural Guide",
        "Bonjour ! Soyez les bienvenus à Monaco.",
        "Hello! A warm welcome to Monaco.",
        None,
    ),
    "IT": (
        "it-IT-ElsaNeural",
        "it-IT",
        "Elsa · Italian (it-IT)",
        "Regional Neural Voice",
        "Ciao! Che piacere salutarti, benvenuti in Italia.",
        "Hello! What a pleasure to greet you, welcome to Italy.",
        None,
    ),
    "SM": (
        "it-IT-DiegoNeural",
        "it-IT",
        "Diego · Italian Guide (it-IT)",
        "Regional Neural Guide",
        "Ciao! Un caloroso benvenuto a San Marino.",
        "Hello! A warm welcome to San Marino.",
        None,
    ),
    "VA": (
        "it-IT-GiuseppeMultilingualNeural",
        "it-IT",
        "Giuseppe · Italian Guide (it-IT)",
        "Regional Neural Guide",
        "Salve! Benvenuti nella Città del Vaticano.",
        "Greetings! Welcome to Vatican City.",
        None,
    ),
    "PT": (
        "pt-PT-RaquelNeural",
        "pt-PT",
        "Raquel · European Portuguese (pt-PT)",
        "Regional Neural Voice",
        "Olá! Que alegria receber-te, bem-vindos a Portugal.",
        "Hello! What a joy to welcome you, welcome to Portugal.",
        None,
    ),
    "GB": (
        "en-GB-SoniaNeural",
        "en-GB",
        "Sonia · British English (en-GB)",
        "Regional Neural Voice",
        "Hello there! So lovely to meet you, welcome to the United Kingdom.",
        "Hello there! So lovely to meet you, welcome to the United Kingdom.",
        None,
    ),
    "IE": (
        "ga-IE-ColmNeural",
        "ga-IE",
        "Colm · Irish (ga-IE)",
        "Regional Neural Voice",
        "Dia dhuit! Céad míle fáilte go hÉirinn.",
        "Hello! A hundred thousand welcomes to Ireland.",
        None,
    ),
    "NO": (
        "nb-NO-PernilleNeural",
        "nb-NO",
        "Pernille · Norwegian (nb-NO)",
        "Regional Neural Voice",
        "Hei! Så hyggelig å møte deg, velkommen til Norge.",
        "Hello! So lovely to meet you, welcome to Norway.",
        None,
    ),
    "SE": (
        "sv-SE-MattiasNeural",
        "sv-SE",
        "Mattias · Swedish (sv-SE)",
        "Regional Neural Voice",
        "Hej! Vad roligt att ses, välkommen till Sverige.",
        "Hello! How wonderful to meet you, welcome to Sweden.",
        None,
    ),
    "DK": (
        "da-DK-ChristelNeural",
        "da-DK",
        "Christel · Danish (da-DK)",
        "Regional Neural Voice",
        "Hej! Hvor er det dejligt at hilse på dig, velkommen til Danmark.",
        "Hello! How lovely to greet you, welcome to Denmark.",
        None,
    ),
    "FI": (
        "fi-FI-NooraNeural",
        "fi-FI",
        "Noora · Finnish (fi-FI)",
        "Regional Neural Voice",
        "Hei! Mukava tavata, tervetuloa Suomeen.",
        "Hello! Nice to meet you, welcome to Finland.",
        None,
    ),
    "IS": (
        "is-IS-GunnarNeural",
        "is-IS",
        "Gunnar · Icelandic (is-IS)",
        "Regional Neural Voice",
        "Góðan daginn! Velkomin til Íslands.",
        "Good day! Welcome to Iceland.",
        None,
    ),
    "EE": (
        "et-EE-KertNeural",
        "et-EE",
        "Kert · Estonian (et-EE)",
        "Regional Neural Voice",
        "Tere! Rõõm kohtuda, tere tulemast Eestisse.",
        "Hello! Nice to meet you, welcome to Estonia.",
        None,
    ),
    "LV": (
        "lv-LV-EveritaNeural",
        "lv-LV",
        "Everita · Latvian (lv-LV)",
        "Regional Neural Voice",
        "Sveiki! Prieks iepazīties, laipni lūdzam Latvijā.",
        "Hello! Pleased to meet you, welcome to Latvia.",
        None,
    ),
    "LT": (
        "lt-LT-LeonasNeural",
        "lt-LT",
        "Leonas · Lithuanian (lt-LT)",
        "Regional Neural Voice",
        "Labas! Malonu susipažinti, sveiki atvykę į Lietuvą.",
        "Hello! Nice to meet you, welcome to Lithuania.",
        None,
    ),
    "PL": (
        "pl-PL-ZofiaNeural",
        "pl-PL",
        "Zofia · Polish (pl-PL)",
        "Regional Neural Voice",
        "Dzień dobry! Miło Cię powitać, witamy w Polsce.",
        "Good day! Lovely to welcome you, welcome to Poland.",
        None,
    ),
    "CZ": (
        "cs-CZ-AntoninNeural",
        "cs-CZ",
        "Antonín · Czech (cs-CZ)",
        "Regional Neural Voice",
        "Dobrý den! Rádi vás vidíme, vítejte v Česku.",
        "Good day! Glad to see you, welcome to Czechia.",
        None,
    ),
    "SK": (
        "sk-SK-ViktoriaNeural",
        "sk-SK",
        "Viktória · Slovak (sk-SK)",
        "Regional Neural Voice",
        "Dobrý deň! Teší nás, vitajte na Slovensku.",
        "Good day! Pleased to meet you, welcome to Slovakia.",
        None,
    ),
    "HU": (
        "hu-HU-TamasNeural",
        "hu-HU",
        "Tamás · Hungarian (hu-HU)",
        "Regional Neural Voice",
        "Szia! Örülök, hogy itt vagy, üdvözöljük Magyarországon.",
        "Hello! Glad you're here, welcome to Hungary.",
        None,
    ),
    "RO": (
        "ro-RO-AlinaNeural",
        "ro-RO",
        "Alina · Romanian (ro-RO)",
        "Regional Neural Voice",
        "Bună ziua! Ce bucurie, bine ați venit în România.",
        "Good day! What a joy, welcome to Romania.",
        None,
    ),
    "MD": (
        "ro-RO-EmilNeural",
        "ro-RO",
        "Emil · Romanian Guide (ro-RO)",
        "Regional Neural Guide",
        "Bună ziua! Cu mare drag, bine ați venit în Moldova.",
        "Good day! With great warmth, welcome to Moldova.",
        None,
    ),
    "BG": (
        "bg-BG-BorislavNeural",
        "bg-BG",
        "Borislav · Bulgarian (bg-BG)",
        "Regional Neural Voice",
        "Здравейте! Радвам се да ви посрещна, добре дошли в България.",
        "Hello! Glad to welcome you, welcome to Bulgaria.",
        "Zdraveyte! Radvam se da vi posreshtna, dobre doshli v Balgariya.",
    ),
    "GR": (
        "el-GR-AthinaNeural",
        "el-GR",
        "Athina · Greek (el-GR)",
        "Regional Neural Voice",
        "Γεια σας! Χαίρομαι πολύ, καλώς ήρθατε στην Ελλάδα.",
        "Hello! So glad to meet you, welcome to Greece.",
        "Geia sas! Chairomai poly, kalos irthate stin Ellada.",
    ),
    "CY": (
        "el-GR-NestorasNeural",
        "el-GR",
        "Nestoras · Greek Guide (el-GR)",
        "Regional Neural Guide",
        "Γεια σας! Καλώς ήρθατε στην όμορφη Κύπρο.",
        "Hello! Welcome to beautiful Cyprus.",
        "Geia sas! Kalos irthate stin omorfi Kypro.",
    ),
    "MT": (
        "mt-MT-GraceNeural",
        "mt-MT",
        "Grace · Maltese (mt-MT)",
        "Regional Neural Voice",
        "Bonġu! Merħba kbira f’Malta.",
        "Good morning! A warm welcome to Malta.",
        None,
    ),
    "SI": (
        "sl-SI-PetraNeural",
        "sl-SI",
        "Petra · Slovenian (sl-SI)",
        "Regional Neural Voice",
        "Dober dan! Lepo pozdravljeni, dobrodošli v Sloveniji.",
        "Good day! Warm greetings, welcome to Slovenia.",
        None,
    ),
    "HR": (
        "hr-HR-SreckoNeural",
        "hr-HR",
        "Srećko · Croatian (hr-HR)",
        "Regional Neural Voice",
        "Bok! Drago nam je, dobro došli u Hrvatsku.",
        "Hi! Pleased to meet you, welcome to Croatia.",
        None,
    ),
    "BA": (
        "bs-BA-VesnaNeural",
        "bs-BA",
        "Vesna · Bosnian (bs-BA)",
        "Regional Neural Voice",
        "Zdravo! Drago nam je, dobro došli u Bosnu i Hercegovinu.",
        "Hello! Glad to meet you, welcome to Bosnia and Herzegovina.",
        None,
    ),
    "RS": (
        "sr-RS-NicholasNeural",
        "sr-RS",
        "Nicholas · Serbian (sr-RS)",
        "Regional Neural Voice",
        "Здраво! Драго нам је, добро дошли у Србију.",
        "Hello! Glad to meet you, welcome to Serbia.",
        "Zdravo! Drago nam je, dobro dosli u Srbiju.",
    ),
    "ME": (
        "sr-RS-SophieNeural",
        "sr-RS",
        "Sophie · Serbian Guide (sr-RS)",
        "Regional Neural Guide",
        "Zdravo! Dobro došli u prelijepu Crnu Goru.",
        "Hello! Welcome to beautiful Montenegro.",
        None,
    ),
    "MK": (
        "mk-MK-MarijaNeural",
        "mk-MK",
        "Marija · Macedonian (mk-MK)",
        "Regional Neural Voice",
        "Здраво! Добредојдовте во Северна Македонија.",
        "Hello! Welcome to North Macedonia.",
        "Zdravo! Dobredojdovte vo Severna Makedonija.",
    ),
    "UA": (
        "uk-UA-PolinaNeural",
        "uk-UA",
        "Polina · Ukrainian (uk-UA)",
        "Regional Neural Voice",
        "Привіт! Раді вас бачити, вітаємо в Україні.",
        "Hello! Glad to see you, welcome to Ukraine.",
        "Pryvit! Radi vas bachyty, vitayemo v Ukrayini.",
    ),
    "RU": (
        "ru-RU-DmitryNeural",
        "ru-RU",
        "Dmitry · Russian (ru-RU)",
        "Regional Neural Voice",
        "Здравствуйте! Рады видеть вас, добро пожаловать в Россию.",
        "Hello! Glad to see you, welcome to Russia.",
        "Zdravstvuyte! Rady videt vas, dobro pozhalovat v Rossiyu.",
    ),
    "BY": (
        "ru-RU-SvetlanaNeural",
        "ru-RU",
        "Svetlana · Official Russian (Belarus) (ru-RU)",
        "Regional Neural Guide",
        "Здравствуйте! Сердечно приветствуем, добро пожаловать в Беларусь.",
        "Hello! Warmest greetings, welcome to Belarus.",
        "Zdravstvuyte! Serdechno privetstvuyem, dobro pozhalovat v Belarus.",
    ),
    # =========================================================================
    # ASIA & CAUCASUS (non-Arabic)
    # =========================================================================
    "TR": (
        "tr-TR-EmelNeural",
        "tr-TR",
        "Emel · Turkish (tr-TR)",
        "Regional Neural Voice",
        "Merhaba! Hoş geldiniz, Türkiye’ye sevgilerle.",
        "Hello! Welcome, with warm regards from Türkiye.",
        None,
    ),
    "GE": (
        "ka-GE-GiorgiNeural",
        "ka-GE",
        "Giorgi · Georgian (ka-GE)",
        "Regional Neural Voice",
        "გამარჯობა! კეთილი იყოს თქვენი მობრძანება საქართველოში.",
        "Hello! A warm welcome to Georgia.",
        "Gamarjoba! Ketili iqos tkveni mobrdzaneba Sakartveloshi.",
    ),
    "AM": (
        "en-US-AvaMultilingualNeural",
        "en-US",
        "Ava · Multilingual Guide with Armenian Greeting (en-US)",
        "Regional Neural Guide",
        "Barev dzez! Warm greetings and welcome to Armenia.",
        "Hello! Warm greetings and welcome to Armenia.",
        None,
    ),
    "AZ": (
        "az-AZ-BabekNeural",
        "az-AZ",
        "Babek · Azerbaijani (az-AZ)",
        "Regional Neural Voice",
        "Salam! Azərbaycana xoş gəlmisiniz.",
        "Hello! Welcome to Azerbaijan.",
        None,
    ),
    "IL": (
        "he-IL-HilaNeural",
        "he-IL",
        "Hila · Hebrew (he-IL)",
        "Regional Neural Voice",
        "שלום! איזה כיף לפגוש אתכם, ברוכים הבאים לישראל.",
        "Hello! How wonderful to meet you, welcome to Israel.",
        "Shalom! Eize kef lifgosh etchem, bruchim haba'im leYisrael.",
    ),
    "IR": (
        "fa-IR-DilaraNeural",
        "fa-IR",
        "Dilara · Persian / Farsi (fa-IR)",
        "Regional Neural Voice",
        "سلام و درود! به ایران خوش آمدید.",
        "Peace and greetings! Welcome to Iran.",
        "Salam o dorud! Be Iran khosh amadid.",
    ),
    "AF": (
        "ps-AF-GulNawazNeural",
        "ps-AF",
        "Gul Nawaz · Pashto (ps-AF)",
        "Regional Neural Voice",
        "سلام علیکم! افغانستان ته ښه راغلاست.",
        "Peace be upon you! Welcome to Afghanistan.",
        "Salam alaykum! Afghanistan ta kha raghlast.",
    ),
    "TJ": (
        "fa-IR-FaridNeural",
        "fa-IR",
        "Farid · Persian Guide (fa-IR)",
        "Regional Neural Guide",
        "سلام علیکم! به تاجیکستان خوش آمدید.",
        "Peace be upon you! Welcome to Tajikistan.",
        "Salom alaykum! Ba Tojikiston khush omaded.",
    ),
    "KZ": (
        "kk-KZ-AigulNeural",
        "kk-KZ",
        "Aigul · Kazakh (kk-KZ)",
        "Regional Neural Voice",
        "Сәлеметсіз бе! Қазақстанға қош келдіңіз.",
        "Greetings! Welcome to Kazakhstan.",
        "Salemetsiz be! Qazaqstanga qosh keldiniz.",
    ),
    "UZ": (
        "uz-UZ-SardorNeural",
        "uz-UZ",
        "Sardor · Uzbek (uz-UZ)",
        "Regional Neural Voice",
        "Assalomu alaykum! Oʻzbekistonga xush kelibsiz.",
        "Peace be upon you! Welcome to Uzbekistan.",
        None,
    ),
    "KG": (
        "ru-RU-SvetlanaNeural",
        "ru-RU",
        "Svetlana · Official Russian with Kyrgyz Greeting (ru-RU)",
        "Regional Neural Guide",
        "Саламатсызбы! Добро пожаловать в Кыргызстан.",
        "Peace and health to you! Welcome to Kyrgyzstan.",
        "Salamatsyzby! Dobro pozhalovat v Kyrgyzstan.",
    ),
    "TM": (
        "tr-TR-AhmetNeural",
        "tr-TR",
        "Ahmet · Turkish / Oghuz Turkic Guide (tr-TR)",
        "Regional Neural Guide",
        "Salam! Türkmenistan'a hoş geldiniz.",
        "Hello! Welcome to Turkmenistan.",
        None,
    ),
    "MN": (
        "mn-MN-YesuiNeural",
        "mn-MN",
        "Yesui · Mongolian (mn-MN)",
        "Regional Neural Voice",
        "Сайн байна уу! Монгол Улсад тавтай морилно уу.",
        "How are you! Welcome to Mongolia.",
        "Sain bain uu! Mongol Ulsad tavtai morilno uu.",
    ),
    "CN": (
        "zh-CN-XiaoxiaoNeural",
        "zh-CN",
        "Xiaoxiao · Mandarin Chinese (zh-CN)",
        "Regional Neural Voice",
        "你好！很高兴见到你，欢迎来到中国。",
        "Hello! So glad to meet you, welcome to China.",
        "Ni hao! Hen gaoxing jiandao ni, huanying laidao Zhongguo.",
    ),
    "TW": (
        "zh-TW-YunJheNeural",
        "zh-TW",
        "Yun-Jhe · Taiwanese Mandarin (zh-TW)",
        "Regional Neural Voice",
        "你好！很高興認識你，歡迎來到台灣。",
        "Hello! So pleased to meet you, welcome to Taiwan.",
        "Ni hao! Hen gaoxing renshi ni, huanying laidao Taiwan.",
    ),
    "JP": (
        "ja-JP-NanamiNeural",
        "ja-JP",
        "Nanami · Japanese (ja-JP)",
        "Regional Neural Voice",
        "こんにちは！お会いできて嬉しいです。日本へようこそ。",
        "Hello! So happy to meet you. Welcome to Japan.",
        "Konnichiwa! Oai dekite ureshii desu. Nihon e youkoso.",
    ),
    "KR": (
        "ko-KR-SunHiNeural",
        "ko-KR",
        "Sun-Hi · Korean (ko-KR)",
        "Regional Neural Voice",
        "안녕하세요! 만나서 반갑습니다, 한국에 오신 것을 환영합니다.",
        "Hello! Pleased to meet you, welcome to South Korea.",
        "Annyeonghaseyo! Mannaseo bangapseumnida, Hanguk-e osin geoseul hwanyeonghamnida.",
    ),
    "KP": (
        "ko-KR-InJoonNeural",
        "ko-KR",
        "InJoon · Korean Guide (ko-KR)",
        "Regional Neural Guide",
        "안녕하십니까! 반갑습니다, 조선에 오신 것을 환영합니다.",
        "Peaceful greetings! Pleased to meet you, welcome to North Korea.",
        "Annyeonghasimnikka! Bangapseumnida, Joseon-e osin geoseul hwanyeonghamnida.",
    ),
    "IN": (
        "hi-IN-SwaraNeural",
        "hi-IN",
        "Swara · Hindi (hi-IN)",
        "Regional Neural Voice",
        "नमस्ते! आपसे मिलकर खुशी हुई, भारत में आपका स्वागत है।",
        "Namaste! So glad to meet you, welcome to India.",
        "Namaste! Aapse milkar khushi hui, Bharat mein aapka swagat hai.",
    ),
    "PK": (
        "ur-PK-AsadNeural",
        "ur-PK",
        "Asad · Urdu (ur-PK)",
        "Regional Neural Voice",
        "السلام علیکم! آپ سے مل کر خوشی ہوئی، پاکستان میں خوش آمدید۔",
        "Peace be upon you! Pleased to meet you, welcome to Pakistan.",
        "Assalamu alaykum! Aap se mil kar khushi hui, Pakistan mein khush amdeed.",
    ),
    "BD": (
        "bn-BD-NabanitaNeural",
        "bn-BD",
        "Nabanita · Bengali (bn-BD)",
        "Regional Neural Voice",
        "নমস্কার! আসসালামু আলাইকুম, বাংলাদেশে আপনাকে স্বাগতম।",
        "Warm greetings! Welcome to Bangladesh.",
        "Nomoshkar! Assalamu alaykum, Bangladeshe apnake shwagotom.",
    ),
    "NP": (
        "ne-NP-SagarNeural",
        "ne-NP",
        "Sagar · Nepali (ne-NP)",
        "Regional Neural Voice",
        "नमस्ते! हिमालको देश नेपालमा तपाईंलाई स्वागत छ।",
        "Namaste! Welcome to Nepal, land of the Himalayas.",
        "Namaste! Himalko desh Nepalma tapailai swagat chha.",
    ),
    "BT": (
        "en-IN-NeerjaExpressiveNeural",
        "en-IN",
        "Neerja · South Asian English Guide with Dzongkha Greeting (en-IN)",
        "Regional Neural Guide",
        "Kuzu zangpo la! Warm welcome to Bhutan.",
        "May you be well! Warm welcome to Bhutan.",
        None,
    ),
    "LK": (
        "si-LK-ThiliniNeural",
        "si-LK",
        "Thilini · Sinhala (si-LK)",
        "Regional Neural Voice",
        "ආයුබෝවන්! ශ්‍රී ලංකාවට ඔබව සාදරයෙන් පිළිගන්නවා.",
        "May you live long! Warmly welcome to Sri Lanka.",
        "Ayubowan! Sri Lankawata obawa sadarayen piligannawa.",
    ),
    "MV": (
        "en-IN-PrabhatNeural",
        "en-IN",
        "Prabhat · South Asian English Guide (en-IN)",
        "Regional Neural Guide",
        "Assalaamu alaikum! Warm welcome to the Maldives.",
        "Peace be upon you! Warm welcome to the Maldives.",
        None,
    ),
    "MM": (
        "my-MM-ThihaNeural",
        "my-MM",
        "Thiha · Burmese (my-MM)",
        "Regional Neural Voice",
        "မင်္ဂလာပါ! မြန်မာနိုင်ငံမှ နွေးထွေးစွာ ကြိုဆိုပါတယ်။",
        "Auspicious greetings! A warm welcome to Myanmar.",
        "Mingalaba! Myanma naingngan hma nwe-htwe-swa kyo-so ba de.",
    ),
    "TH": (
        "th-TH-PremwadeeNeural",
        "th-TH",
        "Premwadee · Thai (th-TH)",
        "Regional Neural Voice",
        "สวัสดีค่ะ! ยินดีต้อนรับสู่ประเทศไทยด้วยความอบอุ่นค่ะ",
        "Hello! A warm welcome to Thailand.",
        "Sawatdee kha! Yindee tonrap su Prathet Thai duai khwam op-un kha.",
    ),
    "LA": (
        "lo-LA-ChanthavongNeural",
        "lo-LA",
        "Chanthavong · Lao (lo-LA)",
        "Regional Neural Voice",
        "ສະບາຍດີ! ຍິນດີຕ້ອນຮັບສູ່ປະເທດລາວ.",
        "May you be well! Welcome to Laos.",
        "Sabaidee! Nyindee tonhap su Pathet Lao.",
    ),
    "KH": (
        "km-KH-SreymomNeural",
        "km-KH",
        "Sreymom · Khmer (km-KH)",
        "Regional Neural Voice",
        "ជម្រាបសួរ! សូមស្វាគមន៍យ៉ាងកក់ក្តៅមកកាន់ប្រទេសកម្ពុជា។",
        "Respectful greetings! A warm welcome to Cambodia.",
        "Choum reap suor! Som svagom yang kak-kdav mok kan Prates Kampuchea.",
    ),
    "VN": (
        "vi-VN-NamMinhNeural",
        "vi-VN",
        "Nam Minh · Vietnamese (vi-VN)",
        "Regional Neural Voice",
        "Xin chào! Rất vui được gặp bạn, chào mừng đến với Việt Nam.",
        "Hello! So glad to meet you, welcome to Vietnam.",
        None,
    ),
    "MY": (
        "ms-MY-YasminNeural",
        "ms-MY",
        "Yasmin · Malay (ms-MY)",
        "Regional Neural Voice",
        "Selamat datang! Apa khabar, mari terokai keindahan Malaysia.",
        "Welcome! How are you, come explore the beauty of Malaysia.",
        None,
    ),
    "BN": (
        "ms-MY-OsmanNeural",
        "ms-MY",
        "Osman · Malaysian Malay Guide (ms-MY)",
        "Regional Neural Guide",
        "Selamat datang! Salam mesra dari Brunei Darussalam.",
        "Welcome! Warm greetings from Brunei Darussalam.",
        None,
    ),
    "SG": (
        "en-SG-WayneNeural",
        "en-SG",
        "Wayne · Singaporean English (en-SG)",
        "Regional Neural Voice",
        "Hello! Selamat datang, and a warm welcome to Singapore.",
        "Hello! Welcome, and a warm welcome to Singapore.",
        None,
    ),
    "ID": (
        "id-ID-GadisNeural",
        "id-ID",
        "Gadis · Indonesian (id-ID)",
        "Regional Neural Voice",
        "Halo! Apa kabar? Selamat datang di Indonesia.",
        "Hello! How are you? Welcome to Indonesia.",
        None,
    ),
    "TL": (
        "pt-PT-DuarteNeural",
        "pt-PT",
        "Duarte · Official Portuguese with Tetum Greeting (pt-PT)",
        "Regional Neural Guide",
        "Bondia! Bem-vindos a Timor-Leste.",
        "Good day! Welcome to Timor-Leste.",
        None,
    ),
    "PH": (
        "fil-PH-BlessicaNeural",
        "fil-PH",
        "Blessica · Filipino (fil-PH)",
        "Regional Neural Voice",
        "Mabuhay! Kumusta ka? Maligayang pagdating sa Pilipinas.",
        "Long live! How are you? Welcome to the Philippines.",
        None,
    ),
    # =========================================================================
    # NORTH AMERICA, CARIBBEAN & NON-SPANISH SOUTH AMERICA
    # =========================================================================
    "US": (
        "en-US-AvaMultilingualNeural",
        "en-US",
        "Ava · American English (en-US)",
        "Regional Neural Voice",
        "Hello there! So glad to have you here, welcome to the United States.",
        "Hello there! So glad to have you here, welcome to the United States.",
        None,
    ),
    "CA": (
        "en-CA-LiamNeural",
        "en-CA",
        "Liam · Canadian English (en-CA)",
        "Regional Neural Voice",
        "Hello and bonjour! So great to see you, welcome to Canada.",
        "Hello and bonjour! So great to see you, welcome to Canada.",
        None,
    ),
    "BR": (
        "pt-BR-FranciscaNeural",
        "pt-BR",
        "Francisca · Brazilian Portuguese (pt-BR)",
        "Regional Neural Voice",
        "Olá, tudo bem? Que alegria te receber, bem-vindos ao Brasil!",
        "Hello, how are you? What a joy to welcome you, welcome to Brazil!",
        None,
    ),
    "GY": (
        "en-GB-RyanNeural",
        "en-GB",
        "Ryan · English (Guyana) (en-GB)",
        "Regional Neural Guide",
        "How you keeping, friend! Welcome to Guyana, land of many waters!",
        "How you keeping, friend! Welcome to Guyana, land of many waters!",
        None,
    ),
    "SR": (
        "nl-NL-FennaNeural",
        "nl-NL",
        "Fenna · Dutch Guide with Sranan Tongo Greeting (nl-NL)",
        "Regional Neural Guide",
        "Odi! Fa waka? Welkom in Suriname.",
        "Greetings! How are you? Welcome to Suriname.",
        None,
    ),
    "BZ": (
        "en-US-BrianMultilingualNeural",
        "en-US",
        "Brian · English with Belizean Kriol Greeting (en-US)",
        "Regional Neural Guide",
        "Weh di go aan! Warm greetings and welcome to Belize.",
        "How are things going! Warm greetings and welcome to Belize.",
        None,
    ),
    "JM": (
        "en-GB-ThomasNeural",
        "en-GB",
        "Thomas · English with Jamaican Greeting (en-GB)",
        "Regional Neural Guide",
        "Wah gwaan! One love, and a warm welcome to Jamaica.",
        "How is it going! One love, and a warm welcome to Jamaica.",
        None,
    ),
    "HT": (
        "fr-CA-SylvieNeural",
        "fr-CA",
        "Sylvie · French with Haitian Creole Greeting (fr-CA)",
        "Regional Neural Guide",
        "Bonjou ! Sak pase ? Bienvenue en Haïti.",
        "Good day! What's happening? Welcome to Haiti.",
        None,
    ),
    "BS": (
        "en-US-JennyNeural",
        "en-US",
        "Jenny · English (The Bahamas) (en-US)",
        "Regional Neural Guide",
        "What's the vibe! So glad to have you here, welcome to The Bahamas!",
        "What's the vibe! So glad to have you here, welcome to The Bahamas!",
        None,
    ),
    "BB": (
        "en-GB-LibbyNeural",
        "en-GB",
        "Libby · English with Bajan Greeting (en-GB)",
        "Regional Neural Guide",
        "Wunna welcome! How you doing, so sweet to see you in Barbados!",
        "Welcome to you all! How you doing, so sweet to see you in Barbados!",
        None,
    ),
    "TT": (
        "en-GB-RyanNeural",
        "en-GB",
        "Ryan · English with Trinbagonian Greeting (en-GB)",
        "Regional Neural Guide",
        "Wah happening! Come lime with us, welcome to Trinidad and Tobago!",
        "What's happening! Come hang out with us, welcome to Trinidad and Tobago!",
        None,
    ),
    "AG": (
        "en-US-EmmaMultilingualNeural",
        "en-US",
        "Emma · English with Antiguan Greeting (en-US)",
        "Regional Neural Guide",
        "Wha'ppen! Welcome to the sunny shores of Antigua and Barbuda.",
        "What's happening! Welcome to the sunny shores of Antigua and Barbuda.",
        None,
    ),
    "DM": (
        "en-GB-SoniaNeural",
        "en-GB",
        "Sonia · English with Kwéyòl Greeting (en-GB)",
        "Regional Neural Guide",
        "Bonjou! Welcome to Dominica, the Nature Isle of the Caribbean.",
        "Good day! Welcome to Dominica, the Nature Isle of the Caribbean.",
        None,
    ),
    "GD": (
        "en-US-ChristopherNeural",
        "en-US",
        "Christopher · English (Grenada) (en-US)",
        "Regional Neural Guide",
        "Blessed vibes from the Spice Isle! Welcome to Grenada!",
        "Blessed vibes from the Spice Isle! Welcome to Grenada!",
        None,
    ),
    "KN": (
        "en-GB-MaisieNeural",
        "en-GB",
        "Maisie · English (Saint Kitts and Nevis) (en-GB)",
        "Regional Neural Guide",
        "Warm island sunshine to you! Welcome to Saint Kitts and Nevis!",
        "Warm island sunshine to you! Welcome to Saint Kitts and Nevis!",
        None,
    ),
    "LC": (
        "en-US-AndrewMultilingualNeural",
        "en-US",
        "Andrew · English with Kwéyòl Greeting (en-US)",
        "Regional Neural Guide",
        "Bonjou! Welcome beneath the twin Pitons of Saint Lucia.",
        "Good day! Welcome beneath the twin Pitons of Saint Lucia.",
        None,
    ),
    "VC": (
        "en-US-MichelleNeural",
        "en-US",
        "Michelle · English (Saint Vincent and the Grenadines) (en-US)",
        "Regional Neural Guide",
        "Ahoy from the Grenadines! Warm island welcome to Saint Vincent and the Grenadines!",
        "Ahoy from the Grenadines! Warm island welcome to Saint Vincent and the Grenadines!",
        None,
    ),
    # =========================================================================
    # OCEANIA (14 countries)
    # =========================================================================
    "AU": (
        "en-AU-NatashaNeural",
        "en-AU",
        "Natasha · Australian English (en-AU)",
        "Regional Neural Voice",
        "G'day! Lovely to meet you, welcome to Australia.",
        "G'day! Lovely to meet you, welcome to Australia.",
        None,
    ),
    "NZ": (
        "en-NZ-MitchellNeural",
        "en-NZ",
        "Mitchell · New Zealand English (en-NZ)",
        "Regional Neural Voice",
        "Kia ora! Nau mai, haere mai, welcome to Aotearoa New Zealand.",
        "Be well! Warm welcome to Aotearoa New Zealand.",
        None,
    ),
    "FJ": (
        "en-AU-WilliamMultilingualNeural",
        "en-AU",
        "William · Pacific English with Fijian Greeting (en-AU)",
        "Regional Neural Guide",
        "Bula vinaka! Warm greetings and welcome to Fiji.",
        "Warmest health and life! Warm greetings and welcome to Fiji.",
        None,
    ),
    "WS": (
        "en-NZ-MollyNeural",
        "en-NZ",
        "Molly · Pacific English with Samoan Greeting (en-NZ)",
        "Regional Neural Guide",
        "Talofa lava! Warm greetings and welcome to Samoa.",
        "Warmest love and greetings! Welcome to Samoa.",
        None,
    ),
    "TO": (
        "en-NZ-MitchellNeural",
        "en-NZ",
        "Mitchell · Pacific English with Tongan Greeting (en-NZ)",
        "Regional Neural Guide",
        "Mālō e lelei! Warm greetings and welcome to the Kingdom of Tonga.",
        "Hello and well-being! Welcome to the Kingdom of Tonga.",
        None,
    ),
    "TV": (
        "en-AU-NatashaNeural",
        "en-AU",
        "Natasha · Pacific English with Tuvaluan Greeting (en-AU)",
        "Regional Neural Guide",
        "Talofa! Warm island greetings and welcome to Tuvalu.",
        "Warm love and greetings! Welcome to Tuvalu.",
        None,
    ),
    "VU": (
        "en-AU-WilliamMultilingualNeural",
        "en-AU",
        "William · Pacific English with Bislama Greeting (en-AU)",
        "Regional Neural Guide",
        "Halo! Welkam long Vanuatu, welcome to our islands.",
        "Hello! Welcome to Vanuatu, welcome to our islands.",
        None,
    ),
    "PG": (
        "en-AU-NatashaNeural",
        "en-AU",
        "Natasha · Pacific English with Tok Pisin Greeting (en-AU)",
        "Regional Neural Guide",
        "Gude! Welkam long Papua New Guinea.",
        "Good day! Welcome to Papua New Guinea.",
        None,
    ),
    "SB": (
        "en-NZ-MitchellNeural",
        "en-NZ",
        "Mitchell · Pacific English with Pijin Greeting (en-NZ)",
        "Regional Neural Guide",
        "Halo! Welkam long the Solomon Islands.",
        "Hello! Welcome to the Solomon Islands.",
        None,
    ),
    "KI": (
        "en-NZ-MollyNeural",
        "en-NZ",
        "Molly · Pacific English with Gilbertese Greeting (en-NZ)",
        "Regional Neural Guide",
        "Mauri! Blessings and welcome to Kiribati.",
        "Blessings and health! Welcome to Kiribati.",
        None,
    ),
    "NR": (
        "en-AU-WilliamMultilingualNeural",
        "en-AU",
        "William · Pacific English with Nauruan Greeting (en-AU)",
        "Regional Neural Guide",
        "Ekamowir omo! Warm greetings and welcome to Nauru.",
        "Warmest welcome and blessings! Welcome to Nauru.",
        None,
    ),
    "FM": (
        "en-US-AriaNeural",
        "en-US",
        "Aria · Pacific English with Pohnpeian Greeting (en-US)",
        "Regional Neural Guide",
        "Kaselehlie! Warm greetings and welcome to Micronesia.",
        "Warm greetings (Pohnpeian)! Welcome to Micronesia.",
        None,
    ),
    "MH": (
        "en-US-GuyNeural",
        "en-US",
        "Guy · Pacific English with Marshallese Greeting (en-US)",
        "Regional Neural Guide",
        "Yokwe! Love and warm greetings, welcome to the Marshall Islands.",
        "Love and greetings! Welcome to the Marshall Islands.",
        None,
    ),
    "PW": (
        "en-US-EmmaMultilingualNeural",
        "en-US",
        "Emma · Pacific English with Palauan Greeting (en-US)",
        "Regional Neural Guide",
        "Alii! Warm greetings and welcome to Palau.",
        "Hello! Warm greetings and welcome to Palau.",
        None,
    ),
    # =========================================================================
    # SUB-SAHARAN AFRICA
    # =========================================================================
    "ET": (
        "am-ET-MekdesNeural",
        "am-ET",
        "Mekdes · Amharic (am-ET)",
        "Regional Neural Voice",
        "ሰላም! እንኳን ወደ ኢትዮጵያ በደህና መጡ።",
        "Peace! Welcome to Ethiopia.",
        "Selam! Enkwan wede Ityopya bedehna metu.",
    ),
    "ER": (
        "en-KE-ChilembaNeural",
        "en-KE",
        "Chilemba · East African English with Tigrinya Greeting (en-KE)",
        "Regional Neural Guide",
        "Selam! Kemey alekhum! Warm welcome to Eritrea.",
        "Peace! How are you? Warm welcome to Eritrea.",
        None,
    ),
    "SO": (
        "so-SO-MuuseNeural",
        "so-SO",
        "Muuse · Somali (so-SO)",
        "Regional Neural Voice",
        "As-salaamu calaykum! Kusoo dhowow Soomaaliya.",
        "Peace be upon you! Welcome to Somalia.",
        None,
    ),
    "DJ": (
        "so-SO-UbaxNeural",
        "so-SO",
        "Ubax · Somali Guide (so-SO)",
        "Regional Neural Guide",
        "Ma nabad baa? Kusoo dhowow Jabuuti.",
        "Is there peace? Warm welcome to Djibouti.",
        None,
    ),
    "KE": (
        "sw-KE-ZuriNeural",
        "sw-KE",
        "Zuri · Kenyan Swahili (sw-KE)",
        "Regional Neural Voice",
        "Habari yako! Karibu sana Kenya.",
        "How are you! A warm welcome to Kenya.",
        None,
    ),
    "TZ": (
        "sw-TZ-DaudiNeural",
        "sw-TZ",
        "Daudi · Tanzanian Swahili (sw-TZ)",
        "Regional Neural Voice",
        "Habari za leo! Karibu sana Tanzania.",
        "How is your day? A warm welcome to Tanzania.",
        None,
    ),
    "UG": (
        "sw-KE-RafikiNeural",
        "sw-KE",
        "Rafiki · Kenyan Swahili Guide with Luganda Greeting (sw-KE)",
        "Regional Neural Guide",
        "Oli otya! Karibu sana Uganda, lulu ya Afrika.",
        "How are you! Warm welcome to Uganda, Pearl of Africa.",
        None,
    ),
    "SS": (
        "en-TZ-ImaniNeural",
        "en-TZ",
        "Imani · East African English (South Sudan) (en-TZ)",
        "Regional Neural Guide",
        "Salam aleikum! Warm welcome to South Sudan.",
        "Peace be upon you! Warm welcome to South Sudan.",
        None,
    ),
    "RW": (
        "en-KE-AsiliaNeural",
        "en-KE",
        "Asilia · East African English with Kinyarwanda Greeting (en-KE)",
        "Regional Neural Guide",
        "Muraho! Murakaza neza, welcome to Rwanda.",
        "Hello! Warm welcome to Rwanda.",
        None,
    ),
    "BI": (
        "fr-CH-FabriceNeural",
        "fr-CH",
        "Fabrice · Official French with Kirundi Greeting (fr-CH)",
        "Regional Neural Guide",
        "Amahoro ! Bienvenue au Burundi, pays des collines.",
        "Peace to you! Welcome to Burundi, land of the hills.",
        None,
    ),
    "ZA": (
        "zu-ZA-ThandoNeural",
        "zu-ZA",
        "Thando · isiZulu (zu-ZA)",
        "Regional Neural Voice",
        "Sawubona! Siyakwamukela eNingizimu Afrika.",
        "Hello! Welcome to South Africa.",
        None,
    ),
    "SZ": (
        "en-ZA-LukeNeural",
        "en-ZA",
        "Luke · Southern African English with siSwati Greeting (en-ZA)",
        "Regional Neural Guide",
        "Sawubona! Warm welcome to Eswatini.",
        "I see you! Warm welcome to Eswatini.",
        None,
    ),
    "LS": (
        "en-ZA-LeahNeural",
        "en-ZA",
        "Leah · Southern African English with Sesotho Greeting (en-ZA)",
        "Regional Neural Guide",
        "Lumela! Warm welcome to Lesotho, Kingdom in the Sky.",
        "Hello! Warm welcome to Lesotho, Kingdom in the Sky.",
        None,
    ),
    "BW": (
        "en-ZA-LukeNeural",
        "en-ZA",
        "Luke · Southern African English with Setswana Greeting (en-ZA)",
        "Regional Neural Guide",
        "Dumela! Pula, and welcome to Botswana.",
        "Hello! Rain and blessings, and welcome to Botswana.",
        None,
    ),
    "NA": (
        "en-ZA-LeahNeural",
        "en-ZA",
        "Leah · Southern African English with Oshiwambo Greeting (en-ZA)",
        "Regional Neural Guide",
        "Wa uhala po! Warm welcome to Namibia.",
        "Good day (Oshiwambo)! Warm welcome to Namibia.",
        None,
    ),
    "ZW": (
        "en-TZ-ElimuNeural",
        "en-TZ",
        "Elimu · African English with Shona & Ndebele Greeting (en-TZ)",
        "Regional Neural Guide",
        "Mhoro! Salibonani, welcome to Zimbabwe.",
        "Hello in Shona and Ndebele! Welcome to Zimbabwe.",
        None,
    ),
    "ZM": (
        "en-KE-AsiliaNeural",
        "en-KE",
        "Asilia · African English with Bemba Greeting (en-KE)",
        "Regional Neural Guide",
        "Muli shani! Warm welcome to Zambia.",
        "How are you! Warm welcome to Zambia.",
        None,
    ),
    "MW": (
        "en-TZ-ElimuNeural",
        "en-TZ",
        "Elimu · African English with Chichewa Greeting (en-TZ)",
        "Regional Neural Guide",
        "Moni! Warm welcome to Malawi, the Warm Heart of Africa.",
        "Hello! Warm welcome to Malawi, the Warm Heart of Africa.",
        None,
    ),
    "MZ": (
        "pt-PT-RaquelNeural",
        "pt-PT",
        "Raquel · Official Portuguese with Xichangana Greeting (pt-PT)",
        "Regional Neural Guide",
        "Xeweni! Bem-vindos a Moçambique.",
        "Hello (Xichangana)! Welcome to Mozambique.",
        None,
    ),
    "AO": (
        "pt-PT-DuarteNeural",
        "pt-PT",
        "Duarte · Official Portuguese with Kimbundu Greeting (pt-PT)",
        "Regional Neural Guide",
        "Kiwá! Olá, bem-vindos a Angola.",
        "Warm greetings! Hello, welcome to Angola.",
        None,
    ),
    "MG": (
        "fr-FR-YvetteNeural",
        "fr-FR",
        "Yvette · Official French with Malagasy Greeting (fr-FR)",
        "Regional Neural Guide",
        "Manao ahoana ! Bienvenue à Madagascar.",
        "How are you! Welcome to Madagascar.",
        None,
    ),
    "KM": (
        "fr-CH-FabriceNeural",
        "fr-CH",
        "Fabrice · Official French with Comorian Greeting (fr-CH)",
        "Regional Neural Guide",
        "Bariza ! Bienvenue aux Comores.",
        "Good news and peace! Welcome to Comoros.",
        None,
    ),
    "MU": (
        "fr-CH-ArianeNeural",
        "fr-CH",
        "Ariane · French with Mauritian Creole Greeting (fr-CH)",
        "Regional Neural Guide",
        "Bonzour ! Bienvenue à l'île Maurice.",
        "Good day! Welcome to Mauritius.",
        None,
    ),
    "SC": (
        "fr-BE-CharlineNeural",
        "fr-BE",
        "Charline · French with Seychellois Creole Greeting (fr-BE)",
        "Regional Neural Guide",
        "Bonzour ! Bienvenue aux Seychelles.",
        "Good day! Welcome to Seychelles.",
        None,
    ),
    "NG": (
        "en-NG-EzinneNeural",
        "en-NG",
        "Ezinne · Nigerian English (en-NG)",
        "Regional Neural Voice",
        "E ku abo! Sannu, and a warm welcome to Nigeria.",
        "Warm welcome (Yoruba & Hausa), and a warm welcome to Nigeria.",
        None,
    ),
    "GH": (
        "en-NG-AbeoNeural",
        "en-NG",
        "Abeo · West African English with Akan Greeting (en-NG)",
        "Regional Neural Guide",
        "Akwaaba! Warm greetings and welcome to Ghana.",
        "Welcome (Akan)! Warm greetings and welcome to Ghana.",
        None,
    ),
    "SL": (
        "en-NG-EzinneNeural",
        "en-NG",
        "Ezinne · West African English with Krio Greeting (en-NG)",
        "Regional Neural Guide",
        "Kushe-o! Welcome to Sierra Leone.",
        "Warm greetings! Welcome to Sierra Leone.",
        None,
    ),
    "LR": (
        "en-NG-AbeoNeural",
        "en-NG",
        "Abeo · West African English (Liberia) (en-NG)",
        "Regional Neural Guide",
        "How de body? Warm greetings and welcome to Liberia.",
        "How are you? Warm greetings and welcome to Liberia.",
        None,
    ),
    "GM": (
        "en-NG-AbeoNeural",
        "en-NG",
        "Abeo · West African English with Mandinka Greeting (en-NG)",
        "Regional Neural Guide",
        "I bisimila! Warm welcome to The Gambia.",
        "Welcome (Mandinka)! Warm welcome to The Gambia.",
        None,
    ),
    "SN": (
        "fr-FR-YvetteNeural",
        "fr-FR",
        "Yvette · Official French with Wolof Greeting (fr-FR)",
        "Regional Neural Guide",
        "Nanga def ! Bienvenue au Sénégal, terre de Teranga.",
        "How are you! Welcome to Senegal, land of hospitality.",
        None,
    ),
    "ML": (
        "fr-BE-GerardNeural",
        "fr-BE",
        "Gérard · Official French with Bambara Greeting (fr-BE)",
        "Regional Neural Guide",
        "I ni ce ! Bienvenue au Mali.",
        "Warm greetings! Welcome to Mali.",
        None,
    ),
    "GN": (
        "fr-CH-ArianeNeural",
        "fr-CH",
        "Ariane · Official French with Pular Greeting (fr-CH)",
        "Regional Neural Guide",
        "On jaaraama ! Bienvenue en Guinée.",
        "Warm greetings! Welcome to Guinea.",
        None,
    ),
    "BF": (
        "fr-FR-YvesNeural",
        "fr-FR",
        "Yves · Official French with Mooré Greeting (fr-FR)",
        "Regional Neural Guide",
        "Ne y yibeogo ! Bienvenue au Burkina Faso.",
        "Good morning! Welcome to Burkina Faso.",
        None,
    ),
    "CI": (
        "fr-BE-CharlineNeural",
        "fr-BE",
        "Charline · Official French with Baoulé Greeting (fr-BE)",
        "Regional Neural Guide",
        "Akwaba ! Bienvenue en Côte d'Ivoire.",
        "Welcome (Baoulé)! Welcome to Côte d'Ivoire.",
        None,
    ),
    "TG": (
        "fr-CH-FabriceNeural",
        "fr-CH",
        "Fabrice · Official French with Ewe Greeting (fr-CH)",
        "Regional Neural Guide",
        "Woezo ! Bienvenue au Togo.",
        "Welcome (Ewe)! Welcome to Togo.",
        None,
    ),
    "BJ": (
        "fr-FR-YvetteNeural",
        "fr-FR",
        "Yvette · Official French with Fon Greeting (fr-FR)",
        "Regional Neural Guide",
        "Kwabo ! Bienvenue au Bénin.",
        "Welcome (Fon)! Welcome to Benin.",
        None,
    ),
    "NE": (
        "fr-CA-AntoineNeural",
        "fr-CA",
        "Antoine · Official French with Hausa Greeting (fr-CA)",
        "Regional Neural Guide",
        "Sannu da zuwa ! Bienvenue au Niger.",
        "Warm welcome (Hausa)! Welcome to Niger.",
        None,
    ),
    "CM": (
        "fr-CA-SylvieNeural",
        "fr-CA",
        "Sylvie · Official French with Duala Greeting (fr-CA)",
        "Regional Neural Guide",
        "Mbolo ! Bonjour et bienvenue au Cameroun.",
        "Hello! Good day and welcome to Cameroon.",
        None,
    ),
    "GA": (
        "fr-FR-YvesNeural",
        "fr-FR",
        "Yves · Official French with Fang Greeting (fr-FR)",
        "Regional Neural Guide",
        "Mbolo ! Bienvenue au Gabon.",
        "Hello! Welcome to Gabon.",
        None,
    ),
    "CG": (
        "fr-CH-ArianeNeural",
        "fr-CH",
        "Ariane · Official French with Lingala Greeting (fr-CH)",
        "Regional Neural Guide",
        "Mbote ! Bienvenue en République du Congo.",
        "Hello! Welcome to the Republic of the Congo.",
        None,
    ),
    "CD": (
        "fr-BE-GerardNeural",
        "fr-BE",
        "Gérard · Official French with Lingala Greeting (fr-BE)",
        "Regional Neural Guide",
        "Mbote mingi ! Bienvenue en République démocratique du Congo.",
        "Warmest greetings! Welcome to the Democratic Republic of the Congo.",
        None,
    ),
    "CF": (
        "fr-BE-CharlineNeural",
        "fr-BE",
        "Charline · Official French with Sango Greeting (fr-BE)",
        "Regional Neural Guide",
        "Bara ala ! Bienvenue en République centrafricaine.",
        "Hello to all! Welcome to the Central African Republic.",
        None,
    ),
    "CV": (
        "pt-BR-AntonioNeural",
        "pt-BR",
        "Antônio · Official Portuguese with Kabuverdianu Greeting (pt-BR)",
        "Regional Neural Guide",
        "Olá! Benvindu, bem-vindos a Cabo Verde.",
        "Hello! Welcome to Cabo Verde.",
        None,
    ),
    "GW": (
        "pt-PT-RaquelNeural",
        "pt-PT",
        "Raquel · Official Portuguese (Guinea-Bissau) (pt-PT)",
        "Regional Neural Guide",
        "Olá! Bem-vindos à Guiné-Bissau.",
        "Hello! Welcome to Guinea-Bissau.",
        None,
    ),
    "ST": (
        "pt-BR-ThalitaMultilingualNeural",
        "pt-BR",
        "Thalita · Official Portuguese (São Tomé and Príncipe) (pt-BR)",
        "Regional Neural Guide",
        "Olá! Bem-vindos a São Tomé e Príncipe.",
        "Hello! Welcome to São Tomé and Príncipe.",
        None,
    ),
}


def load_verified_voices() -> set[str]:
    if VOICES_CACHE.exists():
        lines = VOICES_CACHE.read_text(encoding="utf-8").splitlines()
        voices = {
            line.strip().split()[0]
            for line in lines[2:]
            if line.strip() and "-" in line.strip().split()[0]
        }
        if voices:
            return voices
    proc = subprocess.run(
        ["uvx", "--from", "edge-tts", "edge-tts", "--list-voices"],
        capture_output=True,
        text=True,
        check=True,
    )
    VOICES_CACHE.write_text(proc.stdout, encoding="utf-8")
    return {
        line.strip().split()[0]
        for line in proc.stdout.splitlines()[2:]
        if line.strip() and "-" in line.strip().split()[0]
    }


def extract_persona_name(voice_name: str, voice_label: str) -> str:
    # Prefer the display name before "·" in voice_label, e.g. "Dalia" from "Dalia · Mexican Spanish (es-MX)"
    if "·" in voice_label:
        persona = voice_label.split("·", 1)[0].strip()
    else:
        persona = voice_name.split("-")[-1].replace("Multilingual", "").replace("Expressive", "").replace("Neural", "")
    locale = "-".join(voice_name.split("-")[:2])
    return f"{persona} ({locale})"


def probe_audio_stats(m4a_path: Path) -> tuple[float, float, float, float]:
    """Return (duration_sec, mean_volume_db, true_peak_dbtp, integrated_lufs) via ffmpeg ebur128+volumedetect."""
    proc = subprocess.run(
        [str(FFMPEG_BIN), "-i", str(m4a_path), "-af", "ebur128=peak=true,volumedetect", "-f", "null", "-"],
        capture_output=True,
        text=True,
    )
    stderr = proc.stderr
    dur_m = re.search(r"Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)", stderr)
    if not dur_m:
        raise RuntimeError(f"Could not parse duration for {m4a_path.name}: {stderr[-400:]}")
    h, m, s = int(dur_m.group(1)), int(dur_m.group(2)), float(dur_m.group(3))
    duration_sec = round(h * 3600 + m * 60 + s, 2)

    vol_m = re.search(r"mean_volume:\s*(-?\d+(?:\.\d+)?)\s*dB", stderr)
    mean_vol = float(vol_m.group(1)) if vol_m else -99.0

    tp_m = re.search(r"True peak:\s*\n\s*Peak:\s*(-?\d+(?:\.\d+)?)\s*dBFS", stderr)
    true_peak = float(tp_m.group(1)) if tp_m else 0.0

    il_m = re.search(r"Integrated loudness:\s*\n\s*I:\s*(-?\d+(?:\.\d+)?)\s*LUFS", stderr)
    integrated_lufs = float(il_m.group(1)) if il_m else -99.0
    return duration_sec, mean_vol, true_peak, integrated_lufs


def master_mp3_to_m4a(mp3_path: Path, m4a_path: Path) -> tuple[float, float, float, float]:
    """2-pass calibrated EBU R128 loudnorm + 192 kHz oversampled brickwall alimiter -> 48 kHz AAC."""
    wav_path = mp3_path.with_suffix(".trimmed.wav")
    try:
        # Step 1: Trim silence into lossless 48 kHz mono float WAV
        r1 = subprocess.run(
            [
                str(FFMPEG_BIN),
                "-y",
                "-i",
                str(mp3_path),
                "-af",
                FFMPEG_TRIM_FILTER,
                "-ar",
                "48000",
                "-ac",
                "1",
                "-c:a",
                "pcm_f32le",
                str(wav_path),
            ],
            capture_output=True,
            text=True,
        )
        if r1.returncode != 0:
            raise RuntimeError(f"ffmpeg trim failed for {m4a_path.name}: {r1.stderr[-400:]}")

        # Step 2 (Pass 1): Measure EBU R128 loudness parameters on trimmed speech
        r2 = subprocess.run(
            [
                str(FFMPEG_BIN),
                "-i",
                str(wav_path),
                "-af",
                "loudnorm=I=-16:TP=-2.0:LRA=7:print_format=json",
                "-f",
                "null",
                "-",
            ],
            capture_output=True,
            text=True,
        )
        m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", r2.stderr, re.S)
        if not m:
            raise RuntimeError(f"loudnorm pass 1 failed for {m4a_path.name}: {r2.stderr[-400:]}")
        stats = json.loads(m.group(0))
        if str(stats.get("input_i", "")).lower() in ("-inf", "inf", "nan", ""):
            raise RuntimeError(f"Silent input detected in pass 1 for {m4a_path.name}")

        # If a short clip's single sharp transient prevented linear loudnorm from reaching -16 LUFS,
        # add gentle make-up gain into the 192 kHz oversampled lookahead limiter so volume stays uniform.
        raw_out_i = str(stats.get("output_i", "-16.0")).lower()
        out_i = float(raw_out_i) if raw_out_i not in ("-inf", "inf", "nan", "") else -16.0
        makeup_db = max(0.0, min(6.0, round(-16.0 - out_i, 2))) if out_i < -17.2 else 0.0

        # Step 3 (Pass 2): Calibrated loudnorm + 192 kHz oversampled brickwall alimiter -> 48 kHz AAC
        # Verify post-AAC true peak via ebur128; if AAC MDCT reconstruction overs creep above -1.3 dBTP,
        # apply a clean linear output trim (level_out) instead of crushing the limiter harder (which can
        # add Gibbs ringing in lossy AAC), guaranteeing <= -1.3 dBTP with comfortable margin below -1.0 dBTP.
        limit_lin = round(10 ** (-2.0 / 20.0), 4)
        trim_db = 0.0
        dur, mean_vol, true_peak, lufs = 0.0, -99.0, 0.0, -99.0
        for _ in range(5):
            level_out_lin = round(10 ** (trim_db / 20.0), 4)
            filters = [
                (
                    f"loudnorm=I=-16:TP=-2.0:LRA=7:"
                    f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
                    f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
                    f"offset={stats['target_offset']}:linear=true"
                )
            ]
            if makeup_db > 0.0:
                filters.append(f"volume={makeup_db}dB")
            filters.extend(
                [
                    "aformat=sample_fmts=flt:sample_rates=192000:channel_layouts=mono",
                    (
                        f"alimiter=limit={limit_lin}:level_out={level_out_lin}:"
                        f"level=false:attack=2:release=40:asc=true:latency=true"
                    ),
                    "aresample=48000",
                ]
            )
            cmd = [
                str(FFMPEG_BIN),
                "-y",
                "-i",
                str(wav_path),
                "-af",
                ",".join(filters),
                "-c:a",
                "aac",
                "-b:a",
                "64k",
                "-ar",
                "48000",
                "-ac",
                "1",
                "-movflags",
                "+faststart",
                str(m4a_path),
            ]
            proc = subprocess.run(cmd, capture_output=True, text=True)
            if proc.returncode != 0:
                raise RuntimeError(f"ffmpeg pass 2 failed for {m4a_path.name}: {proc.stderr[-400:]}")

            dur, mean_vol, true_peak, lufs = probe_audio_stats(m4a_path)
            if true_peak <= -1.3:
                break
            trim_db -= max(0.4, round(true_peak - (-1.6), 2))

        if true_peak > -1.0:
            raise RuntimeError(f"True peak still above -1.0 dBTP ({true_peak:+.2f} dBTP) for {m4a_path.name}")
        return dur, mean_vol, true_peak, lufs
    finally:
        if wav_path.exists():
            try:
                wav_path.unlink()
            except OSError:
                pass


async def synthesize_one(
    iso2: str,
    spec: tuple[str, str, str, str, str, str, str | None],
    sem: asyncio.Semaphore,
    tmp_dir: Path,
    skip_existing: bool,
) -> tuple[str, dict[str, Any], float, float, int]:
    import edge_tts

    voice, bcp47, voice_label, voice_source, spoken_text, english_text, romanized_text = spec
    out_filename = f"greet_{iso2.lower()}.m4a"
    out_path = GREETINGS_DIR / out_filename
    mp3_path = tmp_dir / f"{iso2.lower()}.mp3"

    async with sem:
        if skip_existing and out_path.exists() and out_path.stat().st_size > 4096:
            dur, mean_vol, true_peak, _lufs = await asyncio.to_thread(probe_audio_stats, out_path)
            size_bytes = out_path.stat().st_size
            if 1.2 <= dur <= 9.0 and -19.5 <= mean_vol <= -14.5 and true_peak <= -1.0:
                entry = build_manifest_entry(
                    iso2, voice, bcp47, voice_label, voice_source, spoken_text, english_text, romanized_text, dur
                )
                return iso2, entry, mean_vol, true_peak, size_bytes

        last_err: Exception | None = None
        for attempt in range(1, 5):
            try:
                comm = edge_tts.Communicate(spoken_text, voice, rate="-4%")
                await comm.save(str(mp3_path))
                if not mp3_path.exists() or mp3_path.stat().st_size < 1000:
                    raise RuntimeError(f"Empty MP3 returned for {iso2} ({voice})")

                dur, mean_vol, true_peak, _lufs = await asyncio.to_thread(master_mp3_to_m4a, mp3_path, out_path)
                size_bytes = out_path.stat().st_size
                if size_bytes <= 4096:
                    raise RuntimeError(f"Mastered M4A too small ({size_bytes} B) for {iso2}")
                if not (1.2 <= dur <= 9.0):
                    raise RuntimeError(f"Duration out of bounds ({dur}s) for {iso2}")
                if not (-19.5 <= mean_vol <= -14.5):
                    raise RuntimeError(f"Mean volume out of bounds ({mean_vol:.1f} dB) for {iso2}")
                if true_peak > -1.0:
                    raise RuntimeError(f"True peak exceeds -1.0 dBTP ({true_peak:+.2f} dBTP) for {iso2}")

                entry = build_manifest_entry(
                    iso2, voice, bcp47, voice_label, voice_source, spoken_text, english_text, romanized_text, dur
                )
                return iso2, entry, mean_vol, true_peak, size_bytes
            except Exception as exc:
                last_err = exc
                if attempt < 4:
                    await asyncio.sleep(1.2 * attempt)
            finally:
                if mp3_path.exists():
                    try:
                        mp3_path.unlink()
                    except OSError:
                        pass

        raise RuntimeError(f"Failed {iso2} ({voice}) after 4 attempts: {last_err}")


def build_manifest_entry(
    iso2: str,
    voice: str,
    bcp47: str,
    voice_label: str,
    voice_source: str,
    spoken_text: str,
    english_text: str,
    romanized_text: str | None,
    duration_sec: float,
) -> dict[str, Any]:
    entry: dict[str, Any] = {
        "file": f"assets/audio/greetings/greet_{iso2.lower()}.m4a",
        "spokenText": spoken_text,
        "englishText": english_text,
        "voiceLabel": voice_label,
        "voiceSource": voice_source,
        "speaker": extract_persona_name(voice, voice_label),
        "license": TRANSPARENT_LICENSE,
        "clipScope": "phrase",
        "durationSec": round(duration_sec, 2),
        "bcp47": bcp47,
        "langTag": bcp47,
    }
    if romanized_text:
        entry["romanizedText"] = romanized_text
    return entry


def validate_specs(countries: list[dict[str, Any]], verified_voices: set[str]) -> None:
    country_iso2s = {c["iso2"].upper() for c in countries}
    spec_iso2s = set(COUNTRY_VOICES.keys())

    missing = sorted(country_iso2s - spec_iso2s)
    extra = sorted(spec_iso2s - country_iso2s)
    if missing:
        raise SystemExit(f"ERROR: Missing ISO2 specs ({len(missing)}): {missing}")
    if extra:
        raise SystemExit(f"ERROR: Extra unknown ISO2 specs ({len(extra)}): {extra}")

    bad_voices = []
    bad_locales = []
    bad_sources = []
    seen_texts: dict[str, str] = {}
    dup_texts = []
    for iso2, spec in sorted(COUNTRY_VOICES.items()):
        voice, bcp47, voice_label, voice_source, spoken_text, english_text, romanized_text = spec
        if voice not in verified_voices:
            bad_voices.append((iso2, voice))
        if voice_source not in ("Regional Neural Voice", "Regional Neural Guide"):
            raise SystemExit(f"ERROR: Invalid voiceSource for {iso2}: {voice_source}")
        voice_parts = voice.split("-")
        voice_locale = f"{voice_parts[0]}-{voice_parts[1]}"
        voice_region = voice_parts[1].upper()
        if bcp47 != voice_locale:
            bad_locales.append((iso2, bcp47, voice_locale))
        expected_source = "Regional Neural Voice" if voice_region == iso2 else "Regional Neural Guide"
        if voice_source != expected_source:
            bad_sources.append((iso2, voice_source, expected_source, voice))
        if not spoken_text.strip() or not english_text.strip():
            raise SystemExit(f"ERROR: Empty spoken/english text for {iso2}")
        norm = spoken_text.strip().lower()
        if norm in seen_texts:
            dup_texts.append((iso2, seen_texts[norm], spoken_text))
        else:
            seen_texts[norm] = iso2

    if bad_voices:
        raise SystemExit(f"ERROR: Unverified edge-tts voices ({len(bad_voices)}): {bad_voices}")
    if bad_locales:
        raise SystemExit(f"ERROR: bcp47 != voice locale ({len(bad_locales)}): {bad_locales}")
    if bad_sources:
        raise SystemExit(f"ERROR: Misbadged voiceSource ({len(bad_sources)}): {bad_sources}")
    if dup_texts:
        raise SystemExit(f"ERROR: Duplicate spokenText ({len(dup_texts)}): {dup_texts}")

    iso3_to_iso2 = {c.get("iso3", "").upper(): c["iso2"].upper() for c in countries if c.get("iso3")}
    border_collisions = []
    for c in countries:
        a = c["iso2"].upper()
        va = COUNTRY_VOICES[a][0]
        for b_raw in c.get("borders") or []:
            b = iso3_to_iso2.get(str(b_raw).upper(), str(b_raw).upper())
            if b in COUNTRY_VOICES and a < b and COUNTRY_VOICES[b][0] == va:
                border_collisions.append((a, b, va))
    if border_collisions:
        raise SystemExit(f"ERROR: Bordering countries sharing exact same voice ({len(border_collisions)}): {border_collisions}")


def prune_legacy_clips() -> list[str]:
    removed: list[str] = []
    for p in sorted(GREETINGS_DIR.iterdir()):
        if not p.is_file():
            continue
        if p.name.startswith("ll_") or p.name.startswith("kokoro_"):
            p.unlink()
            removed.append(p.name)
    return removed


async def main_async(args: argparse.Namespace) -> None:
    if not FFMPEG_BIN.exists():
        raise SystemExit(f"ERROR: ffmpeg binary not found at {FFMPEG_BIN}")
    countries = json.loads(COUNTRIES_JSON.read_text(encoding="utf-8"))
    verified_voices = load_verified_voices()
    validate_specs(countries, verified_voices)

    unique_voices = len({s[0] for s in COUNTRY_VOICES.values()})
    unique_locales = len({"-".join(s[0].split("-")[:2]) for s in COUNTRY_VOICES.values()})
    native_count = sum(1 for s in COUNTRY_VOICES.values() if s[3] == "Regional Neural Voice")
    guide_count = sum(1 for s in COUNTRY_VOICES.values() if s[3] == "Regional Neural Guide")
    print(
        f"Validated {len(COUNTRY_VOICES)}/{len(countries)} countries | "
        f"{unique_voices} distinct neural voices across {unique_locales} locales | "
        f"{native_count} Regional Neural Voice, {guide_count} Regional Neural Guide"
    )

    if args.dry_run:
        return

    GREETINGS_DIR.mkdir(parents=True, exist_ok=True)
    target_iso2s = (
        [code.strip().upper() for code in args.only.split(",") if code.strip()]
        if args.only
        else sorted(COUNTRY_VOICES.keys())
    )

    manifest: dict[str, Any] = {}
    if args.only and MANIFEST_PATH.exists():
        manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))

    sem = asyncio.Semaphore(args.concurrency)
    completed = 0
    total = len(target_iso2s)
    failures: list[str] = []

    with tempfile.TemporaryDirectory(prefix="lwa_edge_tts_") as tmp_str:
        tmp_dir = Path(tmp_str)
        tasks = [
            asyncio.create_task(
                synthesize_one(iso2, COUNTRY_VOICES[iso2], sem, tmp_dir, args.skip_existing)
            )
            for iso2 in target_iso2s
        ]

        for coro in asyncio.as_completed(tasks):
            try:
                iso2, entry, mean_vol, true_peak, size_bytes = await coro
                manifest[iso2] = entry
                completed += 1
                if completed % 20 == 0 or completed == total:
                    print(
                        f"[{completed:3d}/{total}] {iso2} -> {entry['file'].split('/')[-1]} "
                        f"({entry['durationSec']:.2f}s, {mean_vol:.1f} dB, {true_peak:+.2f} dBTP, {size_bytes // 1024} KB)"
                    )
            except Exception as exc:
                failures.append(str(exc))
                print(f"ERROR: {exc}", file=sys.stderr)

    if failures:
        raise SystemExit(f"Generation failed for {len(failures)} countries:\n" + "\n".join(failures))

    # Write sorted manifest
    ordered_manifest = {k: manifest[k] for k in sorted(manifest.keys())}
    MANIFEST_PATH.write_text(
        json.dumps(ordered_manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    if not args.only:
        removed = prune_legacy_clips()
        print(f"Pruned {len(removed)} legacy ll_*/kokoro_* clips.")

    print(f"Wrote {MANIFEST_PATH} with {len(ordered_manifest)} entries.")


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate 197 regional neural greetings for Living World Atlas.")
    parser.add_argument("--dry-run", action="store_true", help="Validate all 197 specs and voice names only.")
    parser.add_argument("--only", type=str, default="", help="Comma-separated ISO2 codes to regenerate.")
    parser.add_argument("--concurrency", type=int, default=6, help="Concurrent edge-tts workers (default: 6).")
    parser.add_argument(
        "--skip-existing",
        action="store_true",
        help="Skip already-mastered valid greet_<iso2>.m4a files.",
    )
    args = parser.parse_args()
    asyncio.run(main_async(args))


if __name__ == "__main__":
    main()
