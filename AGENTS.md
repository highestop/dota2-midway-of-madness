# AGENTS

Project-level guidance for developing, designing, and deploying **Dota 2: Midway of Madness** (`highestop/dota2-midway-of-madness`). These rules apply on top of global workspace rules and take precedence for this repository.

## Delivery & Deployment

- **Automatic GitHub Pages & Cloudflare Pages deployment**: Every merge or push to `main` touching `site/**` automatically publishes `site/` to both GitHub Pages (`Deploy to GitHub Pages` via `.github/workflows/github-pages.yml` → https://highestop.github.io/dota2-midway-of-madness/) and Cloudflare Pages (`Deploy to Cloudflare Pages` via `.github/workflows/cloudflare-pages.yml` → https://dota2-midway-of-madness.pages.dev/), keeping repository-only files (`README*.md`, `AGENTS.md`, `LICENSE`, `docs/`, `.github/`) out of both deployments. After merging, always confirm both deployment workflows succeed and verify the live URLs serve the updated assets.
- **Direct PR merge without manual confirmation**: When working on this repository, Agents are authorized to rebase-merge their own verified PRs directly into `main` and delete the feature branch without waiting for user confirmation. The user reviews results directly on the deployed site.
- **Cache-busted static assets**: This is a zero-build static site served directly from `site/` (`site/index.html` and `site/assets/`). Whenever a stylesheet, script, data JSON, or icon is modified, rename it with its updated `SHA-256` content hash prefix (`10` hex chars for CSS/JS/JSON, `8` hex chars for icons) and update references in `site/index.html` (and `lookup-data` when icons change). Preserve `window.__loadDataJson`'s `404` retry mechanism so already-open tabs recover gracefully across deploys.

## Public Data Provenance & Version Attribution

- **Clear source attribution in both docs and UI**: Every public source referenced by the site (`SteamDatabase/GameTracking-Dota2`, official `dota2.com` public datafeed, Steam static CDN, `dota2-event-guide.momen.vip`, and `midwaywiki.com`) must remain explicitly listed in both `README.md` and the visible page footer (`#site-footer`).
- **Explicit patch, build, and date metadata**: Because Valve gameplay updates do not always increment the patch number, every game-data refresh must record the exact Dota 2 **patch version**, **client build number**, **update date**, and **upstream commit link** in both `README.md` (Data Sources section) and `lookup-data-*.json` (`meta.patch`, `meta.build`, `meta.buildDate`, `meta.buildUrl`).
- **Open-source safety**: Keep the repository strictly non-commercial and public-safe — never commit secrets, private endpoints, real personal information, or local machine paths.

## Design & Interaction Guardrails

Treat the existing code (`site/index.html`, `site/assets/styles-*.css`, and `site/assets/*.js`) as the source of truth for exact dimensions, layout, and component structure. Only preserve the stable principles and guardrails below across changes:

### Visual Consistency & Tokens

- **Reuse existing Dark Carnival tokens**: Match the obsidian-and-gold aesthetic by reusing CSS custom properties in `site/assets/styles-*.css` rather than introducing ad-hoc colors or duplicate motion curves.
- **Integer pixel borders**: Use integer border widths (`1px` or `2px`, never fractional widths such as `1.5px` or `1.8px`) on cards, badges, and circular icon rings so outlines stay uniform across DPRs.
- **Semantic accent ownership**: Keep each color family tied to its fixed meaning across all views — do not swap or dilute roles:
    - **Gold / Amber** (`--gold`, `--gold-bright`): brand mark, active selection, Antique focus, `Ultimate` skills, `Legendary`, and Dark Carnival mode differences.
    - **Emerald** (`--emerald`): `Augments` accent, `Uncommon`, `Innate` skills, `Flex` Souvenirs.
    - **Sky Blue** (`--sky`): `Rare`, Aghanim's Scepter upgrades/skills, mana vitals, magical damage.
    - **Purple** (`--purple`): Aghanim's Shard upgrades/skills, `Hybrid` Souvenirs.
    - **Neutral Slate** (`--text-muted`): `Common`, basic (`Q/W/E`) skills, secondary labels, regular-mode baselines.

### Typography & Language Purity

- **Unified typography stack**: Use the shared font stack (`--font`: `Plus Jakarta Sans` for Latin/digits + `LXGW WenKai` `400`/`700` for Chinese, `display=swap`) across all UI and Canvas exports — differentiate hierarchy via size, weight, and color rather than mixing multiple display font families. Apply `font-variant-numeric: tabular-nums` to numeric stats, prices, cooldowns, and counts.
- **Single-language UI & CJK–ASCII spacing**: Keep each UI language mode strictly single-language without redundant secondary subtitles. In all Chinese UI copy, rendered game data (`lookup-data-*.json`), exports, and `README-CN.md`, insert a single half-width space between Chinese (CJK) characters and Latin letters or digits (never adjacent to full-width CJK punctuation, and never modifying IDs, URLs, or HTML).
- **English-only repository documentation**: Keep all project documentation (`README.md`, `AGENTS.md`, workflows, and code comments) strictly in English; keep Chinese documentation solely in `README-CN.md`.
- **Screenshot-led READMEs**: Keep `README.md` and `README-CN.md` matched section by section, with short text beside each screenshot. Screenshots live in `docs/en/` and `docs/zh/` under identical file names, show only sample progress, and must be retaken when the pictured UI changes noticeably.

### Interaction, Performance & Verification

- **Scroll fluency is #1**: Never add `background-attachment: fixed`, `backdrop-filter: blur(...)` on persistent sticky/fixed chrome, full-viewport SVG filter overlays, `text-rendering: optimizeLegibility`, global `html { scroll-behavior: smooth }`, live CSS grayscale filters on icon walls, or pointer-tracking card spotlights.
- **Restrained motion & honest affordance**:
    - Keep `cursor: default` across interactive controls and keep content cards visually stationary on hover (no hover lift or shadow elevation).
    - Match the existing circular-icon hover/active feel and arrival-triggered locate highlight from `site/assets/styles-*.css` / `site/assets/app-*.js` rather than inventing new animation styles.
    - Never attach hover motion, popovers, or click affordances to read-only indicators or non-interactive items.
- **Verification bar**: Before merging UI changes, verify in headless Chromium across desktop (`1440px`), tablet, and mobile (`390px`) in both Chinese and English with zero horizontal overflow, zero console errors, zero failed requests, zero broken images, zero raw HTML or `%token%` leaks, and `prefers-reduced-motion: reduce` respected.
