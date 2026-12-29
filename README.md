# Dota 2: Midway of Madness

English | [Chinese](./README-CN.md)

Interactive achievement wall and hero-first visual reference for **Dota 2 Dark Carnival: Midway of Madness** (Patch `7.42a`). Track your cleared difficulty, `8×8` upgrade tree points, and full hero, souvenir, and antique collection with one-click shareable PNG export, or pick any playable hero to inspect full skills with Dark Carnival mode differences, 5-tier Skill Augments, eligible Souvenirs, and craftable Antique recipes — available in both English and Chinese.

**Live site:** 

- https://highestop.github.io/dota2-midway-of-madness/ (GitHub Pages)
- https://dota2-midway-of-madness.pages.dev/ (Cloudflare Pages)
- https://dota2-midway-of-madness.okou.ai/ (Okou Site)

![Dota 2 Midway of Madness Preview](./docs/preview.png)

## Why This Tool

Midway of Madness introduces mode-specific ability reworks, tuned skill numbers, multi-tier Skill Augments, Souvenirs, and custom Antique crafting trees on top of regular Dota 2. This site keeps all hero-relevant details one click away in a fast, zero-flicker static web app tailored to Dota 2's in-game layout.

## User Guide

### 1. Navigation & Language

- **Switch tabs**: Navigate across `Trophies` (default), `Heroes`, `Souvenirs`, `Antiques`, and `Augments` from the single-row top bar. Inactive tabs compact to icon-only pills; only the active tab expands to show its label and count badge.
- **Select any hero or pool**: On `Heroes`, `Souvenirs`, and `Antiques`, pick from all `31` playable heroes in the top portrait roster. `Souvenirs` adds `Shared` (`52`) and `Flex` (`7`) pool tiles at the end of the roster, while `Antiques` adds an `All` (`31`) tile at the end to view every Antique together.
- **Global navbar search & back-to-top**: Search directly from the top bar across Heroes, Skills, Souvenirs, Antiques, and Generic Item Augments — selecting a result jumps to the target tab and centers the matching card. A floating back-to-top button appears in the bottom-right corner after scrolling down on any page.
- **Switch language**: Toggle instantly between English and Chinese localization from the top bar; your choice is saved locally.
- **Source repository**: The GitHub icon at the end of the top bar (or the footer link on narrower screens) opens this repository.
- **Share direct links & browser history**: URL hashes preserve the active tab and hero (for example, `#tab=achievements` or `#hero=timbersaw&tab=heroes`), and browser Back/Forward remembers each tab's exact scroll position.

### 2. Achievement Wall (`Trophies` — Default)

