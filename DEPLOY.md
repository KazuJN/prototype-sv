# Deploy (Vercel) — `prototype.kazux.design/sheinverse`

## Behaviour

- State lives **only in the browser tab** (Zustand, no `persist`). **Refresh clears** user collections, generated links in memory, and profile toggles.
- Stakeholders use the full prototype at **`https://prototype.kazux.design/sheinverse/`** (trailing slash is fine).

## Local dev

Vite is built with `base: '/sheinverse/'`. Open:

**http://localhost:5173/sheinverse/**

## New GitHub repo + Vercel

1. In `shein-verse-prototype`:

   ```bash
   git init
   git add .
   git commit -m "Initial commit: SHEIN VERSE affiliate prototype"
   ```

2. Create an empty repo on GitHub (no README if you want a clean first push), then:

   ```bash
   git remote add origin git@github.com:YOUR_USER/YOUR_REPO.git
   git branch -M main
   git push -u origin main
   ```

3. [Vercel](https://vercel.com) → **Add New Project** → import the repo.  
   Defaults: **Framework Preset Vite**, **Build** `npm run build`, **Output** `dist`.  
   `vercel.json` in the repo sets path rewrites for `/sheinverse`.

4. **Domains:** Project → **Settings → Domains** → add `prototype.kazux.design` (DNS as Vercel instructs).

5. If **another app** already serves the root of `prototype.kazux.design`, either:

   - deploy this as a **separate** Vercel project and merge routing in your main host, or  
   - use a **subdomain** only for this app (e.g. `sheinverse.prototype.kazux.design`) and set Vite `base: '/'` plus remove path rewrites (simpler).

## Path-only caveat

`vercel.json` assumes this deployment’s files sit at the **root** of the Vercel project output (`dist/` has `index.html` + `assets/`). Requests to `/sheinverse/*` are rewritten to `index.html` and `/sheinverse/assets/*` to `/assets/*`. If your domain is shared with a different Vercel project, coordinate routing with that project’s config.
