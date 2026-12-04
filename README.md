# Rupesh Huamagain — Portfolio & Ventures

Live React, TypeScript, and Vite portfolio application for **Rupesh Huamagain** (Creator of Apex — *Think Beyond. Build Bigger.*).

## Run Locally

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

This repository includes `.github/workflows/deploy.yml` configured with relative Vite asset paths (`base: './'`).

1. Push the repository to GitHub on the `main` branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Every push to `main` automatically builds and publishes the live site.
