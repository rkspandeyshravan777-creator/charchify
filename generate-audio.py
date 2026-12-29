#!/usr/bin/env python3
"""
Charchify AI News Bulletin Audio Generator (v1.0)
- Default: Free Microsoft Edge Neural TTS (edge-tts)
  - Male (Deep/Serious Anchor): hi-IN-MadhurNeural (rate -5%, pitch -8Hz)
  - Female (Professional Anchor): hi-IN-SwaraNeural (rate -2%, pitch -2Hz)
- Future-ready: Change TTS_PROVIDER later (e.g., sarvam / azure / elevenlabs)
  without changing news.js schema or charchify-reader.js.
"""

import asyncio
import json
import os
import re
import sys
from pathlib import Path

NEWS_FILE = Path("news.js")
AUDIO_DIR = Path("audio")

MAX_NEW_STORIES_PER_RUN = 4     # हर रन में टॉप 4 नई बड़ी ख़बरों का ऑडियो बनेगा
MAX_STORIES_KEEP_AUDIO = 10     # रिपॉज़िटरी हल्की रखने के लिए केवल ताज़ा 10 ख़बरों के MP3 रहेंगे
MAX_SCRIPT_CHARS = 1250         # ~60 से 90 सेकंड का क्रिस्प बुलेटिन (~350-500 KB प्रति MP3)

TTS_PROVIDER = os.getenv("TTS_PROVIDER", "edge").strip().lower()

VOICE_PROFILES = {
    "male": {
        "voice": "hi-IN-MadhurNeural",
        "rate": "-5%",
        "pitch": "-8Hz",
        "label": "गंभीर पुरुष (Madhur)"
    },
    "female": {
        "voice": "hi-IN-SwaraNeural",
        "rate": "-2%",
        "pitch": "-2Hz",
        "label": "प्रोफ़ेशनल महिला (Swara)"
    }
}

try:
    import edge_tts
except ImportError:
    print("WARNING: edge-tts is not installed. Run: pip install edge-tts")
    sys.exit(0)


def load_news():
    if not NEWS_FILE.exists():
        print("news.js not found, skipping audio generation.")
        return []
    raw = NEWS_FILE.read_text(encoding="utf-8")
    start = raw.find("[")
    end = raw.rfind("]")
    if start == -1 or end == -1 or end <= start:
        print("Could not parse JSON array from news.js")
        return []
    data = json.loads(raw[start : end + 1])
    return data if isinstance(data, list) else []


def save_news(stories):
    content = "window.CHARCHIFY_NEWS = " + json.dumps(stories, ensure_ascii=False, indent=2) + ";\n"
    NEWS_FILE.write_text(content, encoding="utf-8")


def safe_id(raw_id, idx):
    cleaned = re.sub(r"[^a-zA-Z0-9_-]+", "_", str(raw_id or f"story_{idx}")).strip("_")
    return cleaned[:48] or f"story_{idx}"


def clean_for_speech(text):
    if not text:
        return ""
    s = str(text)
    # Remove URLs, hashtags, handles, markdown symbols
    s = re.sub(r"https?://\S+", " ", s)
    s = re.sub(r"#[\w\u0900-\u097F-]+", " ", s)
    s = re.sub(r"[*_`~|<>•■◆▶►📌🔥⚡📰🎯🕒📍✍️🔗💬📋👍❤️😮😢👏]+", " ", s)
    # Remove remaining emoji / pictorial symbols (keep Devanagari, Latin, digits, punctuation)
    s = re.sub(r"[\U00010000-\U0010FFFF\u2600-\u27BF\uFE0F]", " ", s)
    # Normalize punctuation for natural Hindi pauses
    s = s.replace("—", ", ").replace("–", ", ").replace(":", "। ").replace("：", "। ")
    s = re.sub(r"\s+", " ", s).strip()
    return s


def ensure_danda(sentence):
    s = clean_for_speech(sentence)
    if not s:
        return ""
    if s[-1] not in "।.?!":
        s += "।"
    return s


def build_bulletin_script(story):
    parts = []
    topic = clean_for_speech(story.get("topic") or "")
    loc = clean_for_speech(story.get("loc") or "")

    intro = "चर्चिफ़ाई न्यूज़ बुलेटिन।"
    if topic and loc and topic != loc:
        intro = f"चर्चिफ़ाई {topic} बुलेटिन। स्थान, {loc}।"
    elif topic:
        intro = f"चर्चिफ़ाई {topic} बुलेटिन।"
    parts.append(intro)

    title = ensure_danda(story.get("t", ""))
    if title:
        parts.append(title)

    summary = ensure_danda(story.get("s", ""))
    if summary and summary != title:
        parts.append(summary)

    # Fact Sheet / Key points
    fact_sheet = story.get("factSheet") if isinstance(story.get("factSheet"), list) else []
    pts = story.get("pts") if isinstance(story.get("pts"), list) else []
    bullet_lines = []

    if fact_sheet:
        for item in fact_sheet[:4]:
            if isinstance(item, dict):
                lbl = clean_for_speech(item.get("label", ""))
                val = clean_for_speech(item.get("value") or item.get("text") or "")
                line = f"{lbl}, {val}" if (lbl and val) else (val or lbl)
            else:
                line = clean_for_speech(item)
            if line:
                bullet_lines.append(ensure_danda(line))
    elif pts:
        for p in pts[:4]:
            line = ensure_danda(p)
            if line:
                bullet_lines.append(line)

    if bullet_lines:
        parts.append("इस ख़बर की बड़ी बातें।")
        parts.extend(bullet_lines)

    # Add first 2 body paragraphs until MAX_SCRIPT_CHARS
    paras = []
    sections = story.get("sections") if isinstance(story.get("sections"), list) else []
    if sections:
        for sec in sections:
            if isinstance(sec, dict) and str(sec.get("type", "")).lower() in ("p", "para", "text"):
                txt = ensure_danda(sec.get("text", ""))
                if txt:
                    paras.append(txt)
    if not paras and isinstance(story.get("b"), list):
        for p in story["b"]:
            txt = ensure_danda(p)
            if txt:
                paras.append(txt)

    if paras:
        parts.append("विस्तार से रिपोर्ट।")
        for p in paras[:3]:
            candidate = " ".join(parts + [p])
            if len(candidate) <= MAX_SCRIPT_CHARS:
                parts.append(p)
            else:
                break

    parts.append("पूरी रिपोर्ट, फ़ोटो और विश्लेषण नीचे पढ़ें।")
    script = " ".join(parts).strip()
    return script[: MAX_SCRIPT_CHARS + 120]


