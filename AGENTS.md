# AGENTS

Project-level guidance for developing, designing, and deploying **Dota 2: Midway of Madness** (`highestop/dota2-midway-of-madness`). These rules apply on top of global workspace rules and take precedence for this repository.

## Delivery & Deployment

- **Automatic GitHub Pages & Cloudflare Pages deployment**: Every merge or push to `main` automatically publishes the static site to both GitHub Pages (`pages-build-deployment` → https://highestop.github.io/dota2-midway-of-madness/) and Cloudflare Pages (`Deploy to Cloudflare Pages` via `.github/workflows/cloudflare-pages.yml` → https://dota2-midway-of-madness.pages.dev/). After merging, always confirm both deployment workflows succeed and verify the live URLs serve the updated assets.
- **Direct PR merge without manual confirmation**: When working on this repository, Agents are authorized to rebase-merge their own verified PRs directly into `main` and delete the feature branch without waiting for user confirmation. The user reviews results directly on the deployed GitHub Pages site.
- **Cache-busted static assets**: This is a zero-build static site served directly from `index.html` and `assets/`. Whenever a stylesheet, script, data JSON, or icon is modified, rename it with its updated `SHA-256` content hash prefix (`10` hex chars for CSS/JS/JSON, `8` hex chars for icons) and update references in `index.html` (and `lookup-data` when icons change). Preserve `window.__loadDataJson`'s `404` retry mechanism so already-open tabs recover gracefully across deploys.

## Public Data Provenance & Version Attribution

- **Clear source attribution in both docs and UI**: Every public source referenced by the site (`SteamDatabase/GameTracking-Dota2`, official `dota2.com` public datafeed, Steam static CDN, `dota2-event-guide.momen.vip`, and `midwaywiki.com`) must remain explicitly listed in both `README.md` and the visible page footer (`#site-footer`).
- **Explicit patch, build, and date metadata**: Because Valve gameplay updates do not always increment the patch number, every game-data refresh must record the exact Dota 2 **patch version**, **client build number**, **update date**, and **upstream commit link** in both:
    - `README.md` under the Data Sources section.
    - `lookup-data-*.json` (`meta.patch`, `meta.build`, `meta.buildDate`, `meta.buildUrl`), which renders the clickable build pill (`#build-pill`) next to the patch pill in the site header.
- **Open-source safety**: Keep the repository strictly non-commercial and public-safe — never commit secrets, private endpoints, real personal information, or local machine paths.

## Visual Design System

Preserve the existing **Dark Carnival obsidian-and-gold** aesthetic whenever adding or refining UI so new features feel native to the site.

### Surfaces & Depth

- Use the shared CSS custom properties in `assets/styles-*.css` rather than inventing ad-hoc colors:
    - Surfaces: `--bg` (`#09080d`), `--bg-elev` (`#121019`), `--bg-card` (`#16131e`), `--bg-slot` (`#0e0c13`), and `--card-bg` subtle top sheen.
    - Outlines & integer borders: crisp inset rings (`box-shadow: inset 0 0 0 var(--bw) ...`) with `--bw: 2px`, `--line`, and `--line-strong` on containers. Avoid fractional pixel ring widths (`1.5px`, `1.8px`, `2.5px`) on repeated small badges or circular icons so borders never render unevenly across subpixel grid positions or non-integer DPR displays.
    - Round icons (`.item-icon`, `.sv-icon`, `.skill-icon`, `.recipe-icon-wrap`, `.ach-orb`, `.ach-pop-icon`, `.ant-hero-avatar`): paint a uniform integer `2px` circular border via `::after` (`border: 2px solid ...; box-sizing: border-box;`) on top of clipped artwork so every ring stays evenly thick across lit and unlit states.
    - Card unlock status badges (`.card-unlock-badge` on Souvenir and Antique cards): strictly read-only non-interactive `<span>` indicators with a pixel-snapped integer `1px solid` border (`border-radius: 9px`), never mutating Achievement Wall state on click.

### Semantic Accents

Each color family carries a fixed meaning across tabs — do not swap or dilute these roles:

| Accent | Token / Palette | Reserved Role |
| --- | --- | --- |
| Gold / Amber | `--gold`, `--gold-bright`, `#ffe399` | Brand mark, active selection, Antique focus, `Ultimate` (`R`) skill origin accent, `Legendary` (`t3`), and **Dark Carnival mode differences** (mode-changed badges, left-bordered callout banners, inline `<mark class="dc-change">` highlights, `Reg ...` diff highlights, `New` tags) |
| Emerald | `--emerald` (`#62d3a4`) | `Augments` tab accent, `Uncommon` (`t1`), `Innate` skill origin accent & badges, positive simulator deltas, `Flex` Souvenirs |
| Sky Blue | `--sky` (`#74bff5`) | `Rare` (`t2`), Aghanim's Scepter-granted skill origin accent & upgrades, mana cost vitals, magical damage, active simulator picker state |
| Purple | `--purple` (`#b79cf7`) | Aghanim's Shard-granted skill origin accent & upgrades, `Hybrid` Souvenirs |
| Neutral Slate | `#bcc4d2`, `--text-muted` | `Common` (`t0`), basic (`Q/W/E`) skill cards, secondary labels, regular-mode strikethrough baselines |

### Typography & Language Purity

- Use a single unified sans-serif webfont system (`--font`: `Plus Jakarta Sans` + `Noto Sans SC`, loaded with `display=swap` and clean local fallbacks) across all headings, UI labels, cards, tooltips, modals, and Canvas share-card exports, establishing visual hierarchy through font size, weight (`400–800`), letter-spacing, and color rather than mixing serif display fonts. Apply `font-variant-numeric: tabular-nums` on all prices, cooldowns, mana costs, cast ranges, stat scales, counts, and tier pills.
- **English-only project documentation**: Keep all repository documentation (`README.md`, `AGENTS.md`, workflow files, and code comments) strictly in English as the base language; keep Chinese documentation solely in `README-CN.md` (with `docs/preview-cn.png`).
- Maintain strict single-language display per toggle (Chinese / English) — avoid repeating secondary-language subtitles on cards or headings.
- **CJK–ASCII spacing**: Always insert a single half-width space between Chinese (CJK) characters and Latin letters or digits (including signed numbers and percentages) across all Chinese UI copy, rendered game data descriptions (`lookup-data-*.json`), tooltips, canvas poster exports, and Chinese documentation. Do not insert extra spaces adjacent to full-width CJK punctuation, and never modify IDs, URLs, or HTML tags/attributes.

## Layout & Interaction Guidelines

- **Hero-first architecture**: Keep the compact `31`-hero portrait roster directly below the sticky top navigation bar (`#main-tabs`) on hero-scoped tabs (`Heroes`, `Souvenirs`, and `Antiques`). Append `Shared` and `Flex` pool tiles on `Souvenirs`, and a trailing `All` tile on `Antiques`. Hide the roster on mode-wide tabs (`Trophies` and `Augments`) so mode-wide views lead at the exact same vertical offset (`scrollbar-gutter: stable` + `margin-top: 0`).
- **Top navigation bar**:
    - Keep the brand, compact version pills (`7.42a` and `YYYY-MM-DD · #<build>`, with no redundant `Patch` or `Data` prefixes in either language), global search box, `5` main tabs (`Trophies (default) → Heroes → Souvenirs → Antiques → Augments`), and the Chinese/English language toggle on a single desktop row at `1440px` in both languages (both resting and with search focused).
    - **Active-only tab label & count**: Inactive main tabs render as compact icon-only pills (with a localized hover/focus tooltip on desktop), and only the active tab expands to show its label and count badge across both desktop and mobile viewports.
    - Match heights and visual chrome pixel-for-pixel across `.nav-search`, `.subtab-group`, and `.lang-toggle` (`40px` outer obsidian shell with `4px` padding + `32px` inner active/focused field).
- **Global navbar search**:
    - Index names (both Chinese and English) strictly across `Heroes`, `Skills`, `Souvenirs`, `Antiques`, and `Generic Item Augments` (`AffixPool = Item` only — exclude Event NPC and Eldritch augments).
    - Support keyboard navigation (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`); selecting a result switches to the corresponding tab/filter (switching `Antiques` to `All`) and smoothly scrolls to center and highlight the target.
- **In-game Dota 2 HUD fidelity**:
    - Order each hero's abilities on the **Heroes** tab (`Skills` section) strictly by the in-game Dota 2 HUD skill bar (`[Innate] → Q → W → E → [D / F] → R → extra stance/invoked/song skills`) with authentic hotkey badges, followed by **Eligible Souvenirs** and **Eligible Antiques** icon walls styled after the Achievement Wall (full-color circular badges whose hover popovers show base stats/abilities for Souvenirs, non-clickable recipes and abilities for Antiques, and a bottom jump button locating the card on the `Souvenirs` / `Antiques` tab).
    - Visually distinguish skill origins across skill cards: **Innate** (emerald), **Basic** (neutral obsidian), **Ultimate** (warm gold), **Shard-granted** (purple), and **Scepter-granted** (sky blue).
    - Match the in-game **Cleared Difficulty** (`1–6+` crimson pentagon shields) and **8×8 Upgrade Points** (`64` nodes / `146` pts) panels on the Achievement Wall.
- **Deterministic 3-column vertical cards**:
    - Lay out **Skills**, **Souvenirs**, and **Antiques** in consistent `3`-column desktop grids (`2` columns on tablet `<= 1220px`, `1` column on mobile `<= 820px`) with vertical stacking inside every card:
        - **Skills**: header → mode-diff callout → description → base stats/vitals → Scepter/Shard upgrades → Skill Augments.
        - **Souvenirs**: header with top-right read-only unlock badge → stat chips → effects → shared heroes (when applicable) → Souvenir Augments anchored at bottom.
        - **Antiques**: header with top-right read-only unlock badge + precursor upgrade chips → recipe flow → effects → eligible hero portraits → Generic Item Augments anchored at bottom.
    - Keep **Achievement Wall** circular badges in fixed deterministic order (never re-sort on toggle) with pre-baked grayscale bitmaps for unlit icons (`0` live CSS filters). Pin each section header (`.ach-sec-head`) directly beneath the sticky topbar (`top: var(--stage-top)`) while scrolling through that section.
    - Hovering an Achievement Wall hero, souvenir, or antique opens a lightweight icon-only floating popover: clicking any icon inside the popover scrolls smoothly to center that target circular badge on the Achievement Wall and highlights it with `.is-flash`, while clicking the bottom-left action button (`View Hero` / `View Souvenir` / `View Antique`) navigates to the corresponding tab (defaulting `Antiques` to `All`) and smoothly centers and highlights the target.
- **Smoothness-first motion & hover language**:
    - **Scroll fluency is #1**: Never use `background-attachment: fixed`, full-viewport fixed SVG filter overlays (`feTurbulence`), `text-rendering: optimizeLegibility`, global `html { scroll-behavior: smooth }`, or `backdrop-filter: blur(...)` on persistent sticky/fixed scroll chrome (`.topbar`, `.ach-sec-head`, `.back-to-top`). Isolate per-card layout/style with `contain: layout style`, keep scroll listeners passive with change-gated DOM writes, and avoid pointer-tracking card spotlights, card hover elevation/shadow transitions, per-scroll header style mutations, or full-page container entrance animations.
    - **Static content cards**: `.ant-card`, `.sv-card`, `.skill-card`, and `.gen-card` stay visually stationary on hover with no cursor spotlight or hover shadow/lift animation.
    - **Single unified circular icon hover**: Keep `cursor: default` across interactive controls. Every interactive circular icon across the site (`.ach-badge .ach-orb`, `.ach-pop-icon`, `.recipe-node.is-link .recipe-icon-wrap`, `.ant-hero-avatar`, `.ach-upg-node`) shares the exact same hover response — `transform: translateY(-2px) scale(1.08)` with `--ease-spring` (`cubic-bezier(0.22, 1, 0.36, 1)`) plus a soft semantic outer halo (`0 8px 18px -6px rgba(0,0,0,0.8), 0 0 16px -2px rgba(var(--rgb), ...)`), with `:active` press (`scale(0.96)`), no `outline`, no border-width jump, and no CSS filter repaint. Keep tactile `:active` press (`scale(0.97)`) on primary buttons/tiles and lightweight `pop-reveal` on floating overlays.
    - **Honest affordance on Antique recipes**: Only Antique components (`.recipe-node.is-link`) and precursor upgrade chips (`.ant-builds-chip`) respond to hover and click-to-locate; neither shows hover popovers. Regular recipe items stay completely static with no hover motion, popover, or click interaction.
    - **Smooth centered scrolling & arrival-triggered locate flash**: All scroll-and-locate actions use the shared interruptible `requestAnimationFrame` `easeOutCubic` `smoothScrollTo(top, onDone)` helper (`240ms–480ms`) to vertically center the target within the visible viewport beneath sticky headers. Never animate the target card or badge while scrolling — trigger the single lightweight `1.2s` GPU-composited `opacity`-only golden border/tint flash on `::after` (`.is-flash`) only via `onDone` after scrolling lands.
    - **Back-to-top**: Show a floating bottom-right `#back-to-top` button after scrolling past `360px` on every page.
    - Every rarity tier pill (`.tier-pill`) reveals its localized tier label (`Common / Uncommon / Rare / Legendary / Ancient` in English, and the corresponding localized labels in Chinese) via an inline hover/focus tooltip (`.tier-tip`).
- **Responsive & verification bar**:
    - Maintain zero horizontal overflow across desktop (`1440px`), tablet (`900px–1100px`), and mobile (`390px`) in both Chinese and English, respecting `prefers-reduced-motion: reduce`.
    - Before merging, verify in headless Chromium across desktop and mobile viewports (both languages) that there are zero console errors, zero failed requests, zero broken images, and zero unresolved `%token%` placeholders or raw HTML leaks.
