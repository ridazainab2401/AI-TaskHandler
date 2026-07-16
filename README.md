# Mind&Me

A journaling app with an AI reflection assistant (Fireworks AI), now with a
React frontend on top of your original CLI logic.

```
AI_CLI/
├── .env                  # FIREWORKS_API_KEY=... (already exists, keep it here)
├── notes.json            # shared by CLI and web app
├── cache.pkl
├── main.py                # original CLI (still works standalone)
├── backend/
│   ├── app.py             # Flask API wrapping the same note/cache/AI logic
│   └── requirements.txt
└── frontend/
    ├── package.json
    ├── src/
    │   ├── App.jsx
    │   ├── api.js
    │   ├── pages/          # Home, Journal, Chat, Library
    │   └── components/     # BottomNav, CommandBar
    └── ...
```

## 1. Run the backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
python app.py
```

This starts the API at `http://localhost:5000`. It reads the same
`.env`, `notes.json`, and `cache.pkl` that your CLI already uses (they stay
in the `AI_CLI/` root folder, one level up from `backend/`).

## 2. Run the frontend

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). The Vite dev
server proxies any `/api/...` request to `http://localhost:5000`, so the
two just work together — no CORS setup needed beyond what's already in
`app.py`.

## What each screen does

- **Home** — greeting, mood picker, quick actions, and a floating command
  bar (type `/note your text` or `/ask your question`, or just type and
  press the up-arrow to save a quick note).
- **Journal** — the full writing canvas, same as "Add Note" in the CLI.
- **Chat** — a proper conversation view for "Ask AI", including a
  "CACHED RESPONSE" badge when an answer comes from `cache.pkl` instead of
  a fresh API call.
- **Library** — lists all notes from `notes.json`, newest first, with an
  export button per note (mirrors `export_temp()` in `main.py`).

## Notes

- Your original `main.py` CLI still works exactly as before — the backend
  doesn't replace it, it just exposes the same functions over HTTP.
- If you deploy this for real, don't check `.env` into git (it's already
  in your root `.gitignore`; the same key is never sent to the frontend —
  only the Flask backend reads it).