async def synthesize_edge(text, profile, out_path):
    last_err = None
    for attempt in range(2):
        try:
            comm = edge_tts.Communicate(
                text=text,
                voice=profile["voice"],
                rate=profile["rate"],
                pitch=profile["pitch"],
            )
            await comm.save(str(out_path))
            if out_path.exists() and out_path.stat().st_size > 3000:
                return True
        except Exception as exc:
            last_err = exc
            if attempt == 0:
                await asyncio.sleep(2.5)
    print(f"  WARN: edge-tts failed for {out_path.name}: {last_err}")
    if out_path.exists() and out_path.stat().st_size <= 3000:
        out_path.unlink(missing_ok=True)
    return False


async def synthesize_voice(text, gender, out_path):
    """Unified hook: swap in paid API (Sarvam / Azure / ElevenLabs) here later."""
    if TTS_PROVIDER == "edge":
        return await synthesize_edge(text, VOICE_PROFILES[gender], out_path)
    # Placeholder for future paid providers:
    print(f"  WARN: Unsupported TTS_PROVIDER={TTS_PROVIDER}, falling back to edge.")
    return await synthesize_edge(text, VOICE_PROFILES[gender], out_path)


def has_valid_audio(story):
    aud = story.get("audio")
    if not isinstance(aud, dict):
        return False
    m = aud.get("male", "")
    f = aud.get("female", "")
    if not (m and f):
        return False
    mp = Path(m.lstrip("./"))
    fp = Path(f.lstrip("./"))
    return mp.exists() and mp.stat().st_size > 3000 and fp.exists() and fp.stat().st_size > 3000


async def main():
    stories = load_news()
    if not stories:
        return

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)

    # Pick top stories (prioritize isMega and newest stories in top 12)
    top_slice = stories[: MAX_STORIES_KEEP_AUDIO + 2]
    candidates = [s for s in top_slice if s.get("isMega")]
    for s in top_slice:
        if s not in candidates:
            candidates.append(s)

    generated_count = 0
    changed = False

    for idx, story in enumerate(candidates):
        if generated_count >= MAX_NEW_STORIES_PER_RUN:
            break
        if has_valid_audio(story):
            continue

        sid = safe_id(story.get("id"), idx)
        script = build_bulletin_script(story)
        if len(script) < 40:
            continue

        male_path = AUDIO_DIR / f"{sid}_male.mp3"
        female_path = AUDIO_DIR / f"{sid}_female.mp3"

        print(f"Generating AI audio ({sid}): {story.get('t', '')[:45]}... ({len(script)} chars)")
        ok_m = male_path.exists() and male_path.stat().st_size > 3000
        if not ok_m:
            ok_m = await synthesize_voice(script, "male", male_path)
            await asyncio.sleep(1.2)

        ok_f = female_path.exists() and female_path.stat().st_size > 3000
        if not ok_f:
            ok_f = await synthesize_voice(script, "female", female_path)
            await asyncio.sleep(1.2)

        audio_obj = {}
        if ok_m:
            audio_obj["male"] = f"./audio/{male_path.name}"
        if ok_f:
            audio_obj["female"] = f"./audio/{female_path.name}"

        if audio_obj:
            story["audio"] = audio_obj
            changed = True
            generated_count += 1
            print(f"  OK: male={ok_m}, female={ok_f}")

    # Keep audio only on newest MAX_STORIES_KEEP_AUDIO stories that have valid files
    kept_files = set()
    kept_stories = 0
    for story in stories:
        aud = story.get("audio")
        if not isinstance(aud, dict):
            continue
        valid_paths = {}
        for k in ("male", "female"):
            rel = aud.get(k, "")
            if rel:
                p = Path(rel.lstrip("./"))
                if p.exists() and p.stat().st_size > 3000:
                    valid_paths[k] = rel
        if valid_paths and kept_stories < MAX_STORIES_KEEP_AUDIO:
            story["audio"] = valid_paths
            kept_stories += 1
            for rel in valid_paths.values():
                kept_files.add(Path(rel.lstrip("./")).name)
        else:
            story.pop("audio", None)
            changed = True

    # Delete old orphan MP3s from audio/ to keep GitHub repo lightweight
    removed = 0
    for mp3 in AUDIO_DIR.glob("*.mp3"):
        if mp3.name not in kept_files:
            mp3.unlink(missing_ok=True)
            removed += 1

    if changed:
        save_news(stories)

    print(
        f"Audio summary: +{generated_count} stories synthesized, "
        f"{kept_stories} active audio stories, {removed} old MP3s cleaned."
    )


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except Exception as exc:
        print(f"WARNING: Audio generator skipped due to error: {exc}")
        sys.exit(0)
