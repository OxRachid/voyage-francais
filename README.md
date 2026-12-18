# Voyage français

Open `index.html` (works from the folder, no server needed).

## Structure
- `assets/`  images (stickers, pico, world, logo)
- `css/`     styles, loaded in this order: base → exercises → sons → refine → home → theme → splash
- `js/`      classic scripts, loaded in the order listed at the bottom of `index.html` (order matters)
  - `core/`   util, storage, audio, ui, nav (back button), dev (test buttons), journey_ui
  - `data/`   letters/words data, 3D bubble letters
  - `world/`  start (splash), assets (map data), world (home map)
  - `alpha/`  Journey 1 "Alphabet Français"
  - `sons/`   Journey 2 "Les Sons"
  - `main.js` starts the app

## Test buttons
Set `const DEV=true;` in `js/core/dev.js` to show the temporary test buttons. Keep it `false` for any upload.
