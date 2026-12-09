# MCSCN Nursing College Website

A framework-free static website for Michael Chilufya Sata College of Nursing and Midwifery in Mpika, Zambia.

## Pages

- `index.html` — homepage and college overview
- `programs.html` — nursing, midwifery, and public health programme details
- `admissions.html` — admissions journey and application guidance
- `contact.html` — contact information and enquiry form
- `styles.css` — shared responsive visual system, including the SchoolPortal-inspired geometric background pattern
- `script.js` — mobile navigation, sticky header, and scroll reveal animation
- `assets/` — supplied college seal, campus imagery, and programme photography

The site uses the college’s navy, cyan, and orange brand layer together with the SchoolPortal theme language: Inter and Plus Jakarta Sans typography, soft white surfaces, restrained borders, calm layered shadows, rounded cards, and a fixed low-contrast geometric background.

## Local preview

From the repository root, run any static file server:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

## Deployment

The repository deploys automatically to GitHub Pages from `main` through [`.github/workflows/pages.yml`](.github/workflows/pages.yml).

Expected public URL:

<https://danielchali.github.io/college/>
