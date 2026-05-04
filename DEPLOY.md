# Deploy (Vercel) — `sheinverse.kazux.design`

## Behaviour

- State lives **only in the browser tab** (Zustand, no `persist`). **Refresh clears** user collections, generated links in memory, and profile toggles.
- Stakeholders use: **`https://sheinverse.kazux.design`**

## Local dev

```bash
npm run dev
```

Open **http://localhost:5173/** (root path).

## GitHub + Vercel

1. Push this repo to GitHub (if not already):

   ```bash
   git remote add origin git@github.com:YOUR_USER/YOUR_REPO.git
   git push -u origin main
   ```

2. [Vercel](https://vercel.com) → **Add New Project** → import the repo.  
   **Framework:** Vite · **Build:** `npm run build` · **Output:** `dist` (defaults).

3. **Domains:** Project → **Settings → Domains** → add **`sheinverse.kazux.design`**.  
   At your DNS host, add the **CNAME** (or A / ALIAS) records Vercel shows for that hostname.

No path prefix: the app is served at the **subdomain root** (`/`).
