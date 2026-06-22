# 3RBeauty

> A house of health, beauty, philosophy & brand.
> 健康 · 美 · 理念 · 品牌 — 一座国际级美学之家。

**Reduce · Release · Restore** — an international body-recovery system by 陳宏强 Richard Chen & 刘婷 Tina Liu, founded in 2026.

---

## Current version

**v1.0.1** — see [CHANGELOG.md](CHANGELOG.md) for full history.

A static, bilingual (中文 / English), enterprise-ready brand site built for GitHub Pages. Pure HTML / CSS / vanilla JS — no build step, no runtime dependencies. Mobile-first responsive design with iOS safe-area & PWA support.

## Project structure

```text
3RBeauty/
├── index.html             # Main page
├── 404.html               # Branded 404
├── manifest.webmanifest   # PWA manifest (installable on iOS/Android)
├── CHANGELOG.md           # Release history
├── .nojekyll              # Tells GitHub Pages to skip Jekyll
├── README.md
└── assets/
    ├── css/
    │   └── style.css      # Full design system
    ├── js/
    │   ├── i18n.js        # Bilingual dictionary + switch
    │   ├── auth.js        # Member registration / login (localStorage)
    │   └── main.js        # UI wiring (header, modal, scroll)
    └── img/
        ├── favicon.svg
        ├── icon-512.svg   # PWA / apple-touch-icon
        └── og-cover.svg
```

## Local preview

Open `index.html` in a browser, or run any static server:

```bash
# Python
python -m http.server 8000

# Node
npx serve .
```

Then visit <http://localhost:8000>.

## Deploy to GitHub Pages

1. Create a new repo, e.g. `3rbeauty` or `3rbeauty.github.io`.
2. Push this directory to `main`:

   ```bash
   git init
   git add .
   git commit -m "feat: 3RBeauty 1.0"
   git branch -M main
   git remote add origin https://github.com/<your-user>/<repo>.git
   git push -u origin main
   ```

3. In **Settings → Pages**, choose `Deploy from a branch` → `main` → `/ (root)`.
4. Site goes live at `https://<your-user>.github.io/<repo>/` within ~1 minute.

For a custom domain (e.g. `3rbeauty.com`), add a `CNAME` file with the domain and configure DNS — see GitHub's docs.

## Internationalization

- **Default language:** 中文 (`zh`). Falls back to browser language; persists choice in `localStorage`.
- **Switch:** the `中文 / EN` button in the top-right.
- **Adding a new locale:** open `assets/js/i18n.js`, copy the `en` block, rename to your locale code (e.g. `fr`), translate every value. The keys never change — markup stays the same.
- Every translatable string in the HTML has `data-i18n="some.key"`. Add new content by giving its element a key and a value in each locale.

## Membership (v1.0)

The current sign-in / register flow is **client-side only**, backed by `localStorage`:

- Passwords are hashed with **SHA-256** via the WebCrypto API before storage — plaintext is never written.
- Accounts live in the visitor's own browser. Sufficient for a founding-year waitlist and lightweight personalization.
- When you outgrow the static model, replace the four functions in `assets/js/auth.js` (`registerUser`, `signInUser`, `signOutUser`, `currentUser`) with API calls — the UI stays the same.

Suggested upgrade paths:

- **Cloudflare Workers + KV** — keep static hosting, add a tiny API.
- **Supabase / Firebase** — full auth + db, drop-in client SDK.
- **Custom backend** — when membership becomes commerce.

## Maintenance & evolution

- Content edits → `index.html` (structure) + `assets/js/i18n.js` (text).
- Visual tweaks → `assets/css/style.css` (CSS custom properties at the top control the entire palette and type scale).
- Add a new section → drop a `<section class="section section--{cream|light|dark}">` into `index.html`, give children `data-i18n` keys.

## Versioning workflow

The site follows **[Semantic Versioning](https://semver.org)** — `MAJOR.MINOR.PATCH`.

| Bump                 | When to use                              | Example                          |
| -------------------- | ---------------------------------------- | -------------------------------- |
| `PATCH` (1.0.**1**)  | Copy edits, bug fixes, small CSS tweaks  | typo, color adjustment           |
| `MINOR` (1.**1**.0)  | New section, new locale, new feature     | add French, add Shop section     |
| `MAJOR` (**2**.0.0)  | Redesign or breaking change              | move to a framework, rebrand     |

### Cutting a release (the routine)

After committing changes, mark the release with a git tag:

```bash
# 1. Update version in 3 places:
#    - CHANGELOG.md  (add a new ## [x.y.z] block at top)
#    - index.html    (the <span class="footer__version">vX.Y.Z</span>)
#    - README.md     ("Current version" line)

# 2. Commit those edits
git add CHANGELOG.md index.html README.md
git commit -m "release: v1.1.0"

# 3. Tag the release
git tag -a v1.1.0 -m "v1.1.0 — short description"

# 4. Push commits AND tags
git push
git push --tags
```

### Viewing release history

```bash
git tag -l                 # list all releases
git show v1.0.1            # show what's in a specific release
```

### Rolling back to a previous version

```bash
git checkout v1.0.0        # preview an old version locally
git checkout main          # come back to current

# If you need to actually revert the live site:
git revert <bad-commit>    # creates a NEW commit that undoes the change
git push                   # site auto-redeploys
```

## Browser & device support

- **Modern browsers** — Chrome, Edge, Firefox, Safari (last 2 versions).
- **iOS Safari** — full support: safe-area for notch / Dynamic Island, dynamic viewport units, tap-highlight reset, PWA installable.
- **Android Chrome** — full support, PWA installable.
- **Touch devices** — hover transforms disabled via `@media (hover: hover)` so cards don't "stick" after tap; 44pt minimum tap targets.
- **Accessibility** — `prefers-reduced-motion`, semantic HTML, ARIA labels on modal/nav, keyboard ESC closes modal.

## License

© 2026 3RBeauty · 陳宏强 Richard Chen & 刘婷 Tina Liu. All rights reserved.

The brand, name, and content are proprietary. Source code in this repository may be referenced for personal study.
