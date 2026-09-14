# michelleokolie.github.io

Michelle Okolie's personal site — a one-page site built with plain HTML/CSS/JS (no build step, no framework), ready to serve as-is from GitHub Pages.

## Structure

```
index.html          the whole page
css/styles.css       design tokens + layout (Industry design system: steel-blue, Barlow Condensed/Barlow)
js/main.js           scroll-spy nav + reveal-on-scroll animation
assets/
  MichelleOkolieResume.pdf
  img/                travel photos go here (see below)
```

## Deploying to GitHub Pages

1. Push this repo to GitHub.
2. In the repo's Settings → Pages, set the source to the `main` branch, root folder.
3. The site serves at `https://<username>.github.io/<repo>/` (or the repo's custom domain, if configured). `.nojekyll` is already present so GitHub doesn't run the Jekyll build step.

No other setup is required — there's nothing to install or compile.

## Travel photos ("Elsewhere" section)

The three travel photos (Asessippi, Falcon Lake, Peru) are still placeholders in `index.html` — labeled dashed boxes, not real images. To drop a photo in:

1. Add the image file to `assets/img/` (e.g. `assets/img/asessippi.jpg`).
2. In `index.html`, replace the matching placeholder:
   ```html
   <div class="photo-slot-wrap"><div class="photo-slot">Asessippi</div></div>
   ```
   with:
   ```html
   <div class="duotone"><img src="assets/img/asessippi.jpg" alt="Snowboarding at Asessippi"></div>
   ```
   The `.duotone` class applies the design system's steel-tinted photo treatment automatically.

## Design source

This was implemented from a Claude Design export — the original `.dc.html` prototypes, chat transcript, and design-system tokens are kept for reference in [`design-export/`](./design-export).
