# Rupesh Huamagain — Portfolio & Ventures

Live React, TypeScript, and Vite portfolio application for **Rupesh Huamagain** (Creator of Apex — *Think Beyond. Build Bigger.*).

## Open with VS Code Live Server

Root `index.html` is the Vite source entry point (`/src/main.tsx`), so browsers cannot execute `.tsx` directly from a plain static file server. A pre-built static version is included in `/docs` and `.vscode/settings.json` points Live Server there automatically:

1. Open the project folder in **VS Code**.
2. Click **Go Live** in the bottom-right status bar (or right-click `docs/index.html` → **Open with Live Server**).

> If you edit files inside `src/`, rebuild `/docs` with `npm run build:docs` before opening with Live Server.

## Run in Development Mode (Vite)

```bash
npm install
npm run dev
```

The development server starts on `http://localhost:3000`.

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Deploy with GitHub Pages

You can publish using **either** method:

### Option A — GitHub Actions (Automatic)
1. Push the repository to GitHub on the `main` branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, choose **GitHub Actions** (`.github/workflows/deploy.yml` runs automatically).

### Option B — Deploy from Branch (`/docs`)
1. Push the repository to GitHub on the `main` branch.
2. Open **Settings → Pages** → **Deploy from a branch** → select branch **`main`** and folder **`/docs`**.

## Deploy with Vercel, Netlify, or Cloudflare Pages

- **Build command:** `npm run build`
- **Output directory:** `dist`
- Configuration files (`vercel.json` and `netlify.toml`) are already included.
