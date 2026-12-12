# Нужен сайт психолога. В темных тонах

Exported from Webby. A React + Vite + Tailwind + shadcn/ui single-page app.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
```

## Deploy to Vercel
1. Push this folder to a Git repo (GitHub/GitLab/Bitbucket).
2. Import it in Vercel — it auto-detects **Vite** (build `npm run build`, output `dist`).
3. The included `vercel.json` handles single-page-app routing.

No environment variables are required: the app's runtime config (including the
Supabase URL + public key) is embedded in `index.html` as `window.__APP_CONFIG__`,
and the stock images it uses are bundled under `public/storage/`.

> To point the app at **your own** Supabase project, edit `window.__APP_CONFIG__`
> in `index.html` (only the public *publishable* key is included — never a secret).

> ⚠️ **Security:** `index.html` contains a live API token scoped to this project's
> file storage. Do **not** commit this folder to a public repository as-is —
> regenerate the project's API token in your dashboard first if you intend to
> publish the source publicly.
