# Meridian

Next.js frontend with a Flask analysis backend.

## Run locally

Install frontend dependencies:

```bash
npm install
```

Set your Gemini API key before starting the backend:

```bash
$env:GOOGLE_API_KEY="your-key-here"
```

Start the Flask backend and Next.js frontend together:

```bash
npm run dev:all
```

The frontend runs at `http://localhost:3000` and proxies `POST /api/analyze` to the Flask backend at `http://localhost:5000/api/analyze`.

To run services separately:

```bash
npm run backend
npm run dev
```

Optional overrides:

- `NEXT_PUBLIC_API_ANALYZE_URL` changes the URL called by the browser.
- `FLASK_API_ANALYZE_URL` changes the Next.js rewrite target.
