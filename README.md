# Dota 2: Midway of Madness

Interactive achievement wall and hero-first visual reference for **Dota 2 Dark Carnival: Midway of Madness** (Patch `7.42a`). Track your cleared difficulty, 8×8 upgrade tree points, and full hero/souvenir/antique collection with one-click shareable PNG export, or pick any playable hero to inspect full skills with Dark Carnival mode differences, 4-tier Skill Augments, eligible Souvenirs, and craftable Antique recipes — in both English and Chinese (`中文 / EN`).

**Live site:** https://highestop.github.io/dota2-midway-of-madness/

![Dota 2 Midway of Madness Preview](./docs/preview.png)

## Why This Tool

Midway of Madness introduces mode-specific ability reworks, tuned skill numbers, 4-tier Skill Augments, Souvenirs, and custom Antique crafting trees on top of regular Dota 2. This site keeps all hero-relevant details one click away in a fast, zero-flicker static web app tailored to Dota 2's in-game layout.

## User Guide

### 1. Navigation & Language

- **Switch tabs**: Navigate across `Trophies` (`成就墙`, default), `Skills` (`技能`), `Souvenirs`, `Antiques`, and `Augments` (`通用强化`) from the single-row top bar. Hero badge counts update per hero on hero-scoped tabs.
- **Select any hero or pool**: On `Skills` and `Souvenirs`, pick from all `31` playable heroes in the top portrait roster; on `Souvenirs`, two extra tiles (`Shared` and `Flex`) sit in the final slots to browse Shared (`52`) and Flex (`7`) Souvenirs cleanly while hero selections show Hero-Specific Souvenirs only. `Antiques` lists all `31` Antiques directly without hero filtering.
- **Switch language (`中文 / EN`)**: Toggle instantly between official Chinese and English localization; your choice is saved locally.
- **Share direct links & browser history**: URL hashes preserve the active tab and hero (for example, `#tab=achievements` or `#hero=timbersaw&tab=skills`), and browser Back/Forward remembers each tab's exact scroll position.

### 2. Achievement Wall (`Trophies` / `成就墙` — Default)

- **Official Dark Carnival poster & live summary**: Features Valve's official Midway of Madness key art and localized `Dark Carnival` / `暗黑狂欢` emblem alongside live summary pills for Cleared Difficulty, Upgrade Points, Heroes, Souvenirs, and Antiques.
- **Cleared Difficulty (`1–6+`)**: Interactive crimson pentagon shields mirroring the in-game difficulty panel (`Clown`, `Joker`, `Jester`, `Harlequin`, `Puppet King`, and endless `Insanity 6+` with `− / +` stepper).
- **Upgrade Points (`8×8` Meta-Upgrade Tree)**: All `64` official nodes (`146` max points) across `8` sequential tracks (`Power`, `Resources`, `Attack`, `Spells`, `Survival`, `Shop`, `Discounts`, `Fortune`) with live point totals, per-node effect tooltips, and one-click reset.
- **Fixed-order circular showcase walls & 3-state hero badges**: All `31` Heroes, `184` Souvenirs, and `31` Antiques start dimmed in pre-baked grayscale. Click any Souvenir or Antique badge to light it up (or click again to dim); Hero badges cycle across three states (`Locked → Unlocked → Cleared Diff 5+`, marked with a crimson ring and `5` shield pin) without changing order. All progress persists automatically in `localStorage`.
- **Icon-only hover popovers with in-page locate & detail links**: Hovering a hero opens a compact icon-only popover of its usable Souvenirs and Antiques; hovering a Souvenir or Antique shows all eligible hero icons. Clicking any icon inside the popover scrolls smoothly to that icon right on the Achievement Wall and flashes a highlight ring, while the top-right action button (`View Hero Skills`, `View Souvenir`, or `View Antique`) jumps directly to the corresponding tab and selects/highlights the target.
- **Pure client-side screenshot auto-import (`Import Screenshots` / `截图导入`)**: Upload, drag-and-drop, or paste (`Ctrl/Cmd + V`) full-screen in-game screenshots across 5 guided slots (Upgrade Tree, Unlocked Heroes, Diff 5+ Heroes, Antiques, and Souvenirs) with built-in example previews. All recognition runs locally in the browser via HTML5 Canvas (automatically reading Cleared Difficulty from the upper-left shield as well) with Merge or Replace confirmation — no images are ever uploaded to a server.
- **Shareable progress links & whole-page PNG export**: Click `Share Link` (`生成分享链接`) to copy a compact 55-character `#tab=achievements&ach=...` sync URL for restoring or sharing progress across browsers and devices, or click `Share Image` (`生成分享图`) to render the full Achievement Wall onto a high-resolution PNG card for preview, download, or clipboard copy.

### 3. Skills & Skill Augments (`Skills` / `技能`)