- **Official Dark Carnival poster & live summary**: Features Valve's official Midway of Madness key art and localized Dark Carnival emblem alongside live summary pills for Cleared Difficulty, Upgrade Points, Heroes, Souvenirs, and Antiques.
- **Cleared Difficulty (`1–6+`)**: Interactive crimson pentagon shields mirroring the in-game difficulty panel (`Clown`, `Joker`, `Jester`, `Harlequin`, `Puppet King`, and endless `Insanity 6+` with `− / +` stepper).
- **Upgrade Points (`8×8` Meta-Upgrade Tree)**: All `64` official nodes (`146` max points) across `8` sequential tracks (`Power`, `Resources`, `Attack`, `Spells`, `Survival`, `Shop`, `Discounts`, `Fortune`) with live point totals, per-node effect tooltips, and one-click reset.
- **Fixed-order circular showcase walls & 3-state hero badges**: All `31` Heroes, `184` Souvenirs, and `31` Antiques start dimmed in pre-baked grayscale. Click any Souvenir or Antique badge to light it up (or click again to dim); Hero badges cycle across three states (`Locked → Unlocked → Cleared Diff 5+`, marked with a crimson ring and `5` shield pin) without changing order. All progress persists automatically in `localStorage`.
- **Icon-only hover popovers with in-page locate & detail links**: Hovering a hero opens a compact icon-only popover of its usable Souvenirs and Antiques; hovering a Souvenir or Antique shows all eligible hero icons. Clicking any icon inside the popover scrolls smoothly to that icon right on the Achievement Wall and flashes a highlight ring, while the action button (`View Hero`, `View Souvenir`, or `View Antique`) jumps directly to the corresponding tab and selects/highlights the target.
- **JSON progress import & local Steam read-only sync (`Import JSON`)**: Upload, drag-and-drop, or paste (`Ctrl/Cmd + V`) a `midway_ach_v1` JSON file to sync Cleared Difficulty, `8×8` Upgrades, Heroes, Diff `5+` Heroes, Antiques, and Souvenirs in one step with Merge or Replace confirmation. Pair it with the bundled zero-dependency read-only sync script ([tools/midway-steam-sync/sync_midway_unlocks.py](./tools/midway-steam-sync/sync_midway_unlocks.py)) and agent skill ([.agents/skills/sync-midway-unlocks/SKILL.md](./.agents/skills/sync-midway-unlocks/SKILL.md)) to export your progress directly from a locally signed-in Steam desktop client.
- **Pure client-side screenshot auto-import (`Import Screenshots`)**: Upload, drag-and-drop, or paste (`Ctrl/Cmd + V`) full-screen in-game screenshots across `5` guided slots (Upgrade Tree, Unlocked Heroes, Diff `5+` Heroes, Antiques, and Souvenirs) with built-in example previews. All recognition runs locally in the browser via HTML5 Canvas (automatically reading Cleared Difficulty from the upper-left shield as well) with Merge or Replace confirmation — no images are ever uploaded to a server.
- **Shareable progress links & whole-page PNG export**: Click `Share Link` to copy a compact `#tab=achievements&ach=...` sync URL for restoring or sharing progress across browsers and devices, or click `Share Image` to render the full Achievement Wall onto a high-resolution PNG card for preview, download, or clipboard copy.

### 3. Hero Overview: Skills, Souvenirs & Antiques (`Heroes`)

- **Section 1 — Horizontal HUD skill grid**: All `191` playable hero skills appear in exact Dota 2 HUD order (`Innate → Q → W → E → D / F → R → extra stance/invoked/song skills`) directly in the 3-column card grid.
- **Visual distinction by skill origin**: Skill cards visually distinguish **Innate** (emerald), **Basic** (obsidian), **Ultimate** (warm gold), **Aghanim's Shard-granted** (purple), and **Aghanim's Scepter-granted** (sky blue) abilities at a glance.
- **Spot Dark Carnival mode differences at a glance**:
    - Mode-changed abilities carry warm amber badges (`Mode Rework`, `Mode Changed`, or `Mode Tuned`).
    - Replaced abilities display a top banner naming the regular Dota 2 skill they replace, and heroes with removed skills (such as Oracle and Spirit Breaker) show a top notice banner.
    - Modified mechanics inside skill and Scepter/Shard descriptions are highlighted inline, while changed cooldowns, mana costs, cast ranges, and stat values show strikethrough regular-mode baselines (`Reg ...`) or `New` tags.
- **Vertical card flow with 5-tier hover rarity tooltips**: Each card stacks the skill description, base attributes/vitals, Aghanim's Scepter/Shard upgrades, and all `554` color-coded Skill Augments vertically across all `5` tiers (`Common`, `Uncommon`, `Rare`, `Legendary`, and upgrade-only `Ancient`); hover any tier pill to see its exact rarity.
- **Sections 2 & 3 — Eligible Souvenirs & Antiques icon walls**: Below the hero's skills, all Souvenirs (`Specific`, `Shared`, and `Flex` with semantic rings) and Antiques usable by the selected hero are listed as Achievement-Wall-style circular icons. Hovering (or tapping on mobile) any icon opens a detail popover showing base info and abilities for Souvenirs, or a static non-clickable recipe and full abilities for Antiques, with a bottom button to jump directly to and center its card on the `Souvenirs` or `Antiques` tab.

