# Colorblending — Color Studio

A responsive, static color-mixing and matching studio built for GitHub Pages. Arabic (RTL) is the default; English is available from the header. No backend, account, external AI service, or API key is required.

## Run locally

Open `index.html` directly, or serve the repository root over HTTP (recommended for PWA/service-worker checks):

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000/` from the repository root.

## Features

- Nine pigments, full/half/quarter drops, 10-drop capacity, undo, clear, proportional reduction, manual mixing and local auto-match search.
- A deterministic three-channel Kubelka–Munk-inspired K/S approximation; it is an educational visual approximation, not spectrophotometry or a laboratory paint model.
- CIELAB conversion and CIE76 Delta E scoring, with score mapping `100 × exp(−ΔE76 / 44)` and local pigment-adjustment suggestions.
- Daily matching with three deterministic targets, a 12-family Endless practice mode, custom HEX/native-color targets, and target-to-mixture comparison.
- Blend-uniformity progress, manual or automatic stirring, scoring gated at 80%, and local streak tracking. This is a single-player experience; Friends/live multiplayer is intentionally out of scope.
- 72 curated atlas colors across 12 categories, searchable and filterable; users can favorite colors.
- Local image upload and pixel sampling for JPG, PNG and WebP; image processing happens in the browser and files are not uploaded.
- Mixture favorites, JSON export/import, bilingual navigation, RTL/LTR, dark mode, keyboard undo, local persistence, and offline shell caching.
- Responsive layout and a GitHub Actions Pages deployment workflow.

## Privacy and persistence

Recipes, favorites, streak information, language and theme preferences stay in the browser's local storage. The image picker uses an object URL and Canvas locally. Backups are JSON files created/downloaded on the device. Clearing browser site data removes local collections.

## Deployment

`.github/workflows/pages.yml` validates the static files, uploads the repository as a Pages artifact and deploys it on pushes to `main`. In repository settings, Pages must use **GitHub Actions** as its build/deployment source. The workflow requires Actions permissions for Pages and the `github-pages` environment. The expected project-site URL is `https://ragnardev.github.io/Colorblending/` after the first successful deployment.

## Current scope notes

This is a browser-only app: collections and streaks are per browser/device, not synchronized. There is no online leaderboard, cross-device multiplayer, or server-side account. The color calculations use three broad RGB-derived bands rather than measured pigment spectral curves. The atlas includes 72 indexed colors; LAB values are computed by the color engine when needed rather than separately stored in the catalog. Image dominant colors use approximate local quantization. External Google Fonts may not be available offline, but system font fallbacks are included.
