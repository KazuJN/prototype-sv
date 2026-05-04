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

1. Push this repo to GitHub from **inside the project folder** (not `~`):

   ```bash
   cd "/Users/Kashish/.cursor/SV Prototype/shein-verse-prototype"
   git remote add origin git@github.com:KazuJN/prototype-sv.git
   git push -u origin main
   ```

   If you see **“not a git repository”**, you are in the wrong directory — always run `cd` first.

   If **“remote origin already exists”**: `git remote set-url origin git@github.com:KazuJN/prototype-sv.git` then push again.

   If push is **rejected** (GitHub already has commits): `git pull origin main --rebase` then `git push -u origin main`.

2. [Vercel](https://vercel.com) → **Add New Project** → import the repo.  
   **Framework:** Vite · **Build:** `npm run build` · **Output:** `dist` (defaults).

3. **Domains:** Project → **Settings → Domains** → add **`sheinverse.kazux.design`**.  
   At your DNS host, add the **CNAME** (or A / ALIAS) records Vercel shows for that hostname.

No path prefix: the app is served at the **subdomain root** (`/`).
