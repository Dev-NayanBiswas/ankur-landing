# Ankur

Landing page for [Ankur](https://getankur.ai), AI school management for English-medium schools in Bangladesh.

Owner: Nayan Biswas · GitHub [Dev-NayanBiswas](https://github.com/Dev-NayanBiswas)

## Stack

- Next.js 16 (App Router, TypeScript, `src/`)
- Tailwind CSS **v4.3** (`@theme` in `src/app/globals.css`, no `tailwind.config`)
- GSAP and `@gsap/react` for the hero, the Tuesday scroll timeline, and the go-live line
- Motion (`motion/react`) for tabs, chat, roles, the early-warning card, quotes, the FAQ, and the demo dialog
- Lucide React

Tailwind is v4 because that is what current `create-next-app` installs, and the brand tokens are exposed with `@theme`.

## Setup

```bash
npx create-next-app@latest ankur --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes
npm install gsap @gsap/react motion lucide-react
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom
cp .env.example .env.local   # optional; the site URL already falls back to https://getankur.ai
npm run dev
```

Other commands:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

The dev server prints its local URL. Language is stored in the `ankur_lang` cookie (`en` or `bn`).

Do not commit `.env` or `.env.local`. Only `.env.example` belongs in git, and it has no secrets.

## Brand colors

Taken from the live site on 26 November 2026. CSS bundle: `https://getankur.ai/_next/static/immutable/chunks/01ajv_a9s_adf.css`. No role was invented.

| Role | Hex | Source |
| --- | --- | --- |
| Background | `#f6f9f8` | `:root { --background }` and `.bg-canvas` |
| Surface | `#ffffff` | `.ak-sec-white`, `.ak-panel` |
| Surface sunk | `#edf3f2` | `.bg-sunk` |
| Surface muted | `#f5f7f6` | `.ak-badge`, `.ak-sample` |
| Primary | `#052E2B` | `<meta name="theme-color">` on https://getankur.ai, `.bg-deep`, `.ak-hero`, `.ak-sec-dark` |
| Teal | `#0b6b66` | `.bg-teal`, `.text-teal`, `scrollbar-color` |
| Teal dark | `#075450` | `.hover\:bg-teal-dark`, `.ak-wa:hover` |
| Accent | `#e8a33d` | `.ak-amber` |
| Text | `#0e2321` | `.text-ink` |
| Foreground | `#0b1f1e` | `:root { --foreground }` |
| Muted | `#4a5f5c` | `.text-muted` |
| Subtle | `#5a6e6b` | `.text-subtle` |
| Border | `#cfdedb` | `.border-line` |
| Border soft | `#dfe8e6` | `.ak-panel` border |
| Success | `#1d6f46` | `.ak-pill-ok`, `.ak-paid` |
| Success background | `#e3f2e9` | `.ak-pill-ok` background |
| Warning | `#8a5100` | `.ak-pill-warn` |
| Warning background | `#fcefd8` | `.ak-pill-warn` background |
| Danger | `#b42318` | `.ak-pill-bad` |
| Danger background | `#fcebe9` | `.ak-pill-bad` background |
| Mint | `#cde9e5` | `.text-mint`, `.ak-hero-sub` |
| Note | `#9cc7c1` | `.ak-note` |
| Foam | `#e2f1ef` | `.ak-navlink` |
| Sprout | `#7cc777` | `.ak-kicker` |
| Sprout deep | `#3a8236` | `.text-sprout` |
| Sprout tint | `#e6f2e3` | `.bg-sprout-tint` |
| Footer | `#031f1d` | `.ak-footer` |
| Glow | `#0f6f68` | `.ak-glow-hero1` |
| Nav glass | `#06302c` | `.ak-navglass` background `#06302c9e` |
| Glass border | `#ffffff29` | `.ak-glass` border |

Glass cards use a white tint over those colors (`white / 10%` on dark, `white / 60%` on light), a 1px border at about 16% white (`#ffffff29` from `.ak-glass`), and `backdrop-filter: blur(20px)`. Where backdrop-filter is missing, dark glass falls back to `#06302c` and light glass to `#ffffff`.

## Quotes

The two testimonials are the sentences on https://getankur.ai for Dr. Afsana Amin and Taslim Alam Tuhin. Bangla lines in `src/content/bn.ts` are translations of that copy.

## Layout

```
src/app/                  routes, metadata, globals.css
src/components/sections/  landing sections
src/components/ui/        header, footer, dialog, logo
src/components/animations gsap registration
src/content/              English and Bangla copy
src/lib/                  cookie, site facts, demo and chat logic
```
