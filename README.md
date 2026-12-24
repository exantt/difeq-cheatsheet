# Differential Equations — Interactive Cheat Sheet

An interactive flowchart-based study reference covering a full undergraduate **Differential Equations** course (Lectures 1–14, 5 branches, 28 equation types and solving methods).

**[Live Demo →](https://exantt.github.io/difeq-cheatsheet/)**

> **Languages:** Fully localized in **English** (default on load), **Turkish**, and **Russian** via the 3-way segmented switcher (`EN | TR | RU`) in the top bar and inside every open topic modal. Non-default language bundles (`tr`, `ru`) are lazy-loaded and code-split automatically.

## Features

- **Orthogonal Flowchart Canvas:** Explore all 28 topics grouped into 5 branches:
  1. Basics & Classification (Lecture 1)
  2. First-Order, First-Degree DEs (Lectures 2–4)
  3. First-Order, Higher-Degree DEs (Lectures 5–6)
  4. Second- & Higher-Order Linear DEs (Lectures 7–12)
  5. Systems of Linear DEs & Laplace Transform (Lectures 13–14)
- **Smooth Pan & Zoom:**
  - Mouse wheel zooms toward the cursor on desktop.
  - Drag with mouse or one finger to pan across the diagram.
  - Two-finger pinch-to-zoom on mobile and touch devices.
  - Floating bottom-right controls (`+`, `−`, zoom `%` reset to `100%`, Fit to Screen) and keyboard shortcuts (`+`/`-`/`0`).
- **Quick Search & Deep Linking:** Search topics by Russian or English title from the top bar. Opening any topic syncs `#topic/<id>` to the URL hash for shareable links and browser Back support.
- **Structured Theory Sheet:** Each card opens a clean editorial modal with:
  1. **Concise Solving Algorithm** (numbered step-by-step recipe)
  2. **Full Theory** (clear explanations, key formulas, summary tables, warnings & tips)
  3. **Worked Lecture Examples** (all 222 worked examples & exercises from Lectures 1–14, with step-by-step solutions and individual / bulk collapse toggles)
- **Bundled KaTeX Math:** Crisp, fast LaTeX rendering bundled locally via `katex`.

## Tech Stack

- React 18 + TypeScript
- Vite 6 (`base: './'` for static & GitHub Pages deployment)
- KaTeX
- Lucide React icons
- Plain CSS custom properties (no Tailwind overhead, zero `transition: all`)

## Project Structure

```text
site/
├── .github/workflows/deploy.yml   # GitHub Pages deployment workflow
├── brand_assets/brand-guide.md    # Design tokens, typography, depth & motion rules
├── index.html                     # Fonts & viewport setup
├── src/
│   ├── components/
│   │   ├── FlowchartCanvas.tsx    # Pan/zoom stage & orthogonal tree layout
│   │   ├── MathText.tsx           # KaTeX formula & inline $...$ renderer
│   │   ├── TheoryModal.tsx        # Editorial reading modal & example walkthrough
│   │   ├── TopicCard.tsx          # Individual equation block on the flowchart
│   │   └── TopBar.tsx             # Floating title, search, and EN/TR/RU switcher
│   ├── data/
│   │   ├── index.ts               # Eager EN loader + cached lazy TR/RU imports
│   │   └── locales/
│   │       ├── en/                # English branches, 28 topics & 222 examples
│   │       ├── tr/                # Turkish branches, 28 topics & 222 examples
│   │       └── ru/                # Russian branches, 28 topics & 222 examples
│   ├── i18n/
│   │   ├── index.ts               # Locale helpers & persistence (default: en)
│   │   ├── en.ts                  # English UI strings
│   │   ├── tr.ts                  # Turkish UI strings
│   │   └── ru.ts                  # Russian UI strings
│   ├── styles/
│   │   └── global.css             # Tokens, flowchart layout, modal, responsive rules
│   ├── types/
│   │   └── course.ts              # Shared TypeScript interfaces
│   ├── App.tsx
│   └── main.tsx
├── CONTRIBUTING.md                # Guide for adding examples & EN/TR locales
├── LICENSE                        # MIT License
└── README.md
```

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Adding More Examples or Languages

See [CONTRIBUTING.md](CONTRIBUTING.md) for the exact data schema to append additional lecture examples or add English (`en`) and Turkish (`tr`) translations.

## Deploying to GitHub Pages

The repository is pre-configured with `.github/workflows/deploy.yml` and Vite `base: './'`:

1. In your repository settings, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
2. Every push to `main` (or manual dispatch from the **Actions** tab) runs `npm ci && npm run build` and deploys `dist/` automatically to `https://<username>.github.io/<repo>/`.

## License

Released under the [MIT License](LICENSE).
