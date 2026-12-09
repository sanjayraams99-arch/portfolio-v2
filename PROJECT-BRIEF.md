# Project brief — for whoever works on this next

This file exists so the site can be handed to another developer, or to a
different AI assistant, without losing the thinking behind it. It records the
**decisions** that are not obvious from reading the code.

Read `README.md` first for everyday editing (text, photos, colours).
Read `DEPLOY.md` for the hosting walkthrough. This file is the "why".

---

## What this is

A single-page portfolio for **Sanjay Raam C**, final-year mechanical
engineering student at Prathyusha Engineering College, Thiruvallur. The goal is
internship and placement credibility: recruiters should see CAD/FEA/CFD work,
national SAEINDIA awards, and real fabricated hardware.

Live: <https://sanjayraam.netlify.app>
Repo: <https://github.com/sanjayraams99-arch/portfolio-v2> (public)

---

## Stack and commands

React 19 + Vite 8. No router, no CSS framework, no state library. One page,
anchor navigation. Plain CSS in a single file.

```powershell
npm install          # first time only
npm run dev          # local dev server, http://localhost:5173
npm run build        # production build into dist/
npm run preview      # serve the production build locally
npm run lint         # oxlint
```

Node 22+ is expected (Netlify pins 22 in `netlify.toml`).

---

## File map

| File | Responsibility |
|---|---|
| `src/content.js` | **All site text.** Name, nav, hero, about, education, achievements, projects (including photo arrays), skills, certificates, contact, footer |
| `src/index.css` | Base design tokens and every component style (~1,900 lines); colours have been converted to the purple palette |
| `src/planet.css` | Purple theme overrides plus the entire hero layout. Loaded after `index.css` so it wins |
| `src/bubbles.css` | Floating bubbles, panel overlay and 3D flip-card styles |
| `src/App.jsx` | Owns the current page (`home`/`explore`) and the open-panel state |
| `src/components/Hero.jsx` | Purple landing hero: display headline, SVG rotor, focus dots, socials |
| `src/components/Bubbles.jsx` | Five small floating bubbles that open sections |
| `src/components/BubblePanel.jsx` | Animated same-page overlay that renders a section's component |
| `src/components/Nav.jsx` | Sticky header whose links open panels instead of scrolling |
| `src/components/Work.jsx` | Flip cards: hover/tap reveals details and a photo switcher |
| `src/components/HeroFX.jsx`, `PageTransition.jsx`, `ScrollProgress.jsx`, `Divider.jsx` | Legacy files, no longer mounted |

**Navigation model:** two full-screen pages (Home, Explore) stacked in one
continuous scrolling document over a shared background. `html` uses
`scroll-snap-type: y proximity`; each `.page-one` snaps at its start. `goPage()`
in `App.jsx` calls `smoothScrollTo()` (`src/scroll.js`, eased 900 ms via rAF)
and briefly shows the `.page-wipe` glow. No page state, wheel handler or display
toggling. Bubbles open detail panels via `navigate(id)`; Escape and backdrop
click close them, and body scroll is locked while open.
| `src/useReveal.js` | IntersectionObserver hook for scroll reveals |
| `index.html` | Meta tags, JSON-LD Person schema, Google verification |
| `netlify.toml` | Build config and cache/security headers |
| `public/` | Résumé PDF, project photos, college emblem, favicon, robots, sitemap |

---

## Design decisions (please keep these)

1. **Theme: "Planet Purple"** — electric violet `#a855f7`, deep purple
   `#7e22ce` for buttons, hot pink `#ec4899`, lavender `#c4b5fd`, deep plum
   `#150a2e`. Tokens live at the top of `src/planet.css` (loaded after
   `src/index.css`); change them there, never inline.
2. **It must stay professional.** The animation is the seasoning, not the meal.
   No neon, no comic fonts, no bouncing. If a new effect competes with the
   résumé content for attention, drop it.
3. **Text stays readable.** Button text contrast must remain at least 4.5:1 (and aim for 5.5:1)
   contrast ratio. Do not weaken it.
4. **Reveals animate transform and blur, never opacity.** Fading text to 40%
   opacity mid-animation made contrast audits fail. Keep it that way.
