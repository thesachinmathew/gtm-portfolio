# Ines Calloway — GTM & B2B Marketing Portfolio

Static site: HTML, CSS and vanilla JS. No build step.

## Run in VS Code
1. Open this folder in VS Code, open the terminal.
2. `npm start` (uses live-server, auto-reloads), or `npm run serve` (Python), or the "Live Server" extension on `index.html`.
3. Visit http://localhost:5173

## Structure
- `index.html` shell, SEO metadata, nav, footer
- `css/styles.css` design tokens and layout
- `js/data.js` ALL content: projects, GTM frameworks, campaigns, decks, one-pagers, bio. Edit this to make it yours.
- `js/app.js` hash router (`#/gtm`, `#/campaigns`, `#/decks`, `#/one-pagers`, `#/work`, `#/work/<slug>`, `#/about`), slide viewer, tabs, form validation, downloads
- `assets/` favicon

## Downloads
Decks, one-pagers and the resume are generated in the browser as standalone HTML files (decks have keyboard navigation; one-pagers and resume print cleanly: use Print → Save as PDF). No server needed.

## Notes
- Projects, clients, and metrics are fictional samples. Replace them in `js/data.js` and set real links in the `LINKS` object.
- The contact form validates and opens your email client via `mailto:`. Connect it to Formspree/Netlify Forms for server-side delivery.
- Fonts load from Google Fonts with system fallbacks, so the site still works offline.
