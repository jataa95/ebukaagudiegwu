# Ebuka P. Agudiegwu: Portfolio

Portfolio site for Ebuka P. Agudiegwu (@agu_diegwu), a self-taught contemporary painter in Lagos, Nigeria.

Built with Next.js 16 (App Router), React 19 and plain CSS. Palette: gallery mint `#e9ede6`, indigo night `#191a2e`, coral `#b5402c` / `#f3b3a0`, pool teal `#1e5e5c`. Type: Playfair Display + Inter.

## Develop

```bash
npm install
npm run dev
```

## Content

- All copy, works and image choices live in `src/content/site.ts`.
- Artwork photos are in `src/assets/works/` (imported statically so Next.js optimises them and generates blur placeholders). `detail-*` files are crops of the full paintings.
- The studio reel is `public/process-ordinary-moment.mp4` with `public/process-ordinary-moment.jpg` as its poster.
- The opening "doorway" preloader is `src/components/Preloader.tsx` (styles at the end of `globals.css`).
- TODO before launch: replace the placeholder enquiry email in `src/content/site.ts`, and confirm years / sizes marked "—" or "Details on request".
