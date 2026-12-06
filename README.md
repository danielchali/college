# MCSCN Nursing College Website

A static landing page for Michael Chilufya Sata College of Nursing and Midwifery in Mpika, Zambia.

## Stack

The delivered website is intentionally framework-free:

- `index.html` — page structure and content
- `styles.css` — responsive visual system
- `script.js` — mobile navigation and small progressive enhancements
- `assets/` — supplied college seal and selected college-page imagery

There is no runtime server or build step required to serve the website.

## Local preview

From the repository root, run any static file server, for example:

```sh
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deployment

The repository deploys automatically to GitHub Pages from `main` through [`.github/workflows/pages.yml`](.github/workflows/pages.yml).

Expected public URL:

`https://danielchali.github.io/mcscn-nursing-college/`
