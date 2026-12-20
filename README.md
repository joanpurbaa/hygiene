# Hygiene Pass: redesign prototype

React 18 + Vite + React Router + GSAP (ScrollTrigger, SplitText). No backend. Everything is dummy data kept in memory and in `localStorage`.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build
```

## What is in it

| Route | What it shows |
| --- | --- |
| `/` | Home: probe thermometer, how it works, level table, certificate check, FAQ |
| `/certificates`, `/certificates/:level` | Levels, "which one am I?" chooser, level detail |
| `/course`, `/course/:module` | 15 modules, saved progress, practice questions |
| `/test` | Practice and certificate test, result, simulated checkout, review of weak topics |
| `/certificate/:id`, `/account` | Printable certificate with QR code, "My certificates" |
| `/check` | Certificate check. Try `HP-DEMO-0000`, or a certificate you just "bought" |
| `/teams` | Team pack page and manager dashboard: search, filter, invite staff (slide-over form), remove (named confirmation), export CSV |
| `/guides`, `/guides/:slug` | Searchable guide list and article page |
| `/for/:segment`, `/pass-guarantee`, `/about`, `/contact`, `/terms`, `/privacy` | Supporting pages, contact form with validation |

Sign in is email-only and fake. Use the footer link "Reset demo data" to start over.

## Motion

- One orchestrated moment on load: the headline rises line by line and the probe needle sweeps to 22°C.
- Scroll-linked: the step rail fills as you scroll, the certificate scan plays once when it comes into view, lessons show a reading progress bar.
- Everything else is interaction feedback: button press, header that hides on scroll down, accordions, dialogs and the invite sheet with enter and exit, question transitions, score ring, toasts, row highlights.
- `prefers-reduced-motion` turns all of it off and shows the final state.
- Motion tokens live in `src/styles/tokens.css` (`--ease-out`, `--d-1` to `--d-4`) and `src/motion.js`.

## Where to change things

- `src/config.js`: set `DEMO = false` to hide every "Demo build" note.
- `src/data/*`: all copy, prices, questions, modules and guides.
- `src/styles/tokens.css`: colour, type and spacing tokens.

## Content to verify before launch

The live homepage was a default WordPress page when this was built, so the design is based on the other ~50 pages of the site. Facts (prices, process, temperatures) follow those pages. Lesson text, guide summaries, quiz questions, "Who it is for" copy and Terms/Privacy are sample copy written for this prototype. The test runs 15 sample questions; the live test has 30. The content editor should check every figure and sentence.