### 4. Souvenirs (`Souvenirs`)

- Select any of the `31` heroes to browse its Hero-Specific (`125`) Souvenirs, or click the `Shared` (`52`) / `Flex` (`7`) pool tiles at the end of the roster to browse Shared (with eligible hero portraits) and Flex Souvenirs.
- Each card shows structured stats, full passive/active effects, and inline **Souvenir Augments** (`5` tiers including `Ancient`) at the bottom.

### 5. Antiques (`Antiques`)

- **Lists `31` craftable Antiques in a 3-column vertical card grid** (filtered by selected hero or all `31` via the `All` tile, sorted by total gold cost): each card stacks the header and read-only unlock badge, recipe flow, full item effects, eligible hero portraits, socket count (`2–8` sockets), and applicable **Generic Item Augments** (`Common → Ancient`).
- **Antique recipe jump**:
    - Click any Antique component icon inside a recipe (or precursor upgrade chip) to smoothly locate and center its card on the page; regular recipe items remain non-interactive with no hover or popover feedback.

### 6. Generic Augments & Socketing (`Augments`)

- Mode-wide reference tab with official in-game icons covering the full **Augment Compatibility & Socketing Matrix** (how `Items / Antiques`, `Skills`, `Souvenirs`, `Augment Amplifier`, `Event NPC`, and `Eldritch` pools interact), all `8` augment rarity tiers (`Common` through upgrade-only `Ancient`, the client-defined `Divine` and `Immortal`, plus `Eldritch` curse) with drop odds and shop costs, the `4` **Generic Item Augments**, `6` **Socket Tools** (Extractor, Upgrader, Duplicator, Cleanser, plus the NPC-only Tune Augments from Smitty and Fill Augment Slots from Shifty), `20` **Event NPC Augments** (fixed-value, non-upgradable), and `11` **Eldritch Negative Augments** (Diff `3+`, scaling through `Ancient`).

## Data Sources & Version

Game data is cross-verified strictly from public sources:

| Source | Coverage |
| --- | --- |
| [SteamDatabase/GameTracking-Dota2](https://github.com/SteamDatabase/GameTracking-Dota2) | Patch `7.42a` client scripts, Dark Carnival ability/item overrides, and English localization |
| [Official Dota 2 Datafeed](https://www.dota2.com/) | Official Chinese and English hero ability descriptions, base stats, and Scepter/Shard text |
| [Steam Static Image CDN](https://store.steampowered.com/app/570/Dota_2/) | Bundled static hero portraits, skill icons, and item icons |
| [Midway Community Guide](https://dota2-event-guide.momen.vip/) | Community compendium cross-reference |
| [Midway Wiki](https://midwaywiki.com/) | Official client augment/tool icons and rarity mechanics cross-reference |

- **Current game data version**: Patch `7.42a`, client build `7052`, updated `2026-12-23` ([GameTracking commit `e191b76`](https://github.com/SteamDatabase/GameTracking-Dota2/commit/e191b762894441f1742a056d0c7ea36ea74cc3f0)).
- The site header always displays this build tag next to the patch badge, because Valve gameplay updates do not always increment the patch version.

## Feedback & Contributions

- Found a data mismatch, translation typo, or UI bug? Please open a [GitHub Issue](https://github.com/highestop/dota2-midway-of-madness/issues) with the hero/item name and public reference details (please share only public game info or sample screenshots).
- Pull requests are maintained by repository collaborators.

## License & Disclaimer

- Repository code and documentation are licensed under the [MIT License](./LICENSE).
- Unofficial non-commercial fan reference tool, not affiliated with or endorsed by Valve Corporation. Dota 2 and all related imagery, icons, and names are copyright Valve Corporation.
