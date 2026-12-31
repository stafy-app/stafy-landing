# Stafy Landing

Public marketing site for Stafy. Astro (static) + React islands + Tailwind v4 + DaisyUI v5 + lucide-react. Romanian copy. The contact and free-test forms post to `stafy-backend` `POST /api/v1/contact`; "Intră în cont" / "Creează cont" link to `stafy-web-app` (`APP_URL`). No versioning, no CHANGELOG.

## Output Rules (Zero Fluff)

- No preamble, pleasantries, or closing remarks. Output only the requested change or direct answer.
- Targeted, surgical edits; never rewrite a whole file for a partial change.
- Docs describe current reality only (no "previously X, now Y").

## Commands

```bash
just dev      # astro dev, http://localhost:4321 (or: astro dev --background / astro dev stop|status|logs)
just build    # astro check + astro build -> dist/
just lint     # eslint + astro check
just test     # vitest run (tests/config.test.ts)
```

Before finishing work: `just build` and `just lint` pass clean; run `just test` once at the end. Don't start the dev server to verify a change; the user tests in their own browser.

## Layout

| Path | Role |
|---|---|
| `src/pages/` | `index.astro` (section order), `[niche].astro` (one page per entry of `src/niches.ts`: SEO title/description, pains, example rates, FAQ + `FAQPage` JSON-LD), `calculator-plata-ore` (client-side `PayCalculator`, nothing sent or stored) and `stafy-vs-excel` (both listed in `RESOURCES` of `src/niches.ts`, linked from the nav dropdown, footer and niche pages), `termeni`, `confidentialitate`, `404`, `under-construction` (placeholder, `noindex`, not in the sitemap) |
| `src/layouts/Layout.astro` | Head, SEO (canonical, OG, Twitter, `WebSite` JSON-LD on `/` only), `noindex` prop, the `js` class script, Umami script (only when `PUBLIC_UMAMI_ID` is set) |
| `src/config.ts` | `APP_URL`/`LOGIN_URL`/`REGISTER_URL`, `API_URL`, `CONTACT_EMAIL`, legal URLs and the three switches below |
| `src/components/` | One file per section (`Hero`, `Video`, `Problem`, `Steps`, `Rates`, `Manager`, `Features`, `Pricing`, `Faq`, `FinalCta`, `Footer`), plus `ui.tsx` (shared helpers), `Frames.tsx` (device chrome), `motion.ts` (`useMotionOk`, `useTweens`), `util.ts` (`vars`) |
| `src/scripts/landing.ts` | Vanilla page behaviour: scroll reveal, animated fills, counter, nav `stuck` state, parallax, report-modal trigger |
| `src/styles/global.css` | DaisyUI `stafy` theme, tokens (`ink`, `line`, `ease-soft`...), keyframes, `.rv` reveal, `strike`, grain |
| `src/assets/` | Demo screenshots |
| `public/og.png`, `public/og/<niche>.png` | 1200x630 Open Graph images (home, one per niche); `Layout` `image` prop picks one |
| `public/video/` | Product film, home page only: `FilmButton` in the hero (silent looping `preview.mp4`) opens `FilmDialog` (`Video.tsx`; opening, closing and the grow animation are in `landing.ts`). `prezentare.mp4` and, for upright screens, `prezentare-9x16.mp4` (picked in `landing.ts`) are compressed from `stafy-video/out/prezentare-landing.mp4` and `prezentare-landing-9x16.mp4`; both have the same timing and share the captions. Each exists as AV1 (`.av1.mp4`, `libsvtav1 -crf 36 -preset 5`, 10-bit; the wide one has its first 60 frames, the dust, at crf 27, joined with the concat demuxer) and as the H.264 fallback (`libx264 -crf 25 -preset veryslow -refs 4`); `landing.ts` picks what the browser plays. Replace them together with the captions, `poster-9x16.jpg` and the preview pair (`preview.mp4`, `preview.jpg`) |
| `tests/` | vitest |

## Config switches (`src/config.ts`)

| Switch | Now | Effect |
|---|---|---|
| `COMMERCIAL_MODE` | `false` | Hides prices, VAT notes, ANPC badges, DPA link; copy says "free test phase" (`tests/config.test.ts` pins it) |
| `SHOW_PILOT_PROGRAM` | `false` | Final section shows the free-test CTA instead of the schools pilot offer |
| `SHOW_COMPANY_INFO` | `false` | Footer company details, until the real values are filled in `Footer.tsx` |

## Mockups mirror the app

`HeroApp` (company dashboard in a browser frame), `Manager` (employee profile with the Pontaje table, and the instructor's phone view), `TimesheetPhone` (step 1 entry form), `ReportPaper`/`ReportModal` (PDF) and `Rates` are hand-built replicas of `stafy-web-app` screens with school data, not screenshots. When the app's navigation, labels or tables change, update them in the same change:

- Sidebar items in `HeroApp`: Acasă, Echipă, Rapoarte, Audit, Setări (invitations are a tab of Echipă, no item of their own).
- Entry form labels in `TimesheetPhone`: Activitate, Început, Sfârșit, button "Salvează".
- Pontaje table in `Manager`: "Modificat de …" under the date for a corrected time, "Tarif modificat" for an entry whose rate was set by hand.
- One set of figures across `Manager`, `ReportPaper` and `ReportModal`: 28 sessions, 43 h, 4.790 lei. Rates: Curs Scratch 120 lei/h, Curs Python 130, Recuperări 100, Lecții demo 80, Tabără de vară 75.
- Feature copy (`Features`, `Faq`, `Steps`, `Rates`) states only what the app does today: timer and manual entry, per-person and per-activity rates fixed at entry time (a manager can override the rate of one entry), monthly bonus, PDF report, company dashboard, team with CSV export, "Modificat de" and "Tarif modificat" marks, roles and audit log, installable app.

## Conventions

- Style with Tailwind utilities in JSX; no per-component CSS files. DaisyUI is limited to `button, card, badge, collapse, modal, table` (the `include` list in `global.css`); FAQ is a DaisyUI collapse (radio inputs), the report modal is a native `<dialog>` opened via `[data-open-report]`.
- Static sections are `.tsx` with no `client:*`. Islands: `Nav` (`client:load`), `HeroApp`, `ContactDrawer` (`client:idle`), `Manager`, `FinalCta` (`client:visible`).
- All hidden initial states are gated by the `js` class (added in the Layout head script only when motion is allowed) through the `js:` variant, so the page is complete without JS or with reduced motion.
- Shared building blocks live in `ui.tsx` (`Reveal`, `SectionHead`, `Halo`, `viz`, `panel`, button class constants). Reuse them.
- Do not mention prices, an Organization or a personal name in structured data. The site is non-commercial.

## Traps

❌ **`.rv` owns `transform` and `opacity`.** Never put `.rv` on an element whose `className` React re-renders (it would drop the `in` class), and keep hover transforms on a child of `Reveal`, not on the `Reveal` element.

❌ **`Reveal`/`.rv` elements only become visible when `landing.ts` adds `.in`.** A new section with hidden initial states must be wrapped in `Reveal`/`SectionHead` or carry `.rv`, or it stays invisible with JS on.

❌ **Legal pages mirror the backend.** `/termeni` and `/confidentialitate` carry the versions in `stafy-backend/stafy/core/legal.py`; change both together.

❌ **`/under-construction` and `404` are `noindex`** and excluded from the sitemap in `astro.config.mjs`; a new placeholder page needs the same.