5. **Accessibility is a hard requirement.** The bar is axe-core with zero
   violations, plus Lighthouse 100 for accessibility. Every interactive target
   is at least 24×24 px (photo dots are 26 px).
6. **Reduced motion is always honoured.** The hero rings, floating bubbles and
   card flips either stop animating or shorten their transitions.
7. **Photos are always compressed** to max 1600 px, JPEG quality 82, mozjpeg,
   progressive. Originals were 3–5 MB each; the whole gallery is ~2.4 MB.
   Always apply EXIF rotation (`sharp().rotate()`), otherwise phone photos land
   sideways.
8. **Placeholder gradients are fine.** A project card with `images: []` shows a
   generated gradient; that is intentional, not a bug.
9. **All copy lives in `content.js`.** Never hard-code user-facing text inside a
   component — it makes the site impossible for a non-developer to edit.

---

## Gotchas discovered the hard way

- **PowerShell 5.1 mangles UTF-8.** Reading files with `Get-Content` and writing
  with `Set-Content` will corrupt `—`, `₹`, `₂`, `’` and `龍牙`. Use an editor or
  the `read`/`edit` tools, and only use `git` from PowerShell. The console also
  *displays* these characters as garbage even when the bytes are fine — do not
  "fix" what is not broken.
- **The brand monogram "S" is `aria-hidden`** so screen readers say "Sanjay Raam
  C", not "S Sanjay Raam C".
- **The Google verification meta tag must stay** in `index.html`. Removing it
  un-verifies Search Console.
- **`og:image` must be an absolute URL.** It is pinned to
  `https://sanjayraam.netlify.app/og-image.jpg`. If the domain changes, update
  it along with `public/robots.txt` and `public/sitemap.xml`.
- **The share card is generated, not drawn by hand.** It was rendered from HTML
  with the same tokens. If the name or colour scheme changes, regenerate it
  rather than editing the JPEG.
- **Panel transitions are CSS-only** (`bubbles.css`). When changing the open
  duration, keep the `lastOpen` fallback sensible in `BubblePanel.jsx`.

---

## Current state

Working and verified live: responsive layout, hero canvas, scroll reveals,
curtain page transition with a one-slot queue, photo galleries, résumé download,
Google Search Console verified, sitemap submitted, Lighthouse 100/100/100,
axe 0 violations.

Known gaps, in priority order:

1. **AeroAid has no photos** — it is the only card on a placeholder gradient.
2. **Alt text is generic** ("…all-terrain vehicle — photo 1"). It is valid and
   passes audits, but real descriptions would help screen readers and image
   search. Needs the owner to describe what is in each photo.
3. **No GitHub link** in the footer socials (only LinkedIn).
4. **Custom domain not purchased** — everything points at the `.netlify.app`
   address, which is fine but not permanent.
5. **Résumé PDF is public** — it contains a phone number and email. Accepted.

---

## Working with an AI assistant on this repo

The assistant cannot see images, so describe photos in words. It can read the
repository and run commands only if given a working directory; otherwise it will
produce code for you to paste.

A prompt that gets good results:

> Read the repository at https://github.com/sanjayraams99-arch/portfolio-v2 before
> answering. It is a React 19 + Vite single-page portfolio. All text lives in
> `src/content.js` and all styles in `src/index.css` — do not introduce new
> conventions without saying why. The design tokens, the "no opacity fades"
> rule and the axe-clean/100-Lighthouse bar are documented in
> `PROJECT-BRIEF.md`. Task: …

Rules that save time:

- Ask it to **read the files first**; otherwise it invents a structure that does
  not exist and you spend longer fixing the copy-paste.
- Ask for **whole files** rather than fragments when a file is under ~200 lines.
- Ask for the **exact command sequence** to build and commit, then paste it into
  PowerShell at `C:\Users\user\Documents\Default Project`.
- Afterwards, always run `npm run dev` and look at the section you changed
  before pushing. `git push` publishes to the live site within a minute.

---

## Publishing a change

```powershell
npm run build          # optional but catches errors early
git add -A
git commit -m "what changed"
git push
```

Netlify rebuilds from `main` automatically. A wrong push can be undone with
`git revert HEAD` followed by another push — the previous commit stays in
history, so nothing is ever truly lost.
