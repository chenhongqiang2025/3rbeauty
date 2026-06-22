# Changelog

All notable changes to 3RBeauty's website are documented here.
This project follows [Semantic Versioning](https://semver.org/) — `MAJOR.MINOR.PATCH`:

- **MAJOR** — incompatible redesign, structural overhaul (e.g. new framework, complete rebrand).
- **MINOR** — new sections, new languages, new features that don't break old links.
- **PATCH** — bug fixes, copy edits, small visual tweaks.

---

## [1.0.1] — 2026-06-22

### Added — iOS & mobile polish
- `viewport-fit=cover` + `env(safe-area-inset-*)` padding — content now respects iPhone notch & Dynamic Island.
- `apple-mobile-web-app-*` meta tags — proper status bar style when added to iOS home screen.
- `manifest.webmanifest` + `icon-512.svg` — site is now a lightweight PWA, installable on iOS/Android home screens.
- `@media (hover: hover)` guards — hover transforms no longer "stick" after tapping cards on touch devices.
- `@media (pointer: coarse)` — tap targets enlarged to Apple HIG minimum (44pt).
- `100dvh` (dynamic viewport height) — modal/nav drawer no longer jump when iOS Safari URL bar shows/hides.
- `-webkit-tap-highlight-color: transparent` — no more grey flash on tap.
- `input { font-size: max(16px, 1rem) }` — explicit guard against iOS Safari auto-zoom on focus.
- Theme color responds to `prefers-color-scheme` (light vs dark Safari chrome).
- Subtle version badge in footer.

### Fixed
- `body { overflow-x: hidden }` — prevents iOS horizontal bounce when orbs animate.

## [1.0.0] — 2026-06-22

### Added — initial launch
- Static, bilingual (中文 / English) brand site for 3RBeauty.
- 8 sections: Hero, Philosophy, The 3R System, Columns, Journal, Founders, Membership, Footer.
- Full design system — emerald-green / rose-gold / cream palette, Cormorant Garamond + Inter + Noto fonts.
- One-click 中文 / EN switch, browser-language auto-detect, choice persisted to `localStorage`.
- 142 translatable strings, 100% coverage across both languages.
- Member registration & sign-in (client-side, SHA-256 hashed via WebCrypto).
- Responsive layout: 5 breakpoints (1100 / 1000 / 900 / 720 / 640px).
- Fluid typography via `clamp()`.
- Reveal-on-scroll animation, smooth in-page navigation, mobile hamburger drawer.
- `prefers-reduced-motion` and `print` styles.
- GitHub Pages deployment config (`.nojekyll`, branded `404.html`).
