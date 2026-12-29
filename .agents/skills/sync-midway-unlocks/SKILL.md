---
name: sync-midway-unlocks
description: "Use when syncing, exporting, or importing Dota 2 Midway of Madness (Dark Carnival) unlock progress from a locally signed-in Steam desktop client into the Midway of Madness web Achievement Wall via JSON."
---

# Sync Midway of Madness Unlocks

## Goal

Read the user's real **Midway of Madness** progress (cleared difficulty, 8×8 upgrades, unlocked heroes, Difficulty 5 hero clears, crafted antiques, and collected souvenirs) from the local Steam client in **read-only** mode, export a privacy-clean `midway_ach_v1` JSON file, and import it into the web **Achievement Wall**.

## When to Use

- The user wants to sync or refresh their Achievement Wall progress from Steam without taking in-game screenshots.
- The user asks how to export Midway of Madness unlock data locally or import JSON into the web site.

## Pre-Flight Checks

1. **Steam desktop client must be running and signed in** on the user's machine.
2. **Dota 2 must be closed** during the ~2-second sync so the script does not compete with an active Game Coordinator pipe. Never force-kill Dota 2; ask the user to close it first.
3. **Strictly read-only**: Never modify any Steam or Dota 2 files, never read or hook `dota2` process memory, and never commit exported JSON snapshots to Git.

## Workflow

### 1. Export Progress JSON via Script

Run the bundled zero-dependency Python 3 script from the repository root:

```bash
# Write clean JSON to a temporary or user-chosen path
python3 tools/midway-steam-sync/sync_midway_unlocks.py --out /tmp/midway-unlocks.json

# Or copy directly to clipboard on macOS / Windows for instant paste in the web UI
python3 tools/midway-steam-sync/sync_midway_unlocks.py --out /tmp/midway-unlocks.json --copy
```

Useful flags:
- `--steam-api <path>`: Pass if Dota 2 is installed in a non-default Steam Library folder.
- `--steam-china`: Pass if the Steam client requires the Steam China flag in `ClientHello`.
- `--self-test`: Verify the codec and schema conversion offline without touching Steam.

Confirm the printed summary (`Difficulty`, `Upgrades`, `Heroes`, `Antiques`, `Souvenirs`) looks sane before proceeding. The exported `midway_ach_v1` JSON intentionally omits SteamID, AccountID, and local paths.

### 2. Import Into the Web Achievement Wall

Guide the user (or automate in their browser when explicitly requested):

1. Open the **Achievement Wall** (`#tab=achievements`) on the live site or local preview.
2. Click **Import JSON** (`导入 JSON`) in the Achievement Wall header.
3. Upload or drop the exported `.json` file, or paste the JSON text directly (`Cmd/Ctrl + V`).
4. Review the preview chips, choose **Merge** (`增量合并`) or **Replace** (`覆盖当前进度`), and click **Apply to Wall** (`确认导入`).

For automated browser verification, `window.MidwayAchievements.importProgressJson(jsonObjOrString, 'replace' | 'merge')` is also available.

### 3. Cleanup & Privacy

- Do not commit any exported unlock JSON file into the repository.
- Remove temporary export files (such as `/tmp/midway-unlocks.json`) once the user confirms import is complete.
