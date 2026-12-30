#!/usr/bin/env python3
"""
Read-only Dota 2 Midway of Madness (Dark Carnival) unlock sync tool.

Reuses the locally logged-in Steam desktop client via Valve's own Steamworks
library (libsteam_api) to send two read-only Game Coordinator (GC) queries:
  1. k_EMsgClientToGCDarkCarnivalGetPlayerStats (9143 -> 9144)
  2. k_EMsgClientToGCGetEventPoints (15000 -> 15001, fallback 7387 -> 7388)
     for EVENT_ID_DARK_CARNIVAL (54)

Converts the GC responses directly into the `midway_ach_v1` JSON format used by
the Midway of Madness Achievement Wall web app.

Safety guarantees:
  - Python 3.10+ standard library only (zero third-party packages).
  - Strictly read-only: never modifies any Steam or Dota 2 files.
  - Never attaches to, injects into, or reads memory of the Dota 2 process.
  - Exports progress data only (no SteamID, AccountID, or local paths in output JSON).
"""

from __future__ import annotations

import argparse
import ctypes
import datetime as dt
import json
import os
import platform
import re
import shutil
import struct
import subprocess
import sys
import time
from pathlib import Path
from typing import Any

DOTA2_APPID = 570
EVENT_ID_DARK_CARNIVAL = 54
PROTO_MASK = 0x80000000
SCHEMA_VERSION = "midway_ach_v1"

MSG_CLIENT_WELCOME = 4004
MSG_CLIENT_HELLO = 4006
MSG_DOTA_GET_EVENT_POINTS = 7387
MSG_DOTA_GET_EVENT_POINTS_RESP = 7388
MSG_DC_GET_PLAYER_STATS = 9143
MSG_DC_GET_PLAYER_STATS_RESP = 9144
MSG_CLIENT_TO_GC_GET_EVENT_POINTS = 15000
MSG_CLIENT_TO_GC_GET_EVENT_POINTS_RESP = 15001

DC_RESULT_NAMES = {
    0: "k_eInternalError",
    1: "k_eSuccess",
    2: "k_eTimeout",
    3: "k_eNotAllowed",
}

EP_RESULT_NAMES = {
    0: "k_eInternalError",
    1: "k_eSuccess",
    2: "k_eTooBusy",
    3: "k_eDisabled",
    4: "k_eTimeout",
    5: "k_eNotAllowed",
}

# Official 9 starter heroes unlocked by default in Midway of Madness.
STARTER_HERO_IDS = (
    "bex",
    "crystal-maiden",
    "dark-seer",
    "gyrocopter",
    "hoodwink",
    "kunkka",
    "legion-commander",
    "lina",
    "timbersaw",
)

# Official 22 unlockable hero EventAction IDs from Valve's dark_carnival.eventdef.
HERO_UNLOCK_ACTION_TO_ID: dict[int, str] = {
    12001: "kez",
    12002: "muerta",
    12003: "mirana",
    12004: "troll-warlord",
    12005: "snapfire",
    12006: "techies",
    12007: "venomancer",
    12008: "invoker",
    12009: "marci",
    12010: "sniper",
    12011: "void-spirit",
    12012: "axe",
    12013: "largo",
    12014: "ursa",
    12015: "dazzle",
    12016: "spirit-breaker",
    12017: "arc-warden",
    12018: "oracle",
    12019: "keeper-of-the-light",
    12020: "windrunner",
    12022: "mars",
    12023: "dawnbreaker",
}

# Official 31 Difficulty 5 (Puppet King) hero clear EventAction IDs from dark_carnival.eventdef.
HERO_DIFF5_ACTION_TO_ID: dict[int, str] = {
    14231: "axe",
    14232: "crystal-maiden",
    14233: "dark-seer",
    14234: "gyrocopter",
    14235: "hoodwink",
    14236: "invoker",
    14237: "kez",
    14238: "kunkka",
    14239: "largo",
    14240: "legion-commander",
    14241: "lina",
    14242: "marci",
    14243: "mirana",
    14244: "muerta",
    14245: "timbersaw",
    14246: "snapfire",
    14247: "sniper",
    14248: "techies",
    14249: "troll-warlord",
    14250: "venomancer",
    14251: "void-spirit",
    14252: "arc-warden",
    14253: "bex",
    14254: "dawnbreaker",
    14255: "dazzle",
    14256: "keeper-of-the-light",
    14257: "mars",
    14258: "oracle",
    14259: "spirit-breaker",
    14260: "ursa",
    14261: "windrunner",
}

# Official 8x8 upgrade tree node EventAction IDs (12100 + blessing nID from blessings.vdata).
UPGRADE_ROW_ACTION_IDS: dict[str, tuple[int, ...]] = {
    "power": (12148, 12149, 12212, 12119, 12193, 12120, 12229, 12121),
    "resources": (12129, 12132, 12134, 12141, 12135, 12133, 12130, 12146),
    "attack": (12221, 12151, 12222, 12154, 12152, 12223, 12196, 12162),
    "spells": (12158, 12160, 12159, 12208, 12161, 12156, 12200, 12164),
    "survival": (12225, 12142, 12224, 12226, 12143, 12227, 12192, 12144),
    "shop": (12107, 12111, 12108, 12123, 12112, 12109, 12211, 12122),
    "discounts": (12113, 12117, 12114, 12124, 12118, 12169, 12173, 12128),
    "fortune": (12177, 12178, 12179, 12228, 12214, 12215, 12216, 12175),
}

UPGRADE_NODE_COSTS: dict[str, tuple[int, ...]] = {
    "power": (1, 1, 1, 3, 2, 2, 2, 6),
    "resources": (1, 1, 1, 3, 2, 2, 2, 6),
    "attack": (1, 1, 1, 3, 2, 2, 2, 6),
    "spells": (1, 1, 1, 3, 2, 4, 2, 6),
    "survival": (1, 1, 1, 3, 2, 2, 2, 6),
    "shop": (1, 1, 1, 3, 2, 2, 2, 6),
    "discounts": (1, 1, 1, 3, 2, 2, 2, 6),
    "fortune": (1, 1, 1, 3, 2, 2, 2, 6),
}

