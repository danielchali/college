# MCSCN Nursing College Website

A framework-free static landing page for Michael Chilufya Sata College of Nursing and Midwifery in Mpika, Zambia.

## Files

- `index.html` — page structure and content
- `styles.css` — responsive visual system
- `script.js` — mobile navigation, sticky header, and rotating hero showcase
- `assets/` — supplied college seal, campus imagery, and programme photography
- `favicon.ico` and `robots.txt` — static hosting metadata

There is no runtime server, package manager, or build step required to serve the website.

## Local preview

From the repository root, run any static file server:

```sh
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

## Deployment

The repository deploys automatically to GitHub Pages from `main` through [`.github/workflows/pages.yml`](.github/workflows/pages.yml).

Expected public URL:

<https://danielchali.github.io/college/>
