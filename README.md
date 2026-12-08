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

Other motion on the page:

- `src/components/ScrollProgress.jsx` — the violet-to-pink bar pinned to the
  top that fills as you scroll.
- `src/components/Divider.jsx` — the lightning bolt that draws itself between
  sections as it comes into view.

The spinning rings and floating rotor in the hero are CSS animations that are
disabled automatically when a visitor prefers reduced motion.

## Page transitions

`src/components/PageTransition.jsx` turns every in-page link (nav, buttons,
footer) into a curtain wipe: a dark plum panel sweeps up over the screen,
the page jumps to the section while it is covered, then the panel sweeps away.
It takes about 0.84 s end to end.

It is deliberately skipped for the skip-link, external links, the résumé
download, and anyone using "reduce motion" — those jump instantly instead.
Clicks made mid-wipe are queued rather than dropped. To change the speed, edit
`COVER_MS`, `HOLD_MS` and `LEAVE_MS` at the top of that file (keep the CSS
`transition` durations in `index.css` in sync), or delete the component from
`src/App.jsx` to remove the effect entirely.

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