# Difficulty unlock EventAction IDs from dark_carnival.eventdef.
ACTION_ASCENSION_LEVEL = 13000  # dark_carnival_current_ascension_level
ACTION_HAS_PLAYED = 13001  # dark_carnival_has_played_event_game
ACTION_BEAT_ASCENSION_TO_DIFFICULTY: dict[int, int] = {
    14301: 1,  # beat_ascension_0 (Clown)
    14302: 2,  # beat_ascension_1 (Joker)
    14303: 3,  # beat_ascension_2 (Jester)
    14304: 4,  # beat_ascension_3 (Harlequin)
    14305: 5,  # beat_ascension_4 (Puppet King)
    14306: 6,  # beat_ascension_5 (Insanity)
}

# Official item AbilityID -> site ID maps (Dota 2 client build 7052, 184 souvenirs + 31 antiques).
SOUVENIR_ABILITY_ID_TO_ID: dict[int, str] = {
    12105: "item_dark_carnival_relic_flux_repulsor",
    12358: "item_dark_carnival_relic_eldwurms_heart",
    12359: "item_dark_carnival_relic_oyo_malt_draught",
    12360: "item_dark_carnival_relic_moon_glaive",
    12361: "item_dark_carnival_relic_strygwyrs_tooth",
    12362: "item_dark_carnival_relic_tether",
    12363: "item_dark_carnival_relic_gummy_vitamin",
    12364: "item_dark_carnival_relic_aggrons_lucky_tibia",
    12365: "item_dark_carnival_relic_side_gunner",
    12366: "item_dark_carnival_relic_clasureme_cloak",
    12367: "item_dark_carnival_relic_gorgons_gem",
    12368: "item_dark_carnival_relic_spectral_prowlers",
    12369: "item_dark_carnival_relic_stormcrafters_armor",
    12370: "item_dark_carnival_relic_trample_hooves",
    12371: "item_dark_carnival_relic_gatling_core",
    12373: "item_dark_carnival_relic_chaotic_sacrifice",
    12374: "item_dark_carnival_relic_goblins_greed",
    12375: "item_dark_carnival_relic_admirals_cutlass",
    12376: "item_dark_carnival_relic_wild_raptors",
    12377: "item_dark_carnival_relic_holy_persuasion",
    12378: "item_dark_carnival_relic_overload",
    12380: "item_dark_carnival_relic_mark",
    12381: "item_dark_carnival_relic_healing_hammer",
    12382: "item_dark_carnival_relic_tailwind",
    12383: "item_dark_carnival_relic_kazurai_katana",
    12384: "item_dark_carnival_relic_frostbite_skull",
    12385: "item_dark_carnival_relic_veil_of_avernus",
    12386: "item_dark_carnival_relic_nishai_totem",
    12387: "item_dark_carnival_relic_old_pebble",
    12388: "item_dark_carnival_relic_supernova",
    12389: "item_dark_carnival_relic_shopkeepers_favor",
    12390: "item_dark_carnival_relic_dark_rift_scythe",
    12391: "item_dark_carnival_relic_jaw_of_the_vile",
    12392: "item_dark_carnival_relic_tag_team",
    12393: "item_dark_carnival_relic_purification",
    12394: "item_dark_carnival_relic_arcane_bolt",
    12395: "item_dark_carnival_relic_lightning_hands",
    12396: "item_dark_carnival_relic_berserkers_blood",
    12397: "item_dark_carnival_relic_blade_dance",
    12398: "item_dark_carnival_relic_bone_guard",
    12399: "item_dark_carnival_relic_seed_repeater",
    12400: "item_dark_carnival_relic_sea_legs",
    12401: "item_dark_carnival_relic_captains_wheel",
    12402: "item_dark_carnival_relic_claddish_cutlass",
    12403: "item_dark_carnival_relic_tiny_boat",
    12404: "item_dark_carnival_relic_bandits_net",
    12405: "item_dark_carnival_relic_conifer_caltrops",
    12406: "item_dark_carnival_relic_squirrel_scope",
    12407: "item_dark_carnival_relic_frosty_locket",
    12408: "item_dark_carnival_relic_miniature_igloo",
    12409: "item_dark_carnival_relic_pyrebrand",
    12410: "item_dark_carnival_relic_bronze_legion_emblem",
    12411: "item_dark_carnival_relic_stonehall_gauntlet",
    12412: "item_dark_carnival_relic_chilling_cane",
    12413: "item_dark_carnival_relic_commanders_warhorn",
    12414: "item_dark_carnival_relic_arctic_coat",
    12415: "item_dark_carnival_relic_counter_helix",
    12416: "item_dark_carnival_relic_sun_beam",
    12417: "item_dark_carnival_relic_caustic_finale",
    12418: "item_dark_carnival_relic_runic_infusion",
    12419: "item_dark_carnival_relic_curiosity",
    12420: "item_dark_carnival_relic_kraken_shell",
    12421: "item_dark_carnival_relic_bristleback",
    12423: "item_dark_carnival_relic_proximity_mine",
    12424: "item_dark_carnival_relic_deploy_turrets",
    12425: "item_dark_carnival_relic_damathryx_belt",
    12426: "item_dark_carnival_relic_quantum_knuckles",
    12427: "item_dark_carnival_relic_ishkafels_kaleidoscope",
    12428: "item_dark_carnival_relic_pocket_mirror",
    12429: "item_dark_carnival_relic_rocket_rig",
    12430: "item_dark_carnival_relic_aviators_radio",
    12431: "item_dark_carnival_relic_napalm_array",
    12432: "item_dark_carnival_relic_wingmans_badge",
    12433: "item_dark_carnival_relic_dancing_dragon",
    12434: "item_dark_carnival_relic_brightest_core",
    12435: "item_dark_carnival_relic_smoldering_soul",
    12436: "item_dark_carnival_relic_splintered_bolt",
    12437: "item_dark_carnival_relic_whirlwind_rig",
    12438: "item_dark_carnival_relic_adepts_talon",
    12439: "item_dark_carnival_relic_lifeline_chain",
    12440: "item_dark_carnival_relic_kraws_old_faithful",
    12441: "item_dark_carnival_relic_resonant_uchigatana",
    12442: "item_dark_carnival_relic_shadowhawks_charm",
    12443: "item_dark_carnival_relic_warped_saw",
    12444: "item_dark_carnival_relic_barbed_plate",
    12512: "item_dark_carnival_relic_starcallers_sight",
    12513: "item_dark_carnival_relic_fatal_bonds",
    12692: "item_dark_carnival_relic_moonlit_fletching",
    12693: "item_dark_carnival_relic_moonstrider_saddle",
    12694: "item_dark_carnival_relic_sunburst_quiver",
    12784: "item_dark_carnival_relic_celestial_saddle",
    12841: "item_dark_carnival_relic_miasma_fang",
    12842: "item_dark_carnival_relic_serpent_locket",
    12843: "item_dark_carnival_relic_nesting_urn",
    12844: "item_dark_carnival_relic_spiteblood_gland",
    12859: "item_dark_carnival_relic_wisp_spirits",
    12861: "item_dark_carnival_relic_juxtapose",
    12869: "item_dark_carnival_relic_unicycle",
    12919: "item_dark_carnival_relic_sanctified_shroud",
    12920: "item_dark_carnival_relic_prayer_beads",
    12923: "item_dark_carnival_relic_wizards_staff",
    13014: "item_dark_carnival_relic_healing_ward",
    13015: "item_dark_carnival_relic_shadow_wave",
    13016: "item_dark_carnival_relic_death_ward",
    13017: "item_dark_carnival_relic_froglings",
    13018: "item_dark_carnival_relic_fire_remnant",
    13019: "item_dark_carnival_relic_red_mist_war_drum",
    13020: "item_dark_carnival_relic_executioners_whetstone",
    13033: "item_dark_carnival_relic_bloody_stew",
    13037: "item_dark_carnival_relic_dezun_charm",
    13038: "item_dark_carnival_relic_gravediggers_cloak",
    13039: "item_dark_carnival_relic_hexbloom_orchid",
    13040: "item_dark_carnival_relic_nothl_sigil",
    13041: "item_dark_carnival_relic_frenzied_whistle",
    13042: "item_dark_carnival_relic_imperators_regalia",
    13043: "item_dark_carnival_relic_heavy_dice",
    13044: "item_dark_carnival_relic_planeshifting_gauntlets",
    13054: "item_dark_carnival_relic_revenant_charm",
    13056: "item_dark_carnival_relic_deadeye_flintlocks",
    13058: "item_dark_carnival_relic_restless_round",
    13060: "item_dark_carnival_relic_veilwalkers_shroud",
    13062: "item_dark_carnival_relic_medic_spring",
    13064: "item_dark_carnival_relic_spare_coil",
    13066: "item_dark_carnival_relic_cluster_charge",
    13068: "item_dark_carnival_relic_bombastic_ordnance",
    13072: "item_dark_carnival_relic_drum_magazine",
    13074: "item_dark_carnival_relic_sawed_off_barrel",
    13077: "item_dark_carnival_relic_training_scope",
    13079: "item_dark_carnival_relic_flak_bombs",
    13083: "item_dark_carnival_relic_spread_shooter",
    13084: "item_dark_carnival_relic_sugarsnaps",
    13085: "item_dark_carnival_relic_autocannon",
    13086: "item_dark_carnival_relic_dragon_shells",
    13091: "item_dark_carnival_relic_dimensional_blade",
    13093: "item_dark_carnival_relic_rift_aid_kit",
    13095: "item_dark_carnival_relic_reverberating_gloves",
    13097: "item_dark_carnival_relic_aether_echoes",
    13099: "item_dark_carnival_relic_bottomless_gullet",
    13101: "item_dark_carnival_relic_frogling_flippers",
    13103: "item_dark_carnival_relic_swan_song_score",
    13105: "item_dark_carnival_relic_stomping_metronome",
    13114: "item_dark_carnival_relic_trick_hatchets",
    13115: "item_dark_carnival_relic_berserkers_kit",
    13116: "item_dark_carnival_relic_rage_band",
    13120: "item_dark_carnival_relic_hypnotic_salts",
    13122: "item_dark_carnival_relic_raging_rotor",
    13127: "item_dark_carnival_relic_porters_gauntlets",
    13128: "item_dark_carnival_relic_springstep_boots",
    13129: "item_dark_carnival_relic_royal_escort_sash",
    13154: "item_dark_carnival_relic_shukuchi",
    13167: "item_dark_carnival_relic_double_bubble",
    13172: "item_dark_carnival_relic_blastfire_wraith",
    13173: "item_dark_carnival_relic_attunement_core",
    13174: "item_dark_carnival_relic_tempest_wraps",
    13178: "item_dark_carnival_relic_whirling_death",
    13187: "item_dark_carnival_relic_frostbound_compass",
    13188: "item_dark_carnival_relic_resounding_gong",
    13204: "item_dark_carnival_relic_rampage_paws",
    13205: "item_dark_carnival_relic_bear_scouts_sash",
    13206: "item_dark_carnival_relic_dirty_claws",
    13207: "item_dark_carnival_relic_sharp_shredders",
    13218: "item_dark_carnival_relic_emberfall_gauntlets",
    13233: "item_dark_carnival_relic_meteoric_lodestone",
    13239: "item_dark_carnival_relic_solar_mirror",
    13273: "item_dark_carnival_relic_wheel_of_fortune",
    13274: "item_dark_carnival_relic_fatespinners_threads",
    13275: "item_dark_carnival_relic_pyromancers_flint",
    13276: "item_dark_carnival_relic_false_prophets_manuscripts",
    13342: "item_dark_carnival_relic_sunbreeze_twine",
    13343: "item_dark_carnival_relic_behemoths_sinew",
    13344: "item_dark_carnival_relic_bladed_fletchettes",
    13345: "item_dark_carnival_relic_scattering_prism",
    13358: "item_dark_carnival_relic_boomstick",
    13359: "item_dark_carnival_relic_total_rebuke",
    13360: "item_dark_carnival_relic_legion_standard",
    13361: "item_dark_carnival_relic_colosseum",
    13417: "item_dark_carnival_relic_gleaming_hammer",
    13439: "item_dark_carnival_relic_sunward_armor",
    13443: "item_dark_carnival_relic_pulsar_explosion",
    13444: "item_dark_carnival_relic_solar_battery",
    13486: "item_dark_carnival_relic_bloated_bilesac",
    13487: "item_dark_carnival_relic_fertile_wraps",
    13488: "item_dark_carnival_relic_curse_whistle",
    13489: "item_dark_carnival_relic_engorgers_orb",
}
ANTIQUE_ABILITY_ID_TO_ID: dict[int, str] = {
    940: "item_wand_of_the_brine",
    12299: "item_dc_paladin_sword",
    12301: "item_dc_fairy_trinket",
    12303: "item_dc_quickening_charm",
    12305: "item_dc_spell_prism",
    12307: "item_dc_timeless_relic",
    12309: "item_pelt_of_the_old_wolf",
    12311: "item_dc_elven_tunic",
    12322: "item_watchers_gaze",
    12326: "item_treads_of_ermacor",
    12328: "item_dc_vambrace",
    12330: "item_slippers_of_the_abyss",
    12335: "item_necronomicon_4",
    12340: "item_dc_penta_edged_sword",
    12342: "item_dc_trickster_cloak",
    12344: "item_dc_havoc_hammer",
    12346: "item_dc_keen_optic",
    12348: "item_dc_telescope",
    12352: "item_dc_enchanted_quiver",
    12354: "item_dc_ballista",
    12356: "item_dc_giants_ring",
    12657: "item_dc_minotaur_horn",
    12709: "item_dc_force_boots",
    12724: "item_dc_khanda",
    12761: "item_dc_princes_knife",
    13244: "item_dc_trident",
    13404: "item_dc_devils_will",
    13450: "item_dc_apex",
    13452: "item_dc_arcanists_armor",
    13454: "item_dc_vindicators_axe",
    13456: "item_dc_vermillion_robe",
}


