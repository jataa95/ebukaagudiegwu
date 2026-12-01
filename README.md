# Ebuka P. Agudiegwu: Portfolio

Portfolio site for Ebuka P. Agudiegwu (@agu_diegwu), a self-taught contemporary painter in Lagos, Nigeria.

Built with Next.js 16 (App Router), React 19 and plain CSS. Palette, taken from the paintings: ink `#13111c`, lime `#d4f25a`, lilac `#b8a6f4`, tomato `#ff6242`, tile teal `#1b7a77`, paper `#f4efe6`. Type: Bricolage Grotesque (display, condensed), Instrument Sans (body), DM Mono (labels).

## Develop

```bash
npm install
npm run dev
```

## Content

- All copy, works and image choices live in `src/content/site.ts`.
- Artwork photos are in `src/assets/works/` (imported statically so Next.js optimises them and generates blur placeholders). `detail-*` files are crops of the full paintings.
- The studio reel is `public/process-ordinary-moment.mp4` with `public/process-ordinary-moment.jpg` as its poster.
- The hero (`src/components/Hero.tsx`) is a pile of canvases that shuffles every few seconds (tap to shuffle). The paintings in it, and the colour of the glow behind each one (`tone`), are `heroShots` in `src/content/site.ts`.
- A film texture (moving grain, faint scratches, vignette) sits over the whole site via `body::before` / `body::after` in `globals.css`.
- The preloader is `src/components/Preloader.tsx` (styles under "Preloader" in `globals.css`): it flicks through canvases, fills the surname with paint as the page loads, then lifts away in stripes.
- TODO before launch: replace the placeholder enquiry email in `src/content/site.ts`, and confirm years / sizes marked "—" or "Details on request".
