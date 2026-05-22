# Ender 3 V2 Field Guide

A static beginner-friendly website for a customized Ender 3 V2. It is designed as a practical handoff guide for setup, first prints, slicer choices, CAD tools, filament, maintenance, troubleshooting, useful YouTube channels, and common tools.

The printer covered here includes:

- Sprite Direct Drive Extruder
- CR Touch Auto Bed Leveling
- Spider Hotend
- Custom Professional Firmware 2.1.3
- Black and green custom look

## Local preview

This is a plain static site. You can open `index.html` directly, but the YouTube embeds work more reliably through a local server:

```bash
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000/
```

## GitHub Pages

1. Create a new GitHub repository.
2. Push this folder to the repository.
3. In GitHub, open **Settings > Pages**.
4. Set **Source** to **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder.
6. Save and wait for GitHub Pages to publish the site.

No build step is required. The `.nojekyll` file is included so GitHub Pages serves the static files directly.

## Project structure

```text
.
├── index.html
├── about.html
├── safety.html
├── first-print.html
├── leveling.html
├── models.html
├── slicer.html
├── cad.html
├── filament.html
├── maintenance.html
├── tools.html
├── troubleshooting.html
├── youtube.html
├── resources.html
├── glossary.html
├── css/
│   └── style.css
└── js/
    └── main.js
```

## Easy edits

- Main colors are in `css/style.css` under `:root`.
- The main accent green is `--green: #00AE42`.
- Navigation is repeated in each `.html` file.
- Each page uses `body data-page="..."` so the active sidebar link can be highlighted.
