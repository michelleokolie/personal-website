# michelleokolie.ca

Michelle Okolie's personal site: a one-page site in plain HTML/CSS/JS (no build step, no framework).

## Structure

```
index.html            the whole page
css/styles.css        design tokens + layout (Industry design system: steel-blue, Barlow Condensed/Barlow)
js/main.js            scroll-spy nav + footer year
favicon.svg           "MO" monogram
assets/
  MichelleOkolieResume.pdf
  img/                travel photos for the Elsewhere section
```

Sections, in order: About, Education, Experience, Projects, Leadership, Skills, Elsewhere, Contact. The nav is fixed on the left on desktop and collapses to a top bar below 860px.

## Running locally

Any static file server works, for example:

```
python -m http.server 4173
```

then open http://localhost:4173.

## Deploying

Hosted on Cloudflare (Workers & Pages) and connected to this GitHub repo. Every push to `main` redeploys automatically; there is no build command, and the output directory is the repo root. The custom domain is attached in the project's Domains tab.

If a CSS or JS change doesn't show up in a browser that has visited before, bump the `?v=` number on the `styles.css` / `main.js` references in `index.html`.

## Editing notes

- **Elsewhere photos**: swap the images in `assets/img/` (`asessippi.jpg`, `falcon-lake.jpg`, `peru.jpg`). They are shown in natural color, cropped to a 220px-tall tile.
- **Hide Elsewhere**: add the `hidden` attribute to `<section id="elsewhere">`. The nav link hides with it.
- **Footer year** is filled in by `js/main.js`, so it doesn't need updating.