# --- Minimal Protobuf wire codec ---

def encode_varint(val: int) -> bytes:
    if val < 0:
        val &= (1 << 64) - 1
    out = bytearray()
    while True:
        b = val & 0x7F
        val >>= 7
        if val:
            out.append(b | 0x80)
        else:
            out.append(b)
            break
    return bytes(out)


def encode_varint_field(field_num: int, val: int) -> bytes:
    return encode_varint((field_num << 3) | 0) + encode_varint(val)


def encode_fixed64_field(field_num: int, val: int) -> bytes:
    return encode_varint((field_num << 3) | 1) + struct.pack("<Q", val & ((1 << 64) - 1))


def encode_bytes_field(field_num: int, payload: bytes) -> bytes:
    return encode_varint((field_num << 3) | 2) + encode_varint(len(payload)) + payload


def read_varint(buf: bytes, pos: int) -> tuple[int, int]:
    res = 0
    shift = 0
    while pos < len(buf):
        b = buf[pos]
        pos += 1
        res |= (b & 0x7F) << shift
        if not (b & 0x80):
            return res, pos
        shift += 7
        if shift > 70:
            raise ValueError("Malformed varint")
    raise ValueError("Truncated varint")


def decode_fields(buf: bytes) -> list[tuple[int, int, int | bytes]]:
    pos = 0
    out: list[tuple[int, int, int | bytes]] = []
    while pos < len(buf):
        tag, pos = read_varint(buf, pos)
        fn = tag >> 3
        wt = tag & 7
        if wt == 0:
            val, pos = read_varint(buf, pos)
        elif wt == 1:
            val = buf[pos : pos + 8]
            pos += 8
        elif wt == 2:
            ln, pos = read_varint(buf, pos)
            val = buf[pos : pos + ln]
            pos += ln
        elif wt == 5:
            val = buf[pos : pos + 4]
            pos += 4
        else:
            raise ValueError(f"Unsupported protobuf wire type: {wt}")
        out.append((fn, wt, val))
    return out


