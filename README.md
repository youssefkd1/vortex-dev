# VORTEX DEV website

A responsive, single-page studio website built with HTML, CSS and vanilla JavaScript. No build step or package installation is needed.

The header language switch supports English and Arabic, remembers the visitor’s choice, and switches the layout to RTL for Arabic.

## Preview

Open `index.html` in a browser. For a local web server, run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Publish

Upload the project folder contents to any static hosting provider, such as GitHub Pages, Netlify or Cloudflare Pages. Set the publish directory to the project root; there is no build command.

## Before launch

- Add a canonical URL and social preview image once the production domain is known.
- The portfolio cards use the supplied videos as their visual previews and link to the live concept demos: [Hekaya Café](https://hekaya-cafe.vercel.app/), [No’ta Shop](https://nota-shop.vercel.app/) and [Sofra QR](https://sofra-x.vercel.app/). They are clearly labeled as concepts, not client projects.
- The chat assistant answers common questions from the package and FAQ details stored in `script.js`. It runs in the browser and does not connect to an AI service; visitors can continue to WhatsApp for a person.
- Pricing shown on the page: Landing Page EGP 2,500–4,000; Digital Shop EGP 5,000–7,500; Smart Restaurant EGP 8,000 setup plus EGP 500/month.

## Files

- `index.html` — page structure, copy and SEO metadata
- `styles.css` — dark-luxury visual system and responsive layouts
- `script.js` — mobile navigation, reveal animation, language switching and current year
- `assets/vortex-dev-logo.png` — transparent full logo for the hero and other larger placements
- `assets/vortex-dev-mark.png` — transparent emblem used for the header, footer and favicon
- `assets/phone.svg` — generic phone icon from the [Lucide icon set](https://github.com/lucide-icons/lucide/blob/main/icons/phone.svg)
- `assets/demo-videos/` — supplied Hekaya Café, No’ta Shop and Sofra QR MP4 previews
