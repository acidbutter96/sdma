# design-sync notes — SDMA storefront

## Repo shape

This repo is a Next.js app, not a published component-library package. There's no
`dist/`, no `main`/`module`/`exports` in `package.json`, and components use CSS Modules
+ Sass (`*.module.scss`) rather than a pre-built stylesheet. The sync works around this
via a hand-maintained "scratch" pipeline (`.design-sync/scripts/copy-closure.sh` +
`compile-scss.sh`) rather than the converter's default dist/`.d.ts` discovery:

- `copy-closure.sh` copies a curated, hand-picked transitive closure of the scoped
  components (ui/layout/common/forms + their internal motion/decorative/commerce/lib/
  store/types dependencies) into `.design-sync/scratch/src/`, rewrites `.module.scss`
  imports to `.module.css`, and swaps `next/link` for a local shim
  (`.design-sync/shims/next-link.tsx`) since `next/link`'s real implementation reads
  `process.env.__NEXT_*` constants that only exist after Next's own bundler substitutes
  them — bundled standalone they throw `ReferenceError: process is not defined` and
  crash the whole bundle (nothing gets assigned to `window.SDMA`).
- The same script neutralizes `usePathname()` in `SiteChrome`/`PageTransition` (both
  became an optional `pathname?: string` prop, default `"/"`) since that hook needs a
  live Next.js App Router context that doesn't exist in a static preview.
- `compile-scss.sh` runs `sass` over every `.module.scss` in the closure (→ sibling
  `.module.css`, which esbuild's built-in `local-css` loader auto-activates on that
  filename convention — no custom loader/plugin needed) plus `styles/globals.scss` →
  `scratch/global.css` (wired via `cfg.cssEntry`).
- `componentSrcMap` in config.json is REQUIRED (not just a nice-to-have) here: since
  this repo has no shipped `.d.ts`, `exportedNames()` finds nothing and the normal
  synth-entry auto-fallback doesn't fire either (it's suppressed by passing an explicit
  `--entry`/`cfg.entry`) — `[ZERO_MATCH]` otherwise. `componentSrcMap` populates the
  component list directly regardless.
- Fonts (`Cinzel`, `Cormorant Garamond`, `Bodoni Moda`, `Inter`, `Geist`) are referenced
  by the repo's own SCSS as bare `font-family` names with **no** shipped `@font-face`,
  `next/font`, or local font files anywhere — not something this sync broke, the live
  app already falls back to system fonts today. Fetched the woff2s from Google Fonts
  (latin + latin-ext subsets only) with the user's explicit sign-off; wired via
  `cfg.extraFonts` → `.design-sync/scratch/fonts/fonts.css`.

**Re-sync**: re-run `.design-sync/scripts/copy-closure.sh` then `compile-scss.sh` before
the converter — they're fully reproducible from real `src/` (including the `next/link`
shim and the `usePathname` neutralization, both scripted, not hand-edited each time).

## Capture harness fixes applied (local to `.ds-sync/`, gitignored — re-apply on `cp -r` refresh)

Two systemic issues were found authoring previews, both fixed by patching our staged
`.ds-sync/` script copies directly (not a `.design-sync/overrides/` fork — these are
top-level entry scripts, not `lib/*.mjs`, and the fix is generically correct, not
repo-specific):

