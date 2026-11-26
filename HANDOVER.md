# Handover

## 2026-11-26

**Done:** The Ankur marketing site is a Next.js App Router app in this repo. The home page follows the owner’s section list, in English and Bangla. Brand colors come from the live CSS at getankur.ai (see the README table). The language choice is the `ankur_lang` cookie. GSAP runs the hero, the Tuesday timeline, and the 7-day line. Motion runs the interactive pieces. Quotes from Dr. Afsana Amin and Taslim Alam Tuhin are the sentences published on https://getankur.ai, with Bangla translations beside them.

**Next step:** A native Bangla read of `src/content/bn.ts`, then connect “Book a demo” to a real inbox. The form validates in the browser and does not send data anywhere.

**How to test:**

```bash
npm install
npm run lint
npm run typecheck
npm test
npm run build
npm run dev
```

Open the site, use EN / বাংলা in the navbar, reload, and confirm the language sticks. Resize to 375px and 1280px. Turn on “reduce motion” in the OS and confirm the page still shows the full hero, timeline, and chat answer.

**Note:** Cache Components shipped on in the Next.js 16 scaffold and was turned off. The locale cookie has to be read while rendering `<html lang>`, and that element cannot sit inside a Suspense boundary.