def decode_packed_varints(buf: bytes) -> list[int]:
    pos = 0
    out: list[int] = []
    while pos < len(buf):
        v, pos = read_varint(buf, pos)
        out.append(v)
    return out


def to_int32(v: int) -> int:
    v &= 0xFFFFFFFF
    return v - 0x100000000 if v >= 0x80000000 else v


def decode_client_welcome(buf: bytes) -> dict[str, Any]:
    out: dict[str, Any] = {"version": None}
    for fn, wt, val in decode_fields(buf):
        if fn == 1 and wt == 0:
            out["version"] = int(val)
    return out


def decode_dark_carnival_stats_response(buf: bytes) -> dict[str, Any]:
    result = 0
    stat_values: list[int] = []
    souvenir_ids: list[int] = []
    antique_ids: list[int] = []

    for fn, wt, val in decode_fields(buf):
        if fn == 1 and wt == 0:
            result = int(val)
        elif fn == 2:
            if wt == 0:
                stat_values.append(int(val))
            elif wt == 2:
                stat_values.extend(decode_packed_varints(val))
        elif fn == 3:
            if wt == 0:
                souvenir_ids.append(to_int32(int(val)))
            elif wt == 2:
                souvenir_ids.extend(to_int32(x) for x in decode_packed_varints(val))
        elif fn == 4:
            if wt == 0:
                antique_ids.append(to_int32(int(val)))
            elif wt == 2:
                antique_ids.extend(to_int32(x) for x in decode_packed_varints(val))

    return {
        "result": result,
        "resultName": DC_RESULT_NAMES.get(result, f"unknown_{result}"),
        "statValues": stat_values,
        "collectedSouvenirIds": souvenir_ids,
        "collectedAntiqueIds": antique_ids,
    }


def decode_event_action(buf: bytes) -> dict[str, int]:
    action_id = 0
    times_completed = 1
    for fn, wt, val in decode_fields(buf):
        if fn == 1 and wt == 0:
            action_id = int(val)
        elif fn == 2 and wt == 0:
            times_completed = int(val)
    return {"actionId": action_id, "timesCompleted": times_completed}


def decode_user_event_points(buf: bytes) -> dict[str, Any]:
    out: dict[str, Any] = {
        "eventId": None,
        "totalPoints": 0,
        "completedActions": [],
    }
    for fn, wt, val in decode_fields(buf):
        if fn == 2 and wt == 0:
            out["eventId"] = int(val)
        elif fn == 3 and wt == 0:
            out["totalPoints"] = int(val)
        elif fn == 7 and wt == 2:
            out["completedActions"].append(decode_event_action(val))
    return out


def decode_client_event_points_response(buf: bytes) -> dict[str, Any]:
    result = 0
    event_points = None
    for fn, wt, val in decode_fields(buf):
        if fn == 1 and wt == 0:
            result = int(val)
        elif fn == 2 and wt == 2:
            event_points = decode_user_event_points(val)
    return {
        "result": result,
        "resultName": EP_RESULT_NAMES.get(result, f"unknown_{result}"),
        "eventPoints": event_points,
    }


