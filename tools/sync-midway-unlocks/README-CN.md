# 迷乱奇境进度同步脚本（`sync-midway-unlocks.py`）

[English](./README.md)

一个零依赖、严格**只读**的 Python 3 脚本：直接复用你本机已登录的 Steam 桌面客户端读取 **Dota 2：迷乱奇境（暗黑狂欢）** 真实解锁进度，导出干净的 `midway_ach_v1` JSON 文件，供网页版**成就墙**一键导入。

## 可同步的数据

- **已通关最高难度**（`difficulty`）
- **`8×8` 局外升级树**（`upgrades`，全部 `64` 个节点）
- **已解锁英雄**（`heroes`，`9` 位初始英雄 + `22` 位解锁英雄）
- **肉山奖励 / 难度 `5` 通关英雄**（`heroes5`，全部 `31` 位英雄）
- **已打造古董**（`antiques`，成就墙全部 `31` 件古董）
- **已收集纪念品**（`souvenirs`，全部 `184` 个纪念品）

## 运行要求与系统支持

- **Python 3.10+（64 位）**：仅使用标准库，无需 `pip install`。
- **本机 Steam 桌面端已启动并登录**：通过 Valve 本地 Steamworks IPC 直接复用当前登录态，无需输入密码、无需扫码、也不保存任何 token。
- **本机已安装 Dota 2**：仅只读加载 Valve 自带的 `libsteam_api` 动态库；脚本会自动读取 `libraryfolders.vdf` 查找自定义 Steam 游戏库路径。
- **同步期间关闭 Dota 2**：全程仅需约 `2` 秒，避免与运行中的游戏客户端争抢同一个 Game Coordinator 收包管道。

| 操作系统 | 使用的 Steamworks 库 | 支持状态 |
| --- | --- | --- |
| **macOS**（Apple Silicon 与 Intel） | `game/bin/osx64/libsteam_api.dylib`（`x86_64 + arm64` 通用二进制） | **已实测通过** |
| **Windows**（64 位） | `game/bin/win64/steam_api64.dll`（需 64 位 Python） | **实验性**（已按平台适配路径与环境变量，尚无真机实测） |
| **Linux**（64 位） | `game/bin/linuxsteamrt64/libsteam_api.so` | **实验性**（已按平台适配路径与剪贴板，尚无真机实测） |

## 快速使用

```bash
# 导出到当前目录的 midway-unlocks.json
python3 tools/sync-midway-unlocks/sync-midway-unlocks.py

# 导出并同时复制到剪贴板，切到网页后直接粘贴即可
python3 tools/sync-midway-unlocks/sync-midway-unlocks.py --copy

# 直接将 JSON 输出到标准输出
python3 tools/sync-midway-unlocks/sync-midway-unlocks.py --out -

# 若自动查找失败，可手动指定 libsteam_api 路径
python3 tools/sync-midway-unlocks/sync-midway-unlocks.py --steam-api "/path/to/libsteam_api.dylib"

# 离线自检编解码与转换逻辑（无需启动 Steam）
python3 tools/sync-midway-unlocks/sync-midway-unlocks.py --self-test
```

导出完成后，打开网页版**成就墙**，点击「**导入 JSON**」，拖入 / 选择 `midway-unlocks.json` 或直接按 `Cmd/Ctrl + V` 粘贴，核对预览数量后点击「**覆盖导入**」即可。注意：JSON 导入仅支持全部覆盖，会替换当前成就墙进度。

> [!TIP]
> 在 Windows 上执行时，可将命令中的 `python3` 替换为 `py -3` 或 `python`（请确保为 64 位版本）。若国服账号默认握手未返回数据，可尝试追加 `--steam-china --debug` 查看日志。

## 安全性与隐私说明

- **严格只读**：仅向 Dota 2 GC 发送两条只读查询（`k_EMsgClientToGCDarkCarnivalGetPlayerStats` 与活动 `54` 的 `k_EMsgClientToGCGetEventPoints`）。
- **不改游戏文件、不碰游戏内存**：不会修改任何 Steam 或 Dota 2 文件，不会注入或读取 `dota2` 进程内存，且内置运行检查避免在游戏开启时执行。
- **导出 JSON 不含隐私标识**：输出文件只包含成就墙进度字段（`schema`、`exportedAt`、`difficulty`、`upgrades`、`heroes`、`heroes5`、`souvenirs`、`antiques`），不含 SteamID、AccountID 或本机路径。

## 导出 JSON 结构（`midway_ach_v1`）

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
