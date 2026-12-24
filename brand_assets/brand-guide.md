# Brand & Design Guide — Differential Equations Cheat Sheet

## Identity
An academic white-paper interactive cheat sheet for a university Differential Equations course. The visual tone prioritizes calm readability, mathematical precision, and fast visual navigation across an orthogonal taxonomy diagram.

## Color Tokens

### Surfaces (4-Level Depth System)
- `--bg-base`: `#FFFFFF` — global base page and reading modal interior
- `--bg-canvas`: `#FAFAFB` — interactive flowchart canvas paper ground (paired with faint radial paper warmth)
- `--bg-recessed`: `#F4F6F8` — math wells, formula strips, algorithm boxes, code/source badges
- `--bg-elevated`: `#FFFFFF` — topic cards on the flowchart (border `#E2E8F0`, top specular rim `inset 0 1px 0 rgba(255, 255, 255, 0.9)`)
- `--bg-floating`: `rgba(255, 255, 255, 0.92)` — floating top bar, zoom pill, search dropdown (paired with subtle backdrop blur)

### Ink & Borders
- `--ink-primary`: `#18212F` — headings, primary math, card titles
- `--ink-secondary`: `#475569` — body prose, explanations
- `--ink-muted`: `#64748B` — English subtitles, lecture references, metadata labels
- `--border-subtle`: `#E2E8F0`
- `--border-strong`: `#CBD5E1` — orthogonal tree connectors and hover borders

### Brand Accent
- `--accent`: `#0F766E` (muted academic pine/teal)
- `--accent-hover`: `#0D5E58`
- `--accent-soft`: `#CCFBF1`
- `--accent-tint`: `rgba(15, 118, 110, 0.08)`

### Subtle Branch Indicator Accents
Used only as restrained 3px left card stripes, small branch header markers, and theory modal badges:
- `basics`: `#475569` (Slate)
- `first-order`: `#0F766E` (Pine Teal)
- `higher-degree`: `#9A3412` (Muted Terracotta)
- `higher-order`: `#6D28D9` (Academic Plum)
- `systems-laplace`: `#0E7490` (Deep Cyan)

## Typography Pairing
- **Display / Headings:** `'Manrope', -apple-system, BlinkMacSystemFont, sans-serif` (Cyrillic & Turkish Latin Extended supported), tight tracking (`-0.02em` on section titles, `-0.03em` on root title).
- **Body / UI:** `'Inter', -apple-system, BlinkMacSystemFont, sans-serif` (Cyrillic supported), readable line-height `1.65`–`1.75`.
- **Monospace / Telemetry:** `'JetBrains Mono', ui-monospace, monospace` with `font-variant-numeric: tabular-nums` for zoom percentages, step badges, and PDF filenames.
- **Mathematics:** Bundled `katex` CSS and fonts.

## Multi-Layered Shadows
- `--shadow-card`: `0 1px 2px rgba(24, 33, 47, 0.05), 0 4px 12px -2px rgba(24, 33, 47, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.9)`
- `--shadow-card-hover`: `0 2px 4px rgba(24, 33, 47, 0.06), 0 10px 24px -6px rgba(15, 118, 110, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.95)`
- `--shadow-floating`: `0 2px 6px rgba(24, 33, 47, 0.06), 0 12px 32px -8px rgba(24, 33, 47, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.9)`
- `--shadow-modal`: `0 8px 24px rgba(24, 33, 47, 0.12), 0 28px 64px -12px rgba(24, 33, 47, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.9)`

## Motion & Interaction
- Easing: `--ease-spring: cubic-bezier(0.22, 1, 0.36, 1)`
- Animate explicit GPU-safe properties only (`transform`, `opacity`, `border-color`, `background-color`, `box-shadow`, `color`). Never use `transition: all`.
- Every interactive control defines distinct `:hover`, `:focus-visible` (2px teal ring with 2px offset), and `:active` (`transform: scale(0.98)`) states.