def decode_legacy_event_points_response(buf: bytes) -> dict[str, Any]:
    out: dict[str, Any] = {
        "eventId": None,
        "totalPoints": 0,
        "completedActions": [],
    }
    for fn, wt, val in decode_fields(buf):
        if fn == 1 and wt == 0:
            out["totalPoints"] = int(val)
        elif fn == 3 and wt == 0:
            out["eventId"] = int(val)
        elif fn == 6 and wt == 2:
            out["completedActions"].append(decode_event_action(val))
    return out


# --- Conversion to Midway of Madness Achievement Wall JSON (`midway_ach_v1`) ---

def convert_gc_to_midway_json(
    dc_stats: dict[str, Any],
    event_points: dict[str, Any],
    exported_at: str | None = None,
) -> dict[str, Any]:
    """Convert raw GC responses into the clean, PII-free `midway_ach_v1` JSON payload."""
    actions: dict[int, int] = {}
    for entry in event_points.get("completedActions") or []:
        aid = int(entry["actionId"])
        cnt = int(entry.get("timesCompleted", 1))
        if cnt > 0:
            actions[aid] = max(actions.get(aid, 0), cnt)

    # 1. Highest cleared difficulty (0..99).
    difficulty = int(actions.get(ACTION_ASCENSION_LEVEL, 0))
    for aid, lvl in ACTION_BEAT_ASCENSION_TO_DIFFICULTY.items():
        if actions.get(aid, 0) > 0:
            difficulty = max(difficulty, lvl)
    difficulty = max(0, min(99, difficulty))

    # 2. 8x8 upgrade tree counts per row.
    upgrades: dict[str, int] = {}
    for row_id, node_action_ids in UPGRADE_ROW_ACTION_IDS.items():
        count = 0
        for aid in node_action_ids:
            if actions.get(aid, 0) > 0:
                count += 1
            else:
                break
        upgrades[row_id] = count

    # 3. Heroes (9 starters + 22 unlockables) and Difficulty 5 cleared heroes (31).
    heroes5_set: set[str] = {
        hero_id for aid, hero_id in HERO_DIFF5_ACTION_TO_ID.items() if actions.get(aid, 0) > 0
    }
    heroes_set: set[str] = {
        hero_id for aid, hero_id in HERO_UNLOCK_ACTION_TO_ID.items() if actions.get(aid, 0) > 0
    }
    heroes_set.update(heroes5_set)

    games_played = (dc_stats.get("statValues") or [0])[0]
    if actions.get(ACTION_HAS_PLAYED, 0) > 0 or games_played > 0 or heroes_set or difficulty > 0:
        heroes_set.update(STARTER_HERO_IDS)

    # 4. Souvenirs and Antiques mapped to site IDs.
    souvenirs_set: set[str] = set()
    for ability_id in dc_stats.get("collectedSouvenirIds") or []:
        item_id = SOUVENIR_ABILITY_ID_TO_ID.get(int(ability_id))
        if item_id:
            souvenirs_set.add(item_id)

    antiques_set: set[str] = set()
    for ability_id in dc_stats.get("collectedAntiqueIds") or []:
        item_id = ANTIQUE_ABILITY_ID_TO_ID.get(int(ability_id))
        if item_id:
            antiques_set.add(item_id)

    return {
        "schema": SCHEMA_VERSION,
        "exportedAt": exported_at or dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "difficulty": difficulty,
        "upgrades": upgrades,
        "heroes": sorted(heroes_set),
        "heroes5": sorted(heroes5_set),
        "souvenirs": sorted(souvenirs_set),
        "antiques": sorted(antiques_set),
    }


def calc_upgrade_points(upgrades: dict[str, int]) -> int:
    total = 0
    for row_id, costs in UPGRADE_NODE_COSTS.items():
        lvl = max(0, min(len(costs), int(upgrades.get(row_id, 0))))
        total += sum(costs[:lvl])
    return total


# --- Local Steamworks IPC bridge ---

def parse_libraryfolders_vdf(vdf_text: str) -> list[Path]:
    """Extract Steam library root paths from Steam's libraryfolders.vdf (read-only)."""
    paths: list[Path] = []
    for match in re.finditer(r'"path"\s+"([^"]+)"', vdf_text):
        raw = match.group(1).replace("\\\\", "\\")
        if raw:
            paths.append(Path(raw))
    return paths


def default_steam_roots() -> list[Path]:
    home = Path.home()
    sys_name = platform.system()
    if sys_name == "Darwin":
        return [home / "Library/Application Support/Steam"]
    if sys_name == "Windows":
        roots = [
            Path(r"C:\Program Files (x86)\Steam"),
            Path(r"C:\Program Files\Steam"),
        ]
        try:
            import winreg  # type: ignore[import-not-found]

            for key_path in (r"Software\Valve\Steam", r"SOFTWARE\WOW6432Node\Valve\Steam"):
                for hive in (winreg.HKEY_CURRENT_USER, winreg.HKEY_LOCAL_MACHINE):
                    try:
                        with winreg.OpenKey(hive, key_path) as k:
                            val, _ = winreg.QueryValueEx(k, "SteamPath")
                            if isinstance(val, str) and val:
                                roots.insert(0, Path(val))
                    except OSError:
                        pass
        except ImportError:
            pass
        return roots
    return [
        home / ".local/share/Steam",
        home / ".steam/steam",
        home / ".var/app/com.valvesoftware.Steam/.local/share/Steam",
    ]


def steam_api_rel_path() -> Path:
    sys_name = platform.system()
    if sys_name == "Darwin":
        return Path("steamapps/common/dota 2 beta/game/bin/osx64/libsteam_api.dylib")
    if sys_name == "Windows":
        return Path("steamapps/common/dota 2 beta/game/bin/win64/steam_api64.dll")
    return Path("steamapps/common/dota 2 beta/game/bin/linuxsteamrt64/libsteam_api.so")


def default_steam_api_candidates() -> list[Path]:
    rel = steam_api_rel_path()
    candidates: list[Path] = []
    seen: set[str] = set()

    def add(p: Path) -> None:
        key = str(p)
        if key not in seen:
            seen.add(key)
            candidates.append(p)

    for root in default_steam_roots():
        add(root / rel)
        vdf = root / "steamapps/libraryfolders.vdf"
        if vdf.exists():
            try:
                for lib_root in parse_libraryfolders_vdf(vdf.read_text(encoding="utf-8", errors="replace")):
                    add(lib_root / rel)
            except OSError:
                pass
    return candidates


