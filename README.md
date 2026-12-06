# Kavirayar Sasikumar — Portfolio

A quiet, high-contrast personal portfolio built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, and Lenis.

## Running Locally

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run start
```

## Sections

All content is sourced strictly from `resume.pdf` via `src/lib/data.ts`. Sections without résumé data (Certifications, Achievements) are omitted per the single-source-of-truth rule.

| Index | Section | Component | Description |
| --- | --- | --- | --- |
| — | Hero | `src/components/hero/Hero.tsx` | Centered seamless-looping intro video (`mix-blend-mode: multiply`), ghost typography, and audio control |
| 01 | About | `src/components/sections/About.tsx` | Résumé summary, quick facts, and a physics-driven hanging lanyard ID card with 3D flip |
| 02 | Skills | `src/components/sections/Skills.tsx` | Interactive periodic table of skills with family filters and sticky brand inspector |
| 03 | Work | `src/components/sections/Work.tsx` | Expanding accordion project gallery with grayscale illustrative UI previews |
| 04 | Experience | `src/components/sections/Experience.tsx` | Scroll-drawn chronological timeline combining education and work experience |
| 05 | Contact | `src/components/sections/Contact.tsx` | Interactive letter-hop heading, one-click email copy, links, and footer |

## Rebuilding Hero Video & Portrait Assets

`scripts/build-hero-assets.py` uses `ffmpeg` and `numpy` to crop, whiten the backdrop, crossfade a seamless loop (both video `xfade` and sample-accurate `numpy` audio crossfade), and export `public/hero/hero.mp4`, `public/hero/hero.webm`, `public/portrait-bust.webp`, and `public/og.jpg`.

```bash
python scripts/build-hero-assets.py --input intro.mp4 --portrait Kavirayar.jpg.jpeg
```

## Brand Logo Credits & Licenses

Official brand SVG icons in `public/logos/` are sourced from **Devicon** (`https://github.com/devicons/devicon`) under the MIT License (`public/logos/LICENSE-devicon.txt`). Custom thin-line icons for `WPF` and `MVVM` are inline SVGs in `src/components/ui/TechLogo.tsx`.
