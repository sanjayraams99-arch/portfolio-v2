# Sanjay Raam C — Portfolio

A fast, responsive single-page engineering portfolio built with **React + Vite**.

## Run it

```powershell
npm install     # first time only
npm run dev     # start the local server
```

Open the URL it prints — usually <http://localhost:5173>. The page reloads
automatically whenever a file is saved.

## Edit your content

**All text lives in `src/content.js`.** Change the strings between quotes:

- `site` — name, role, email, phone, location, résumé path, LinkedIn, nav items
- `hero` — headline, intro, buttons
- `stats` — the four numbers under the headline
- `about` — paragraphs, checklist and the education list
- `achievements` — awards and honours
- `work` — project cards (add or remove entries freely)
- `skills` — skill groups plus the certificate list
- `contact` / `footer` — remaining copy

## Update the résumé PDF

Replace `public/resume.pdf` with a newer export (keep the same filename). Every
"Download résumé" link picks it up automatically.

## Change the colours

The site now uses a **Planet Purple** palette — deep plum, electric violet and hot pink. Open
`src/planet.css` and edit the tokens at the very top (this file loads after `src/index.css`):

```css
--bg: #150a2e;        /* page background */
--text: #faf5ff;      /* main text */
--accent: #a855f7;    /* electric violet — buttons, links, highlights */
--accent-2: #ec4899;  /* hot pink — secondary highlights */
--metal: #c4b5fd;     /* lavender — ring and divider tones */
```

## The purple hero

The landing section is built in `src/components/Hero.jsx` and styled in
`src/planet.css`. The large background word, focus dots and chips are all
text/CSS/SVG — no product photos or image assets are needed. To change the
headline or wordmark, edit `hero.display` and `hero.wordmark` in
`src/content.js`.

## Two pages: Home and Explore

**Home and Explore are two full screens in one continuous scroll.** Both
`.page-one` wrappers are in the document one after the other over a single
shared purple background (`#main`). `scroll-snap-type: y proximity` on `html`
gives each screen a page-like resting point without any abrupt swap — just
scroll down from the hero to reach the bubbles, and scroll up to go back.

Bubbles open detail panels via `src/components/BubblePanel.jsx`; the backdrop
and Escape key close them. Tapping the hero rotor, the "Scroll to explore"
label or the "Let's talk" button uses `src/scroll.js` for an eased 900 ms
scroll, with a soft glowing `.page-wipe` overlay during the move. Ordinary
scrolling between the pages needs no button. Reduced-motion visitors get an
instant jump with no overlay.

`src/components/Bubbles.jsx` renders five small floating bubbles. Tap one and
`src/components/BubblePanel.jsx` opens that section in an animated overlay —
scale/fade in, blurred backdrop, and Escape or backdrop click to close. Both
pages share the same purple background.

## Contact / email

Your address is `site.email` in `src/content.js`. Email buttons open a Gmail
compose window (`src/mail.js`), so visitors don't need a mail app installed.
The contact form POSTs to `contact.formEndpoint` in `src/content.js`, currently
Formsubmit.co, which forwards messages to that Gmail address. On the first
submission, open the confirmation email from Formsubmit and activate it. To use
Formspree instead, just replace the endpoint URL.

## Résumé download

The résumé lives at `public/resume.pdf` (`site.resume` in `content.js`). The
hero's "Download résumé" button and the footer "Résumé" link both call
`downloadFile()` in `src/download.js`, which fetches the PDF and triggers a real
download instead of opening it in a browser tab. Replace the PDF in `public/`
(keep the filename) to update it.

## Project cards

Each card in `src/components/Work.jsx` flips in 3D on hover or tap. The back
shows the full description, tags and a photo strip — tap a thumbnail to swap
the image. Keyboard users can focus a card and press Enter or Space. The flip
and image effects are styled in `src/bubbles.css`, and are disabled for reduced
motion.

The spinning rings and floating rotor in the hero are CSS animations that are
disabled automatically when a visitor prefers reduced motion.

## Add project images

1. Drop images into `public/`, e.g. `public/baja-atv-1.jpg`
2. In `src/content.js`, list them in the project's `images` array:

```js
images: [
  { src: '/baja-atv-1.jpg', alt: 'Describe what is in the photo' },
  { src: '/baja-atv-2.jpg', alt: 'Describe what is in the photo' },
],
```

Cards with more than one image get a dot switcher; a single image shows on its
own. Leave `images: []` to keep the generated gradient placeholder.

Photos straight from a phone are 4–5 MB each and will slow the page down.
Resize them to about 1600px wide first.

## Build and deploy

```powershell
npm run build     # static site → dist/
npm run preview   # test the production build locally
```

See `DEPLOY.md` for the free Netlify + GitHub walkthrough.

## Project structure

```text
index.html            page shell, meta tags, structured data
src/content.js        ← all your text lives here
src/App.jsx           section order
src/index.css         styling and design tokens
src/components/       Nav, Hero, About, Achievements, Work, Skills, Contact, Footer
src/useReveal.js      scroll animation + nav helpers
public/               résumé PDF, favicon, robots.txt, sitemap.xml
netlify.toml          deploy config and security headers
```