- **Horizontal HUD skill grid**: All `191` playable hero skills appear in exact Dota 2 HUD order (`Innate → Q → W → E → D / F → R → extra stance/invoked/song skills`) directly in the 3-column card grid.
- **Visual distinction by skill origin**: Skill cards visually distinguish **Innate** (emerald), **Basic** (obsidian), **Ultimate** (warm gold), **Aghanim's Shard-granted** (purple), and **Aghanim's Scepter-granted** (sky blue) abilities at a glance.
- **Spot Dark Carnival mode differences at a glance**:
    - Mode-changed abilities carry warm amber badges (`Mode Rework`, `Mode Changed`, or `Mode Tuned`).
    - Replaced abilities display a top banner naming the regular Dota 2 skill they replace, and heroes with removed skills (such as Oracle and Spirit Breaker) show a top notice banner.
    - Modified mechanics inside skill and Scepter/Shard descriptions are highlighted inline, while changed cooldowns, mana costs, cast ranges, and stat values show strikethrough regular-mode baselines (`Reg ...`) or `New` tags.
- **Vertical card flow with 5-tier hover rarity tooltips**: Each card stacks the skill description, base attributes/vitals, Aghanim's Scepter/Shard upgrades, and all `555` color-coded Skill Augments vertically across all 5 tiers (`Common`, `Uncommon`, `Rare`, `Legendary`, and upgrade-only `Ancient`); hover any tier pill to see its exact rarity.

### 4. Souvenirs (`Souvenirs`)

- Select any of the `31` heroes to browse its Hero-Specific (`125`) Souvenirs, or click the `Shared` (`52`) / `Flex` (`7`) pool tiles at the end of the roster to browse Shared (with eligible hero portraits) and Flex Souvenirs.
- Each card shows structured stats, full passive/active effects, and inline **Souvenir Augments** (5 tiers including `Ancient`) at the bottom.

### 5. Antiques (`Antiques`)

- Lists all `31` craftable Antiques directly (sorted by total gold cost) with no hero filter: the left column stacks header, recipe flow, and full item effects, while the right column displays the eligible hero portrait list above each Antique's exact socket count (`2–8` sockets) and all applicable **Generic Item Augments** (`Common → Ancient`).
- **Interactive crafting tree popovers**:
    - Hover any non-scroll item to inspect its attributes, sub-recipe, and `Also builds into` upgrades.
    - Click regular items inside a card or popover to pin the popover and step deeper through multi-level crafting trees.
    - Click an Antique belonging to the current hero to jump directly to its card; click an off-hero Antique under `Also builds into` to view all eligible heroes and jump straight to that hero's Antique card.

### 6. Generic Augments & Socketing (`Augments` / `通用强化`)

- Mode-wide reference tab with official in-game icons covering the full **Augment Compatibility & Socketing Matrix** (how `Items / Antiques`, `Skills`, `Souvenirs`, `Augment Amplifier`, `Event NPC`, and `Eldritch` pools interact), all **6 augment rarity gears** (`Common` through upgrade-only `Ancient` + `Eldritch` curse) with drop odds and shop costs, the **4 Generic Item Augments**, **4 Socket Tools** (Extractor, Upgrader, Duplicator, Cleanser), **20 Event NPC Augments** (fixed-value, non-upgradable), and **11 Eldritch Negative Augments** (Diff 3+, scaling through `Ancient`).

## Data Sources & Version

Game data is cross-verified strictly from public sources:

| Source | Coverage |
| --- | --- |
| [SteamDatabase/GameTracking-Dota2](https://github.com/SteamDatabase/GameTracking-Dota2) | Patch `7.42a` client scripts, Dark Carnival ability/item overrides, and English localization |
| [Official Dota 2 Datafeed](https://www.dota2.com/) | Official Chinese and English hero ability descriptions, base stats, and Scepter/Shard text |
| [Steam Static Image CDN](https://store.steampowered.com/app/570/Dota_2/) | Bundled static hero portraits, skill icons, and item icons |
| [Midway Community Guide](https://dota2-event-guide.momen.vip/) | Community compendium cross-reference |
| [Midway Wiki](https://midwaywiki.com/) | Official client augment/tool icons and rarity mechanics cross-reference |

- **Current game data version**: Patch `7.42a`, client build `7041`, updated `2026-12-18` ([GameTracking commit `6b7e8b1`](https://github.com/SteamDatabase/GameTracking-Dota2/commit/6b7e8b19cf7bc6bec917a9c9b6a3adef253d7edc)).
- The site header always displays this build tag next to the patch badge, because Valve gameplay updates do not always increment the patch version.

## Local Preview

No build step or dependencies are required — serve the repository root with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.

## Feedback & Contributions

- Found a data mismatch, translation typo, or UI bug? Please open a [GitHub Issue](https://github.com/highestop/dota2-midway-of-madness/issues) with the hero/item name and public reference details (please share only public game info or sample screenshots).
- Pull requests are maintained by repository collaborators.

## License & Disclaimer

- Repository code and documentation are licensed under the [MIT License](./LICENSE).
- Unofficial non-commercial fan reference tool, not affiliated with or endorsed by Valve Corporation. Dota 2 and all related imagery, icons, and names are copyright Valve Corporation.