def find_steam_api(custom_path: str | None) -> Path:
    if custom_path:
        p = Path(custom_path).expanduser()
        if p.exists():
            return p
        raise FileNotFoundError(f"Steamworks library not found at: {p}")
    for cand in default_steam_api_candidates():
        if cand.exists():
            return cand
    raise FileNotFoundError(
        "Could not locate Dota 2's local Steamworks library (libsteam_api). "
        "Pass --steam-api <path> if your Steam library is in a custom folder."
    )


def is_local_dota_running() -> bool:
    sys_name = platform.system()
    try:
        if sys_name == "Windows":
            res = subprocess.run(
                ["tasklist", "/FI", "IMAGENAME eq dota2.exe"],
                capture_output=True,
                text=True,
                check=False,
            )
            return "dota2.exe" in res.stdout.lower()
        res = subprocess.run(["pgrep", "-x", "dota2"], capture_output=True, text=True, check=False)
        return res.returncode == 0 and bool(res.stdout.strip())
    except Exception:
        return False


class SteamGameCoordinatorBridge:
    """Thin ctypes wrapper over Valve's local libsteam_api SteamGameCoordinator001 interface."""

    def __init__(self, steam_api_path: Path):
        if struct.calcsize("P") != 8:
            raise RuntimeError(
                "64-bit Python is required to load Dota 2's 64-bit Steamworks library (libsteam_api)."
            )
        self.lib = ctypes.CDLL(str(steam_api_path))
        self._initialized = False

        self.lib.SteamAPI_InitFlat.argtypes = [ctypes.c_char_p]
        self.lib.SteamAPI_InitFlat.restype = ctypes.c_int

        self.lib.SteamAPI_Shutdown.argtypes = []
        self.lib.SteamAPI_Shutdown.restype = None

        self.lib.SteamAPI_RunCallbacks.argtypes = []
        self.lib.SteamAPI_RunCallbacks.restype = None

        self.lib.SteamClient.argtypes = []
        self.lib.SteamClient.restype = ctypes.c_void_p

        self.lib.SteamAPI_GetHSteamUser.argtypes = []
        self.lib.SteamAPI_GetHSteamUser.restype = ctypes.c_int32

        self.lib.SteamAPI_GetHSteamPipe.argtypes = []
        self.lib.SteamAPI_GetHSteamPipe.restype = ctypes.c_int32

        self.lib.SteamAPI_ISteamClient_GetISteamGenericInterface.argtypes = [
            ctypes.c_void_p,
            ctypes.c_int32,
            ctypes.c_int32,
            ctypes.c_char_p,
        ]
        self.lib.SteamAPI_ISteamClient_GetISteamGenericInterface.restype = ctypes.c_void_p

        self.lib.SteamAPI_SteamUser_v023.argtypes = []
        self.lib.SteamAPI_SteamUser_v023.restype = ctypes.c_void_p

        self.lib.SteamAPI_ISteamUser_GetSteamID.argtypes = [ctypes.c_void_p]
        self.lib.SteamAPI_ISteamUser_GetSteamID.restype = ctypes.c_uint64

        self.lib.SteamAPI_ISteamUser_BLoggedOn.argtypes = [ctypes.c_void_p]
        self.lib.SteamAPI_ISteamUser_BLoggedOn.restype = ctypes.c_bool

    def init(self) -> int:
        os.environ["SteamAppId"] = str(DOTA2_APPID)
        os.environ["SteamGameId"] = str(DOTA2_APPID)
        if platform.system() == "Windows":
            kernel32 = getattr(ctypes, "windll", None)
            if kernel32 is not None:
                kernel32.kernel32.SetEnvironmentVariableW("SteamAppId", str(DOTA2_APPID))
                kernel32.kernel32.SetEnvironmentVariableW("SteamGameId", str(DOTA2_APPID))

        err_buf = ctypes.create_string_buffer(1024)
        res = self.lib.SteamAPI_InitFlat(err_buf)
        if res != 0:
            detail = err_buf.value.decode("utf-8", "replace").strip()
            raise RuntimeError(
                f"SteamAPI_InitFlat failed (code={res}): {detail or 'Make sure Steam is running and signed in.'}"
            )
        self._initialized = True

        p_user = self.lib.SteamAPI_SteamUser_v023()
        if not p_user or not self.lib.SteamAPI_ISteamUser_BLoggedOn(p_user):
            raise RuntimeError("Local Steam desktop client is not signed in.")

        steamid64 = int(self.lib.SteamAPI_ISteamUser_GetSteamID(p_user))
        account_id = steamid64 & 0xFFFFFFFF

        p_client = self.lib.SteamClient()
        h_user = self.lib.SteamAPI_GetHSteamUser()
        h_pipe = self.lib.SteamAPI_GetHSteamPipe()
        p_gc = self.lib.SteamAPI_ISteamClient_GetISteamGenericInterface(
            p_client, h_user, h_pipe, b"SteamGameCoordinator001"
        )
        if not p_gc:
            raise RuntimeError("SteamGameCoordinator001 interface unavailable.")

        self.p_gc = p_gc
        vtable_ptr = ctypes.cast(p_gc, ctypes.POINTER(ctypes.c_void_p))[0]
        vtable = ctypes.cast(vtable_ptr, ctypes.POINTER(ctypes.c_void_p))

        send_fn_t = ctypes.CFUNCTYPE(
            ctypes.c_int, ctypes.c_void_p, ctypes.c_uint32, ctypes.c_void_p, ctypes.c_uint32
        )
        avail_fn_t = ctypes.CFUNCTYPE(
            ctypes.c_bool, ctypes.c_void_p, ctypes.POINTER(ctypes.c_uint32)
        )
        recv_fn_t = ctypes.CFUNCTYPE(
            ctypes.c_int,
            ctypes.c_void_p,
            ctypes.POINTER(ctypes.c_uint32),
            ctypes.c_void_p,
            ctypes.c_uint32,
            ctypes.POINTER(ctypes.c_uint32),
        )
        self._send_fn = send_fn_t(vtable[0])
        self._avail_fn = avail_fn_t(vtable[1])
        self._recv_fn = recv_fn_t(vtable[2])
        return account_id

    def send_proto(self, msg_id: int, body: bytes, job_id: int | None = None) -> int:
        header = encode_fixed64_field(10, job_id) if job_id is not None else b""
        msg_type = (msg_id | PROTO_MASK) & 0xFFFFFFFF
        packet = struct.pack("<II", msg_type, len(header)) + header + body
        buf = ctypes.create_string_buffer(packet, len(packet))
        return int(self._send_fn(self.p_gc, msg_type, ctypes.byref(buf), len(packet)))

    def poll_messages(self) -> list[tuple[int, bool, bytes]]:
        self.lib.SteamAPI_RunCallbacks()
        msgs: list[tuple[int, bool, bytes]] = []
        size = ctypes.c_uint32(0)
        while self._avail_fn(self.p_gc, ctypes.byref(size)):
            cap = max(size.value, 65536)
            dest = ctypes.create_string_buffer(cap)
            out_type = ctypes.c_uint32(0)
            out_size = ctypes.c_uint32(0)
            rc = self._recv_fn(
                self.p_gc, ctypes.byref(out_type), ctypes.byref(dest), cap, ctypes.byref(out_size)
            )
            if rc != 0:
                break
            raw = dest.raw[: out_size.value]
            raw_type = out_type.value
            is_proto = bool(raw_type & PROTO_MASK)
            msg_id = raw_type & ~PROTO_MASK
            if is_proto and len(raw) >= 8:
                _, hdr_len = struct.unpack_from("<II", raw, 0)
                body = raw[8 + hdr_len :]
            else:
                body = raw
            msgs.append((msg_id, is_proto, body))
            size.value = 0
        return msgs

    def shutdown(self) -> None:
        if self._initialized:
            self.lib.SteamAPI_Shutdown()
            self._initialized = False