1. **Motion components render blank in captures.** `FadeIn`/`Stagger`/`RevealUp`/
   `HoverLift` (and anything composing them — `ArtifactStoryGrid`,
   `CollectionShowcaseGrid`, `JournalStoryGrid`, `WireframeCallout`, `WireframeGrid`,
   `WireframeList`, `WireframeSection`, `CinematicGallery`, ...) use framer-motion
   `whileInView`/`initial` opacity-0 states and only render statically when
   `useReducedMotion()` reports true. `package-capture.mjs` and `package-validate.mjs`
   never emulated `prefers-reduced-motion`, so captures froze mid-animation (fully
   blank). **Fix**: added `reducedMotion: 'reduce'` to both scripts'
   `browser.newPage({...})` calls. Confirmed fix via before/after screenshots — content
   fully visible after the patch.
   - **⚠ Re-sync risk**: this patch lives in `.ds-sync/` (gitignored, re-copied fresh
     from the skill's bundled scripts on every sync via `cp -r`). It WILL be silently
     lost on the next sync unless re-applied. Look for `[RENDER]`/blank motion
     components after any re-sync and re-add
     `reducedMotion: 'reduce'` to both `browser.newPage(...)` calls
     (`package-capture.mjs` line ~101, `package-validate.mjs` line ~441) if so.

2. **Text-only/non-self-painted components wash out against the DS pane's white card
   canvas.** The per-component `<Name>.html` card template
   (`.ds-sync/lib/emit.mjs`, intentionally not forked — it's core app contract) always
   renders on a white background, deliberately, across every synced design system. This
   DS's atomic components (Input, Textarea, SectionTitle, TextButton, Badge, Eyebrow,
   Divider, and several composite common/ components) don't paint their own
   background — they're designed to always sit on the app's real dark `<body>` — so on
   white they read as washed-out pale-gray text. **Fix**: not a harness patch (no
   config knob exists for card background) — instead, previews compose these
   components wrapped in `.design-sync/previews/_Surface.tsx`, a small shared helper
   (`<div style={{background: "var(--color-black-abyss)", padding: "2rem"}}>`) that
   reproduces the real app backdrop these components are always seen against. This is
   representative composition, not a workaround. Full-bleed page-chrome components
   (Footer/Header/PageContainer/SectionContainer/SiteChrome) use an inline
   `minHeight: "100vh"` variant of the same pattern instead (in their own preview
   files) since they need to fill the whole viewport, not just pad around content.
   **When authoring any future component preview here, check first whether the real
   component paints its own background** (Card, Button, MediaPlaceholder, WireframeGrid
   items — anything using the `Card`/panel surface — do; plain text/field/link
   components generally don't) — wrap with `Surface` (or the page-chrome pattern) if not.

## Tooling (not committed)

Render verification (`package-validate.mjs`'s screenshot check, `package-capture.mjs`)
needs Playwright + Chromium. This repo is Yarn-managed (`yarn.lock`), so don't
`npm i` it into `package.json` (creates a lockfile-manager mismatch) — install ad hoc
and don't commit the change: `npm i -D playwright && npx playwright install chromium`,
then `git checkout -- package.json` afterward if npm rewrites it. `.ds-sync/`'s own
`esbuild`/`ts-morph`/`@types/react` deps are already isolated (`.ds-sync/package.json`,
gitignored) and don't touch the repo's own lockfile.

## Re-sync risks

- The two `.ds-sync/` capture-harness patches above are NOT committed (gitignored) and
  will be silently dropped by a fresh `cp -r` of the skill's bundled scripts on the next
  sync. Re-apply them (or check if a future skill version has shipped the fix upstream
  and this note is obsolete).
- The `next/link` shim and `usePathname` neutralization are scripted (in
  `copy-closure.sh`), not hand-edited, so they survive re-syncs automatically — but if
  Header/Footer/SiteChrome/PageTransition's real source changes shape significantly
  (new hooks, new router usage), the neutralization patches in `copy-closure.sh` may
  need updating to match.
- Font substitution: fonts are fetched from the public Google Fonts CDN at sync time,
  not vendored from anything in this repo — if Google Fonts ever changes URLs/subsetting
  or the fetch is unavailable, re-run will need `.design-sync/scratch/fonts/fonts.css`
  regenerated (see `copy-closure.sh`'s sibling instructions, or redo the curl+download
  steps manually).
- `overrides.CheckoutForm`/`overrides.BespokeForm` (`cardMode: column`, tall `viewport`)
  are tied to those forms' current field count — if either form grows more fields, the
  viewport height may need bumping again to avoid cropping the submit button.
- This sync covers `ui/`, `layout/`, `common/`, `forms/` (30 components) plus
  transitively-required `commerce/CartDrawer` (+ its own deps) and `motion/`/
  `decorative/` primitives. `commerce/`, `admin/`, `archive/`, `atelier/`, `shop/`,
  `about/`, `bespoke/`, `collections/`, `contact/`, `journal/`, `manifesto/`, `favorites/`
  are NOT synced — a future re-sync that wants to expand scope should extend
  `copy-closure.sh`'s file list and `componentSrcMap`.
