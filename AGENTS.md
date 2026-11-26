# Ankur landing page

Marketing site for Ankur (https://getankur.ai), the AI school management product for English-medium schools in Bangladesh.

- Owner: Nayan Biswas
- GitHub: Dev-NayanBiswas
- Product: https://getankur.ai
- App login: https://app.getankur.ai/login

## Stack

- Next.js 16 App Router, TypeScript, `src/`
- Tailwind CSS v4 (`@theme` in `src/app/globals.css`, compiled with `@tailwindcss/turbopack`)
- GSAP + `@gsap/react` for the hero timeline, the Tuesday scrub, and the go-live line
- Motion (`motion/react`) for tabs, chat, roles, quotes, FAQ height, and the demo dialog
- Lucide React for icons
- Vitest + Testing Library

## How to work in this repo

- Brand colors live only in `src/app/globals.css`. Do not introduce a second palette.
- Visible copy lives in `src/content/en.ts` and `src/content/bn.ts`. Both must satisfy `Messages`.
- The language cookie is `ankur_lang` (`en` or `bn`). The server reads it in `src/lib/locale.ts` and sets `<html lang>`.
- Client components that touch GSAP, Motion, state, or the browser stay small. The page in `src/app/page.tsx` stays a server component.
- Read `prefers-reduced-motion` inside an effect or `useGSAP`, never during render.
- Do not commit `.env` or secrets. `.env.example` is the only env file in git.
- Commit messages use `feat:`, `chore:`, `docs:`, or `test:`.

## Checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
