# Mobile React App

Mobile‑first React starter built with Vite. Includes a simple tab bar, responsive cards/grid, light/dark support (auto or manual), and safe‑area padding for devices with notches.

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the dev server:

   ```bash
   npm run dev
   ```

3. Open the printed local URL on your phone (same network) or in your browser.

## Build for production

```bash
npm run build
npm run preview
```

## Structure

- `index.html` – base HTML with proper mobile viewport.
- `src/styles.css` – mobile‑first styles, color variables, safe‑area.
- `src/App.jsx` – app shell with header, content, and tab bar.
- `src/pages/*` – sample pages: Home, Explore, Settings.
- `src/components/*` – Header and TabBar.
- `vite.config.js` – Vite + React plugin config.

## Customize

- Replace placeholder pages with your features.
- Tweak colors in `src/styles.css`.
- Add routing or state management as needed.

# voidreactv2
