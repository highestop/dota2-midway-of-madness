<div align="center">

<img src="./docs/logo.svg" width="72" alt="">

# Dota 2：迷乱奇境速查

**记录成就进度，速查 Dota 2 暗黑狂欢的英雄、纪念品、古董和强化。**

[**打开网站**](https://highestop.github.io/dota2-midway-of-madness/) · [备用地址](https://dota2-midway-of-madness.pages.dev/) · [反馈问题](https://github.com/highestop/dota2-midway-of-madness/issues) · [English](./README.md)

免费 · 无需注册 · 打开浏览器就能用 · 支持中英文

<img src="./docs/zh/overview.webp" alt="成就墙：图鉴收集进度、通关难度与升级点数">

</div>

## 能做什么

| 页面 | 用途 |
| --- | --- |
| 🏆 [成就墙](https://highestop.github.io/dota2-midway-of-madness/#tab=achievements) | 从截图或 JSON 导入进度，点亮图鉴并生成分享图 |
| 👤 [英雄](https://highestop.github.io/dota2-midway-of-madness/#tab=heroes) | 查看 `31` 位英雄的全部技能、奇境改动和可用物品 |
| 🎟️ [纪念品](https://highestop.github.io/dota2-midway-of-madness/#tab=souvenirs) | 按英雄浏览 `184` 个纪念品 |
| 🏺 [古董](https://highestop.github.io/dota2-midway-of-madness/#tab=antiques) | 查看 `31` 件古董的配方、总价和效果 |
| 💠 [通用强化](https://highestop.github.io/dota2-midway-of-madness/#tab=generic) | 了解强化词条、品质和镶嵌规则 |

## 记录进度

### 点亮图鉴

点一下徽章就能点亮，再点一下取消。英雄多一个「肉山奖励」状态。鼠标停在徽章上，可以看到与它搭配的英雄或物品。

<img src="./docs/zh/collection.webp" alt="英雄展示墙与纪念品展示墙，浮窗列出英雄可用的物品">

### 导入与分享

点「**截图导入识别**」，选择、拖入或粘贴游戏截图。难度和升级点数请用无遮挡的全屏图。英雄、肉山奖励、古董和纪念品也可以只截弹窗，记得保留标题栏。

<img src="./docs/zh/screenshots.webp" alt="截图导入预览，显示五类截图示例和各项识别结果">

识别可能有误，核对后再点「**确认同步到成就墙**」。默认的「增量合并」会保留已有进度。「覆盖已识别项」只替换识别到的类别和难度。

<table>
<tr>
<th width="50%">📥 导入 JSON</th>
<th width="50%">📤 生成分享图</th>
</tr>
<tr>
<td valign="top"><img src="./docs/zh/import.webp" alt="导入 JSON 弹窗，显示解析出的进度汇总"></td>
<td valign="top"><img src="./docs/zh/share.webp" alt="分享弹窗，显示生成的成就墙图片"></td>
</tr>
<tr>
<td valign="top">拖入、选择或粘贴同步脚本导出的 <code>midway_ach_v1</code> JSON 文件，核对预览汇总后点「<b>覆盖导入</b>」即可一键同步。</td>
<td valign="top">把整面成就墙生成一张 PNG，可下载或复制。</td>
</tr>
</table>

> [!NOTE]
> 进度只保存在你的浏览器里，截图和 JSON 都在本地解析，不会上传。如需直接从本机已登录的 Steam 客户端导出真实进度，可使用内置的只读同步脚本（[tools/sync-midway-unlocks](./tools/sync-midway-unlocks/README-CN.md)）或配套 Agent Skill（[.agents/skills/sync-midway-unlocks/SKILL.md](./.agents/skills/sync-midway-unlocks/SKILL.md)）。

## 查资料

### 英雄

选择英雄，按游戏内顺序查看全部技能。琥珀色标签标出奇境改动，常规模式的原数值用删除线显示。彩色数值是各档品质的技能强化。

<img src="./docs/zh/heroes.webp" alt="军团指挥官的技能、奇境改动与技能强化词条">

往下滚动，可以看到这位英雄能用的所有纪念品和古董。鼠标停在图标上即可查看详情。

<img src="./docs/zh/hero-items.webp" alt="军团指挥官可用的纪念品与古董，浮窗显示古董配方">

### 纪念品与古董

<table>
<tr>
<th width="50%">🎟️ 纪念品</th>
<th width="50%">🏺 古董</th>
</tr>
<tr>
<td valign="top"><img src="./docs/zh/souvenirs.webp" alt="军团指挥官的纪念品效果与强化词条"></td>
<td valign="top"><img src="./docs/zh/antiques.webp" alt="古董卡片：合成配方、总价与效果"></td>
</tr>
<tr>
<td valign="top">查看每位英雄专属纪念品的效果和强化词条。其余纪念品在英雄列表末尾的「共享」和「通用」里。</td>
<td valign="top">查看配方、总价、效果、槽位数和适用英雄。选「所有」可浏览全部古董。</td>
</tr>
</table>

### 通用强化

一页看懂哪些词条能互相搭配、各档品质从哪里获得、镶嵌工具怎么用，以及事件房间 NPC 和邪异词条的效果。

<img src="./docs/zh/augments.webp" alt="词条搭配关系表与强化品质等级">

### 搜索

输入名称中的几个字，直接跳到对应的英雄、技能、纪念品、古董或通用物品强化。

<img src="./docs/zh/search.webp" width="600" alt="搜索「斧」的结果">

## 数据与版本

**当前数据**：`7.42a` 版本，客户端构建 `7052`，更新于 `2026-12-23`（[GameTracking 提交 `e191b76`](https://github.com/SteamDatabase/GameTracking-Dota2/commit/e191b762894441f1742a056d0c7ea36ea74cc3f0)）。Valve 更新玩法时不一定会改版本号，所以网站页脚也会显示版本与构建编号。

| 来源 | 用途 |
| --- | --- |
| [SteamDatabase/GameTracking-Dota2](https://github.com/SteamDatabase/GameTracking-Dota2) | 游戏脚本、模式改动和英文文本 |
| [Dota 2 官网公开接口](https://www.dota2.com/) | 中英文英雄技能、基础属性、神杖与魔晶说明 |
| [Steam 公开静态图源](https://store.steampowered.com/app/570/Dota_2/) | 英雄、技能和物品图片 |
| [迷乱奇境中文社区图鉴](https://dota2-event-guide.momen.vip/) | 核对中文文本 |
| [Midway Wiki](https://midwaywiki.com/) | 核对强化、工具和品质规则 |

## 反馈

发现数据错误、错别字或 Bug，欢迎[提交 Issue](https://github.com/highestop/dota2-midway-of-madness/issues)，并写明英雄或物品名称。请只分享公开的游戏信息或示例截图。Pull Request 仅限仓库协作者提交。

## 许可证与免责声明

代码和文档基于 [MIT License](./LICENSE) 开源。

本站是非官方、非商业的玩家项目，与 Valve Corporation 无关，也未获得其认可。Dota 2 及所有相关图像、图标和名称的版权归 Valve Corporation 所有。
