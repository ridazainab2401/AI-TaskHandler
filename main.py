import os, json, pickle, hashlib, tempfile
from pathlib import Path
from datetime import datetime
from dotenv import load_dotenv
from openai import OpenAI

BASE_DIR = Path(__file__).resolve().parent
FIREWORKS_MODEL = os.getenv("FIREWORKS_MODEL", "accounts/fireworks/models/kimi-k2p6")

# Load API key from .env
DOTENV_FILE = BASE_DIR / ".env"
load_dotenv(dotenv_path=DOTENV_FILE)
client = None

NOTES_FILE = BASE_DIR / "notes.json"
CACHE_FILE = BASE_DIR / "cache.pkl"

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
        print("(from cache)")
        return cache[key]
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
                f"Model '{FIREWORKS_MODEL}' is not available for this account. Set FIREWORKS_MODEL to one of the models exposed by your Fireworks key."
            ) from error
        raise
    response_text = response.choices[0].message.content or ""
    cache[key] = response_text
    save_cache(cache)
    return response_text

def add_note(notes, text):
    notes.append({"text": text, "date": datetime.now().isoformat()})
    save_notes(notes)

def export_temp(note_text):
    with tempfile.NamedTemporaryFile(mode="w+", delete=False, suffix=".txt") as f:
        f.write(note_text)
        print(f"Exported to temp file: {f.name}")

def main():
    if not DOTENV_FILE.exists() or DOTENV_FILE.stat().st_size == 0:
        print(f"Warning: {DOTENV_FILE.name} is missing or empty in {BASE_DIR}")
    if not os.getenv("FIREWORKS_API_KEY"):
        print("Warning: FIREWORKS_API_KEY is not set")
    notes = load_notes()
    cache = load_cache()

    while True:
        print("\n1. Add note  2. Ask Qwen  3. View notes  4. Export note  5. Quit", flush=True)
        try:
            choice = input("> ").strip()
        except EOFError:
            print("No input available; exiting.")
            break

        if choice == "1":
            text = input("Note: ")
            add_note(notes, text)
        elif choice == "2":
            question = input("Ask AI: ")
            try:
                print(ask_fireworks(question, cache))
            except RuntimeError as error:
                print(error)
        elif choice == "3":
            for i, n in enumerate(notes):
                print(f"{i}: {n['text']} ({n['date']})")
        elif choice == "4":
            idx = int(input("Note index to export: "))
            export_temp(notes[idx]["text"])
        elif choice == "5":
            break

if __name__ == "__main__":
    main()