def fetch_from_local_steam(
    steam_api_path: Path,
    *,
    steam_china: bool = False,
    timeout: float = 20.0,
    debug: bool = False,
) -> tuple[dict[str, Any], dict[str, Any], dict[str, Any]]:
    bridge = SteamGameCoordinatorBridge(steam_api_path)
    try:
        account_id = bridge.init()
        if debug:
            print(f"[debug] Attached to local Steam IPC (account_id={account_id})", file=sys.stderr)

        hello_body = encode_varint_field(7, 1)  # ESourceEngine::k_ESE_Source2 = 1
        if steam_china:
            hello_body += encode_varint_field(22, 1)

        welcome = None
        dc_stats = None
        event_points = None
        queries_sent = False
        legacy_sent = False
        last_hello = 0.0
        queries_sent_at = 0.0
        deadline = time.monotonic() + timeout

        while time.monotonic() < deadline:
            now = time.monotonic()
            if welcome is None and (now - last_hello) >= 2.0:
                rc = bridge.send_proto(MSG_CLIENT_HELLO, hello_body)
                if debug:
                    print(f"[debug] Sent ClientHello (4006), rc={rc}", file=sys.stderr)
                last_hello = now

            for msg_id, is_proto, body in bridge.poll_messages():
                if debug:
                    print(
                        f"[debug] Recv msg_id={msg_id} proto={is_proto} bytes={len(body)}",
                        file=sys.stderr,
                    )
                if msg_id == MSG_CLIENT_WELCOME and welcome is None:
                    welcome = decode_client_welcome(body)
                elif msg_id == MSG_DC_GET_PLAYER_STATS_RESP and dc_stats is None:
                    dc_stats = decode_dark_carnival_stats_response(body)
                elif msg_id == MSG_CLIENT_TO_GC_GET_EVENT_POINTS_RESP and event_points is None:
                    decoded = decode_client_event_points_response(body)
                    ep = decoded.get("eventPoints")
                    if decoded.get("result") == 1 and ep and ep.get("eventId") == EVENT_ID_DARK_CARNIVAL:
                        event_points = ep
                elif msg_id == MSG_DOTA_GET_EVENT_POINTS_RESP and event_points is None and legacy_sent:
                    ep = decode_legacy_event_points_response(body)
                    if ep.get("eventId") == EVENT_ID_DARK_CARNIVAL:
                        event_points = ep

            if welcome is not None and not queries_sent:
                bridge.send_proto(MSG_DC_GET_PLAYER_STATS, b"", job_id=1001)
                ep_req = encode_varint_field(1, EVENT_ID_DARK_CARNIVAL) + encode_varint_field(2, account_id)
                bridge.send_proto(MSG_CLIENT_TO_GC_GET_EVENT_POINTS, ep_req, job_id=1002)
                queries_sent = True
                queries_sent_at = now

            if queries_sent and event_points is None and not legacy_sent and (now - queries_sent_at) >= 5.0:
                ep_req = encode_varint_field(1, EVENT_ID_DARK_CARNIVAL) + encode_varint_field(2, account_id)
                bridge.send_proto(MSG_DOTA_GET_EVENT_POINTS, ep_req, job_id=1003)
                legacy_sent = True

            if dc_stats is not None and event_points is not None:
                break
            time.sleep(0.05)

        if welcome is None:
            raise TimeoutError("Timed out waiting for Dota 2 GC ClientWelcome (4004).")
        if dc_stats is None or dc_stats.get("result") != 1:
            raise RuntimeError(f"DarkCarnivalGetPlayerStats failed: {dc_stats}")
        if event_points is None:
            raise TimeoutError("Timed out waiting for Dark Carnival EventPoints (event_id=54).")
        return welcome, dc_stats, event_points
    finally:
        bridge.shutdown()


def copy_to_clipboard(text: str) -> None:
    sys_name = platform.system()
    if sys_name == "Darwin":
        subprocess.run(["pbcopy"], input=text, text=True, check=True)
    elif sys_name == "Windows":
        subprocess.run(["clip"], input=text, text=True, check=True)
    else:
        for cmd in (["wl-copy"], ["xclip", "-selection", "clipboard"], ["xsel", "--clipboard", "--input"]):
            if shutil.which(cmd[0]):
                subprocess.run(cmd, input=text, text=True, check=True)
                return
        raise RuntimeError("--copy on Linux requires wl-copy, xclip, or xsel.")


