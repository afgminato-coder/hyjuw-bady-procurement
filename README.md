# HYJYW BADY H.K. – Professional Coatings

Static, dependency-free website for **HYJYW BADY H.K.**, a professional coatings company (powder, liquid and protective coatings, surface preparation, colour matching and procurement). Designed as an iOS-style **Liquid Glass** interface.

## Features

- Liquid Glass UI: frosted, specular-rimmed surfaces, floating pill header, phone tab bar with a sliding glass bubble, bottom-sheet menu, iOS segmented control and switch.
- Edge refraction on the header and tab bar in Chromium browsers (progressive enhancement; other browsers get the blurred-glass look).
- 3D coating-layer stack with colour swatches, 3D tilt cards, animated hero carousel.
- Material estimate calculator (powder and liquid coatings) that pre-fills the enquiry form.
- English / Russian, light / dark theme, live site search, hash-based page router.
- Mail links open **Gmail on Android** and **Mail on iOS**.
- Accessible: skip link, keyboard navigation, focus management, ARIA labels, `prefers-reduced-motion` and `prefers-reduced-transparency` support.

## Added pages and sections

- `thank-you.html`: shown after the enquiry form is used (the form opens the visitor's email app, then redirects here).
- `privacy.html`: Privacy Policy (EN/RU). Review it and add your legal entity details before launch.
- `404.html`: styled not-found page that works at any URL depth on GitHub Pages.
- Home page: FAQ (5 questions, with FAQPage structured data) and Reviews sections.
- **Reviews:** add real customer reviews to `assets/js/reviews.js`. While it is empty, visitors see an invitation to send a review.
- Unique `<title>` and meta description per page/route (see `tt_*` and `md_*` keys in `assets/js/locales.js`).

## Project structure

```
index.html              markup and English copy
assets/css/styles.css   design system (tokens in :root)
assets/js/app.js        router, i18n, carousel, calculator, search, effects
assets/js/locales.js    translations (en, ru)
assets/img/favicon.svg  icon
site.webmanifest        web app manifest
.github/workflows/      GitHub Pages deployment
```

No build step and no npm packages: plain HTML, CSS and JavaScript.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Deploy on GitHub Pages

1. Create a repository and push these files to the `main` branch.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The included workflow (`.github/workflows/pages.yml`) publishes the site on every push.

## Customize

- **Contact emails:** search for `hyjywbady.procurement@gmail.com` and `meredik1996@gmail.com` in `index.html` and `assets/js/app.js`.
- **Colours and glass:** edit the variables at the top of `assets/css/styles.css`.
- **Text and languages:** English copy is in `index.html` (`data-i18n` keys); other languages in `assets/js/locales.js`.
- **Calculator defaults:** `SYS` object in `assets/js/app.js`.

## Notes

- Fonts load from Google Fonts (Manrope). Self-host them if your audience requires it for privacy reasons.
- *International Paint* and *AkzoNobel* are trademarks of their owners. Keep the wording factual and confirm you may reference them.
- The estimate calculator is theoretical; real use depends on the part and application.

## License

All rights reserved – see `LICENSE`.
