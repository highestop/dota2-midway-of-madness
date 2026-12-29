<div align="center">

<img src="./docs/logo.svg" width="72" alt="">

# Dota 2: Midway of Madness

**Track your achievements and look up every hero, Souvenir, Antique, and Augment in Dota 2 Dark Carnival.**

[**Open the site**](https://highestop.github.io/dota2-midway-of-madness/) · [Mirror](https://dota2-midway-of-madness.pages.dev/) · [Report an issue](https://github.com/highestop/dota2-midway-of-madness/issues) · [简体中文](./README-CN.md)

Free · No sign-up · Runs in your browser · English and Chinese

<img src="./docs/en/overview.webp" alt="Achievement Wall with collection progress, cleared difficulty, and upgrade points">

</div>

## What You Can Do

| Tab | Use it to |
| --- | --- |
| 🏆 [Trophies](https://highestop.github.io/dota2-midway-of-madness/#tab=achievements) | Record your progress, import it from screenshots, and share it |
| 👤 [Heroes](https://highestop.github.io/dota2-midway-of-madness/#tab=heroes) | See all skills of `31` heroes, what the mode changed, and which items they can use |
| 🎟️ [Souvenirs](https://highestop.github.io/dota2-midway-of-madness/#tab=souvenirs) | Browse `184` Souvenirs by hero |
| 🏺 [Antiques](https://highestop.github.io/dota2-midway-of-madness/#tab=antiques) | Check the recipe, cost, and effects of `31` Antiques |
| 💠 [Augments](https://highestop.github.io/dota2-midway-of-madness/#tab=generic) | Learn how augments, rarity tiers, and sockets work |

## Track Your Progress

### Light up your collection

Click a badge to light it up, and click again to undo. Heroes have one extra state for the Roshan Reward. Hover over any badge to see what goes with it.

<img src="./docs/en/collection.webp" alt="Heroes Wall and Souvenirs Wall, with a popover listing the items a hero can use">

### Import and share

<table>
<tr>
<th width="50%">📥 Import Screenshots</th>
<th width="50%">📤 Share Image</th>
</tr>
<tr>
<td valign="top"><img src="./docs/en/import.webp" alt="Import dialog showing progress detected from sample screenshots"></td>
<td valign="top"><img src="./docs/en/share.webp" alt="Share dialog with a generated Achievement Wall image"></td>
</tr>
<tr>
<td valign="top">Drop or paste your in-game screenshots, check the detected progress, then click <b>Apply to Wall</b>. Add more later with <b>Merge</b>.</td>
<td valign="top">Turn the whole wall into one PNG to download or copy.</td>
</tr>
</table>

> [!NOTE]
> Progress is saved only in your browser, and neither screenshots nor JSON files are uploaded. You can also import a `midway_ach_v1` JSON file via **Import JSON** using the bundled read-only local Steam sync script ([tools/midway-steam-sync/sync_midway_unlocks.py](./tools/midway-steam-sync/sync_midway_unlocks.py)) and companion agent skill ([.agents/skills/sync-midway-unlocks/SKILL.md](./.agents/skills/sync-midway-unlocks/SKILL.md)).

## Look Things Up

### Heroes

Pick a hero to see every skill in in-game order. Amber labels mark what Midway of Madness changed, with the regular values crossed out. Colored pills show each Skill Augment by rarity.

<img src="./docs/en/heroes.webp" alt="Legion Commander's skills with mode changes and Skill Augments">

Scroll down for every Souvenir and Antique the hero can use. Hover over an icon for its details.

<img src="./docs/en/hero-items.webp" alt="Souvenirs and Antiques available to Legion Commander, with an Antique's recipe in a popover">

### Souvenirs and Antiques

<table>
<tr>
<th width="50%">🎟️ Souvenirs</th>
<th width="50%">🏺 Antiques</th>
</tr>
<tr>
<td valign="top"><img src="./docs/en/souvenirs.webp" alt="Legion Commander's Souvenirs with effects and augments"></td>
<td valign="top"><img src="./docs/en/antiques.webp" alt="Antique cards with recipes, total cost, and effects"></td>
</tr>
<tr>
<td valign="top">Effects and augments for each hero's own Souvenirs. <b>Shared</b> and <b>Flex</b> at the end of the hero list cover the rest.</td>
<td valign="top">Recipe, total cost, effects, sockets, and eligible heroes. Choose <b>All</b> to see every Antique.</td>
</tr>
</table>

### Augments

One page for which augments work together, where each rarity comes from, what the socket tools do, and what event NPCs and Eldritch curses add.

<img src="./docs/en/augments.webp" alt="Augment compatibility table and rarity tiers">

### Search

Type part of a name to jump straight to any hero, skill, Souvenir, Antique, or item augment.

<img src="./docs/en/search.webp" width="600" alt="Search results for blade, showing matching Souvenirs and skills">

## Data and Version

**Current data**: Patch `7.42a`, client build `7052`, updated `2026-12-23` ([GameTracking commit `e191b76`](https://github.com/SteamDatabase/GameTracking-Dota2/commit/e191b762894441f1742a056d0c7ea36ea74cc3f0)). The site header shows the same build number, because Valve does not always change the patch number when it updates the mode.

| Source | Used for |
| --- | --- |
| [SteamDatabase/GameTracking-Dota2](https://github.com/SteamDatabase/GameTracking-Dota2) | Game scripts, mode changes, and English text |
| [Official Dota 2 Datafeed](https://www.dota2.com/) | Hero skills, base stats, and Scepter and Shard text in both languages |
| [Steam Static Image CDN](https://store.steampowered.com/app/570/Dota_2/) | Hero, skill, and item images |
| [Midway Community Guide](https://dota2-event-guide.momen.vip/) | Cross-checking the Chinese text |
| [Midway Wiki](https://midwaywiki.com/) | Cross-checking augments, tools, and rarity rules |

## Feedback

Found wrong data, a typo, or a bug? [Open an issue](https://github.com/highestop/dota2-midway-of-madness/issues) with the hero or item name. Please share only public game information or sample screenshots. Pull requests are limited to repository collaborators.

## License and Disclaimer

Code and documentation are available under the [MIT License](./LICENSE).

This is an unofficial, non-commercial fan project, not affiliated with or endorsed by Valve Corporation. Dota 2 and all related images, icons, and names are copyright Valve Corporation.
