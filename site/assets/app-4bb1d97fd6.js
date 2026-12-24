(function () {
  'use strict';


  const I18N = {
    zh: {
      htmlLang: 'zh-CN',
      docTitle: '迷乱奇境速查 · 英雄古董、纪念品与技能强化',
      brandTitle: '迷乱奇境速查',
      patchBadge: '7.42a',
      buildBadge: (m) => `${m.buildDate} · #${m.build}`,
      buildTitle: (m) => `游戏数据对应客户端构建 ${m.build}（${m.buildDate} 更新），点击查看该次更新记录`,
      rosterAria: '选择英雄',
      noHero: '没有匹配的英雄',
      loading: '正在加载英雄与物品图标…',
      loadError: '数据加载失败，请刷新页面重试：',
      tabAntiques: '古董',
      tabSouvenirs: '纪念品',
      tabAugments: '英雄',
      tabAchievements: '成就墙',
      tabGeneric: '通用强化',
      heroSecSkills: '技能',
      heroSecSouvenirs: '可用纪念品',
      heroSecAntiques: '可用古董',
      heroPopRecipe: '合成配方',
      heroPopAbility: '物品能力',
      heroPopViewSouvenir: '查看纪念品介绍',
      heroPopViewAntique: '查看古董详情',
      rarities: ['普通', '罕见', '稀有', '传说', '远古'],
      augCountFmt: (n) => (n ? `${n} 条` : '无词条'),
      emptyAugments: '暂无技能强化词条',
      svAugTitle: '强化词条',
      skillAugSection: '技能强化词条',
      antAugSection: '适用通用强化词条',
      genericPill: '通用',
      genericItemStatLabel: '物品基础属性',
      genericItemStatTip: '提升所镶嵌装备 / 古董的基础属性与被动效果数值（全部装备 / 古董适用，含属性切换与被动冷却类）',
      genericItemActiveLabel: '物品主动技能',
      genericItemActiveTip: '提升所镶嵌装备 / 古董的主动技能数值效果（仅限有真实主动效果的装备 / 古董，不含属性切换与被动冷却类）',
      genericItemChargeLabel: '物品额外充能',
      genericItemChargeTip: '为所镶嵌装备 / 古董有冷却的主动技能提供额外充能次数（传说 +1，升级至远古 +2；不含切换类与无冷却主动）',
      genericItemAmpLabel: '强化增幅',
      genericItemAmpTip: '需装备 ≥ 2 槽；不直接强化装备 / 技能 / 纪念品本体，而是按比例放大镶嵌在同一件装备内的其余所有词条（含技能词条、纪念品词条、物品基础属性与主动技能词条；多颗增幅器对其他词条加算叠加，彼此不互相增幅）',
      antSocketsFmt: (n) => `${n} 槽`,
      antSocketsTitle: (n) => `该古董提供 ${n} 个强化镶嵌槽位（可镶嵌任意技能、纪念品或通用物品强化词条）`,
      genPageTitle: '通用强化词条与镶嵌机制',
      genPageSub: '所有强化词条都必须镶嵌在「装备 / 古董」的槽位中才生效。以下列出 5 类词条与各元素的搭配关系、品质档位、4 条通用物品强化、6 种镶嵌工具、20 条事件房间 NPC 词条及 11 条邪异词条。',
      genSecCompat: '词条搭配与生效关系',
      genSecCompatSub: '明确「装备 / 古董」「技能」「纪念品」与「强化增幅」的真实联动规则，避免把同槽位放大误解为直接强化本体。',
      compatCols: ['词条类型', '镶嵌位置', '直接作用目标', '是否吃同装备「强化增幅」'],
      compatRows: [
        {
          cat: '物品基础属性 / 物品主动技能 / 物品额外充能',
          slot: '装备 / 古董槽位',
          target: '仅作用于所镶嵌的这件装备 / 古董本体（主动与额外充能仅限有冷却主动的装备，不含属性切换与被动冷却类）',
          amp: '是 · 同装备内放大（额外充能为整数，存在取整阈值）',
          ampCls: 'is-yes',
        },
        {
          cat: '强化增幅',
          slot: '装备 / 古董槽位',
          target: '需装备 ≥ 2 槽；不直接强化装备 / 技能 / 纪念品本体，仅放大同一件装备内其余所有词条的数值',
          amp: '不互相增幅 · 同装备多颗对其他词条按加算叠加',
          ampCls: 'is-meta',
        },
        {
          cat: '英雄技能强化词条（554 条）',
          slot: '任意装备 / 古董槽位',
          target: '对应英雄的对应技能（详见「英雄」页）',
          amp: '是 · 仅当与「强化增幅」镶嵌在同一件装备时（+技能等级等整数词条存在取整阈值）',
          ampCls: 'is-yes',
        },
        {
          cat: '纪念品强化词条（238 条）',
          slot: '任意装备 / 古董槽位',
          target: '对应纪念品效果（详见「纪念品」页）',
          amp: '是 · 仅当与「强化增幅」镶嵌在同一件装备时',
          ampCls: 'is-yes',
        },
        {
          cat: '事件房间 NPC / 邪异负面词条',
          slot: '装备 / 古董槽位（邪异亦可附着于词条或纪念品）',
          target: '英雄全局生效（事件 NPC 为固定数值，无品质分级、不可升级；邪异可用强化净化工具清除）',
          amp: '特殊池 · 非增幅构筑目标',
          ampCls: 'is-special',
        },
      ],
      genSecTiers: '强化品质等级（普通 → 不朽 + 邪异）',
      genSecTiersSub: '商店 / 宝箱 / 附魔卷轴最高直接掉落「传说」；「远古」为 5 级词条，仅可使用强化升级工具（波戈可提供）由传说升级获得。客户端还定义了「神圣」与「不朽」两档，能否在对局中获得尚无官方说明（事件 NPC 词条不可升级）。',
      guideSecGeneric: '通用物品强化（4）',
      guideSecGenericSub: '游戏内 AffixPool = Item 的 4 条通用词条；悬浮数值胶囊可查看普通至远古 5 档品质。',
      guideSecTools: '镶嵌工具（6）',
      guideSecToolsSub: '用于提取、升级、复制、净化、调整或填满装备槽位中的强化词条；后两种只能由对应 NPC 提供，不一定每局都会遇到。',
      guideSecNpc: '事件房间 NPC 特殊词条（20）',
      guideSecNpcSub: '游乐场事件房间获取的固定数值词条，需镶嵌于装备槽位生效；无稀有度分级，无法使用强化升级工具升级。',
      guideSecEldritch: '邪异负面词条（11 · 难度 3+）',
      guideSecEldritchSub: '难度 3（宫廷小丑）起出现。以下为独立邪异强化词条（普通 → 远古 5 档）；附着于物品或纪念品上的邪异诅咒则为固定百分比减益，均可用强化净化工具清除。',
      guideReqActive: '需主动效果',
      guideReqActiveCd: '需冷却主动',
      guideReqSockets2: '需 2+ 槽位',
      guideAllItems: '全部装备 / 古董',
      footerSrcMidwayWiki: 'Midway Wiki（图标与机制交叉核验）',
      skillSlot: { ultimate: '终极', innate: '先天', scepter: 'A 杖新增', shard: '魔晶新增' },
      modeBadge: { reworked: '奇境重做', changed: '奇境改动', numeric: '数值调整' },
      modeReplaces: (name) => `奇境改动 · 替换常规技能「${name}」`,
      modeNotePrefix: '奇境改动 · ',
      removedSkillsLabel: '奇境模式移除技能：',
      regPrefix: '常规',
      newStatTag: '奇境新增',
      dmgType: { physical: '物理伤害', magical: '魔法伤害', pure: '纯粹伤害' },
      pierceYes: '无视减益免疫',
      pierceNo: '不无视免疫',
      dispel: { yes: '可驱散', strong: '仅强驱散', no: '不可驱散' },
      vitalCd: '冷却',
      vitalMana: '魔法',
      vitalRange: '距离',
      vitalCharges: '充能',
      scepterTitle: '阿哈利姆神杖强化',
      scepterGranted: '阿哈利姆神杖新增技能',
      shardTitle: '阿哈利姆魔晶强化',
      shardGranted: '阿哈利姆魔晶新增技能',
      upgradeChanged: '奇境改动',
      footerRepo: 'GitHub 开源仓库',
      footerSourceTitle: '公开数据来源：',
      footerSrcSteamDb: 'Valve 客户端解包追踪（SteamDB / Patch 7.42a）',
      footerSrcDotaApi: 'Dota 2 官网公开接口',
      footerSrcSteamCdn: 'Steam 公开静态图源',
      footerSrcMomen: '迷乱奇境中文社区图鉴',
      footerDisclaimer: '免责声明：本站为非营利社区参考工具，与 Valve Corporation 无关。Dota 2 及所有相关游戏图像、英雄与物品名称版权均归 Valve Corporation 所有。',
      antHeroesTitle: '适用英雄',
      antAllHeroes: (n) => `全部 ${n} 位英雄`,
      antPoolAll: '所有',
      antPoolAllTitle: (n) => `查看全部 ${n} 件古董`,
      svHeroesTitle: '共享英雄',
      svPoolHybridTitle: '查看所有共享纪念品',
      svPoolFlexTitle: '查看所有通用纪念品',
      unlockYes: '已解锁',
      unlockNo: '未解锁',
      backToTop: '回到顶部',
      searchPlaceholder: '搜索英雄、技能、物品…',
      searchAria: '搜索',
      searchClear: '清空搜索',
      searchEmpty: '未找到匹配结果',
      searchCat: {
        hero: '英雄',
        skill: '技能',
        souvenir: '纪念品',
        antique: '古董',
        generic: '通用强化',
      },
      all: '全部',
      popRecipe: '合成配方',
      popBuildsInto: '还可合成',
      popBasic: '基础物品，无需合成',
      popClose: '关闭',
      popEligibleHeroes: (n) => `适用英雄 · ${n}`,
      precursorBuilds: '可合成',
      svSpecific: '专属',
      svHybrid: '共享',
      svFlex: '通用',
      svKindLabel: { specific: '专属纪念品', hybrid: '共享纪念品', flex: '通用纪念品' },
      backHeroes: '↑ 换英雄',
      choicePickOne: '三选一',
      scroll: '卷轴',
      total: '总价',
      emptyAntiques: '该分类下暂无古董',
      emptySouvenirs: '该分类下暂无纪念品',
      goldUnit: '金',
      heroTitleFmt: (h) => `${h.name} · 古董 ${h.antiqueCount} / 纪念品 ${h.souvenirCount} / 技能强化 ${h.augmentCount}`,
    },
    en: {
      htmlLang: 'en',
      docTitle: 'DOTA 2 Midway of Madness · Antiques & Souvenirs',
      brandTitle: 'DOTA 2 Midway of Madness',
      patchBadge: '7.42a',
      buildBadge: (m) => `${m.buildDate} · #${m.build}`,
      buildTitle: (m) => `Game data matches client build ${m.build} (updated ${m.buildDate}). Click to view that update.`,
      rosterAria: 'Select hero',
      noHero: 'No matching heroes',
      loading: 'Loading hero portraits and item icons…',
      loadError: 'Failed to load data. Please reload the page: ',
      tabAntiques: 'Antiques',
      tabSouvenirs: 'Souvenirs',
      tabAugments: 'Heroes',
      tabAchievements: 'Trophies',
      tabGeneric: 'Augments',
      heroSecSkills: 'Skills',
      heroSecSouvenirs: 'Eligible Souvenirs',
      heroSecAntiques: 'Eligible Antiques',
      heroPopRecipe: 'Recipe',
      heroPopAbility: 'Abilities',
      heroPopViewSouvenir: 'View Souvenir',
      heroPopViewAntique: 'View Antique',
      rarities: ['Common', 'Uncommon', 'Rare', 'Legendary', 'Ancient'],
      augCountFmt: (n) => (n ? `${n}` : '0'),
      emptyAugments: 'No skill augments found',
      svAugTitle: 'Augments',
      skillAugSection: 'Skill Augments',
      antAugSection: 'Generic Item Augments',
      genericPill: 'Generic',
      genericItemStatLabel: 'Item Base Stats',
      genericItemStatTip: 'Increases stat bonuses and passive values of the socketed item or Antique (applies to all items/Antiques, including attribute-switch and passive-cooldown items)',
      genericItemActiveLabel: 'Item Active Ability',
      genericItemActiveTip: 'Increases active ability values of the socketed item or Antique (requires a real active effect; excludes attribute-switch and passive-cooldown items)',
      genericItemChargeLabel: 'Item Extra Charge',
      genericItemChargeTip: 'Grants extra charges to a cooldown active ability (+1 Legendary, +2 Ancient; excludes zero-CD toggles and passive items)',
      genericItemAmpLabel: 'Augment Amplifier',
      genericItemAmpTip: 'Needs 2+ sockets. Does NOT buff the item, skills, or souvenirs directly—amplifies every OTHER augment socketed in the same item (Skill, Souvenir, or Item augments; multiple Amplifiers stack additively and do not boost each other)',
      antSocketsFmt: (n) => `${n} Sockets`,
      antSocketsTitle: (n) => `Provides ${n} augment sockets for Skill, Souvenir, or Generic Item augments`,
      genPageTitle: 'Generic Augments & Socketing Guide',
      genPageSub: 'Every augment must be socketed into an item or Antique to take effect. Below is the exact compatibility matrix across all 5 augment pools, rarity tiers, Generic Item Augments, Socket Tools, Event NPC augments, and Eldritch curses.',
      genSecCompat: 'Compatibility & Socketing Rules',
      genSecCompatSub: 'Exact interactions between Items / Antiques, Skills, Souvenirs, and Augment Amplifier verified against Patch 7.42a scripts.',
      compatCols: ['Augment Pool', 'Socketed Into', 'Direct Target', 'Boosted by Same-Item Amplifier?'],
      compatRows: [
        {
          cat: 'Item Base Stats / Active Ability / Extra Charge',
          slot: 'Item / Antique socket',
          target: 'Only the socketed item / Antique itself (Active & Extra Charge require a cooldown active; excludes toggles & passive-CD items)',
          amp: 'Yes · boosted inside same item (Extra Charge rounds as integer)',
          ampCls: 'is-yes',
        },
        {
          cat: 'Augment Amplifier',
          slot: 'Item / Antique socket',
          target: 'Needs 2+ sockets; does NOT directly buff items, skills, or souvenirs—amplifies every OTHER augment socketed in the same item',
          amp: 'No self/mutual boost · multiple Amplifiers stack additively on other sockets',
          ampCls: 'is-meta',
        },
        {
          cat: 'Hero Skill Augments (554)',
          slot: 'Any Item / Antique socket',
          target: 'The matching hero skill (see Heroes tab)',
          amp: 'Yes · ONLY when sharing sockets with Augment Amplifier in the same item (integer stats like +Skill Level have rounding thresholds)',
          ampCls: 'is-yes',
        },
        {
          cat: 'Souvenir Augments (238)',
          slot: 'Any Item / Antique socket',
          target: 'The matching Souvenir effect (see Souvenirs tab)',
          amp: 'Yes · ONLY when sharing sockets with Augment Amplifier in the same item',
          ampCls: 'is-yes',
        },
        {
          cat: 'Event NPC / Eldritch Negative Augments',
          slot: 'Item / Antique socket (Eldritch can also taint augments / souvenirs)',
          target: 'Global hero modifiers (Event NPC affixes are fixed-value & non-upgradable; Eldritch curses are removable via Cleanser)',
          amp: 'Special pool · not amplifier build targets',
          ampCls: 'is-special',
        },
      ],
      genSecTiers: 'Augment Rarity Tiers (Common → Immortal + Eldritch)',
      genSecTiersSub: 'Shops, chests, and scrolls drop up to Legendary; Ancient (Tier 5) is upgrade-only via Augment Upgrader (also offered by Pogo). The client also defines Divine and Immortal above it; Valve has not documented whether a run can reach them (Event NPC augments cannot be upgraded).',
      guideSecGeneric: 'Generic Item Augments (4)',
      guideSecGenericSub: 'All 4 active AffixPool = Item augments. Hover any pill to view Common through Ancient tiers.',
      guideSecTools: 'Socket Tools (6)',
      guideSecToolsSub: 'Extract, upgrade (including Legendary → Ancient), duplicate, cleanse, tune, or fill augments. The last two are NPC-only and may not appear in every run.',
      guideSecNpc: 'Event NPC Augments (20)',
      guideSecNpcSub: 'Fixed-value global or trade-off augments granted by Funhouse event NPCs; socket into any item (no rarity tiers, cannot be upgraded).',
      guideSecEldritch: 'Eldritch Negative Augments (11 · Diff 3+)',
      guideSecEldritchSub: 'Appear from Difficulty 3 (Jester). Standalone Eldritch socket augments scale Common → Ancient; Eldritch taints on items/souvenirs apply fixed percentage penalties. Clear with Augment Cleanser.',
      guideReqActive: 'Active Effect',
      guideReqActiveCd: 'Cooldown Active',
      guideReqSockets2: 'Needs 2+ Sockets',
      guideAllItems: 'All Items / Antiques',
      footerSrcMidwayWiki: 'Midway Wiki (Icons & Mechanics Cross-Ref)',
      skillSlot: { ultimate: 'Ultimate', innate: 'Innate', scepter: 'Scepter', shard: 'Shard' },
      modeBadge: { reworked: 'Mode Rework', changed: 'Mode Changed', numeric: 'Mode Tuned' },
      modeReplaces: (name) => `Mode Change · Replaces ${name}`,
      modeNotePrefix: 'Mode Change · ',
      removedSkillsLabel: 'Removed in Dark Carnival: ',
      regPrefix: 'Reg',
      newStatTag: 'New',
      dmgType: { physical: 'Physical', magical: 'Magical', pure: 'Pure' },
      pierceYes: 'Pierces Debuff Immunity',
      pierceNo: 'Blocked by Immunity',
      dispel: { yes: 'Dispellable', strong: 'Strong Dispel Only', no: 'Undispellable' },
      vitalCd: 'CD',
      vitalMana: 'Mana',
      vitalRange: 'Range',
      vitalCharges: 'Charges',
      scepterTitle: "Aghanim's Scepter",
      scepterGranted: "Granted by Aghanim's Scepter",
      shardTitle: "Aghanim's Shard",
      shardGranted: "Granted by Aghanim's Shard",
      upgradeChanged: 'Mode Changed',
      footerRepo: 'GitHub Repository',
      footerSourceTitle: 'Public Data Sources:',
      footerSrcSteamDb: 'Valve Client Tracking (SteamDB / Patch 7.42a)',
      footerSrcDotaApi: 'Official Dota 2 Datafeed',
      footerSrcSteamCdn: 'Steam Static Image CDN',
      footerSrcMomen: 'Midway Community Guide',
      footerDisclaimer: 'Disclaimer: Unofficial non-commercial fan reference tool, not affiliated with Valve Corporation. Dota 2 and all related imagery and names are copyright Valve Corporation.',
      antHeroesTitle: 'Eligible Heroes',
      antAllHeroes: (n) => `All ${n} Heroes`,
      antPoolAll: 'All',
      antPoolAllTitle: (n) => `Browse all ${n} Antiques`,
      svHeroesTitle: 'Shared Heroes',
      svPoolHybridTitle: 'Browse all Shared Souvenirs',
      svPoolFlexTitle: 'Browse all Flex Souvenirs',
      unlockYes: 'Unlocked',
      unlockNo: 'Locked',
      backToTop: 'Back to top',
      searchPlaceholder: 'Search…',
      searchAria: 'Search',
      searchClear: 'Clear search',
      searchEmpty: 'No matching results',
      searchCat: {
        hero: 'Hero',
        skill: 'Skill',
        souvenir: 'Souvenir',
        antique: 'Antique',
        generic: 'Augment',
      },
      all: 'All',
      popRecipe: 'Recipe',
      popBuildsInto: 'Also builds into',
      popBasic: 'Basic item, no recipe',
      popClose: 'Close',
      popEligibleHeroes: (n) => `Eligible Heroes · ${n}`,
      precursorBuilds: 'Builds into',
      svSpecific: 'Hero',
      svHybrid: 'Shared',
      svFlex: 'Flex',
      svKindLabel: { specific: 'Hero-Specific', hybrid: 'Shared', flex: 'Flex Pool' },
      backHeroes: '↑ Heroes',
      choicePickOne: 'Pick 1',
      scroll: 'Recipe',
      total: 'Total',
      emptyAntiques: 'No Antiques in this filter',
      emptySouvenirs: 'No Souvenirs in this filter',
      goldUnit: 'g',
      heroTitleFmt: (h) => `${h.nameEn} · ${h.antiqueCount} Antiques / ${h.souvenirCount} Souvenirs / ${h.augmentCount} Augments`,
    },
  };

  const SV_KIND_SVGS = {
    specific: '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 1.4l1.95 3.95 4.36.63-3.15 3.07.74 4.34L8 11.34l-3.9 2.05.74-4.34-3.15-3.07 4.36-.63L8 1.4z"/></svg>',
    hybrid: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="5.3" r="2.2"/><path d="M1.8 13.2c.4-2.2 2-3.4 4.2-3.4s3.8 1.2 4.2 3.4"/><circle cx="11.2" cy="5.8" r="1.7"/><path d="M11.6 9.8c1.4.2 2.4 1.2 2.7 3.1"/></svg>',
    flex: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M2.2 8h11.6M8 2a9.2 9.2 0 0 1 2.4 6A9.2 9.2 0 0 1 8 14a9.2 9.2 0 0 1-2.4-6A9.2 9.2 0 0 1 8 2z"/></svg>',
    allAntiques: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.2" y="2.2" width="4.6" height="4.6" rx="1.1"/><rect x="9.2" y="2.2" width="4.6" height="4.6" rx="1.1"/><rect x="2.2" y="9.2" width="4.6" height="4.6" rx="1.1"/><rect x="9.2" y="9.2" width="4.6" height="4.6" rx="1.1"/></svg>',
  };

  const UI_SVGS = {
    chevron: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5 10.5 8 6 12.5"/></svg>',
    sparkle: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.5l1.5 4 4 1.5-4 1.5L8 12.5l-1.5-4-4-1.5 4-1.5L8 1.5z"/><path d="M13 10.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6.6-1.4z" opacity=".7"/></svg>',
    cd: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="5.8"/><path d="M8 4.6V8l2.4 1.6"/></svg>',
    mana: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 2.1C8 2.1 3.6 7 3.6 10a4.4 4.4 0 1 0 8.8 0C12.4 7 8 2.1 8 2.1z"/></svg>',
    range: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="4.5"/><path d="M8 1.6v2.2M8 12.2v2.2M1.6 8h2.2M12.2 8h2.2"/></svg>',
    charges: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="7.5" height="7.5" rx="1.6"/><path d="M6 4.5V3.4A1.4 1.4 0 0 1 7.4 2h5.2A1.4 1.4 0 0 1 14 3.4v5.2A1.4 1.4 0 0 1 12.6 10H10"/></svg>',
    souvenir: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4.5h12v2.2a1.5 1.5 0 0 0 0 2.6v2.2H2V9.3a1.5 1.5 0 0 0 0-2.6z"/><path d="M10.2 4.8v6.4" stroke-dasharray="1.2 1.6"/></svg>',
    antique: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.8 1.8h4.4M6.4 1.8v2.4C4.4 5 3 6.9 3 9.2 3 12.1 5.2 14.2 8 14.2s5-2.1 5-5c0-2.3-1.4-4.2-3.4-5V1.8"/><path d="M3.4 8.2h9.2"/></svg>',
  };

  const UNLOCK_SVGS = {
    unlocked: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 8.4 6.5 11.6 12.8 4.8"/></svg>',
    locked: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.2" y="7.2" width="9.6" height="6.6" rx="1.8"/><path d="M5.4 7.2V5.3a2.6 2.6 0 0 1 5.2 0v1.9"/></svg>',
  };

  function isItemUnlocked(cat, id) {
    return Boolean(window.MidwayAchievements && window.MidwayAchievements.isLit && window.MidwayAchievements.isLit(cat, id, state.data));
  }

  function renderUnlockBadgeHtml(cat, id, tr, extraCls) {
    const lit = isItemUnlocked(cat, id);
    const statusLabel = lit ? tr.unlockYes : tr.unlockNo;
    const cls = `card-unlock-badge${lit ? ' is-unlocked' : ' is-locked'}${extraCls ? ` ${extraCls}` : ''}`;
    return `<span class="${cls}" data-unlock-cat="${esc(cat)}" data-unlock-id="${esc(id)}" role="img" aria-label="${esc(statusLabel)}">
      <span class="unlock-ico-on">${UNLOCK_SVGS.unlocked}</span>
      <span class="unlock-ico-off">${UNLOCK_SVGS.locked}</span>
      <span class="unlock-tip" role="tooltip">${esc(statusLabel)}</span>
    </span>`;
  }

  function syncVisibleUnlockBadges(container) {
    if (!container) return;
    const tr = t();
    container.querySelectorAll('.card-unlock-badge[data-unlock-cat]').forEach((badge) => {
      const lit = isItemUnlocked(badge.dataset.unlockCat, badge.dataset.unlockId);
      const statusLabel = lit ? tr.unlockYes : tr.unlockNo;
      badge.classList.toggle('is-unlocked', lit);
      badge.classList.toggle('is-locked', !lit);
      badge.setAttribute('aria-label', statusLabel);
      const tip = badge.querySelector('.unlock-tip');
      if (tip) tip.textContent = statusLabel;
    });
  }

  // Official Patch 7.42a active Antiques (real cooldown actives, excluding zero-CD attribute toggles and passive-CD items).
  const ACTIVE_ANTIQUE_IDS = new Set([
    'item_dc_vermillion_robe',
    'item_dc_devils_will',
    'item_dc_arcanists_armor',
    'item_necronomicon_4',
    'item_dc_vindicators_axe',
    'item_watchers_gaze',
    'item_dc_trickster_cloak',
    'item_slippers_of_the_abyss',
    'item_wand_of_the_brine',
    'item_dc_havoc_hammer',
    'item_dc_force_boots',
    'item_dc_minotaur_horn',
  ]);

  // Official Patch 7.42a socket counts for all 31 Antiques (all have 2-8 sockets, so all support Augment Amplifier).
  const ANTIQUE_SOCKETS = {
    item_dc_vermillion_robe: 6,
    item_dc_devils_will: 3,
    item_dc_arcanists_armor: 7,
    item_dc_apex: 5,
    item_dc_trident: 6,
    item_dc_penta_edged_sword: 4,
    item_dc_ballista: 4,
    item_necronomicon_4: 2,
    item_dc_vindicators_axe: 5,
    item_watchers_gaze: 4,
    item_dc_trickster_cloak: 7,
    item_dc_giants_ring: 3,
    item_slippers_of_the_abyss: 6,
    item_dc_elven_tunic: 5,
    item_dc_telescope: 5,
    item_dc_spell_prism: 3,
    item_treads_of_ermacor: 7,
    item_wand_of_the_brine: 3,
    item_dc_havoc_hammer: 3,
    item_dc_princes_knife: 8,
    item_dc_paladin_sword: 4,
    item_dc_force_boots: 5,
    item_dc_timeless_relic: 3,
    item_dc_khanda: 5,
    item_dc_minotaur_horn: 5,
    item_dc_enchanted_quiver: 2,
    item_dc_quickening_charm: 2,
    item_dc_vambrace: 4,
    item_pelt_of_the_old_wolf: 3,
    item_dc_fairy_trinket: 2,
    item_dc_keen_optic: 2,
  };

  // Bundled official Valve in-game icons for generic augments, tools, rarity gears, and Event NPC affixes.
  const AUG_ICONS = {
    item_stat_bonus: './assets/augments/item_stat_bonus-95723c8f.png',
    item_active_bonus: './assets/augments/item_active_bonus-dac24a8b.png',
    item_extra_charge: './assets/augments/item_extra_charge-fe3cf4d7.png',
    support_all: './assets/augments/support_all-cb1e1fcf.png',
    tool_extract: './assets/augments/tool_extract-5c289a95.png',
    tool_upgrade: './assets/augments/tool_upgrade-50037bb7.png',
    tool_duplicate: './assets/augments/tool_duplicate-5f50ee73.png',
    tool_cleanse: './assets/augments/tool_cleanse-c3875e2e.png',
    tool_tune: './assets/augments/tool_tune-20ef8922.png',
    tool_fill: './assets/augments/tool_fill-ceba34bb.png',
    gear_common: './assets/augments/gear_common-3fd3e1d4.png',
    gear_uncommon: './assets/augments/gear_uncommon-ce753e69.png',
    gear_rare: './assets/augments/gear_rare-275e8053.png',
    gear_legendary: './assets/augments/gear_legendary-0b467a29.png',
    gear_ancient: './assets/augments/gear_ancient-966da9f1.png',
    gear_eldritch: './assets/augments/gear_eldritch-853cd7ab.png',
    npc_grow: './assets/augments/npc_grow-f6a37782.png',
    npc_shrink: './assets/augments/npc_shrink-8ff317d2.png',
    npc_cdr: './assets/augments/npc_cdr-c75b372f.svg',
    npc_aoe: './assets/augments/npc_aoe-ab3fd409.svg',
    npc_glasscannon: './assets/augments/npc_glasscannon-347768f5.svg',
    npc_hexed: './assets/augments/npc_hexed-7b3abd85.png',
    npc_spell_amp: './assets/augments/npc_spell_amp-aa17249a.svg',
    npc_magic_resist: './assets/augments/npc_magic_resist-8ee8a7ff.svg',
    npc_plunge_str_agi: './assets/augments/npc_plunge_str_agi-5b8ea407.png',
    npc_plunge_agi_int: './assets/augments/npc_plunge_agi_int-fe156478.png',
    eldritch: './assets/augments/eldritch-3d845ed7.svg',
  };

  const AUGMENT_TIERS_META = [
    {
      cls: 't0',
      icon: AUG_ICONS.gear_common,
      zh: '普通',
      en: 'Common',
      lvl: 'T1',
      oddsZh: '商店 ~61% · 卷轴 60%',
      oddsEn: 'Shop ~61% · Scroll 60%',
      howZh: '商店（500 金 / 附带 250 金）、宝箱、附魔卷轴',
      howEn: 'Shop (500g / 250g socketed), chests, enchantment scrolls',
    },
    {
      cls: 't1',
      icon: AUG_ICONS.gear_uncommon,
      zh: '罕见',
      en: 'Uncommon',
      lvl: 'T2',
      oddsZh: '商店 30% · 卷轴 25%',
      oddsEn: 'Shop 30% · Scroll 25%',
      howZh: '商店（第 2 回合起，1000 / 500 金）、宝箱、卷轴',
      howEn: 'Shop (Round 2+, 1000g / 500g), chests, scrolls',
    },
    {
      cls: 't2',
      icon: AUG_ICONS.gear_rare,
      zh: '稀有',
      en: 'Rare',
      lvl: 'T3',
      oddsZh: '商店 8% · 卷轴 12.5%',
      oddsEn: 'Shop 8% · Scroll 12.5%',
      howZh: '商店（第 2 回合起，1600 / 800 金）、宝箱、卷轴',
      howEn: 'Shop (Round 2+, 1600g / 800g), chests, scrolls',
    },
    {
      cls: 't3',
      icon: AUG_ICONS.gear_legendary,
      zh: '传说',
      en: 'Legendary',
      lvl: 'T4',
      oddsZh: '商店 1% 保底递增 · 卷轴 2.5%',
      oddsEn: 'Shop 1% escalating · Scroll 2.5%',
      howZh: '商店（2400 / 1200 金，升级树可翻倍概率）、宝箱',
      howEn: 'Shop (2400g / 1200g, ×2 with Upgrade Tree), chests',
    },
    {
      cls: 't4',
      icon: AUG_ICONS.gear_ancient,
      zh: '远古',
      en: 'Ancient',
      lvl: 'T5',
      oddsZh: '仅升级获取（无法直接刷出）',
      oddsEn: 'Upgrade-only (no direct drop)',
      howZh: '对传说词条使用「强化升级工具」升级获得（波戈可提供该工具）',
      howEn: 'Use an Augment Upgrader (also offered by Pogo) on a Legendary augment',
    },
    // Divine (level 6) and Immortal (level 7+) are defined in dark_carnival_game_mode_item_rarity.vdata without dedicated icons.
    {
      cls: 't4',
      icon: AUG_ICONS.gear_ancient,
      zh: '神圣',
      en: 'Divine',
      lvl: 'T6',
      oddsZh: '客户端已定义 · 获取方式待确认',
      oddsEn: 'Defined in client · source unconfirmed',
      howZh: '高于远古一级；鲁比克交易播报中也有「神圣强化」文案',
      howEn: 'One tier above Ancient; Rubick trade messages also mention a "Divine augment"',
    },
    {
      cls: 't4',
      icon: AUG_ICONS.gear_ancient,
      zh: '不朽',
      en: 'Immortal',
      lvl: 'T7+',
      oddsZh: '客户端已定义 · 获取方式待确认',
      oddsEn: 'Defined in client · source unconfirmed',
      howZh: '最高品质名称，7 级及以上均归为不朽',
      howEn: 'Highest rarity name, covering level 7 and above',
    },
    {
      cls: 'eld',
      icon: AUG_ICONS.gear_eldritch,
      zh: '邪异',
      en: 'Eldritch',
      lvl: '诅咒',
      lvlEn: 'Curse',
      oddsZh: '难度 3（宫廷小丑）起出现',
      oddsEn: 'Appears from Diff 3 (Jester)',
      howZh: '附着在普通词条或独占槽位；可用「强化净化工具」清除',
      howEn: 'Taints normal augments or fills a socket; remove with Augment Cleanser',
    },
  ];

  const GENERIC_AMP_TIERS = [null, '+15%', '+25%', '+35%', '+45%'];

  // Official AffixPool="Item" active augments from npc_items_affixes.txt & dark_carnival_game_mode.vdata.
  const GENERIC_ITEM_AUGMENTS = [
    {
      id: 'item_stat_bonus',
      icon: AUG_ICONS.item_stat_bonus,
      requiresActive: false,
      scope: 'all',
      labelKey: 'genericItemStatLabel',
      tipKey: 'genericItemStatTip',
      tiers: ['+25%', '+50%', '+75%', '+100%', '+125%'],
    },
    {
      id: 'item_active_bonus',
      icon: AUG_ICONS.item_active_bonus,
      requiresActive: true,
      scope: 'active',
      labelKey: 'genericItemActiveLabel',
      tipKey: 'genericItemActiveTip',
      tiers: ['+30%', '+55%', '+80%', '+105%', '+130%'],
    },
    {
      id: 'item_extra_charge',
      icon: AUG_ICONS.item_extra_charge,
      requiresActive: true,
      scope: 'active_cd',
      labelKey: 'genericItemChargeLabel',
      tipKey: 'genericItemChargeTip',
      tiers: [null, null, null, '+1', '+2'],
    },
    {
      id: 'support_all',
      icon: AUG_ICONS.support_all,
      requiresActive: false,
      scope: 'sockets2',
      labelKey: 'genericItemAmpLabel',
      tipKey: 'genericItemAmpTip',
      tiers: GENERIC_AMP_TIERS,
    },
  ];

  // Official socket tools from npc_items_custom.txt (official Patch 7.42a ZH/EN localization).
  const SOCKET_TOOLS = [
    {
      icon: AUG_ICONS.tool_extract,
      zh: '强化提取工具',
      en: 'Augment Extractor',
      descZh: '将已镶嵌的强化从装备槽位中取出并返回物品栏。',
      descEn: 'Removes a socketed augment from an item and returns it to your inventory.',
    },
    {
      icon: AUG_ICONS.tool_upgrade,
      zh: '强化升级工具',
      en: 'Augment Upgrader',
      descZh: '提升指定强化 1 级品质（普通 → 罕见 → 稀有 → 传说 → 远古；事件 NPC 词条不可升级）。',
      descEn: 'Upgrades a selected augment by 1 rarity tier (Common → Uncommon → Rare → Legendary → Ancient; Event NPC augments cannot be upgraded).',
    },
    {
      icon: AUG_ICONS.tool_duplicate,
      zh: '强化复制工具',
      en: 'Augment Duplicator',
      descZh: '复制一个指定的强化词条。',
      descEn: 'Creates a duplicate copy of a selected augment.',
    },
    {
      icon: AUG_ICONS.tool_cleanse,
      zh: '强化净化工具',
      en: 'Augment Cleanser',
      descZh: '清除普通词条附带的邪异效果；若对完全邪异强化使用则将其直接摧毁。',
      descEn: 'Removes Eldritch taint from a normal augment, or destroys a full Eldritch augment.',
    },
    // NPC-only services from dark_carnival_game_mode.vdata (m_vecScheduledAirlockEventNPCs / Groups).
    {
      icon: AUG_ICONS.tool_tune,
      zh: '调整强化',
      en: 'Tune Augments',
      npcZh: '仅由 NPC「老铁」提供',
      npcEn: 'Only from NPC Smitty',
      descZh: '把一件物品上的所有强化转化为影响同一个随机技能或纪念品，品质保持不变。可能在第 8–13 关出现。',
      descEn: 'Transforms all augments on an item to affect one random ability or souvenir; rarities stay the same. May appear in Rounds 8–13.',
    },
    {
      icon: AUG_ICONS.tool_fill,
      zh: '填满强化镶孔',
      en: 'Fill Augment Slots',
      npcZh: '仅由 NPC「老滑头」提供',
      npcEn: 'Only from NPC Shifty',
      descZh: '交出一件物品，2 关后归还，所有空镶孔都会填上强化。可能在第 5–10 关出现。',
      descEn: 'Leave an item and get it back 2 stages later with every empty augment slot filled. May appear in Rounds 5–10.',
    },
  ];

  // Official 20 Event NPC affixes from npc_items_affixes_event_npcs.txt (official Patch 7.42a ZH/EN names).
  const EVENT_NPC_AUGMENTS = [
    { icon: AUG_ICONS.npc_grow, zh: '长大', en: 'Grow', valZh: '+25% 最大生命值 · -15 移动速度', valEn: '+25% Max HP · -15 Move Speed' },
    { icon: AUG_ICONS.npc_shrink, zh: '缩小', en: 'Shrink', valZh: '+65 移动速度 · -10% 最大生命值', valEn: '+65 Move Speed · -10% Max HP' },
    { icon: AUG_ICONS.npc_cdr, isSvg: true, zh: '憨包的冷却时间减少', en: "Keeno's Cooldown Reduction", valZh: '+9% 冷却时间减少 · -30 作用范围', valEn: '+9% Cooldown Reduction · -30 AoE' },
    { icon: AUG_ICONS.npc_aoe, isSvg: true, zh: '憨包的作用范围', en: "Keeno's Area of Effect", valZh: '+65 作用范围 · -8% 冷却时间减少', valEn: '+65 AoE · -8% Cooldown Reduction' },
    { icon: AUG_ICONS.npc_glasscannon, isSvg: true, zh: '玻璃大炮', en: 'Glass Cannon', valZh: '+10% 伤害输出 · +10% 承受伤害', valEn: '+10% Outgoing · +10% Incoming Damage' },
    { icon: AUG_ICONS.npc_hexed, zh: '诅咒特价', en: 'Hexed Bargain', valZh: '-10% 商店花费 · -15% 最大魔法值', valEn: '-10% Shop Cost · -15% Max Mana' },
    { icon: AUG_ICONS.npc_spell_amp, isSvg: true, zh: '闪闪的技能增强', en: "Zappy's Spell Amplification", valZh: '+8% 技能增强', valEn: '+8% Spell Amplification' },
    { icon: AUG_ICONS.npc_magic_resist, isSvg: true, zh: '闪闪的魔法抗性', en: "Zappy's Magic Resistance", valZh: '+15% 魔法抗性', valEn: '+15% Magic Resistance' },
    { icon: AUG_ICONS.npc_plunge_str_agi, zh: '深潜（6 组合）', en: 'Plunge (6 pairs)', valZh: '+30 指定属性 · -20 另一属性（力/敏/智互换）', valEn: '+30 one stat · -20 another (STR/AGI/INT pairs)' },
    { icon: AUG_ICONS.npc_plunge_agi_int, zh: '浅溅（6 组合）', en: 'Splash (6 pairs)', valZh: '+10 指定属性 · -5 另一属性（力/敏/智互换）', valEn: '+10 one stat · -5 another (STR/AGI/INT pairs)' },
  ];

  // Official 11 Eldritch negative augments from dark_carnival_game_mode_modifiers.vdata (Common → Ancient).
  const ELDRITCH_AUGMENTS = [
    { zh: '移动速度', en: 'Move Speed', tiers: ['-4', '-8', '-12', '-16', '-20'] },
    { zh: '攻击力', en: 'Attack Damage', tiers: ['-5', '-10', '-15', '-20', '-25'] },
    { zh: '技能增强', en: 'Spell Amp', tiers: ['-1%', '-2%', '-3%', '-4%', '-5%'] },
    { zh: '攻击速度', en: 'Attack Speed', tiers: ['-5', '-10', '-15', '-20', '-25'] },
    { zh: '最大生命', en: 'Max Health', tiers: ['-30', '-60', '-90', '-120', '-150'] },
    { zh: '最大魔法', en: 'Max Mana', tiers: ['-30', '-60', '-90', '-120', '-150'] },
    { zh: '商店物品涨价', en: 'Item Cost Increase', tiers: ['+1%', '+2%', '+3%', '+4%', '+5%'] },
    { zh: '力量', en: 'Strength', tiers: ['-3', '-6', '-9', '-12', '-15'] },
    { zh: '敏捷', en: 'Agility', tiers: ['-3', '-6', '-9', '-12', '-15'] },
    { zh: '智力', en: 'Intelligence', tiers: ['-3', '-6', '-9', '-12', '-15'] },
    { zh: '全属性', en: 'All Stats', tiers: ['-2', '-4', '-6', '-8', '-10'] },
  ];

  function parseTierNum(raw) {
    if (!raw) return null;
    const m = /^([+-]?)(\d+(?:\.\d+)?)(.*)$/.exec(String(raw).trim());
    if (!m) return null;
    const sign = m[1] === '-' ? -1 : 1;
    return { signChar: m[1], val: sign * parseFloat(m[2]), suffix: m[3] || '' };
  }

  function formatExtrapolatedNum(n) {
    const r = Math.round(n * 100) / 100;
    return Number.isInteger(r) ? String(r) : r.toFixed(2).replace(/\.?0+$/, '');
  }

  // Mirror Dota 2 Source 2 linear extrapolation for Tier 5 Ancient (upgrade-only from Legendary).
  function calcAncientTier(tiers) {
    if (!Array.isArray(tiers) || tiers.length !== 4) return null;
    const t3 = parseTierNum(tiers[3]);
    if (!t3) return null;
    const t2 = parseTierNum(tiers[2]);
    const t1 = parseTierNum(tiers[1]);
    const t0 = parseTierNum(tiers[0]);
    let step = 0;
    if (t2 && t3.val !== t2.val) {
      step = t3.val - t2.val;
    } else if (t1 && t3.val !== t1.val) {
      step = (t3.val - t1.val) / 2;
    } else if (!t2 && !t1 && !t0) {
      step = t3.val;
    } else {
      return null;
    }
    const nextVal = t3.val + step;
    const prefix = nextVal > 0 && t3.signChar === '+' ? '+' : '';
    return `${prefix}${formatExtrapolatedNum(nextVal)}${t3.suffix}`;
  }

  function renderTierPills(tiers, tr) {
    const full = Array.isArray(tiers) && tiers.length === 4 ? [...tiers, calcAncientTier(tiers)] : (tiers || []);
    return full
      .map((val, idx) => {
        if (!val) return '';
        const rName = tr.rarities[idx] || '';
        return `<span class="tier-pill t${idx}" aria-label="${esc(rName)} ${esc(val)}">${esc(val)}<span class="tier-tip t${idx}" role="tooltip">${esc(rName)}</span></span>`;
      })
      .join('');
  }

  function renderHeroAvatarsHtml(heroNames) {
    if (!state.data || !state.data.heroes) return '';
    const byName = state.heroByName || (state.heroByName = new Map(state.data.heroes.map((h) => [h.name, h])));
    const list = (heroNames || []).map((nm) => byName.get(nm)).filter(Boolean);
    return list.map((h) => {
      const label = primaryName(h);
      return `<span class="ant-hero-avatar" title="${esc(label)}"><img src="${esc(h.portrait)}" alt="${esc(label)}" decoding="async"></span>`;
    }).join('');
  }

  function renderAntiqueHeroesSection(antique, tr) {
    const heroes = antique.heroes || [];
    const total = (state.data && state.data.heroes && state.data.heroes.length) || 31;
    const countText = heroes.length >= total ? tr.antAllHeroes(total) : `${heroes.length} / ${total}`;
    return `<div class="ant-heroes-section">
      <div class="ant-heroes-head">
        <span class="ant-heroes-title">${esc(tr.antHeroesTitle)}</span>
        <span class="skill-count-pill">${esc(countText)}</span>
      </div>
      <div class="ant-heroes-grid">${renderHeroAvatarsHtml(heroes)}</div>
    </div>`;
  }

  function renderAntiqueGenericAugments(antique, tr) {
    const isActive = ACTIVE_ANTIQUE_IDS.has(antique.id);
    const sockets = ANTIQUE_SOCKETS[antique.id] || 0;
    const applicable = GENERIC_ITEM_AUGMENTS.filter((g) => {
      if (g.requiresActive && !isActive) return false;
      if (g.scope === 'sockets2' && sockets < 2) return false;
      return true;
    });
    const rowsHtml = applicable
      .map((g) => `<div class="aug-item is-generic" title="${esc(tr[g.tipKey])}">
        <div class="aug-stat-row">
          <span class="aug-stat-label aug-label-with-tag"><img class="aug-row-ico" src="${esc(g.icon)}" alt="" decoding="async"><span class="aug-generic-tag">${esc(tr.genericPill)}</span><span>${esc(tr[g.labelKey])}</span></span>
          <div class="tier-pills">${renderTierPills(g.tiers, tr)}</div>
        </div>
      </div>`)
      .join('');
    const sockPillHtml = sockets
      ? `<span class="ant-socket-pill" title="${esc(tr.antSocketsTitle(sockets))}">${esc(tr.antSocketsFmt(sockets))}</span>`
      : '';
    return `<div class="ant-aug-section">
      <div class="ant-aug-head">
        <span class="ant-aug-title">${UI_SVGS.sparkle}<span>${esc(tr.antAugSection)}</span></span>
        <span class="ant-aug-pills">${sockPillHtml}<span class="skill-count-pill">${esc(tr.augCountFmt(applicable.length))}</span></span>
      </div>
      <div class="ant-aug-list">${rowsHtml}</div>
    </div>`;
  }

  function buildGenericAugmentsTab(tr) {
    const isEn = state.lang === 'en';
    const wrap = document.createElement('div');
    wrap.className = 'gen-page';

    const compatRowsHtml = (tr.compatRows || []).map((row) => `
      <tr>
        <td class="compat-cat">${esc(row.cat)}</td>
        <td class="compat-slot">${esc(row.slot)}</td>
        <td class="compat-target">${esc(row.target)}</td>
        <td class="compat-amp"><span class="compat-badge ${esc(row.ampCls)}">${esc(row.amp)}</span></td>
      </tr>`).join('');

    const tierCards = AUGMENT_TIERS_META.map((tm) => `
      <div class="gen-tier-card is-${tm.cls}">
        <div class="gen-tier-head">
          <span class="gen-tier-ico"><img src="${esc(tm.icon)}" alt="" decoding="async"></span>
          <div class="gen-tier-head-txt">
            <div class="gen-tier-name-row">
              <span class="gen-tier-name">${esc(isEn ? tm.en : tm.zh)}</span>
              <span class="gen-tier-lvl">${esc(isEn && tm.lvlEn ? tm.lvlEn : tm.lvl)}</span>
            </div>
            <div class="gen-tier-odds">${esc(isEn ? tm.oddsEn : tm.oddsZh)}</div>
          </div>
        </div>
        <div class="gen-tier-how">${esc(isEn ? tm.howEn : tm.howZh)}</div>
      </div>`).join('');

    const genericCards = GENERIC_ITEM_AUGMENTS.map((g) => {
      const scopeLabel = g.scope === 'active'
        ? tr.guideReqActive
        : g.scope === 'active_cd'
          ? tr.guideReqActiveCd
          : g.scope === 'sockets2'
            ? tr.guideReqSockets2
            : tr.guideAllItems;
      const scopeCls = g.scope === 'active' || g.scope === 'active_cd'
        ? ' is-active-only'
        : g.scope === 'sockets2'
          ? ' is-sockets2'
          : '';
      return `
      <article class="gen-card" id="gen-aug-${esc(g.id)}">
        <div class="gen-card-head">
          <span class="gen-card-ico"><img src="${esc(g.icon)}" alt="" decoding="async"></span>
          <div class="gen-card-title-wrap">
            <div class="gen-card-title">${esc(tr[g.labelKey])}</div>
            <span class="guide-scope-pill${scopeCls}">${esc(scopeLabel)}</span>
          </div>
        </div>
        <p class="gen-card-desc">${esc(tr[g.tipKey])}</p>
        <div class="gen-card-pills"><div class="tier-pills">${renderTierPills(g.tiers, tr)}</div></div>
      </article>`;
    }).join('');

    const toolCards = SOCKET_TOOLS.map((tool) => `
      <article class="gen-card is-tool">
        <div class="gen-card-head">
          <span class="gen-card-ico is-tool"><img src="${esc(tool.icon)}" alt="" decoding="async"></span>
          <div class="gen-card-title-wrap">
            <div class="gen-card-title">${esc(isEn ? tool.en : tool.zh)}</div>
            ${tool.npcZh ? `<span class="guide-scope-pill">${esc(isEn ? tool.npcEn : tool.npcZh)}</span>` : ''}
          </div>
        </div>
        <p class="gen-card-desc">${esc(isEn ? tool.descEn : tool.descZh)}</p>
      </article>`).join('');

    const npcCards = EVENT_NPC_AUGMENTS.map((n) => `
      <article class="gen-npc-card">
        <span class="gen-npc-ico${n.isSvg ? ' is-svg' : ''}"><img src="${esc(n.icon)}" alt="" decoding="async"></span>
        <div class="gen-npc-txt">
          <div class="gen-npc-name">${esc(isEn ? n.en : n.zh)}</div>
          <div class="gen-npc-val">${esc(isEn ? n.valEn : n.valZh)}</div>
        </div>
      </article>`).join('');

    const eldRows = ELDRITCH_AUGMENTS.map((e) => `
      <div class="guide-eld-row">
        <span class="guide-eld-head"><img class="guide-eld-ico" src="${esc(AUG_ICONS.eldritch)}" alt="" decoding="async"><span class="guide-eld-label">${esc(isEn ? e.en : e.zh)}</span></span>
        <div class="tier-pills">${renderTierPills(e.tiers, tr)}</div>
      </div>`).join('');

    wrap.innerHTML = `
      <section class="gen-section gen-hero-sec">
        <div class="gen-sec-head">
          <h2 class="gen-page-title">${esc(tr.genPageTitle)}</h2>
          <p class="gen-page-sub">${esc(tr.genPageSub)}</p>
        </div>
        <div class="gen-sub-head">
          <h3 class="gen-sub-title">${esc(tr.genSecCompat)}</h3>
          <p class="gen-sub-desc">${esc(tr.genSecCompatSub)}</p>
        </div>
        <div class="gen-compat-wrap">
          <table class="gen-compat-table">
            <thead>
              <tr>${(tr.compatCols || []).map((c) => `<th>${esc(c)}</th>`).join('')}</tr>
            </thead>
            <tbody>${compatRowsHtml}</tbody>
          </table>
        </div>
        <div class="gen-sub-head">
          <h3 class="gen-sub-title">${esc(tr.genSecTiers)}</h3>
          <p class="gen-sub-desc">${esc(tr.genSecTiersSub)}</p>
        </div>
        <div class="gen-tier-grid">${tierCards}</div>
      </section>
      <section class="gen-section">
        <div class="gen-sub-head">
          <h3 class="gen-sub-title">${esc(tr.guideSecGeneric)}</h3>
          <p class="gen-sub-desc">${esc(tr.guideSecGenericSub)}</p>
        </div>
        <div class="gen-grid-2">${genericCards}</div>
      </section>
      <section class="gen-section">
        <div class="gen-sub-head">
          <h3 class="gen-sub-title">${esc(tr.guideSecTools)}</h3>
          <p class="gen-sub-desc">${esc(tr.guideSecToolsSub)}</p>
        </div>
        <div class="gen-grid-3">${toolCards}</div>
      </section>
      <section class="gen-section">
        <div class="gen-sub-head">
          <h3 class="gen-sub-title">${esc(tr.guideSecNpc)}</h3>
          <p class="gen-sub-desc">${esc(tr.guideSecNpcSub)}</p>
        </div>
        <div class="gen-npc-grid">${npcCards}</div>
      </section>
      <section class="gen-section is-eldritch">
        <div class="gen-sub-head">
          <h3 class="gen-sub-title is-eldritch">${esc(tr.guideSecEldritch)}</h3>
          <p class="gen-sub-desc">${esc(tr.guideSecEldritchSub)}</p>
        </div>
        <div class="guide-eld-grid">${eldRows}</div>
      </section>`;
    return wrap;
  }

  // Safely render skill descriptions while preserving <mark class="dc-change"> and <strong> tags.
  function formatSkillRichText(raw) {
    if (!raw) return '';
    const safe = esc(raw)
      .replace(/&lt;mark class=&quot;dc-change&quot;&gt;/g, '<mark class="dc-change">')
      .replace(/&lt;\/mark&gt;/g, '</mark>')
      .replace(/&lt;strong&gt;/g, '<strong>')
      .replace(/&lt;\/strong&gt;/g, '</strong>');
    return safe
      .split(/\n{2,}/)
      .map((para) => `<p>${para.replace(/\n/g, '<br>')}</p>`)
      .join('');
  }

  function detectInitialLang() {
    try {
      const sp = new URLSearchParams(window.location.search);
      const q = (sp.get('lang') || '').toLowerCase();
      if (q === 'en' || q === 'zh') return q;
      const saved = window.localStorage.getItem('midway_lang');
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (_) {}
    return 'zh';
  }

  const state = {
    data: null,
    lang: detectInitialLang(),
    selectedHeroId: 'legion-commander',
    souvenirScope: 'hero', // 'hero' | 'hybrid' | 'flex'
    antiqueScope: 'hero',  // 'hero' | 'all'
    subtab: 'achievements',
  };

  // Remember per-tab scroll positions and sync with browser Back/Forward history.
  const tabScrollMap = new Map();
  let scrollSaveTimer = 0;
  let isRestoringScroll = false;

  function isModeWideTab(tab) {
    return tab === 'achievements' || tab === 'generic';
  }

  function normalizeTab(raw) {
    const k = String(raw || '').toLowerCase();
    if (k === 'achievements' || k === 'heroes' || k === 'souvenirs' || k === 'antiques' || k === 'generic') return k;
    if (k === 'skills' || k === 'augments') return 'heroes';
    return 'achievements';
  }

  function buildHash(heroId, subtab, svScope, antScope) {
    const tab = normalizeTab(subtab);
    if (isModeWideTab(tab)) return `#tab=${tab}`;
    if (tab === 'souvenirs' && (svScope === 'hybrid' || svScope === 'flex')) {
      return `#pool=${svScope}&tab=souvenirs`;
    }
    if (tab === 'antiques' && antScope === 'all') {
      return '#pool=all&tab=antiques';
    }
    return `#hero=${heroId}&tab=${tab}`;
  }

  function snapshotScrollY() {
    return Math.max(0, Math.round(window.scrollY || window.pageYOffset || 0));
  }

  function saveCurrentScrollToHistory() {
    if (isRestoringScroll || !state.data) return;
    const y = snapshotScrollY();
    tabScrollMap.set(state.subtab, y);
    try {
      const hash = window.location.hash || buildHash(state.selectedHeroId, state.subtab, state.souvenirScope, state.antiqueScope);
      history.replaceState({
        heroId: state.selectedHeroId,
        subtab: state.subtab,
        souvenirScope: state.souvenirScope,
        antiqueScope: state.antiqueScope,
        scrollY: y,
      }, '', hash);
    } catch (_) {}
  }

  function pushNavHistory(nextHeroId, nextTab, initialScrollY = 0, nextSvScope = state.souvenirScope, nextAntScope = state.antiqueScope) {
    saveCurrentScrollToHistory();
    try {
      history.pushState(
        { heroId: nextHeroId, subtab: nextTab, souvenirScope: nextSvScope, antiqueScope: nextAntScope, scrollY: initialScrollY },
        '',
        buildHash(nextHeroId, nextTab, nextSvScope, nextAntScope)
      );
    } catch (_) {}
  }

  function restoreScrollY(targetY) {
    const y = Math.max(0, Math.round(targetY || 0));
    isRestoringScroll = true;
    window.scrollTo({ top: y, behavior: 'instant' });
    requestAnimationFrame(() => {
      window.scrollTo({ top: y, behavior: 'instant' });
      setTimeout(() => { isRestoringScroll = false; }, 60);
    });
  }

  const dom = {
    heroTiles: new Map(),   // heroId -> { btn, nameEl, imgEl, hero }
    svPoolTiles: new Map(), // 'hybrid'|'flex' -> { btn, nameEl, countEl }
    antAllTile: null,       // { btn, nameEl, countEl }
    tabsBound: false,
    tabAntBtn: null,
    tabAntLabel: null,
    tabAntCount: null,
    tabSvBtn: null,
    tabSvLabel: null,
    tabSvCount: null,
    tabAugBtn: null,
    tabAugLabel: null,
    tabAugCount: null,
    tabAchBtn: null,
    tabAchLabel: null,
    tabGenBtn: null,
    tabGenLabel: null,
    achHost: null,
    genPanels: new Map(),
    panelCache: new Map(),  // `${lang}:${heroId}:${subtab}` -> { root, cards, emptyEl }
  };

  const preloadedUrls = new Set();
  const el = (id) => document.getElementById(id);
  const t = () => I18N[state.lang] || I18N.zh;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtGold(n) {
    return Number(n || 0).toLocaleString();
  }

  // Render blank-line separated blocks as paragraphs; blocks led by an ability tag start a new group.
  function formatEffect(text) {
    const tagRe = state.lang === 'zh' ? /(【[^】]+】)/g : /(\[[^\]]+\])/g;
    const leadRe = state.lang === 'zh' ? /^【/ : /^\[/;
    return String(text || '')
      .split(/\n\s*\n/)
      .map((block) => block.trim())
      .filter(Boolean)
      .map((block) => {
        const cls = leadRe.test(block) ? 'effect-p lead' : 'effect-p';
        return `<p class="${cls}">${esc(block).replace(tagRe, '<span class="effect-tag">$1</span>')}</p>`;
      })
      .join('');
  }

  function primaryName(item) {
    return state.lang === 'en' ? item.nameEn : item.name;
  }


  function preloadUrls(urls) {
    urls.forEach((u) => {
      if (!u || preloadedUrls.has(u)) return;
      preloadedUrls.add(u);
      const img = new Image();
      img.decoding = 'async';
      img.src = u;
    });
  }

  function collectAntiqueUrls(antiques) {
    const urls = [];
    antiques.forEach((a) => {
      urls.push(a.icon, a.recipe.recipeIcon);
      a.recipe.slots.forEach((sl) => {
        if (sl.type === 'item') urls.push(sl.item.icon);
        else sl.options.forEach((opt) => urls.push(opt.icon));
      });
      (a.upgradesInto || []).forEach((u) => urls.push(u.icon));
    });
    return urls;
  }

  // Recipe component inside a card: only Antique components support click-to-locate;
  // when opts.static is true (e.g. inside Hero hover popovers), all recipe nodes are strictly non-interactive.
  function renderCompNode(item, opts) {
    const isStatic = Boolean(opts && opts.static);
    const label = primaryName(item);
    const qtyTag = item.qty > 1 ? `<span class="qty-badge">×${item.qty}</span>` : '';
    const cls = item.isAntique ? 'recipe-icon-wrap is-ant' : 'recipe-icon-wrap';
    const isLink = item.isAntique && !isStatic;
    const interactive = isLink
      ? ` data-jump-antique="${esc(item.id)}" role="link" tabindex="0"`
      : '';
    return `
      <div class="recipe-node${isLink ? ' is-link' : ''}${isStatic ? ' is-static' : ''}"${interactive}>
        <div class="${cls}">
          <img src="${esc(item.icon)}" alt="${esc(label)}" decoding="async">
          ${qtyTag}
        </div>
        <div class="recipe-node-name">${esc(label)}</div>
        <div class="gold-tag"><span class="gold-dot"></span>${fmtGold(item.cost)}</div>
      </div>`;
  }

  function renderRecipeFlow(rec, opts) {
    const tr = t();
    const isStatic = Boolean(opts && opts.static);
    const parts = [];
    rec.slots.forEach((slot) => {
      if (slot.type === 'item') {
        parts.push(renderCompNode(slot.item, opts));
      } else {
        const optsHtml = slot.options
          .map((opt) => renderCompNode(opt, opts))
          .join('<span class="choice-slash">/</span>');
        parts.push(`
          <div class="choice-group">
            <div class="choice-label">${esc(tr.choicePickOne)}</div>
            <div class="choice-row">${optsHtml}</div>
          </div>`);
      }
    });

    if (rec.recipeCost > 0) {
      parts.push(`
        <div class="recipe-node is-scroll-node${isStatic ? ' is-static' : ''}">
          <div class="recipe-icon-wrap is-scroll">
            <img src="${esc(rec.recipeIcon)}" alt="${esc(tr.scroll)}" decoding="async">
          </div>
          <div class="recipe-node-name">${esc(tr.scroll)}</div>
          <div class="gold-tag"><span class="gold-dot"></span>${fmtGold(rec.recipeCost)}</div>
        </div>`);
    }

    const chain = parts.join('<span class="op-sym">+</span>');
    if (isStatic) {
      return `<div class="recipe-flow is-static-recipe">${chain}</div>`;
    }
    return `
      <div class="recipe-box">
        <div class="recipe-box-head">
          <span class="recipe-box-title">${esc(tr.popRecipe)}</span>
          <span class="recipe-total-pill">
            <span class="recipe-total-label">${esc(tr.total)}</span>
            <span class="recipe-total-val"><span class="gold-dot"></span>${fmtGold(rec.totalCost)}</span>
          </span>
        </div>
        <div class="recipe-flow">${chain}</div>
      </div>`;
  }

  // Data build tag: client build number + date, linking to the tracked game-file update it was taken from.
  function renderBuildPill() {
    const pill = el('build-pill');
    const m = state.data && state.data.meta;
    if (!pill || !m || !m.build) return;
    const tr = t();
    pill.textContent = tr.buildBadge(m);
    pill.title = tr.buildTitle(m);
    pill.href = m.buildUrl;
    pill.hidden = false;
  }

  function applyStaticChromeLanguage() {
    const tr = t();
    document.documentElement.lang = tr.htmlLang;
    document.title = tr.docTitle;
    el('brand-title').textContent = tr.brandTitle;
    el('patch-pill').textContent = tr.patchBadge;
    renderBuildPill();
    el('hero-roster').setAttribute('aria-label', tr.rosterAria);
    const searchInput = el('nav-search-input');
    if (searchInput) {
      searchInput.placeholder = tr.searchPlaceholder;
      searchInput.setAttribute('aria-label', tr.searchAria);
    }
    const searchClear = el('nav-search-clear');
    if (searchClear) searchClear.setAttribute('aria-label', tr.searchClear);
    const btt = el('back-to-top');
    if (btt) btt.setAttribute('aria-label', tr.backToTop);
    const bttTip = el('back-to-top-tip');
    if (bttTip) bttTip.textContent = tr.backToTop;
    const ft = el('site-footer');
    if (ft) {
      ft.innerHTML = `
        <div class="footer-sources">
          <strong>${esc(tr.footerSourceTitle)}</strong>
          <a href="https://github.com/SteamDatabase/GameTracking-Dota2" target="_blank" rel="noopener noreferrer">${esc(tr.footerSrcSteamDb)}</a>
          <span>·</span>
          <a href="https://www.dota2.com/" target="_blank" rel="noopener noreferrer">${esc(tr.footerSrcDotaApi)}</a>
          <span>·</span>
          <a href="https://store.steampowered.com/app/570/Dota_2/" target="_blank" rel="noopener noreferrer">${esc(tr.footerSrcSteamCdn)}</a>
          <span>·</span>
          <a href="https://dota2-event-guide.momen.vip/" target="_blank" rel="noopener noreferrer">${esc(tr.footerSrcMomen)}</a>
          <span>·</span>
          <a href="https://midwaywiki.com/" target="_blank" rel="noopener noreferrer">${esc(tr.footerSrcMidwayWiki)}</a>
        </div>
        <div class="footer-repo"><a href="https://github.com/highestop/dota2-midway-of-madness" target="_blank" rel="noopener noreferrer">${esc(tr.footerRepo)}</a></div>
        <div class="footer-disclaimer">${esc(tr.footerDisclaimer)}</div>`;
    }
    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });
  }

  function buildHeroRosterOnce() {
    const roster = el('hero-roster');
    const frag = document.createDocumentFragment();

    state.data.heroes.forEach((h) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hero-tile';
      btn.dataset.heroId = h.id;
      btn.dataset.search = `${h.name} ${h.nameEn}`.toLowerCase();
      btn.innerHTML = `
        <div class="hero-tile-img">
          <img src="${esc(h.portrait)}" alt="${esc(h.name)}" decoding="async">
        </div>
        <div class="hero-tile-meta">
          <span class="hero-tile-name"></span>
          <span class="hero-tile-counts">${h.antiqueCount}/${h.souvenirCount}</span>
        </div>`;
      const nameEl = btn.querySelector('.hero-tile-name');
      const imgEl = btn.querySelector('img');
      dom.heroTiles.set(h.id, { btn, nameEl, imgEl, hero: h });
      frag.appendChild(btn);
    });

    // Two Souvenir-tab-only pool tiles filling the final 2 slots of the 11x3 roster grid (31 heroes + 2 pools = 33).
    dom.svPoolTiles.clear();
    const hybridCount = state.data.souvenirs.filter((s) => s.kind === 'hybrid').length;
    const flexCount = state.data.souvenirs.filter((s) => s.kind === 'flex').length;
    [
      { key: 'hybrid', count: hybridCount, svg: SV_KIND_SVGS.hybrid },
      { key: 'flex', count: flexCount, svg: SV_KIND_SVGS.flex },
    ].forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `hero-tile is-sv-pool pool-${p.key}`;
      btn.dataset.svPool = p.key;
      btn.hidden = true;
      btn.innerHTML = `
        <div class="hero-pool-bg" aria-hidden="true">${p.svg}</div>
        <div class="hero-tile-meta">
          <span class="hero-tile-name"></span>
          <span class="hero-tile-counts">${p.count}</span>
        </div>`;
      const nameEl = btn.querySelector('.hero-tile-name');
      const countEl = btn.querySelector('.hero-tile-counts');
      dom.svPoolTiles.set(p.key, { btn, nameEl, countEl });
      frag.appendChild(btn);
    });

    // Antiques-tab-only "All" tile sitting at the end of the roster (31 heroes + All = 32).
    const allAntBtn = document.createElement('button');
    allAntBtn.type = 'button';
    allAntBtn.className = 'hero-tile is-sv-pool is-ant-pool pool-all';
    allAntBtn.dataset.antPool = 'all';
    allAntBtn.hidden = true;
    allAntBtn.innerHTML = `
      <div class="hero-pool-bg" aria-hidden="true">${SV_KIND_SVGS.allAntiques}</div>
      <div class="hero-tile-meta">
        <span class="hero-tile-name"></span>
        <span class="hero-tile-counts">${state.data.antiques.length}</span>
      </div>`;
    dom.antAllTile = {
      btn: allAntBtn,
      nameEl: allAntBtn.querySelector('.hero-tile-name'),
      countEl: allAntBtn.querySelector('.hero-tile-counts'),
    };
    frag.appendChild(allAntBtn);

    roster.replaceChildren(frag);
  }

  function updateHeroRosterState() {
    const tr = t();
    const isSvTab = state.subtab === 'souvenirs';
    const isAntTab = state.subtab === 'antiques';
    const heroActive = (!isSvTab || state.souvenirScope === 'hero') && (!isAntTab || state.antiqueScope === 'hero');
    dom.heroTiles.forEach(({ btn, nameEl, imgEl, hero }, hid) => {
      const label = primaryName(hero);
      if (nameEl.textContent !== label) nameEl.textContent = label;
      imgEl.alt = label;
      btn.title = tr.heroTitleFmt(hero);
      btn.classList.toggle('active', heroActive && hid === state.selectedHeroId);
    });
    dom.svPoolTiles.forEach(({ btn, nameEl }, poolKey) => {
      btn.hidden = !isSvTab;
      const label = poolKey === 'hybrid' ? tr.svHybrid : tr.svFlex;
      if (nameEl.textContent !== label) nameEl.textContent = label;
      btn.title = poolKey === 'hybrid' ? tr.svPoolHybridTitle : tr.svPoolFlexTitle;
      btn.classList.toggle('active', isSvTab && state.souvenirScope === poolKey);
    });
    if (dom.antAllTile) {
      const { btn, nameEl } = dom.antAllTile;
      btn.hidden = !isAntTab;
      if (nameEl.textContent !== tr.antPoolAll) nameEl.textContent = tr.antPoolAll;
      btn.title = tr.antPoolAllTitle(state.data.antiques.length);
      btn.classList.toggle('active', isAntTab && state.antiqueScope === 'all');
    }
  }

  function revealActiveHero() {
    const roster = el('hero-roster');
    let tile = dom.heroTiles.get(state.selectedHeroId);
    if (state.subtab === 'souvenirs' && state.souvenirScope !== 'hero') {
      tile = dom.svPoolTiles.get(state.souvenirScope);
    } else if (state.subtab === 'antiques' && state.antiqueScope === 'all') {
      tile = dom.antAllTile;
    }
    if (!roster || !tile || roster.scrollWidth <= roster.clientWidth) return;
    const r = roster.getBoundingClientRect();
    const b = tile.btn.getBoundingClientRect();
    if (b.left >= r.left && b.right <= r.right) return;
    roster.scrollTo({ left: roster.scrollLeft + (b.left - r.left) - (r.width - b.width) / 2, behavior: 'smooth' });
  }

  function bindTabElsOnce() {
    if (dom.tabsBound) return;
    dom.tabAntBtn = el('tab-ant-btn');
    dom.tabAntLabel = el('tab-ant-label');
    dom.tabAntCount = el('tab-ant-count');
    dom.tabSvBtn = el('tab-sv-btn');
    dom.tabSvLabel = el('tab-sv-label');
    dom.tabSvCount = el('tab-sv-count');
    dom.tabAugBtn = el('tab-aug-btn');
    dom.tabAugLabel = el('tab-aug-label');
    dom.tabAugCount = el('tab-aug-count');
    dom.tabAchBtn = el('tab-ach-btn');
    dom.tabAchLabel = el('tab-ach-label');
    dom.tabGenBtn = el('tab-gen-btn');
    dom.tabGenLabel = el('tab-gen-label');
    dom.tabsBound = true;
  }

  // ---------------------------------------------------------------------------
  // Cascading item popovers: hovering a page item shows a quick preview of its
  // attributes, recipe, and upgrades. Clicking a non-jump item inside a popover
  // (or on a card/workbench) opens the next level and pins the stack so it will
  // not close accidentally on mouseout. Antiques on the current page still jump
  // directly to their card on click.
  // ---------------------------------------------------------------------------
  const MAX_POP_DEPTH = 6;
  const pop = { levels: [], pinned: false, showTimer: 0, hideTimer: 0 };

  function antiqueById(id) {
    if (!state.antById) state.antById = new Map(state.data.antiques.map((a) => [a.id, a]));
    return state.antById.get(id);
  }

  function heroAntiques(hero) {
    if (!hero) return allAntiquesSorted();
    return state.data.antiques
      .filter((a) => (a.heroes || []).includes(hero.name))
      .sort((x, y) => y.cost - x.cost);
  }

  function getAntiquesForSelection(hero, scope) {
    if (scope === 'all') return allAntiquesSorted();
    return heroAntiques(hero);
  }

  function isCurrentHeroAntique(id) {
    if (state.subtab === 'antiques' && state.antiqueScope === 'all') {
      return Boolean(antiqueById(id));
    }
    const hero = state.data.heroes.find((h) => h.id === state.selectedHeroId);
    return Boolean(hero && heroAntiques(hero).some((x) => x.id === id));
  }

  function popItemNode(id, qty, inBuildsInto) {
    const a = antiqueById(id);
    const it = a || (state.data.items || {})[id];
    if (!it) return '';
    const label = primaryName(it);
    const unit = a ? a.cost : it.cost;
    let attrs = '';
    let extraCls = '';
    if (a) {
      extraCls = ' is-link';
      attrs = ` data-pop-item="${esc(id)}" data-jump-antique="${esc(id)}" role="link" tabindex="0"`;
    }
    return `
      <div class="pop-node${a ? ' is-ant' : ''}${extraCls}"${attrs}>
        <div class="pop-icon"><img src="${esc(it.icon)}" alt="" decoding="async">${qty > 1 ? `<span class="qty-badge">×${qty}</span>` : ''}</div>
        <div class="pop-node-name">${esc(label)}</div>
        <div class="gold-tag"><span class="gold-dot"></span>${fmtGold(unit * (qty || 1))}</div>
      </div>`;
  }

  function popScrollNode(cost) {
    const tr = t();
    const icon = state.data.antiques[0].recipe.recipeIcon;
    return `
      <div class="pop-node is-scroll-node">
        <div class="pop-icon is-scroll"><img src="${esc(icon)}" alt="" decoding="async"></div>
        <div class="pop-node-name">${esc(tr.scroll)}</div>
        <div class="gold-tag"><span class="gold-dot"></span>${fmtGold(cost)}</div>
      </div>`;
  }

  // sourceId: the item whose card or popover the hovered icon sits in; it is left out of "Also builds into".
  function buildPopHtml(id, sourceId) {
    const tr = t();
    const a = antiqueById(id);
    const it = a || (state.data.items || {})[id];
    if (!it) return '';
    const plus = '<span class="pop-op">+</span>';

    // 1. Item attributes & effects (shown first, above recipe)
    const statsList = !a ? (state.lang === 'en' ? it.statsEn : it.stats) : null;
    const effectText = a
      ? (state.lang === 'en' ? a.effectEn : a.effect)
      : (state.lang === 'en' ? it.effectEn : it.effect);
    const statsHtml = (statsList && statsList.length)
      ? `<div class="pop-stats">${statsList.map((s) => `<span class="pop-stat">${esc(s)}</span>`).join('')}</div>`
      : '';
    const effectHtml = effectText ? `<div class="pop-effect">${formatEffect(effectText)}</div>` : '';
    const attrsHtml = (statsHtml || effectHtml)
      ? `<div class="pop-section pop-attrs">${statsHtml}${effectHtml}</div>`
      : '';

    // 2. Recipe
    let recipeHtml = '';
    if (a) {
      const parts = a.recipe.slots.map((sl) => (sl.type === 'item'
        ? popItemNode(sl.item.id, sl.item.qty)
        : `<div class="pop-choice"><div class="choice-label">${esc(tr.choicePickOne)}</div><div class="pop-choice-row">${sl.options
            .map((o) => popItemNode(o.id, o.qty))
            .join('<span class="pop-op">/</span>')}</div></div>`));
      if (a.recipe.recipeCost > 0) parts.push(popScrollNode(a.recipe.recipeCost));
      recipeHtml = `<div class="pop-flow">${parts.join(plus)}</div>`;
    } else if (it.recipe) {
      const parts = it.recipe.parts.map((pt) => popItemNode(pt.id, pt.qty));
      if (it.recipe.recipeCost > 0) parts.push(popScrollNode(it.recipe.recipeCost));
      recipeHtml = `<div class="pop-flow">${parts.join(plus)}</div>`;
    } else {
      recipeHtml = `<div class="pop-empty">${esc(tr.popBasic)}</div>`;
    }

    // 3. Also builds into: only other Antiques whose recipe uses this item (excluding sourceId).
    const buildsInto = state.data.antiques
      .filter((x) => x.id !== sourceId && x.recipe.slots.some((sl) => (sl.type === 'item' ? [sl.item] : sl.options).some((o) => o.id === id)))
      .sort((x, y) => y.cost - x.cost)
      .map((x) => x.id);
    const buildsHtml = buildsInto.length
      ? `
      <div class="pop-section">
        <div class="pop-label">${esc(tr.popBuildsInto)}</div>
        <div class="pop-flow">${buildsInto.map((u) => popItemNode(u, 1, true)).join('<span class="pop-op is-gap" aria-hidden="true">+</span>')}</div>
      </div>`
      : '';

    return `
      <div class="pop-head">
        <div class="pop-head-icon${a ? ' is-ant' : ''}"><img src="${esc(it.icon)}" alt="" decoding="async"></div>
        <div class="pop-head-text">
          <div class="pop-title">${esc(primaryName(it))}</div>
          <div class="gold-tag"><span class="gold-dot"></span>${fmtGold(it.cost)}</div>
        </div>
        <button type="button" class="pop-close" data-pop-close="1" aria-label="${esc(tr.popClose)}">×</button>
      </div>
      ${attrsHtml}
      <div class="pop-section">
        <div class="pop-label">${esc(tr.popRecipe)}</div>
        ${recipeHtml}
      </div>
      ${buildsHtml}`;
  }

  function popLevelOf(node) {
    if (!node) return -1;
    for (let i = pop.levels.length - 1; i >= 0; i -= 1) {
      if (pop.levels[i].el.contains(node)) return i;
    }
    return -1;
  }

  function setPopPinned(flag) {
    pop.pinned = Boolean(flag);
    pop.levels.forEach((lvl) => lvl.el.classList.toggle('is-pinned', pop.pinned));
  }

  function closePopFrom(startLevel) {
    for (let i = pop.levels.length - 1; i >= startLevel; i -= 1) {
      const lvl = pop.levels[i];
      if (lvl.anchor && i > 0) lvl.anchor.classList.remove('is-pop-active');
      lvl.el.remove();
    }
    if (startLevel < pop.levels.length) pop.levels.length = startLevel;
    if (!pop.levels.length) pop.pinned = false;
  }

  function placePopoverAroundRect(popEl, r, opts) {
    const pad = (opts && opts.pad != null) ? opts.pad : 12;
    const gap = (opts && opts.gap != null) ? opts.gap : 8;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    popEl.style.maxHeight = '';
    popEl.style.maxWidth = '';
    popEl.style.left = '0px';
    popEl.style.top = '0px';

    let pw = popEl.offsetWidth;
    let ph = popEl.offsetHeight;

    const spaceBelow = Math.max(0, vh - pad - (r.bottom + gap));
    const spaceAbove = Math.max(0, r.top - gap - pad);
    const spaceRight = Math.max(0, vw - pad - (r.right + gap));
    const spaceLeft = Math.max(0, r.left - gap - pad);

    const clampX = (w) => Math.max(pad, Math.min(r.left + r.width / 2 - w / 2, vw - w - pad));
    const clampY = (h) => Math.max(pad, Math.min(r.top + r.height / 2 - h / 2, vh - h - pad));

    let left;
    let top;
    let placement;

    if (ph <= spaceBelow) {
      placement = 'below';
      top = r.bottom + gap;
      left = clampX(pw);
    } else if (ph <= spaceAbove) {
      placement = 'above';
      top = r.top - gap - ph;
      left = clampX(pw);
    } else if (pw <= spaceRight || pw <= spaceLeft) {
      if (pw <= spaceRight && (spaceRight >= spaceLeft || pw > spaceLeft)) {
        placement = 'right';
        left = r.right + gap;
      } else {
        placement = 'left';
        left = r.left - gap - pw;
      }
      top = clampY(ph);
    } else {
      const maxVert = Math.max(spaceBelow, spaceAbove);
      const maxHoriz = Math.max(spaceRight, spaceLeft);
      if (maxVert >= 120 || maxVert >= maxHoriz) {
        const useBelow = spaceBelow >= spaceAbove;
        const availH = Math.floor(useBelow ? spaceBelow : spaceAbove);
        if (availH > 0) popEl.style.maxHeight = `${availH}px`;
        pw = popEl.offsetWidth;
        ph = popEl.offsetHeight;
        left = clampX(pw);
        if (useBelow) {
          placement = 'below';
          top = r.bottom + gap;
        } else {
          placement = 'above';
          top = r.top - gap - ph;
        }
      } else {
        const useRight = spaceRight >= spaceLeft;
        const availW = Math.floor(useRight ? spaceRight : spaceLeft);
        if (availW > 0) popEl.style.maxWidth = `${availW}px`;
        pw = popEl.offsetWidth;
        ph = popEl.offsetHeight;
        top = clampY(ph);
        if (useRight) {
          placement = 'right';
          left = r.right + gap;
        } else {
          placement = 'left';
          left = r.left - gap - pw;
        }
      }
    }

    popEl.style.left = `${Math.round(left)}px`;
    popEl.style.top = `${Math.round(top)}px`;
    popEl.dataset.placement = placement;
    return placement;
  }

  window.__placePopover = placePopoverAroundRect;

  function positionPopLevel(levelIdx, anchor, pEl) {
    const gap = 8;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (levelIdx === 0) {
      placePopoverAroundRect(pEl, anchor.getBoundingClientRect(), { pad: gap, gap });
      pEl.style.zIndex = String(100 + levelIdx);
      return;
    }

    pEl.style.maxHeight = '';
    pEl.style.maxWidth = '';
    pEl.style.left = '0px';
    pEl.style.top = '0px';
    const w = pEl.offsetWidth;
    const h = pEl.offsetHeight;

    const parentRect = pop.levels[levelIdx - 1].el.getBoundingClientRect();
    const box = anchor.getBoundingClientRect();
    const sideGap = 6;
    if (parentRect.right + sideGap + w <= vw - gap) {
      pEl.style.left = `${Math.round(parentRect.right + sideGap)}px`;
      pEl.style.top = `${Math.round(Math.max(gap, Math.min(box.top - 12, vh - h - gap)))}px`;
      pEl.dataset.placement = 'right';
    } else if (parentRect.left - sideGap - w >= gap) {
      pEl.style.left = `${Math.round(parentRect.left - sideGap - w)}px`;
      pEl.style.top = `${Math.round(Math.max(gap, Math.min(box.top - 12, vh - h - gap)))}px`;
      pEl.dataset.placement = 'left';
    } else {
      // Narrow viewport or deep chain: place around the trigger node without covering it.
      placePopoverAroundRect(pEl, box, { pad: gap, gap: sideGap });
    }
    pEl.style.zIndex = String(100 + levelIdx);
  }

  function buildHeroesPopHtml(antiqueId) {
    const tr = t();
    const a = antiqueById(antiqueId);
    if (!a) return '';
    const allowed = new Set(a.heroes || []);
    const heroes = state.data.heroes.filter((h) => allowed.has(h.name));
    if (!heroes.length) return '';
    const grid = heroes.map((h) => {
      const label = primaryName(h);
      return `
        <button type="button" class="pop-hero-btn" data-pop-select-hero="${esc(h.id)}" data-pop-target-antique="${esc(a.id)}" title="${esc(label)}">
          <div class="pop-hero-img"><img src="${esc(h.portrait)}" alt="${esc(label)}" decoding="async"></div>
          <div class="pop-hero-name">${esc(label)}</div>
        </button>`;
    }).join('');
    return `
      <div class="pop-head">
        <div class="pop-head-icon is-ant"><img src="${esc(a.icon)}" alt="" decoding="async"></div>
        <div class="pop-head-text">
          <div class="pop-title">${esc(primaryName(a))}</div>
          <div class="gold-tag"><span class="gold-dot"></span>${fmtGold(a.cost)}</div>
        </div>
        <button type="button" class="pop-close" data-pop-close="1" aria-label="${esc(tr.popClose)}">×</button>
      </div>
      <div class="pop-section">
        <div class="pop-label">${esc(tr.popEligibleHeroes(heroes.length))}</div>
        <div class="pop-hero-grid">${grid}</div>
      </div>`;
  }

  function showPopLevel(levelIdx, anchor, pin) {
    clearTimeout(pop.hideTimer);
    clearTimeout(pop.showTimer);
    if (levelIdx >= MAX_POP_DEPTH) levelIdx = MAX_POP_DEPTH - 1;
    const heroesAntId = anchor.dataset.popHeroes;
    const itemId = heroesAntId || anchor.dataset.popItem;
    if (!itemId) return;

    let sourceId = null;
    if (levelIdx === 0) {
      const owner = anchor.closest('.ant-card');
      sourceId = owner ? owner.id.replace(/^ant-/, '') : null;
    } else if (pop.levels[levelIdx - 1]) {
      sourceId = pop.levels[levelIdx - 1].itemId;
    }

    if (pop.levels[levelIdx] && pop.levels[levelIdx].anchor === anchor) {
      if (pin) setPopPinned(true);
      return;
    }

    const html = heroesAntId ? buildHeroesPopHtml(heroesAntId) : buildPopHtml(itemId, sourceId);
    if (!html) return;

    closePopFrom(levelIdx);

    const pEl = document.createElement('div');
    pEl.className = 'item-pop';
    pEl.dataset.popLevel = String(levelIdx);
    pEl.setAttribute('role', 'tooltip');
    pEl.innerHTML = html;
    document.body.appendChild(pEl);

    if (levelIdx > 0) anchor.classList.add('is-pop-active');
    pop.levels.push({ el: pEl, anchor, itemId, sourceId });
    if (pin || pop.pinned) setPopPinned(true);
    positionPopLevel(levelIdx, anchor, pEl);
    pEl.classList.add('is-open');
  }

  function hidePop() {
    clearTimeout(pop.showTimer);
    clearTimeout(pop.hideTimer);
    closePopFrom(0);
  }

  window.__hideItemPop = hidePop;

  function selectHeroAntiques(heroId, antiqueId) {
    if (!state.data.heroes.some((h) => h.id === heroId)) return;
    hidePop();
    pushNavHistory(heroId, 'antiques', 0, state.souvenirScope, 'hero');
    state.selectedHeroId = heroId;
    state.antiqueScope = 'hero';
    state.subtab = 'antiques';
    updateHeroRosterState();
    revealActiveHero();
    renderStage();
    if (antiqueId) {
      requestAnimationFrame(() => jumpToAntique(antiqueId));
    }
  }

  let smoothScrollRaf = 0;
  let smoothScrollCleanup = null;

  function cancelSmoothScroll() {
    if (smoothScrollRaf) {
      cancelAnimationFrame(smoothScrollRaf);
      smoothScrollRaf = 0;
    }
    if (smoothScrollCleanup) {
      smoothScrollCleanup();
      smoothScrollCleanup = null;
    }
  }

  function smoothScrollTo(rawTop, onDone) {
    cancelSmoothScroll();
    const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const destY = Math.max(0, Math.min(maxY, Math.round(rawTop || 0)));
    const startY = window.scrollY || window.pageYOffset || 0;
    const delta = destY - startY;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || Math.abs(delta) < 2) {
      window.scrollTo(0, destY);
      if (typeof onDone === 'function') onDone();
      return;
    }
    const duration = Math.min(480, Math.max(240, Math.round(200 + Math.abs(delta) * 0.14)));
    const startTime = performance.now();
    const easeOutCubic = (p) => 1 - Math.pow(1 - p, 3);

    const onUserInterrupt = () => cancelSmoothScroll();
    const onKeyInterrupt = (ev) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(ev.key)) {
        cancelSmoothScroll();
      }
    };
    window.addEventListener('wheel', onUserInterrupt, { passive: true });
    window.addEventListener('touchstart', onUserInterrupt, { passive: true });
    window.addEventListener('keydown', onKeyInterrupt, { passive: true });
    smoothScrollCleanup = () => {
      window.removeEventListener('wheel', onUserInterrupt);
      window.removeEventListener('touchstart', onUserInterrupt);
      window.removeEventListener('keydown', onKeyInterrupt);
    };

    const step = (now) => {
      const p = Math.min(1, (now - startTime) / duration);
      const y = Math.round(startY + delta * easeOutCubic(p));
      window.scrollTo(0, y);
      if (p < 1) {
        smoothScrollRaf = requestAnimationFrame(step);
      } else {
        smoothScrollRaf = 0;
        if (smoothScrollCleanup) {
          smoothScrollCleanup();
          smoothScrollCleanup = null;
        }
        if (typeof onDone === 'function') onDone();
      }
    };
    smoothScrollRaf = requestAnimationFrame(step);
  }

  window.__smoothScrollTo = smoothScrollTo;

  function flashElement(node) {
    if (!node) return;
    node.classList.remove('is-flash');
    void node.offsetWidth;
    node.classList.add('is-flash');
    clearTimeout(node._flashTimer);
    const ms = (node.classList.contains('hero-tile') || node.classList.contains('ach-badge')) ? 1850 : 1250;
    node._flashTimer = setTimeout(() => node.classList.remove('is-flash'), ms);
  }

  function scrollOffsetTop() {
    const tb = document.querySelector('.topbar');
    const h = tb ? tb.getBoundingClientRect().height : 64;
    return Math.max(stickyMetrics.stageTop || 0, Math.round(h));
  }

  function scrollElementToCenter(node, onDone) {
    if (!node) return;
    const topbarH = scrollOffsetTop();
    const rect = node.getBoundingClientRect();
    const availH = Math.max(120, window.innerHeight - topbarH);
    const targetTop = rect.height >= availH - 28
      ? rect.top + window.scrollY - topbarH - 14
      : rect.top + window.scrollY - topbarH - (availH - rect.height) / 2;
    smoothScrollTo(Math.max(0, Math.round(targetTop)), onDone);
  }

  function jumpToAntique(id) {
    if (state.subtab !== 'antiques') {
      state.subtab = 'antiques';
      renderStage();
    }
    let card = document.getElementById(`ant-${id}`);
    if (!card || !el('stage-content').contains(card)) {
      if (state.antiqueScope !== 'all') {
        state.antiqueScope = 'all';
        try {
          history.replaceState(
            { heroId: state.selectedHeroId, subtab: state.subtab, souvenirScope: state.souvenirScope, antiqueScope: state.antiqueScope, scrollY: snapshotScrollY() },
            '',
            buildHash(state.selectedHeroId, state.subtab, state.souvenirScope, state.antiqueScope)
          );
        } catch (_) {}
        updateHeroRosterState();
        renderStage();
        revealActiveHero();
        card = document.getElementById(`ant-${id}`);
      }
    }
    if (!card || !el('stage-content').contains(card)) return;
    hidePop();
    scrollElementToCenter(card, () => flashElement(card));
  }

  function jumpToSouvenir(id) {
    if (state.subtab !== 'souvenirs') {
      state.subtab = 'souvenirs';
      renderStage();
    }
    const card = document.getElementById(`sv-${id}`);
    if (!card || !el('stage-content').contains(card)) return;
    hidePop();
    scrollElementToCenter(card, () => flashElement(card));
  }

  function jumpToGenericAugment(id) {
    if (state.subtab !== 'generic') {
      state.subtab = 'generic';
      renderStage();
    }
    const card = document.getElementById(`gen-aug-${id}`);
    if (!card || !el('stage-content').contains(card)) return;
    hidePop();
    scrollElementToCenter(card, () => flashElement(card));
  }

  function navigateFromAchievement(opts) {
    if (!opts) return;
    const { heroId, tab, targetId } = opts;
    const normTab = normalizeTab(tab);
    const nextTab = (normTab === 'souvenirs' || normTab === 'antiques' || normTab === 'heroes') ? normTab : 'heroes';
    let nextHeroId = (heroId && state.data.heroes.some((h) => h.id === heroId)) ? heroId : state.selectedHeroId;
    let nextSvScope = state.souvenirScope;
    let nextAntScope = state.antiqueScope;

    if (nextTab === 'souvenirs' && targetId) {
      const sv = state.data.souvenirs.find((s) => s.id === targetId);
      if (sv) {
        if (sv.kind === 'hybrid') {
          nextSvScope = 'hybrid';
        } else if (sv.kind === 'flex') {
          nextSvScope = 'flex';
        } else {
          nextSvScope = 'hero';
          const owner = state.data.heroes.find((h) => sv.heroes.includes(h.name));
          if (owner) nextHeroId = owner.id;
        }
      }
    } else if (nextTab === 'antiques') {
      nextAntScope = 'all';
    }

    const changedTab = state.subtab !== nextTab;
    pushNavHistory(nextHeroId, nextTab, 0, nextSvScope, nextAntScope);
    state.selectedHeroId = nextHeroId;
    state.souvenirScope = nextSvScope;
    state.antiqueScope = nextAntScope;
    state.subtab = nextTab;
    updateHeroRosterState();
    renderStage();
    measureStickyTopbar();
    if (changedTab) window.scrollTo({ top: 0, behavior: 'instant' });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (!isModeWideTab(state.subtab)) revealActiveHero();
      if (state.subtab === 'souvenirs' && targetId) {
        jumpToSouvenir(targetId);
      } else if (state.subtab === 'antiques' && targetId) {
        jumpToAntique(targetId);
      } else {
        smoothScrollTo(0, () => {
          const tile = dom.heroTiles.get(state.selectedHeroId);
          if (tile && tile.btn) flashElement(tile.btn);
        });
      }
    }));
  }

  function jumpToSkill(id) {
    const card = document.getElementById(`skill-${id}`);
    if (!card || !el('stage-content').contains(card)) return;
    hidePop();
    scrollElementToCenter(card, () => flashElement(card));
  }

  function isPinnablePageAnchor(node) {
    if (!node || !node.hasAttribute('data-pop-item') || node.hasAttribute('data-jump-antique')) return false;
    return node.matches('.recipe-node, .ant-builds-chip.is-static, .sim-wb-item');
  }

  function activatePopNode(inLvl, anchor) {
    setPopPinned(true);
    if (pop.levels[inLvl + 1] && pop.levels[inLvl + 1].anchor === anchor) {
      closePopFrom(inLvl + 1);
    } else {
      showPopLevel(inLvl + 1, anchor, true);
    }
  }

  function bindPopEvents() {
    document.addEventListener('pointerover', (ev) => {
      if (ev.pointerType === 'touch') return;
      const inLvl = popLevelOf(ev.target);
      if (inLvl >= 0) {
        // Inside an open popover, hovering keeps it alive; nested levels open on click only.
        clearTimeout(pop.hideTimer);
        return;
      }
      if (pop.pinned) return;

      const anchor = ev.target.closest('[data-pop-item]');
      if (!anchor) return;
      clearTimeout(pop.hideTimer);
      if (pop.levels[0] && pop.levels[0].anchor === anchor) return;
      clearTimeout(pop.showTimer);
      pop.showTimer = setTimeout(() => showPopLevel(0, anchor, false), 90);
    });

    document.addEventListener('pointerout', (ev) => {
      if (ev.pointerType === 'touch' || pop.pinned) return;
      const fromInPop = popLevelOf(ev.target) >= 0;
      const fromAnchor = ev.target.closest('[data-pop-item]');
      if (!fromInPop && !fromAnchor) return;
      const to = ev.relatedTarget;
      if (to && (popLevelOf(to) >= 0 || (pop.levels[0] && pop.levels[0].anchor && pop.levels[0].anchor.contains(to)))) return;
      clearTimeout(pop.showTimer);
      pop.hideTimer = setTimeout(hidePop, 240);
    });

    document.addEventListener('click', (ev) => {
      const inLvl = popLevelOf(ev.target);
      if (inLvl >= 0) {
        if (ev.target.closest('[data-pop-close]')) {
          closePopFrom(inLvl);
          return;
        }
        const heroBtn = ev.target.closest('[data-pop-select-hero]');
        if (heroBtn && pop.levels[inLvl].el.contains(heroBtn)) {
          selectHeroAntiques(heroBtn.dataset.popSelectHero, heroBtn.dataset.popTargetAntique);
          return;
        }
        const node = ev.target.closest('[data-pop-item], [data-pop-heroes]');
        if (node && pop.levels[inLvl].el.contains(node) && !node.hasAttribute('data-jump-antique')) {
          activatePopNode(inLvl, node);
        }
        return;
      }

      const pageAnchor = ev.target.closest('[data-pop-item]');
      if (isPinnablePageAnchor(pageAnchor)) {
        if (pop.pinned && pop.levels[0] && pop.levels[0].anchor === pageAnchor) {
          hidePop();
        } else {
          showPopLevel(0, pageAnchor, true);
        }
      }
    });

    document.addEventListener('pointerdown', (ev) => {
      if (!pop.levels.length) return;
      if (popLevelOf(ev.target) >= 0) return;
      const pageAnchor = ev.target.closest('[data-pop-item]');
      if (isPinnablePageAnchor(pageAnchor)) return;
      if (!pop.pinned && pageAnchor) return;
      hidePop();
    });

    document.addEventListener('focusin', (ev) => {
      if (pop.pinned) return;
      const anchor = ev.target.closest && ev.target.closest('[data-pop-item]');
      if (anchor && popLevelOf(anchor) < 0) showPopLevel(0, anchor, false);
    });

    document.addEventListener('focusout', (ev) => {
      if (!pop.levels.length || pop.pinned) return;
      const to = ev.relatedTarget;
      if (to && (popLevelOf(to) >= 0 || (to.closest && to.closest('[data-pop-item]')))) return;
      if (ev.target.closest && (ev.target.closest('[data-pop-item]') || popLevelOf(ev.target) >= 0)) hidePop();
    });

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') { hidePop(); return; }
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const j = ev.target.closest && ev.target.closest('[data-jump-antique][role="link"]');
      if (j) { ev.preventDefault(); jumpToAntique(j.dataset.jumpAntique); return; }
      const n = ev.target.closest && ev.target.closest('.pop-node[data-pop-item]:not([data-jump-antique]), .pop-node[data-pop-heroes]');
      if (n) {
        const inLvl = popLevelOf(n);
        if (inLvl >= 0) { ev.preventDefault(); activatePopNode(inLvl, n); }
      }
    });

    window.addEventListener('scroll', () => { if (pop.levels.length && !pop.pinned) hidePop(); }, { passive: true });
    window.addEventListener('resize', () => { if (pop.levels.length) hidePop(); });
  }

  // ---------------------------------------------------------------------------
  // Hero tab rich hover popover for eligible Souvenirs & Antiques
  // ---------------------------------------------------------------------------
  const heroPop = {
    el: null,
    anchor: null,
    pending: null,
    openTimer: 0,
    closeTimer: 0,
    pinned: false,
  };

  function clearHeroPopTimers() {
    if (heroPop.openTimer) { clearTimeout(heroPop.openTimer); heroPop.openTimer = 0; }
    if (heroPop.closeTimer) { clearTimeout(heroPop.closeTimer); heroPop.closeTimer = 0; }
    heroPop.pending = null;
  }

  function hideHeroItemPop() {
    clearHeroPopTimers();
    heroPop.anchor = null;
    heroPop.pinned = false;
    if (heroPop.el) {
      heroPop.el.classList.remove('is-open');
      heroPop.el.hidden = true;
    }
  }

  function ensureHeroItemPop() {
    if (heroPop.el && document.body.contains(heroPop.el)) return heroPop.el;
    const div = document.createElement('div');
    div.className = 'ach-pop hero-item-pop';
    div.id = 'hero-item-pop';
    div.setAttribute('role', 'dialog');
    div.hidden = true;

    div.addEventListener('pointerenter', () => {
      if (heroPop.closeTimer) { clearTimeout(heroPop.closeTimer); heroPop.closeTimer = 0; }
    });
    div.addEventListener('pointerleave', (ev) => {
      if (heroPop.pinned) return;
      const rel = ev.relatedTarget;
      if (rel && heroPop.anchor && heroPop.anchor.contains(rel)) return;
      scheduleHeroItemPopClose();
    });
    div.addEventListener('click', (ev) => {
      const navBtn = ev.target.closest('[data-hero-pop-nav-tab]');
      if (!navBtn) return;
      const tab = navBtn.dataset.heroPopNavTab;
      const targetId = navBtn.dataset.heroPopNavTarget;
      hideHeroItemPop();
      navigateFromAchievement({ heroId: state.selectedHeroId, tab, targetId });
    });

    document.body.appendChild(div);
    heroPop.el = div;
    return div;
  }

  function positionHeroItemPop(popEl, anchor) {
    placePopoverAroundRect(popEl, anchor.getBoundingClientRect(), { pad: 12, gap: 8 });
  }

  function showHeroItemPop(badge, pin) {
    if (!badge || !state.data) return;
    const cat = badge.dataset.heroItemCat;
    const id = badge.dataset.heroItemId;
    if (!cat || !id) return;

    const tr = t();
    let headHtml = '';
    let bodyHtml = '';
    let footHtml = '';

    if (cat === 'souvenirs') {
      const sv = (state.data.souvenirs || []).find((s) => s.id === id);
      if (!sv) return;
      const name = primaryName(sv);
      const kindCls = sv.kind ? ` kind-${sv.kind}` : '';
      const kindLabel = tr.svKindLabel[sv.kind] || sv.kindLabel || '';
      const vals = state.lang === 'zh' && (sv.values || []).length
        ? `<div class="stat-chips hero-pop-stats">${sv.values
            .map((v) => `<span class="stat-chip">${esc(v.label)} <strong>${esc(v.value)}</strong></span>`)
            .join('')}</div>`
        : '';
      const effectText = state.lang === 'en' ? sv.effectEn : sv.effect;
      headHtml = `<div class="ach-pop-head">
        <div class="ach-pop-title-row">
          <span class="hero-pop-icon${kindCls}"><img src="${esc(sv.icon)}" alt="" decoding="async"></span>
          <span class="ach-pop-title">${esc(name)}</span>
        </div>
        ${kindLabel ? `<span class="hero-pop-kind${kindCls}">${esc(kindLabel)}</span>` : ''}
      </div>`;
      bodyHtml = `<div class="hero-pop-body">
        ${vals}
        <div class="effect-box hero-pop-effect">${formatEffect(effectText)}</div>
      </div>`;
      footHtml = `<div class="ach-pop-foot">
        <button type="button" class="ach-pop-jump-btn is-souvenir" data-hero-pop-nav-tab="souvenirs" data-hero-pop-nav-target="${esc(sv.id)}"><span>${esc(tr.heroPopViewSouvenir)}</span><span class="ach-pop-jump-arr" aria-hidden="true">→</span></button>
      </div>`;
    } else if (cat === 'antiques') {
      const ant = antiqueById(id);
      if (!ant) return;
      const name = primaryName(ant);
      const sockets = ANTIQUE_SOCKETS[ant.id] || 0;
      const sockHtml = sockets ? `<span class="ant-socket-pill">${esc(tr.antSocketsFmt(sockets))}</span>` : '';
      const costHtml = `<span class="hero-pop-gold"><span class="gold-dot"></span>${fmtGold(ant.cost)}</span>`;
      const effectText = state.lang === 'en' ? ant.effectEn : ant.effect;
      headHtml = `<div class="ach-pop-head">
        <div class="ach-pop-title-row">
          <span class="hero-pop-icon is-antique"><img src="${esc(ant.icon)}" alt="" decoding="async"></span>
          <span class="ach-pop-title">${esc(name)}</span>
        </div>
        <div class="hero-pop-meta">${costHtml}${sockHtml}</div>
      </div>`;
      bodyHtml = `<div class="hero-pop-body">
        ${ant.recipe ? `<div class="hero-pop-sec">
          <div class="hero-pop-sec-label">${esc(tr.heroPopRecipe)}</div>
          ${renderRecipeFlow(ant.recipe, { static: true })}
        </div>` : ''}
        <div class="hero-pop-sec">
          <div class="hero-pop-sec-label">${esc(tr.heroPopAbility)}</div>
          <div class="effect-box hero-pop-effect">${formatEffect(effectText)}</div>
        </div>
      </div>`;
      footHtml = `<div class="ach-pop-foot">
        <button type="button" class="ach-pop-jump-btn is-antique" data-hero-pop-nav-tab="antiques" data-hero-pop-nav-target="${esc(ant.id)}"><span>${esc(tr.heroPopViewAntique)}</span><span class="ach-pop-jump-arr" aria-hidden="true">→</span></button>
      </div>`;
    } else {
      return;
    }

    const popEl = ensureHeroItemPop();
    popEl.classList.toggle('is-souvenir-pop', cat === 'souvenirs');
    popEl.classList.toggle('is-antique-pop', cat === 'antiques');
    popEl.innerHTML = headHtml + bodyHtml + footHtml;
    heroPop.anchor = badge;
    heroPop.pinned = Boolean(pin);
    popEl.hidden = false;
    positionHeroItemPop(popEl, badge);
    popEl.classList.add('is-open');
  }

  function scheduleHeroItemPopOpen(badge) {
    if (!badge) return;
    if (heroPop.closeTimer) { clearTimeout(heroPop.closeTimer); heroPop.closeTimer = 0; }
    if (heroPop.anchor === badge && heroPop.el && !heroPop.el.hidden) {
      if (heroPop.openTimer) { clearTimeout(heroPop.openTimer); heroPop.openTimer = 0; }
      heroPop.pending = null;
      return;
    }
    if (heroPop.pending === badge && heroPop.openTimer) return;
    if (heroPop.openTimer) clearTimeout(heroPop.openTimer);
    heroPop.pending = badge;
    heroPop.openTimer = setTimeout(() => {
      heroPop.openTimer = 0;
      const target = heroPop.pending;
      heroPop.pending = null;
      if (target && document.body.contains(target)) {
        showHeroItemPop(target, false);
      }
    }, 90);
  }

  function scheduleHeroItemPopClose() {
    if (heroPop.openTimer) { clearTimeout(heroPop.openTimer); heroPop.openTimer = 0; }
    heroPop.pending = null;
    if (!heroPop.el || heroPop.el.hidden) return;
    if (heroPop.closeTimer) return;
    heroPop.closeTimer = setTimeout(() => {
      heroPop.closeTimer = 0;
      hideHeroItemPop();
    }, 200);
  }

  function bindHeroItemPopEvents() {
    document.addEventListener('pointerover', (ev) => {
      if (ev.pointerType === 'touch') return;
      if (heroPop.pinned) return;
      const badge = ev.target.closest('.hero-item-badge');
      if (!badge) return;
      scheduleHeroItemPopOpen(badge);
    });

    document.addEventListener('pointerout', (ev) => {
      if (ev.pointerType === 'touch' || heroPop.pinned) return;
      const badge = ev.target.closest('.hero-item-badge');
      if (!badge) return;
      const rel = ev.relatedTarget;
      if (rel && heroPop.el && heroPop.el.contains(rel)) return;
      const next = rel && rel.closest ? rel.closest('.hero-item-badge') : null;
      if (next !== badge) {
        if (next) scheduleHeroItemPopOpen(next);
        else scheduleHeroItemPopClose();
      }
    });

    document.addEventListener('click', (ev) => {
      if (heroPop.el && heroPop.el.contains(ev.target)) return;
      const badge = ev.target.closest('.hero-item-badge');
      if (badge) {
        if (heroPop.pinned && heroPop.anchor === badge && heroPop.el && !heroPop.el.hidden) {
          hideHeroItemPop();
        } else {
          showHeroItemPop(badge, true);
        }
        return;
      }
      if (heroPop.el && !heroPop.el.hidden) hideHeroItemPop();
    });

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && heroPop.el && !heroPop.el.hidden) hideHeroItemPop();
    });

    window.addEventListener('scroll', () => {
      if (heroPop.el && !heroPop.el.hidden && !heroPop.pinned) hideHeroItemPop();
      else if (!heroPop.pinned) clearHeroPopTimers();
    }, { passive: true });
    window.addEventListener('resize', () => {
      if (heroPop.el && !heroPop.el.hidden) hideHeroItemPop();
    });
  }

  function heroEligibleSouvenirs(hero) {
    if (!hero) return [];
    const order = { specific: 0, hybrid: 1, flex: 2 };
    return (state.data.souvenirs || [])
      .filter((sv) => (sv.heroes || []).includes(hero.name))
      .sort((a, b) => (order[a.kind] ?? 9) - (order[b.kind] ?? 9));
  }

  function allAntiquesSorted() {
    return [...state.data.antiques].sort((x, y) => y.cost - x.cost);
  }

  function getSouvenirsForSelection(hero, scope) {
    if (scope === 'hybrid') return state.data.souvenirs.filter((sv) => sv.kind === 'hybrid');
    if (scope === 'flex') return state.data.souvenirs.filter((sv) => sv.kind === 'flex');
    return state.data.souvenirs.filter((sv) => sv.kind === 'specific' && sv.heroes.includes(hero.name));
  }

  function getOrBuildPanel(hero, subtab) {
    const scopeKey = subtab === 'antiques'
      ? (state.antiqueScope === 'all' ? 'all' : hero.id)
      : (subtab === 'souvenirs' ? (state.souvenirScope === 'hero' ? hero.id : `pool:${state.souvenirScope}`) : hero.id);
    const key = `${state.lang}:${scopeKey}:${subtab}`;
    if (dom.panelCache.has(key)) return dom.panelCache.get(key);

    const tr = t();
    const root = document.createElement('div');
    const cards = [];
    const emptyEl = document.createElement('div');
    emptyEl.className = 'empty-box is-hidden';

    if (subtab === 'antiques') {
      root.className = 'antiques-list';
      emptyEl.textContent = tr.emptyAntiques;
      const list = getAntiquesForSelection(hero, state.antiqueScope);
      const onPage = new Set(list.map((x) => x.id));
      list.forEach((a) => {
        const isPrecursor = a.tier !== 'final';
        const effectText = state.lang === 'en' ? a.effectEn : a.effect;
        const buildsHtml = isPrecursor && (a.upgradesInto || []).length
          ? `<div class="ant-builds"><span class="ant-builds-label">${esc(tr.precursorBuilds)}</span>${a.upgradesInto
              .map((u) => `<button type="button" class="ant-builds-chip" data-jump-antique="${esc(u.id)}"><img src="${esc(u.icon)}" alt="" decoding="async">${esc(primaryName(u))}</button>`)
              .join('')}</div>`
          : '';
        const card = document.createElement('article');
        card.className = isPrecursor ? 'ant-card precursor' : 'ant-card final';
        card.id = `ant-${a.id}`;
        card.dataset.filterKey = 'all';
        card.innerHTML = `
          <div class="ant-top-block">
            <div class="ant-head">
              <div class="item-icon"><img src="${esc(a.icon)}" alt="${esc(primaryName(a))}" decoding="async"></div>
              <div class="item-title">${esc(primaryName(a))}</div>
              ${renderUnlockBadgeHtml('antiques', a.id, tr, 'ant-unlock-btn')}
            </div>
            ${buildsHtml}
          </div>
          ${renderRecipeFlow(a.recipe)}
          <div class="effect-box">${formatEffect(effectText)}</div>
          ${renderAntiqueHeroesSection(a, tr)}
          ${renderAntiqueGenericAugments(a, tr)}`;
        cards.push(card);
        root.appendChild(card);
      });
      root.appendChild(emptyEl);
    } else if (subtab === 'heroes') {
      root.className = 'augments-panel hero-overview-panel';
      const skillsSec = document.createElement('section');
      skillsSec.className = 'hero-sec hero-sec-skills';
      const gridEl = document.createElement('div');
      gridEl.className = 'skills-grid';
      emptyEl.style.gridColumn = '1 / -1';
      emptyEl.textContent = tr.emptyAugments;

      const augSkills = (state.data.skillAugments && state.data.skillAugments[hero.id]) || [];
      const augBySkillId = new Map(augSkills.map((sk) => [sk.id, sk.augments || []]));
      const abilities = (state.data.heroAbilities && state.data.heroAbilities[hero.id]) || augSkills;
      const scepterIcon = state.data.meta && state.data.meta.scepterIcon;
      const shardIcon = state.data.meta && state.data.meta.shardIcon;

      const skillsHead = document.createElement('div');
      skillsHead.className = 'hero-sec-bar is-skills';
      skillsHead.innerHTML = `<span class="hero-sec-ico">${UI_SVGS.sparkle}</span><h2 class="hero-sec-title">${esc(tr.heroSecSkills)}</h2><span class="hero-sec-count">${abilities.length}</span>`;
      skillsSec.appendChild(skillsHead);

      const removedList = (state.data.removedAbilities && state.data.removedAbilities[hero.id]) || [];
      if (removedList.length) {
        const notice = document.createElement('div');
        notice.className = 'removed-skills-banner';
        const names = removedList.map((r) => primaryName(r)).join('、');
        notice.innerHTML = `<span class="removed-skills-dot" aria-hidden="true"></span><span><strong>${esc(tr.removedSkillsLabel)}</strong>${esc(names)}</span>`;
        skillsSec.appendChild(notice);
      }

      abilities.forEach((sk) => {
        const augments = augBySkillId.get(sk.id) || sk.augments || [];
        const md = sk.modeDiff || null;
        const slot = sk.slot || 'basic';
        const card = document.createElement('article');
        const diffCls = md ? (md.kind === 'reworked' ? ' has-mode-diff is-reworked' : ' has-mode-diff') : '';
        card.className = `skill-card origin-${slot}${diffCls}`;
        card.id = `skill-${sk.id}`;
        card.dataset.filterKey = 'all';

        // Header tags (hotkey keycap + origin slot badge + Dark Carnival mode diff badge)
        const keycapHtml = sk.hotkey ? `<span class="skill-keycap origin-${esc(slot)}">${esc(sk.hotkey)}</span>` : '';
        const tags = [];
        if (slot !== 'basic' && tr.skillSlot[slot]) {
          const originIco = slot === 'scepter' && scepterIcon
            ? `<img class="skill-tag-ico" src="${esc(scepterIcon)}" alt="" decoding="async">`
            : (slot === 'shard' && shardIcon ? `<img class="skill-tag-ico" src="${esc(shardIcon)}" alt="" decoding="async">` : '');
          tags.push(`<span class="skill-tag slot-${esc(slot)}">${originIco}${esc(tr.skillSlot[slot])}</span>`);
        }
        if (md && tr.modeBadge[md.kind]) {
          tags.push(`<span class="skill-tag mode-${esc(md.kind)}">${esc(tr.modeBadge[md.kind])}</span>`);
        }
        const tagsHtml = tags.length ? `<div class="skill-tags">${tags.join('')}</div>` : '';

        // Mode diff callout (replaces regular skill / summary note)
        const diffNotes = [];
        if (md && md.replaces) {
          const repName = state.lang === 'en' ? (md.replacesEn || md.replaces) : md.replaces;
          diffNotes.push(tr.modeReplaces(repName));
        }
        if (md && md.note) {
          const noteText = state.lang === 'en' ? (md.noteEn || md.note) : md.note;
          diffNotes.push(`${tr.modeNotePrefix}${noteText}`);
        }
        const diffBannerHtml = diffNotes.length
          ? `<div class="skill-diff-banner">${diffNotes.map((n) => `<span>${esc(n)}</span>`).join('')}</div>`
          : '';

        // Skill description with <mark class="dc-change"> highlights
        const rawDesc = state.lang === 'en' ? (sk.descEn || sk.desc) : (sk.desc || sk.descEn);
        const descHtml = rawDesc ? `<div class="skill-desc">${formatSkillRichText(rawDesc)}</div>` : '';

        // Meta & vitals & base stats
        const m = sk.meta || {};
        const metaChips = [];
        const behList = state.lang === 'en' ? (m.behaviorEn || []) : (m.behavior || []);
        if (behList.length) metaChips.push(`<span class="skill-meta-chip">${esc(behList.join(' · '))}</span>`);
        if (m.damageType && tr.dmgType[m.damageType]) {
          metaChips.push(`<span class="skill-meta-chip dmg-${esc(m.damageType)}">${esc(tr.dmgType[m.damageType])}</span>`);
        }
        if (m.pierceImmunity !== undefined && m.pierceImmunity !== null) {
          metaChips.push(`<span class="skill-meta-chip${m.pierceImmunity ? ' is-pierce' : ''}">${esc(m.pierceImmunity ? tr.pierceYes : tr.pierceNo)}</span>`);
        }
        if (m.dispellable && tr.dispel[m.dispellable]) {
          metaChips.push(`<span class="skill-meta-chip">${esc(tr.dispel[m.dispellable])}</span>`);
        }

        const v = sk.vitals || {};
        const vitalItems = [];
        const pushVital = (obj, cls, svg, label) => {
          if (!obj || !obj.val) return;
          const regHtml = obj.reg ? `<span class="skill-reg-val">${esc(tr.regPrefix)} ${esc(obj.reg)}</span>` : '';
          vitalItems.push(`<span class="skill-vital ${cls}${obj.reg ? ' is-diff' : ''}" title="${esc(label)}">${svg}<span class="skill-vital-val">${esc(obj.val)}</span>${regHtml}</span>`);
        };
        pushVital(v.cooldown, 'v-cd', UI_SVGS.cd, tr.vitalCd);
        pushVital(v.mana, 'v-mana', UI_SVGS.mana, tr.vitalMana);
        pushVital(v.castRange, 'v-range', UI_SVGS.range, tr.vitalRange);
        pushVital(v.charges, 'v-charges', UI_SVGS.charges, tr.vitalCharges);

        const statList = sk.stats || [];
        const statsRowsHtml = statList.map((st) => {
          const k = state.lang === 'en' ? (st.labelEn || st.label) : (st.label || st.labelEn);
          const diffBadge = st.reg
            ? `<span class="skill-reg-val">${esc(tr.regPrefix)} ${esc(st.reg)}</span>`
            : (st.isNew ? `<span class="skill-new-tag">${esc(tr.newStatTag)}</span>` : '');
          const isDiff = Boolean(st.reg || st.isNew);
          return `<div class="skill-stat-row${isDiff ? ' is-diff' : ''}"><span class="skill-stat-k">${esc(k)}</span><span class="skill-stat-v"><span class="skill-stat-num">${esc(st.val)}</span>${diffBadge}</span></div>`;
        }).join('');

        const infoBoxHtml = (metaChips.length || vitalItems.length || statsRowsHtml)
          ? `<div class="skill-info-box">
              ${metaChips.length ? `<div class="skill-meta-chips">${metaChips.join('')}</div>` : ''}
              ${vitalItems.length ? `<div class="skill-vitals">${vitalItems.join('')}</div>` : ''}
              ${statsRowsHtml ? `<div class="skill-stats-list">${statsRowsHtml}</div>` : ''}
            </div>`
          : '';

        // Aghanim's Scepter & Aghanim's Shard upgrade blocks
        const renderUpgrade = (up, kind, iconUrl) => {
          if (!up) return '';
          const title = kind === 'scepter'
            ? (up.granted ? tr.scepterGranted : tr.scepterTitle)
            : (up.granted ? tr.shardGranted : tr.shardTitle);
          const upDescRaw = state.lang === 'en' ? (up.descEn || up.desc) : (up.desc || up.descEn);
          const showBody = Boolean(upDescRaw) && !(up.granted && upDescRaw === rawDesc);
          const iconHtml = iconUrl ? `<img class="skill-up-icon" src="${esc(iconUrl)}" alt="" decoding="async">` : '';
          const chgBadge = up.changed ? `<span class="skill-up-chg">${esc(tr.upgradeChanged)}</span>` : '';
          return `<div class="skill-upgrade is-${kind}${up.changed ? ' is-changed' : ''}">
            <div class="skill-up-head">${iconHtml}<span class="skill-up-title">${esc(title)}</span>${chgBadge}</div>
            ${showBody ? `<div class="skill-up-desc">${formatSkillRichText(upDescRaw)}</div>` : ''}
          </div>`;
        };
        const upgradesHtml = renderUpgrade(sk.scepter, 'scepter', scepterIcon) + renderUpgrade(sk.shard, 'shard', shardIcon);

        // Skill augments section (stacked vertically below skill info inside the card, with hover rarity tooltips)
        const augRowsHtml = augments
          .map((aug) => {
            const statRows = aug.stats
              .map((st) => {
                const lbl = state.lang === 'en' ? st.labelEn : st.label;
                const pills = renderTierPills(st.tiers, tr);
                return `<div class="aug-stat-row"><span class="aug-stat-label">${esc(lbl)}</span><div class="tier-pills">${pills}</div></div>`;
              })
              .join('');
            return `<div class="aug-item">${statRows}</div>`;
          })
          .join('');

        const augSectionHtml = augRowsHtml
          ? `<div class="skill-aug-section">
              <div class="skill-aug-head">
                <span class="skill-aug-title">${UI_SVGS.sparkle}<span>${esc(tr.skillAugSection)}</span></span>
                <span class="skill-count-pill">${esc(tr.augCountFmt(augments.length))}</span>
              </div>
              <div class="aug-list">${augRowsHtml}</div>
            </div>`
          : '';

        card.innerHTML = `
          <div class="skill-head">
            <div class="skill-icon"><img src="${esc(sk.icon)}" alt="${esc(primaryName(sk))}" decoding="async"></div>
            <div class="skill-head-text">
              <div class="skill-title-row">${keycapHtml}<div class="item-title">${esc(primaryName(sk))}</div></div>
              ${tagsHtml}
            </div>
          </div>
          ${diffBannerHtml}
          ${descHtml}
          ${infoBoxHtml}
          ${upgradesHtml}
          ${augSectionHtml}`;

        cards.push(card);
        gridEl.appendChild(card);
      });
      gridEl.appendChild(emptyEl);
      skillsSec.appendChild(gridEl);
      root.appendChild(skillsSec);

      // Section 2: Eligible Souvenirs icon wall (same visual style as Achievement Wall)
      const eligibleSvs = heroEligibleSouvenirs(hero);
      if (eligibleSvs.length) {
        const counts = { specific: 0, hybrid: 0, flex: 0 };
        eligibleSvs.forEach((sv) => { if (counts[sv.kind] !== undefined) counts[sv.kind] += 1; });
        const legendParts = [];
        if (counts.specific) legendParts.push(`<span class="hero-wall-pill kind-specific">${esc(tr.svSpecific)} ${counts.specific}</span>`);
        if (counts.hybrid) legendParts.push(`<span class="hero-wall-pill kind-hybrid">${esc(tr.svHybrid)} ${counts.hybrid}</span>`);
        if (counts.flex) legendParts.push(`<span class="hero-wall-pill kind-flex">${esc(tr.svFlex)} ${counts.flex}</span>`);

        const svSec = document.createElement('section');
        svSec.className = 'ach-section ach-sec-souvenirs hero-wall-section';
        const svIconsHtml = eligibleSvs.map((sv) => {
          const nm = primaryName(sv);
          const kindCls = sv.kind ? ` kind-${sv.kind}` : '';
          return `<button type="button" class="ach-badge is-lit ach-cat-souvenirs${kindCls} hero-item-badge" data-hero-item-cat="souvenirs" data-hero-item-id="${esc(sv.id)}" aria-label="${esc(nm)}">
            <span class="ach-orb"><img src="${esc(sv.icon)}" alt="${esc(nm)}" loading="lazy" decoding="async"></span>
            <span class="ach-name">${esc(nm)}</span>
          </button>`;
        }).join('');
        svSec.innerHTML = `
          <div class="hero-wall-head">
            <div class="ach-sec-title-wrap">
              <span class="ach-sec-ico">${UI_SVGS.souvenir}</span>
              <h2 class="ach-sec-title">${esc(tr.heroSecSouvenirs)}</h2>
              <span class="hero-sec-count is-souvenir">${eligibleSvs.length}</span>
            </div>
            <div class="hero-wall-legend">${legendParts.join('')}</div>
          </div>
          <div class="ach-grid ach-grid-souvenirs hero-item-grid">${svIconsHtml}</div>`;
        root.appendChild(svSec);
      }

      // Section 3: Eligible Antiques icon wall (same visual style as Achievement Wall)
      const eligibleAnts = heroAntiques(hero);
      if (eligibleAnts.length) {
        const antSec = document.createElement('section');
        antSec.className = 'ach-section ach-sec-antiques hero-wall-section';
        const antIconsHtml = eligibleAnts.map((ant) => {
          const nm = primaryName(ant);
          return `<button type="button" class="ach-badge is-lit ach-cat-antiques hero-item-badge" data-hero-item-cat="antiques" data-hero-item-id="${esc(ant.id)}" aria-label="${esc(nm)}">
            <span class="ach-orb"><img src="${esc(ant.icon)}" alt="${esc(nm)}" loading="lazy" decoding="async"></span>
            <span class="ach-name">${esc(nm)}</span>
          </button>`;
        }).join('');
        antSec.innerHTML = `
          <div class="hero-wall-head">
            <div class="ach-sec-title-wrap">
              <span class="ach-sec-ico">${UI_SVGS.antique}</span>
              <h2 class="ach-sec-title">${esc(tr.heroSecAntiques)}</h2>
              <span class="hero-sec-count is-antique">${eligibleAnts.length}</span>
            </div>
          </div>
          <div class="ach-grid ach-grid-antiques hero-item-grid">${antIconsHtml}</div>`;
        root.appendChild(antSec);
      }

      const entry = { root, cards, emptyEl, subtab };
      dom.panelCache.set(key, entry);
      return entry;
    } else {
      root.className = 'souvenirs-grid';
      emptyEl.style.gridColumn = '1 / -1';
      emptyEl.textContent = tr.emptySouvenirs;
      const heroSvs = getSouvenirsForSelection(hero, state.souvenirScope);
      heroSvs.forEach((sv) => {
        const art = document.createElement('article');
        art.className = `sv-card ${sv.kind}`;
        art.id = `sv-${sv.id}`;
        art.dataset.filterKey = sv.kind;

        // Show structured stat chips in ZH (in EN, Valve's official description embeds exact values inline)
        const vals = state.lang === 'zh' && (sv.values || []).length
          ? `<div class="stat-chips">${sv.values
              .map((v) => `<span class="stat-chip">${esc(v.label)} <strong>${esc(v.value)}</strong></span>`)
              .join('')}</div>`
          : '';
        const kindBadge = tr.svKindLabel[sv.kind] || sv.kindLabel;
        const effectText = state.lang === 'en' ? sv.effectEn : sv.effect;
        const sharedHeroesHtml = sv.kind === 'hybrid' && (sv.heroes || []).length
          ? `<div class="sv-heroes-row"><span class="sv-heroes-label">${esc(tr.svHeroesTitle)}</span><div class="sv-heroes-avatars">${renderHeroAvatarsHtml(sv.heroes)}</div></div>`
          : '';

        art.innerHTML = `
          <div class="sv-head">
            <div class="sv-icon"><img src="${esc(sv.icon)}" alt="${esc(primaryName(sv))}" decoding="async"></div>
            <div class="sv-head-text">
              <div class="sv-head-top">
                <div class="item-title">${esc(primaryName(sv))}</div>
                ${renderUnlockBadgeHtml('souvenirs', sv.id, tr, 'card-corner')}
              </div>
            </div>
          </div>
          ${vals}
          <div class="effect-box">${formatEffect(effectText)}</div>
          ${sharedHeroesHtml}
          ${(sv.augments && sv.augments.length) ? `
            <div class="sv-aug-section">
              <div class="sv-aug-head">
                <span class="sv-aug-title">${UI_SVGS.sparkle}${esc(tr.svAugTitle)}</span>
              </div>
              ${sv.augments.map((aug) => `
                <div class="sv-aug-item">
                  ${aug.stats.map((st) => {
                    const lbl = state.lang === 'en' ? st.labelEn : st.label;
                    const pills = renderTierPills(st.tiers, tr);
                    return `<div class="aug-stat-row"><span class="aug-stat-label">${esc(lbl)}</span><div class="tier-pills">${pills}</div></div>`;
                  }).join('')}
                </div>`).join('')}
            </div>` : ''}`;
        cards.push(art);
        root.appendChild(art);
      });
      root.appendChild(emptyEl);
    }

    const entry = { root, cards, emptyEl, subtab };
    dom.panelCache.set(key, entry);
    return entry;
  }

  function updateTopTabs(hero) {
    bindTabElsOnce();
    const tr = t();

    dom.tabAntLabel.textContent = tr.tabAntiques;
    dom.tabSvLabel.textContent = tr.tabSouvenirs;
    dom.tabAugLabel.textContent = tr.tabAugments;
    if (dom.tabAchLabel) dom.tabAchLabel.textContent = tr.tabAchievements;
    if (dom.tabGenLabel) dom.tabGenLabel.textContent = tr.tabGeneric;

    const shownAnts = getAntiquesForSelection(hero, state.subtab === 'antiques' ? state.antiqueScope : 'hero');
    const shownSvs = getSouvenirsForSelection(hero, state.subtab === 'souvenirs' ? state.souvenirScope : 'hero');
    const heroSkills = (state.data.skillAugments && state.data.skillAugments[hero.id]) || [];

    dom.tabAntCount.textContent = String(shownAnts.length);
    dom.tabSvCount.textContent = String(shownSvs.length);
    dom.tabAugCount.textContent = String((state.data.heroes || []).length);

    const syncTabBtn = (btn, key, label) => {
      if (!btn) return;
      const isActive = state.subtab === key;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      btn.setAttribute('aria-label', label);
      btn.dataset.tip = label;
    };
    syncTabBtn(dom.tabAchBtn, 'achievements', tr.tabAchievements);
    syncTabBtn(dom.tabAugBtn, 'heroes', tr.tabAugments);
    syncTabBtn(dom.tabSvBtn, 'souvenirs', tr.tabSouvenirs);
    syncTabBtn(dom.tabAntBtn, 'antiques', tr.tabAntiques);
    syncTabBtn(dom.tabGenBtn, 'generic', tr.tabGeneric);

    const heroAbs = (state.data.heroAbilities && state.data.heroAbilities[hero.id]) || heroSkills;
    preloadUrls(heroAbs.map((sk) => sk.icon));
    preloadUrls(shownSvs.map((sv) => sv.icon));
  }

  function renderStage() {
    hidePop();
    hideHeroItemPop();
    if (window.MidwayAchievements && window.MidwayAchievements.hidePop) {
      window.MidwayAchievements.hidePop();
    }
    const hero = state.data.heroes.find((h) => h.id === state.selectedHeroId) || state.data.heroes[0];
    if (!hero) return;

    updateTopTabs(hero);
    updateHeroRosterState();
    const modeWide = isModeWideTab(state.subtab);
    const roster = el('hero-roster');
    if (roster) roster.hidden = modeWide;
    const stageEl = document.querySelector('.hero-stage');
    if (stageEl) stageEl.classList.toggle('is-achievements', modeWide);

    const host = el('stage-content');
    if (state.subtab === 'achievements') {
      if (!dom.achHost) {
        dom.achHost = document.createElement('div');
      }
      if (host.firstElementChild !== dom.achHost) {
        host.replaceChildren(dom.achHost);
      }
      if (window.MidwayAchievements) {
        window.MidwayAchievements.render(dom.achHost, {
          data: state.data,
          lang: state.lang,
          onNavigate: navigateFromAchievement,
        });
      }
      return;
    }
    if (state.subtab === 'generic') {
      let genEl = dom.genPanels.get(state.lang);
      if (!genEl) {
        genEl = buildGenericAugmentsTab(t());
        dom.genPanels.set(state.lang, genEl);
      }
      if (host.firstElementChild !== genEl) {
        host.replaceChildren(genEl);
      }
      return;
    }
    const entry = getOrBuildPanel(hero, state.subtab);
    entry.emptyEl.classList.toggle('is-hidden', entry.cards.length > 0);

    if (host.firstElementChild !== entry.root) {
      host.replaceChildren(entry.root);
    }
    if (state.subtab === 'souvenirs' || state.subtab === 'antiques') {
      syncVisibleUnlockBadges(entry.root);
    }
  }

  function readHash() {
    const h = window.location.hash || '';
    const am = /(?:^#|[&#?])ach=([A-Za-z0-9_-]{16,})/.exec(h);
    let importedSync = false;
    if (am && window.MidwayAchievements && window.MidwayAchievements.importSyncToken) {
      importedSync = window.MidwayAchievements.importSyncToken(am[1], state.data);
    }
    const m = /hero=([a-z0-9-]+)/i.exec(h);
    const hasHero = Boolean(m && state.data.heroes.some((x) => x.id === m[1]));
    if (hasHero) {
      state.selectedHeroId = m[1];
    }
    const pm = /pool=(hybrid|flex|all)/i.exec(h);
    const poolVal = pm ? pm[1].toLowerCase() : '';
    if (poolVal === 'hybrid' || poolVal === 'flex') {
      state.souvenirScope = poolVal;
    } else if (hasHero) {
      state.souvenirScope = 'hero';
    }
    const tm = /tab=(antiques|souvenirs|skills|heroes|augments|achievements|generic)/i.exec(h);
    if (tm) state.subtab = normalizeTab(tm[1]);
    else if (importedSync) state.subtab = 'achievements';
    else if (hasHero) state.subtab = 'heroes';
    if (poolVal === 'all' || (state.subtab === 'antiques' && !hasHero)) {
      state.antiqueScope = 'all';
    } else if (hasHero) {
      state.antiqueScope = 'hero';
    }
    return importedSync;
  }

  function setLang(nextLang) {
    if (nextLang !== 'zh' && nextLang !== 'en') return;
    if (nextLang === state.lang) return;
    state.lang = nextLang;
    try { window.localStorage.setItem('midway_lang', nextLang); } catch (_) {}
    applyStaticChromeLanguage();
    updateHeroRosterState();
    renderStage();
    refreshSearchDropdownIfOpen();
  }

  // ---------------------------------------------------------------------------
  // Global navbar search across Heroes, Skills, Souvenirs, Antiques, and
  // Generic Item Augments (AffixPool = Item only).
  // ---------------------------------------------------------------------------
  const searchState = {
    index: [],
    matches: [],
    activeIdx: -1,
    open: false,
  };

  function buildSearchIndex() {
    if (!state.data) return;
    const idx = [];
    const heroes = state.data.heroes || [];
    const heroByName = new Map(heroes.map((h) => [h.name, h]));

    heroes.forEach((h) => {
      const antCnt = heroAntiques(h).length;
      idx.push({
        kind: 'hero',
        id: h.id,
        heroId: h.id,
        nameZh: h.name,
        nameEn: h.nameEn,
        icon: h.portrait,
        iconShape: 'hero',
        metaZh: `${antCnt} 古董 · ${h.souvenirCount} 纪念品`,
        metaEn: `${antCnt} Antiques · ${h.souvenirCount} Souvenirs`,
        searchText: `${h.name} ${h.nameEn}`.toLowerCase(),
      });

      const abilities = (state.data.heroAbilities && state.data.heroAbilities[h.id])
        || (state.data.skillAugments && state.data.skillAugments[h.id])
        || [];
      abilities.forEach((sk) => {
        idx.push({
          kind: 'skill',
          id: sk.id,
          heroId: h.id,
          nameZh: sk.name || sk.nameEn,
          nameEn: sk.nameEn || sk.name,
          icon: sk.icon,
          iconShape: 'round',
          metaZh: h.name,
          metaEn: h.nameEn,
          searchText: `${sk.name || ''} ${sk.nameEn || ''}`.toLowerCase(),
        });
      });
    });

    (state.data.souvenirs || []).forEach((sv) => {
      let heroId = '';
      let metaZh = I18N.zh.svFlex;
      let metaEn = I18N.en.svFlex;
      if (sv.kind === 'hybrid') {
        metaZh = I18N.zh.svHybrid;
        metaEn = I18N.en.svHybrid;
      } else if (sv.kind === 'specific') {
        const owner = (sv.heroes || []).map((nm) => heroByName.get(nm)).find(Boolean);
        if (owner) {
          heroId = owner.id;
          metaZh = owner.name;
          metaEn = owner.nameEn;
        } else {
          metaZh = I18N.zh.svSpecific;
          metaEn = I18N.en.svSpecific;
        }
      }
      idx.push({
        kind: 'souvenir',
        id: sv.id,
        heroId,
        svKind: sv.kind,
        nameZh: sv.name,
        nameEn: sv.nameEn,
        icon: sv.icon,
        iconShape: 'round',
        metaZh,
        metaEn,
        searchText: `${sv.name} ${sv.nameEn}`.toLowerCase(),
      });
    });

    (state.data.antiques || []).forEach((a) => {
      idx.push({
        kind: 'antique',
        id: a.id,
        nameZh: a.name,
        nameEn: a.nameEn,
        icon: a.icon,
        iconShape: 'round',
        metaZh: `${fmtGold(a.cost)} ${I18N.zh.goldUnit}`,
        metaEn: `${fmtGold(a.cost)}${I18N.en.goldUnit}`,
        searchText: `${a.name} ${a.nameEn}`.toLowerCase(),
      });
    });

    GENERIC_ITEM_AUGMENTS.forEach((g) => {
      const nameZh = I18N.zh[g.labelKey] || g.id;
      const nameEn = I18N.en[g.labelKey] || g.id;
      idx.push({
        kind: 'generic',
        id: g.id,
        nameZh,
        nameEn,
        icon: g.icon,
        iconShape: 'round',
        metaZh: I18N.zh.guideSecGeneric,
        metaEn: I18N.en.guideSecGeneric,
        searchText: `${nameZh} ${nameEn}`.toLowerCase(),
      });
    });

    searchState.index = idx;
  }

  function highlightMatch(label, query) {
    const raw = String(label || '');
    const q = String(query || '').trim();
    if (!q) return esc(raw);
    const pos = raw.toLowerCase().indexOf(q.toLowerCase());
    if (pos < 0) return esc(raw);
    return `${esc(raw.slice(0, pos))}<mark class="nav-search-mark">${esc(raw.slice(pos, pos + q.length))}</mark>${esc(raw.slice(pos + q.length))}`;
  }

  function querySearchIndex(rawQuery) {
    const q = String(rawQuery || '').trim().toLowerCase();
    if (!q) return [];
    const kindOrder = { hero: 0, antique: 1, souvenir: 2, skill: 3, generic: 4 };
    const scored = [];
    for (let i = 0; i < searchState.index.length; i += 1) {
      const item = searchState.index[i];
      if (!item.searchText.includes(q)) continue;
      const primary = (state.lang === 'en' ? item.nameEn : item.nameZh).toLowerCase();
      const secondary = (state.lang === 'en' ? item.nameZh : item.nameEn).toLowerCase();
      let rank = 3;
      if (primary === q || secondary === q) rank = 0;
      else if (primary.startsWith(q) || secondary.startsWith(q)) rank = 1;
      else if (primary.includes(q)) rank = 2;
      scored.push({ item, rank, kOrd: kindOrder[item.kind] ?? 9 });
    }
    scored.sort((a, b) => (a.rank - b.rank) || (a.kOrd - b.kOrd));
    return scored.slice(0, 24).map((s) => s.item);
  }

  function closeSearchPanel() {
    const panel = el('nav-search-panel');
    const input = el('nav-search-input');
    searchState.open = false;
    searchState.activeIdx = -1;
    if (panel) panel.hidden = true;
    if (input) input.setAttribute('aria-expanded', 'false');
  }

  function updateSearchActiveRow() {
    const panel = el('nav-search-panel');
    if (!panel) return;
    const rows = panel.querySelectorAll('.nav-search-item');
    rows.forEach((row, i) => {
      const isAct = i === searchState.activeIdx;
      row.classList.toggle('is-active', isAct);
      row.setAttribute('aria-selected', isAct ? 'true' : 'false');
      if (isAct) row.scrollIntoView({ block: 'nearest' });
    });
  }

  function renderSearchPanel(rawQuery) {
    const panel = el('nav-search-panel');
    const input = el('nav-search-input');
    const clearBtn = el('nav-search-clear');
    if (!panel || !input) return;
    const q = String(rawQuery || '').trim();
    if (clearBtn) clearBtn.hidden = !q;
    if (!q) {
      searchState.matches = [];
      closeSearchPanel();
      return;
    }
    const tr = t();
    const matches = querySearchIndex(q);
    searchState.matches = matches;
    searchState.activeIdx = matches.length ? 0 : -1;
    searchState.open = true;
    input.setAttribute('aria-expanded', 'true');

    if (!matches.length) {
      panel.innerHTML = `<div class="nav-search-empty">${esc(tr.searchEmpty)}</div>`;
      panel.hidden = false;
      return;
    }

    const isEn = state.lang === 'en';
    panel.innerHTML = matches.map((item, i) => {
      const title = isEn ? item.nameEn : item.nameZh;
      const meta = isEn ? item.metaEn : item.metaZh;
      const catLabel = (tr.searchCat && tr.searchCat[item.kind]) || item.kind;
      return `<button type="button" class="nav-search-item${i === 0 ? ' is-active' : ''}" role="option" aria-selected="${i === 0 ? 'true' : 'false'}" data-search-idx="${i}">
        <span class="nav-search-thumb is-${esc(item.iconShape)}"><img src="${esc(item.icon)}" alt="" decoding="async"></span>
        <span class="nav-search-body">
          <span class="nav-search-name">${highlightMatch(title, q)}</span>
          ${meta ? `<span class="nav-search-meta">${esc(meta)}</span>` : ''}
        </span>
        <span class="nav-search-cat cat-${esc(item.kind)}">${esc(catLabel)}</span>
      </button>`;
    }).join('');
    panel.hidden = false;
  }

  function refreshSearchDropdownIfOpen() {
    const input = el('nav-search-input');
    if (searchState.open && input && input.value.trim()) {
      renderSearchPanel(input.value);
    }
  }

  function navigateFromSearch(item) {
    if (!item || !state.data) return;
    const input = el('nav-search-input');
    closeSearchPanel();
    if (input) input.blur();

    let nextTab = 'heroes';
    let nextHeroId = state.selectedHeroId;
    let nextSvScope = state.souvenirScope;
    let nextAntScope = state.antiqueScope;

    if (item.kind === 'hero') {
      nextTab = 'heroes';
      nextHeroId = item.heroId;
    } else if (item.kind === 'skill') {
      nextTab = 'heroes';
      nextHeroId = item.heroId;
    } else if (item.kind === 'souvenir') {
      nextTab = 'souvenirs';
      if (item.svKind === 'hybrid') {
        nextSvScope = 'hybrid';
      } else if (item.svKind === 'flex') {
        nextSvScope = 'flex';
      } else {
        nextSvScope = 'hero';
        if (item.heroId) nextHeroId = item.heroId;
      }
    } else if (item.kind === 'antique') {
      nextTab = 'antiques';
      nextAntScope = 'all';
    } else if (item.kind === 'generic') {
      nextTab = 'generic';
    }

    const changedTab = state.subtab !== nextTab;
    pushNavHistory(nextHeroId, nextTab, 0, nextSvScope, nextAntScope);
    state.selectedHeroId = nextHeroId;
    state.souvenirScope = nextSvScope;
    state.antiqueScope = nextAntScope;
    state.subtab = nextTab;
    updateHeroRosterState();
    renderStage();
    measureStickyTopbar();
    if (changedTab) window.scrollTo({ top: 0, behavior: 'instant' });

    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (!isModeWideTab(state.subtab)) revealActiveHero();
      if (item.kind === 'hero') {
        smoothScrollTo(0, () => {
          const tile = dom.heroTiles.get(item.heroId);
          if (tile && tile.btn) flashElement(tile.btn);
        });
      } else if (item.kind === 'skill') {
        jumpToSkill(item.id);
      } else if (item.kind === 'souvenir') {
        jumpToSouvenir(item.id);
      } else if (item.kind === 'antique') {
        jumpToAntique(item.id);
      } else if (item.kind === 'generic') {
        jumpToGenericAugment(item.id);
      }
    }));
  }

  function bindSearchEvents() {
    const wrap = el('nav-search');
    const input = el('nav-search-input');
    const clearBtn = el('nav-search-clear');
    const panel = el('nav-search-panel');
    if (!wrap || !input || !panel) return;

    input.addEventListener('input', () => {
      renderSearchPanel(input.value);
    });
    input.addEventListener('focus', () => {
      if (input.value.trim()) renderSearchPanel(input.value);
    });
    input.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        if (searchState.open) {
          ev.preventDefault();
          closeSearchPanel();
        } else if (input.value) {
          input.value = '';
          if (clearBtn) clearBtn.hidden = true;
        }
        input.blur();
        return;
      }
      if (!searchState.open || !searchState.matches.length) return;
      if (ev.key === 'ArrowDown') {
        ev.preventDefault();
        searchState.activeIdx = (searchState.activeIdx + 1) % searchState.matches.length;
        updateSearchActiveRow();
      } else if (ev.key === 'ArrowUp') {
        ev.preventDefault();
        searchState.activeIdx = (searchState.activeIdx - 1 + searchState.matches.length) % searchState.matches.length;
        updateSearchActiveRow();
      } else if (ev.key === 'Enter') {
        ev.preventDefault();
        const pick = searchState.matches[searchState.activeIdx >= 0 ? searchState.activeIdx : 0];
        if (pick) navigateFromSearch(pick);
      }
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        input.value = '';
        renderSearchPanel('');
        input.focus();
      });
    }

    panel.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-search-idx]');
      if (!btn) return;
      const idx = parseInt(btn.dataset.searchIdx, 10);
      if (Number.isInteger(idx) && searchState.matches[idx]) {
        navigateFromSearch(searchState.matches[idx]);
      }
    });

    panel.addEventListener('pointermove', (ev) => {
      const btn = ev.target.closest('[data-search-idx]');
      if (!btn) return;
      const idx = parseInt(btn.dataset.searchIdx, 10);
      if (Number.isInteger(idx) && idx !== searchState.activeIdx) {
        searchState.activeIdx = idx;
        updateSearchActiveRow();
      }
    });

    document.addEventListener('pointerdown', (ev) => {
      if (searchState.open && !wrap.contains(ev.target)) {
        closeSearchPanel();
      }
    });
  }

  function bindEvents() {
    document.addEventListener('click', (ev) => {
      const btt = ev.target.closest('#back-to-top');
      if (btt) {
        smoothScrollTo(0);
        return;
      }
      const jump = ev.target.closest('[data-jump-antique]');
      if (jump) {
        jumpToAntique(jump.dataset.jumpAntique);
        return;
      }
      const jumpSk = ev.target.closest('[data-jump-skill]');
      if (jumpSk) {
        jumpToSkill(jumpSk.dataset.jumpSkill);
        return;
      }
      const langBtn = ev.target.closest('[data-lang]');
      if (langBtn) {
        setLang(langBtn.dataset.lang);
        return;
      }
      const antPoolBtn = ev.target.closest('[data-ant-pool]');
      if (antPoolBtn) {
        if (state.subtab === 'antiques' && state.antiqueScope === 'all') return;
        state.antiqueScope = 'all';
        const y = snapshotScrollY();
        try {
          history.replaceState(
            { heroId: state.selectedHeroId, subtab: state.subtab, souvenirScope: state.souvenirScope, antiqueScope: state.antiqueScope, scrollY: y },
            '',
            buildHash(state.selectedHeroId, state.subtab, state.souvenirScope, state.antiqueScope)
          );
        } catch (_) {}
        updateHeroRosterState();
        revealActiveHero();
        renderStage();
        return;
      }
      const poolBtn = ev.target.closest('[data-sv-pool]');
      if (poolBtn) {
        const nextPool = poolBtn.dataset.svPool;
        if (state.subtab === 'souvenirs' && state.souvenirScope === nextPool) return;
        state.souvenirScope = nextPool;
        const y = snapshotScrollY();
        try {
          history.replaceState(
            { heroId: state.selectedHeroId, subtab: state.subtab, souvenirScope: state.souvenirScope, antiqueScope: state.antiqueScope, scrollY: y },
            '',
            buildHash(state.selectedHeroId, state.subtab, state.souvenirScope, state.antiqueScope)
          );
        } catch (_) {}
        updateHeroRosterState();
        revealActiveHero();
        renderStage();
        return;
      }
      const hBtn = ev.target.closest('[data-hero-id]');
      if (hBtn) {
        const nextId = hBtn.dataset.heroId;
        const needSvReset = state.subtab === 'souvenirs' && state.souvenirScope !== 'hero';
        const needAntReset = state.subtab === 'antiques' && state.antiqueScope !== 'hero';
        if (nextId === state.selectedHeroId && !needSvReset && !needAntReset) return;
        state.selectedHeroId = nextId;
        if (state.subtab === 'souvenirs') state.souvenirScope = 'hero';
        if (state.subtab === 'antiques') state.antiqueScope = 'hero';
        const y = snapshotScrollY();
        try {
          history.replaceState(
            { heroId: state.selectedHeroId, subtab: state.subtab, souvenirScope: state.souvenirScope, antiqueScope: state.antiqueScope, scrollY: y },
            '',
            buildHash(state.selectedHeroId, state.subtab, state.souvenirScope, state.antiqueScope)
          );
        } catch (_) {}
        updateHeroRosterState();
        revealActiveHero();
        renderStage();
        return;
      }
      const tabBtn = ev.target.closest('[data-subtab]');
      if (tabBtn) {
        const nextTab = tabBtn.dataset.subtab;
        if (nextTab === state.subtab) return;
        const savedY = tabScrollMap.get(nextTab) || 0;
        pushNavHistory(state.selectedHeroId, nextTab, savedY, state.souvenirScope, state.antiqueScope);
        state.subtab = nextTab;
        renderStage();
        measureStickyTopbar();
        if (!isModeWideTab(nextTab)) revealActiveHero();
        restoreScrollY(savedY);
        return;
      }
    });

    window.addEventListener('popstate', (ev) => {
      if (!state.data) return;
      const st = ev.state;
      if (st && st.subtab) {
        if (st.heroId && state.data.heroes.some((x) => x.id === st.heroId)) {
          state.selectedHeroId = st.heroId;
        }
        state.souvenirScope = (st.souvenirScope === 'hybrid' || st.souvenirScope === 'flex') ? st.souvenirScope : 'hero';
        state.antiqueScope = st.antiqueScope === 'all' ? 'all' : 'hero';
        state.subtab = normalizeTab(st.subtab);
      } else {
        state.subtab = 'achievements';
        if (readHash()) {
          try {
            history.replaceState(
              { heroId: state.selectedHeroId, subtab: state.subtab, souvenirScope: state.souvenirScope, antiqueScope: state.antiqueScope, scrollY: 0 },
              '',
              buildHash(state.selectedHeroId, state.subtab, state.souvenirScope, state.antiqueScope)
            );
          } catch (_) {}
        }
      }
      const targetY = (st && typeof st.scrollY === 'number')
        ? st.scrollY
        : (tabScrollMap.get(state.subtab) || 0);
      tabScrollMap.set(state.subtab, targetY);
      updateHeroRosterState();
      renderStage();
      measureStickyTopbar();
      if (!isModeWideTab(state.subtab)) revealActiveHero();
      restoreScrollY(targetY);
    });

    window.addEventListener('scroll', () => {
      if (isRestoringScroll || smoothScrollRaf || !state.data) return;
      if (scrollSaveTimer) clearTimeout(scrollSaveTimer);
      scrollSaveTimer = setTimeout(() => {
        scrollSaveTimer = 0;
        saveCurrentScrollToHistory();
      }, 250);
    }, { passive: true });
  }

  // Top bar is sticky; measure its visible pinned height for smooth scroll offsets.
  const stickyMetrics = { stageTop: 0 };

  function measureStickyTopbar() {
    const topbar = document.querySelector('.topbar');
    const tabs = el('main-tabs');
    const brand = document.querySelector('.brand');
    if (!topbar || !tabs || !brand) return;
    // When tabs wrap below the brand row (phones), let the brand row scroll away and keep only the tabs.
    const wrapped = tabs.offsetTop >= brand.offsetTop + brand.offsetHeight;
    const hidden = wrapped ? Math.max(0, tabs.offsetTop - 8) : 0;
    stickyMetrics.stageTop = topbar.offsetHeight - hidden;
    const root = document.documentElement.style;
    root.setProperty('--topbar-top', `${-hidden}px`);
    root.setProperty('--stage-top', `${stickyMetrics.stageTop}px`);
  }

  function setupStickyObserver() {
    const topbar = document.querySelector('.topbar');
    const btt = el('back-to-top');
    if (!topbar) return;
    let queued = false;
    let lastStuck = null;
    let lastBtt = null;
    const update = () => {
      queued = false;
      const y = window.scrollY || window.pageYOffset || 0;
      const stuck = y > 2;
      if (stuck !== lastStuck) {
        lastStuck = stuck;
        topbar.classList.toggle('is-stuck', stuck);
      }
      if (btt) {
        const showBtt = y > 360;
        if (showBtt !== lastBtt) {
          lastBtt = showBtt;
          btt.classList.toggle('is-visible', showBtt);
        }
      }
    };
    const schedule = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };
    measureStickyTopbar();
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => { measureStickyTopbar(); schedule(); }).observe(topbar);
    } else {
      window.addEventListener('resize', () => { measureStickyTopbar(); schedule(); });
    }
    window.addEventListener('scroll', schedule, { passive: true });
    update();
  }

  async function init() {
    if ('scrollRestoration' in history) {
      try { history.scrollRestoration = 'manual'; } catch (_) {}
    }
    applyStaticChromeLanguage();
    bindEvents();
    bindSearchEvents();
    bindPopEvents();
    bindHeroItemPopEvents();
    try {
      state.data = await window.__loadDataJson('CODEX_DATA_URL');
      renderBuildPill();
      buildSearchIndex();
      readHash();
      try {
        history.replaceState(
          { heroId: state.selectedHeroId, subtab: state.subtab, souvenirScope: state.souvenirScope, antiqueScope: state.antiqueScope, scrollY: snapshotScrollY() },
          '',
          buildHash(state.selectedHeroId, state.subtab, state.souvenirScope, state.antiqueScope)
        );
      } catch (_) {}
      buildHeroRosterOnce();
      updateHeroRosterState();
      renderStage();
      setupStickyObserver();
      requestAnimationFrame(revealActiveHero);

      const warm = () => preloadUrls(collectAntiqueUrls(state.data.antiques));
      if ('requestIdleCallback' in window) window.requestIdleCallback(warm, { timeout: 1500 });
      else setTimeout(warm, 200);
    } catch (err) {
      el('stage-content').innerHTML = `<div class="empty-box">${esc(t().loadError + err.message)}</div>`;
    }
  }

  init();
})();
