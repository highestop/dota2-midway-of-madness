# Sync Midway of Madness Unlocks (`sync-midway-unlocks.py`)

[简体中文](./README-CN.md)

A zero-dependency, strictly **read-only** Python 3 script that reads your **Dota 2: Midway of Madness (Dark Carnival)** unlock progress through your already-signed-in local Steam desktop client and exports a clean `midway_ach_v1` JSON file ready to import into the web **Achievement Wall**.

## What It Syncs

- **Highest cleared difficulty** (`difficulty`)
- **8×8 meta-upgrade tree** (`upgrades`, all 64 nodes)
- **Unlocked heroes** (`heroes`, 9 starters + 22 unlockables)
- **Roshan Reward / Difficulty 5 hero clears** (`heroes5`, 31 heroes)
- **Crafted antiques** (`antiques`, 31 wall antiques)
- **Collected souvenirs** (`souvenirs`, 184 souvenirs)

## Requirements & OS Support

- **Python 3.10+ (64-bit)** using the standard library only — no `pip install` needed.
- **Steam desktop client running and signed in** (reuses your local Steam session via Steamworks IPC — no password, QR code, or token storage needed).
- **Dota 2 installed locally** (used only to load Valve's `libsteam_api` library read-only; custom Steam library paths are auto-detected from `libraryfolders.vdf`).
- **Dota 2 closed while syncing** (takes ~2 seconds; avoids competing with an active game's Game Coordinator pipe).

| OS | Steamworks Library | Status |
| --- | --- | --- |
| **macOS** (Apple Silicon & Intel) | `game/bin/osx64/libsteam_api.dylib` (universal `x86_64 + arm64`) | **Verified** |
| **Windows** (64-bit) | `game/bin/win64/steam_api64.dll` (requires 64-bit Python) | **Experimental** (code adapted, awaiting real-machine test) |
| **Linux** (64-bit) | `game/bin/linuxsteamrt64/libsteam_api.so` | **Experimental** (code adapted, awaiting real-machine test) |

## Quick Start

```bash
# Export to ./midway-unlocks.json
python3 tools/sync-midway-unlocks/sync-midway-unlocks.py

# Export AND copy JSON to clipboard for 1-step paste in the web UI
python3 tools/sync-midway-unlocks/sync-midway-unlocks.py --copy

# Print JSON directly to stdout
python3 tools/sync-midway-unlocks/sync-midway-unlocks.py --out -

# Specify a custom Steam library path for libsteam_api if auto-detection misses it
python3 tools/sync-midway-unlocks/sync-midway-unlocks.py --steam-api "/path/to/libsteam_api.dylib"

# Run offline self-test (no Steam needed)
python3 tools/sync-midway-unlocks/sync-midway-unlocks.py --self-test
```

Then open the **Achievement Wall** on the web site, click **Import JSON**, drop/select `midway-unlocks.json` or press `Cmd/Ctrl + V` to paste, and click **Replace & Import**. Note that JSON import always replaces all current Achievement Wall progress.

## Safety & Privacy

- **Strictly read-only**: Sends only two read-only Game Coordinator RPCs (`k_EMsgClientToGCDarkCarnivalGetPlayerStats` and `k_EMsgClientToGCGetEventPoints` for `EVENT_ID_DARK_CARNIVAL = 54`).
- **Zero game modification or memory access**: Never modifies any Dota 2 or Steam file, never injects into or reads memory from `dota2`, and runs only while Dota 2 is closed.
- **No personal identifiers in output**: Exported JSON contains only Achievement Wall progress fields (`schema`, `exportedAt`, `difficulty`, `upgrades`, `heroes`, `heroes5`, `souvenirs`, `antiques`) — no SteamID, AccountID, or local paths.

## Exported JSON Schema (`midway_ach_v1`)

```json
{
  "schema": "midway_ach_v1",
  "exportedAt": "2026-01-01T00:00:00Z",
  "difficulty": 5,
  "upgrades": {
    "power": 4,
    "resources": 2,
    "attack": 0,
    "spells": 0,
    "survival": 0,
    "shop": 8,
    "discounts": 4,
    "fortune": 2
  },
  "heroes": ["bex", "crystal-maiden", "kez"],
  "heroes5": ["bex"],
  "souvenirs": ["item_dark_carnival_relic_eldwurms_heart"],
  "antiques": ["item_dc_fairy_trinket"]
}
```
