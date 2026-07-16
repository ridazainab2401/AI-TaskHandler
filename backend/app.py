"""
Flask API for Mind&Me.

This wraps the same logic that was in main.py (notes storage, response
caching, Fireworks AI calls) and exposes it over HTTP so the React
frontend in ../frontend can talk to it.

Run with:
    pip install flask flask-cors python-dotenv openai
    python app.py
"""
import os, json, pickle, hashlib, tempfile
from pathlib import Path
from datetime import datetime

from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
from openai import OpenAI

BASE_DIR = Path(__file__).resolve().parent.parent  # project root, so .env/notes.json stay where they already are
FIREWORKS_MODEL = os.getenv("FIREWORKS_MODEL", "accounts/fireworks/models/kimi-k2p6")

DOTENV_FILE = BASE_DIR / ".env"
load_dotenv(dotenv_path=DOTENV_FILE)

NOTES_FILE = BASE_DIR / "notes.json"
CACHE_FILE = BASE_DIR / "cache.pkl"

client = None

app = Flask(__name__)
CORS(app)  # allow the Vite dev server (localhost:5173) to call this API


# ---------- same helpers as main.py ----------

def load_notes():
    if NOTES_FILE.exists():
        return json.loads(NOTES_FILE.read_text())
    return []


def save_notes(notes):
    NOTES_FILE.write_text(json.dumps(notes, indent=2))


def load_cache():
    if CACHE_FILE.exists():
        return pickle.loads(CACHE_FILE.read_bytes())
    return {}


def save_cache(cache):
    CACHE_FILE.write_bytes(pickle.dumps(cache))


def ask_fireworks(prompt, cache):
    global client
    key = hashlib.sha256(f"{FIREWORKS_MODEL}:{prompt}".encode()).hexdigest()
    if key in cache:
        return cache[key], True  # (answer, was_cached)

    if client is None:
        api_key = os.getenv("FIREWORKS_API_KEY")
        if not api_key:
            raise RuntimeError("FIREWORKS_API_KEY is not set")
        client = OpenAI(api_key=api_key, base_url="https://api.fireworks.ai/inference/v1")

    try:
        response = client.chat.completions.create(
            model=FIREWORKS_MODEL,
            messages=[{"role": "user", "content": prompt}],
        )
    except Exception as error:
        if getattr(error, "status_code", None) == 404:
            raise RuntimeError(
                f"Model '{FIREWORKS_MODEL}' is not available for this account. "
                "Set FIREWORKS_MODEL to one of the models exposed by your Fireworks key."
            ) from error
        raise

    response_text = response.choices[0].message.content or ""
    cache[key] = response_text
    save_cache(cache)
    return response_text, False


def add_note(notes, text, mood=None):
    note = {"text": text, "date": datetime.now().isoformat()}
    if mood:
        note["mood"] = mood
    notes.append(note)
    save_notes(notes)
    return note


# ---------- routes ----------

@app.get("/api/health")
def health():
    return jsonify({
        "ok": True,
        "env_loaded": DOTENV_FILE.exists() and DOTENV_FILE.stat().st_size > 0,
        "api_key_set": bool(os.getenv("FIREWORKS_API_KEY")),
        "model": FIREWORKS_MODEL,
    })


@app.get("/api/notes")
def get_notes():
    notes = load_notes()
    # newest first for the Library screen
    indexed = [{"id": i, **n} for i, n in enumerate(notes)]
    return jsonify(list(reversed(indexed)))


@app.post("/api/notes")
def create_note():
    data = request.get_json(force=True) or {}
    text = (data.get("text") or "").strip()
    mood = data.get("mood")
    if not text:
        return jsonify({"error": "Note text is required"}), 400
    notes = load_notes()
    note = add_note(notes, text, mood)
    return jsonify({"id": len(notes) - 1, **note}), 201


@app.post("/api/ask")
def ask():
    data = request.get_json(force=True) or {}
    question = (data.get("question") or "").strip()
    if not question:
        return jsonify({"error": "Question is required"}), 400
    cache = load_cache()
    try:
        answer, cached = ask_fireworks(question, cache)
    except RuntimeError as error:
        return jsonify({"error": str(error)}), 400
    return jsonify({"answer": answer, "cached": cached})


@app.get("/api/notes/<int:note_id>/export")
def export_note(note_id):
    notes = load_notes()
    if note_id < 0 or note_id >= len(notes):
        return jsonify({"error": "Note not found"}), 404
    with tempfile.NamedTemporaryFile(mode="w+", delete=False, suffix=".txt") as f:
        f.write(notes[note_id]["text"])
        path = f.name
    return jsonify({"exported_to": path})


if __name__ == "__main__":
    app.run(debug=True, port=5000)
