# Mohamed Moamen — Portfolio

Junior Backend Developer portfolio built with **React + TypeScript + Vite + Tailwind CSS**.

> Backends that don't wake you up at 3am.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # type-check + production build to dist/
npm run preview    # preview the production build
npm run typecheck  # tsc --noEmit
```

## Deploy to Vercel (no extra config)

1. Push this folder to a Git repo.
2. Import it at https://vercel.com/new — Vercel auto-detects Vite.
3. Add an environment variable `VITE_FORMSPREE_ENDPOINT` (optional, see below).
4. Deploy. `vercel.json` already rewrites all routes to `index.html` so the custom 404 works on refresh.

## Contact form

The form posts to [Formspree](https://formspree.io). Create a free form, then set:

```
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_id
```

If the variable is empty, the form runs in a local "simulated success" mode so the UI is still testable.

## Project structure

```
├── index.html                # meta tags, fonts, pre-paint theme script
├── public/                   # static assets served as-is
│   ├── avatar.webp           # optimized 256px avatar (no layout shift)
│   ├── og-image.png          # 1200×630 Open Graph preview
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   └── Mohamed_Moamen_CV.pdf
├── src/
│   ├── main.tsx              # React entry
│   ├── App.tsx               # routes: Home + 404
│   ├── index.css             # Tailwind + theme tokens (RGB channel vars)
│   ├── data.ts               # ALL site content lives here
│   ├── hooks/
│   │   ├── useTheme.ts        # dark/light, persisted, respects prefers-color-scheme
│   │   ├── useActiveSection.ts# nav scroll-spy
│   │   └── useKonami.ts       # easter egg
│   └── components/
│       ├── Navbar.tsx         # sticky, active highlight, mobile hamburger
│       ├── Hero.tsx           # avatar, headline, buttons, typing terminal
│       ├── About.tsx
│       ├── Timeline.tsx       # expandable experience/education cards
│       ├── Skills.tsx         # grouped chips with hover jokes
│       ├── Projects.tsx / ProjectCard.tsx
│       ├── Terminal.tsx       # interactive fake shell (mobile friendly)
│       ├── CommitLog.tsx      # randomized git-log jokes
│       ├── ContactForm.tsx    # validated Formspree form
│       ├── Footer.tsx
│       ├── NotFound.tsx       # custom 404
│       ├── KonamiToast.tsx
│       ├── LoadingText.tsx    # "Compiling personality..."
│       └── Reveal.tsx         # subtle scroll reveal wrapper
├── tailwind.config.js
├── vercel.json
└── .env.example
```

## Editing content

Open `src/data.ts`. Every section's copy, links, skills, projects, and jokes are plain data —
no component edits required.

## Theme

Dark by default, light toggle in the navbar. The choice is saved to `localStorage` and the
initial class is applied before paint (no flash). Palette (no pure black/white):

| Token    | Dark      | Light     |
| -------- | --------- | --------- |
| bg       | `#14171c` | `#f6f4ef` |
| surface  | `#1c2128` | `#ffffff` |
| text     | `#d6dde6` | `#2a2f36` |
| accent   | `#6fb7a8` | `#3f8f7f` |
| amber    | `#e0b877` | `#9a6b1f` |

## Notes

- The original plain `css/` and `js/` folders are kept for reference only and are not used by the build; safe to delete.
- Animations respect `prefers-reduced-motion`.