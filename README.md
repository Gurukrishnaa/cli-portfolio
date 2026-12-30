# Guru Krishnaa K. — Developer Portfolio

Bespoke, gallery-grade portfolio built for [`gurukrishnaak.is-a.dev`](https://gurukrishnaak.is-a.dev).

> The previous terminal portfolio (**PortOS v1**) is permanently preserved on the [`old-portfolio`](https://github.com/Gurukrishnaa/cli-portfolio/tree/old-portfolio) branch.

## Stack

- **Core:** Vite + React 19 + TypeScript + Tailwind CSS v4
- **3D / WebGL:** Three.js with `@react-three/fiber` and `@react-three/drei`
- **Motion:** GSAP 3.13+ (`SplitText`, `ScrollTrigger`, `Flip`, `DrawSVGPlugin`) + `@gsap/react` + Lenis inertial scrolling
- **Custom Components (`./design` React Bits references):**
  - `Galaxy` — Ambient starfield shader background
  - `TechText` — Interactive vector-outline hero display wordmark
  - `Shuffle` — GSAP-powered mechanical glyph reel headings
  - `LogoLoop` — Draggable, hover-pausing technology marquee
  - `StickerPeel` — Holographic die-cut vinyl badge

## Customization

All personal details, projects, metrics, links, experience timeline items, and tech stack entries are centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Development

```bash
npm install
npm run dev
```

## Production Build & Deployment

```bash
npm run build
```

- Outputs to `dist/` with `dist/CNAME` (`gurukrishnaak.is-a.dev`) preserved automatically from `public/CNAME`.
- Configured for zero-config **Vercel** deployment via `vercel.json`.