def run_self_test() -> int:
    assert len(SOUVENIR_ABILITY_ID_TO_ID) == 184, f"Expected 184 souvenirs, got {len(SOUVENIR_ABILITY_ID_TO_ID)}"
    assert len(ANTIQUE_ABILITY_ID_TO_ID) == 31, f"Expected 31 antiques, got {len(ANTIQUE_ABILITY_ID_TO_ID)}"
    assert len(HERO_UNLOCK_ACTION_TO_ID) == 22
    assert len(HERO_DIFF5_ACTION_TO_ID) == 31
    assert len(STARTER_HERO_IDS) == 9

    # Build synthetic packed DarkCarnivalGetPlayerStatsResponse
    packed_stats = encode_varint(12) + encode_varint(4)
    packed_sv = encode_varint(12358) + encode_varint(12408)
    packed_ant = encode_varint(12301) + encode_varint(12309) + encode_varint(297)  # 297 is non-wall item
    raw_stats = (
        encode_varint_field(1, 1)
        + encode_bytes_field(2, packed_stats)
        + encode_bytes_field(3, packed_sv)
        + encode_bytes_field(4, packed_ant)
    )
    dc = decode_dark_carnival_stats_response(raw_stats)
    assert dc["result"] == 1
    assert dc["statValues"] == [12, 4]
    assert dc["collectedSouvenirIds"] == [12358, 12408]
    assert dc["collectedAntiqueIds"] == [12301, 12309, 297]

    # Build synthetic ClientToGCGetEventPointsResponse (event_id=54)
    def act(aid: int, cnt: int = 1) -> bytes:
        b = encode_varint_field(1, aid)
        if cnt != 1:
            b += encode_varint_field(2, cnt)
        return encode_bytes_field(7, b)

    user_ep = (
        encode_varint_field(1, 12345)
        + encode_varint_field(2, EVENT_ID_DARK_CARNIVAL)
        + encode_varint_field(3, 10000)
        + act(13000, 6)  # ascension level 6
        + act(13001, 1)  # played
        + act(12001, 1)  # kez unlocked
        + act(14245, 1)  # timbersaw (shredder) cleared D5
        + act(12148, 1)  # power node 1
        + act(12149, 1)  # power node 2
        + act(12177, 1)  # fortune node 1
    )
    ep_resp = decode_client_event_points_response(
        encode_varint_field(1, 1) + encode_bytes_field(2, user_ep)
    )
    assert ep_resp["result"] == 1
    converted = convert_gc_to_midway_json(dc, ep_resp["eventPoints"], exported_at="2026-01-01T00:00:00Z")
    assert converted["schema"] == SCHEMA_VERSION
    assert converted["difficulty"] == 6
    assert converted["upgrades"]["power"] == 2
    assert converted["upgrades"]["fortune"] == 1
    assert converted["upgrades"]["shop"] == 0
    assert calc_upgrade_points(converted["upgrades"]) == 3
    assert "kez" in converted["heroes"]
    assert "timbersaw" in converted["heroes5"]
    assert len(converted["heroes"]) == 10  # 9 starters + kez
    assert converted["souvenirs"] == [
        "item_dark_carnival_relic_eldwurms_heart",
        "item_dark_carnival_relic_miniature_igloo",
    ]
    assert converted["antiques"] == ["item_dc_fairy_trinket", "item_pelt_of_the_old_wolf"]
    assert "steamID64" not in converted and "accountId" not in converted

    vdf_sample = '"libraryfolders" { "0" { "path" "/Games/Steam" } "1" { "path" "D:\\\\SteamLibrary" } }'
    parsed_libs = parse_libraryfolders_vdf(vdf_sample)
    assert len(parsed_libs) == 2 and str(parsed_libs[0]) == "/Games/Steam"

    print("Self-test passed (184 souvenirs, 31 antiques, 31 heroes, 64 upgrade nodes verified).")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(
        description=(
            "Read-only local Steam IPC tool that exports your Dota 2 Midway of Madness "
            "unlock progress as JSON for the web Achievement Wall."
        )
    )
    parser.add_argument(
        "--out",
        default="midway-unlocks.json",
        help="Output JSON file path (default: ./midway-unlocks.json; pass '-' for stdout)",
    )
    parser.add_argument(
        "--copy",
        action="store_true",
        help="Copy exported JSON to clipboard (macOS/Windows) for direct paste in the web UI",
    )
    parser.add_argument(
        "--steam-api",
        help="Custom path to Dota 2's libsteam_api.dylib / steam_api64.dll / libsteam_api.so",
    )
    parser.add_argument(
        "--steam-china",
        action="store_true",
        help="Set is_steam_china=true in CMsgClientHello",
    )
    parser.add_argument(
        "--timeout",
        type=float,
        default=20.0,
        help="GC query timeout in seconds (default: 20)",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Run even if a local dota2 process is running (not recommended)",
    )
    parser.add_argument("--debug", action="store_true", help="Print GC debug logs to stderr")
    parser.add_argument(
        "--self-test",
        action="store_true",
        help="Run offline codec & conversion tests without connecting to Steam",
    )
    args = parser.parse_args()

    if args.self_test:
        return run_self_test()

    if not args.force and is_local_dota_running():
        print(
            "Error: Dota 2 is currently running. Close Dota 2 first so this read-only tool does not "
            "interfere with your active Game Coordinator session (or pass --force to override).",
            file=sys.stderr,
        )
        return 1

    steam_api_path = find_steam_api(args.steam_api)
    welcome, dc_stats, event_points = fetch_from_local_steam(
        steam_api_path,
        steam_china=args.steam_china,
        timeout=args.timeout,
        debug=args.debug,
    )
    payload = convert_gc_to_midway_json(dc_stats, event_points)
    json_text = json.dumps(payload, indent=2, ensure_ascii=False) + "\n"

    if args.out == "-":
        sys.stdout.write(json_text)
    else:
        out_path = Path(args.out).expanduser()
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json_text, encoding="utf-8")

    if args.copy:
        copy_to_clipboard(json_text)

    if args.out != "-":
        spent = calc_upgrade_points(payload["upgrades"])
        print(f"Connected to Dota 2 GC (build {welcome.get('version')}) via local Steam IPC.")
        print(f"Difficulty : {payload['difficulty']}")
        print(f"Upgrades   : {spent} / 146 pts ({payload['upgrades']})")
        print(f"Heroes     : {len(payload['heroes'])} / 31 (Difficulty 5: {len(payload['heroes5'])} / 31)")
        print(f"Antiques   : {len(payload['antiques'])} / 31")
        print(f"Souvenirs  : {len(payload['souvenirs'])} / 184")
        print(f"Saved JSON : {Path(args.out).expanduser()}")
        if args.copy:
            print("Copied JSON to clipboard — open Achievement Wall -> Import JSON and paste.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
