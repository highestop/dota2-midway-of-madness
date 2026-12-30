(function () {
  'use strict';

  const STORAGE_KEY = 'midway_ach_v1';
  const POSTER_URL = './assets/ach-poster-52c25154.webp';
  const ROSHAN_ICON_URL = './assets/ach-roshan-390742c0.webp';
  const EMBLEM_URLS = {
    zh: './assets/ach-emblem-zh-cf4b7e61.webp',
    en: './assets/ach-emblem-en-dbece618.webp',
  };

  // Official Midway of Madness difficulty tiers (Patch 7.42a).
  const DIFFICULTIES = [
    {
      level: 1,
      name: '小丑',
      nameEn: 'Clown',
      desc: '在迷乱奇境中击败科里奥克奇，解锁后续难度。',
      descEn: 'Welcome to the Midway of Madness!',
    },
    {
      level: 2,
      name: '王牌小丑',
      nameEn: 'Joker',
      desc: '技能冷却时间在关卡结束后不再刷新，圣坛也不会将生命值恢复至满值。',
      descEn: "Cooldowns no longer refresh after stages and Shrines don't heal to full.",
    },
    {
      level: 3,
      name: '宫廷小丑',
      nameEn: 'Jester',
      desc: '开始出现邪异强化和纪念品。',
      descEn: 'Eldritch augments and souvenirs start appearing.',
    },
    {
      level: 4,
      name: '花衣小丑',
      nameEn: 'Harlequin',
      desc: '科里奥克奇更加强大。首领在生命值低于 50% 时获得邪异词缀。',
      descEn: 'Cogliacci is even stronger. Bosses get Eldritch modifiers when reaching 50% health.',
    },
    {
      level: 5,
      name: '木偶王',
      nameEn: 'Puppet King',
      desc: '邪异敌人的出现频率翻倍，而且拥有更强的词缀。',
      descEn: 'Eldritch enemies spawn twice as much and have harder modifiers.',
    },
    {
      level: 6,
      name: '疯魔',
      nameEn: 'Insanity',
      desc: '每次胜利都会无休止地增加下一次的难度。',
      descEn: 'Every victory raises the difficulty for the next run endlessly.',
      endless: true,
    },
  ];

  // Official 8x8 meta-upgrade tree from Valve's blessings.vdata (total = 146 pts).
  const UPGRADE_ROWS = [
    {
      id: 'power',
      label: '强化',
      labelEn: 'Power',
      nodes: [
        { cost: 1, icon: 'attr', titleZh: '属性', titleEn: 'Attributes', descZh: '主属性 +3；全才英雄改为全属性各 +1。', descEn: '+3 to your primary attribute, or a third as much to all attributes for Universal heroes.' },
        { cost: 1, icon: 'attr', titleZh: '属性', titleEn: 'Attributes', descZh: '主属性 +3；全才英雄改为全属性各 +1。', descEn: '+3 to your primary attribute, or a third as much to all attributes for Universal heroes.' },
        { cost: 1, icon: 'allstat', titleZh: '全属性', titleEn: 'All Attributes', descZh: '全属性 +2。', descEn: '+2 to all attributes.' },
        { cost: 3, major: true, icon: 'gear', titleZh: '初始强化', titleEn: 'Starting Augment', descZh: '每局游戏开始时随机获得 1 个普通品质的英雄强化。', descEn: 'Start each run with a random common Augment for your hero.' },
        { cost: 2, icon: 'attr', titleZh: '属性', titleEn: 'Attributes', descZh: '主属性 +3；全才英雄改为全属性各 +1。', descEn: '+3 to your primary attribute, or a third as much to all attributes for Universal heroes.' },
        { cost: 2, major: true, icon: 'gearup', titleZh: '初始强化升级', titleEn: 'Starting Augment Upgrade', descZh: '随机获得的初始强化品质提升 1 阶。', descEn: 'Your random starting Augment is upgraded one rarity.' },
        { cost: 2, icon: 'allstat', titleZh: '全属性', titleEn: 'All Attributes', descZh: '全属性 +3。', descEn: '+3 to all attributes.' },
        { cost: 6, capstone: true, icon: 'gearup', titleZh: '初始强化升级', titleEn: 'Starting Augment Upgrade', descZh: '随机获得的初始强化品质再提升 1 阶。', descEn: 'Your random starting Augment is upgraded one rarity.' },
      ],
    },
    {
      id: 'resources',
      label: '相关资源',
      labelEn: 'Resources',
      nodes: [
        { cost: 1, icon: 'hp', titleZh: '生命活力', titleEn: 'Vitality', descZh: '每级最大生命值 +3。', descEn: '+3 max health per level.' },
        { cost: 1, icon: 'mana', titleZh: '法力充沛', titleEn: 'Energy', descZh: '每级最大魔法值 +3。', descEn: '+3 max mana per level.' },
        { cost: 1, icon: 'potion', titleZh: '高效药水', titleEn: 'Potent Potions', descZh: '药水效果提升 5%。', descEn: 'Potions are 5% more effective.' },
        { cost: 3, major: true, icon: 'life', titleZh: '额外生命', titleEn: 'Extra Life', descZh: '每局游戏开始时额外获得 1 条生命。', descEn: 'Start each run with 1 additional life.' },
        { cost: 2, icon: 'potion', titleZh: '高效药水', titleEn: 'Potent Potions', descZh: '药水效果提升 10%。', descEn: 'Potions are 10% more effective.' },
        { cost: 2, icon: 'mana', titleZh: '法力充沛', titleEn: 'Energy', descZh: '每级最大魔法值 +6。', descEn: '+6 max mana per level.' },
        { cost: 2, icon: 'hp', titleZh: '生命活力', titleEn: 'Vitality', descZh: '每级最大生命值 +6。', descEn: '+6 max health per level.' },
        { cost: 6, capstone: true, icon: 'maxlife', titleZh: '额外最大生命', titleEn: 'Extra Max Life', descZh: '最大生命上限 +1，且每局游戏开始时额外获得 1 条生命。', descEn: '+1 max life, and start each run with 1 additional life.' },
      ],
    },
    {
      id: 'attack',
      label: '进攻',
      labelEn: 'Attack',
      nodes: [
        { cost: 1, icon: 'dmg', titleZh: '攻击力', titleEn: 'Attack Damage', descZh: '攻击力 +4。', descEn: '+4 attack damage.' },
        { cost: 1, icon: 'as', titleZh: '攻击速度', titleEn: 'Attack Speed', descZh: '攻击速度 +5。', descEn: '+5 attack speed.' },
        { cost: 1, icon: 'dmg', titleZh: '攻击力', titleEn: 'Attack Damage', descZh: '攻击力 +3。', descEn: '+3 attack damage.' },
        { cost: 3, major: true, icon: 'range', titleZh: '攻击距离', titleEn: 'Attack Range', descZh: '攻击距离 +80（近战英雄获得一半加成）。', descEn: '+80 attack range. Melee heroes gain half.' },
        { cost: 2, icon: 'as', titleZh: '攻击速度', titleEn: 'Attack Speed', descZh: '攻击速度 +10。', descEn: '+10 attack speed.' },
        { cost: 2, icon: 'dmg', titleZh: '攻击力', titleEn: 'Attack Damage', descZh: '攻击力 +8。', descEn: '+8 attack damage.' },
        { cost: 2, icon: 'as_pct', titleZh: '极速攻击', titleEn: 'Greater Attack Speed', descZh: '攻击速度 +5%。', descEn: '+5% attack speed.' },
        { cost: 6, capstone: true, icon: 'lifesteal', titleZh: '吸血', titleEn: 'Lifesteal', descZh: '攻击吸血 +8%。', descEn: '+8% lifesteal.' },
      ],
    },
    {
      id: 'spells',
      label: '技能',
      labelEn: 'Spells',
      nodes: [
        { cost: 1, icon: 'castrange', titleZh: '施法距离', titleEn: 'Cast Range', descZh: '施法距离 +40。', descEn: '+40 cast range.' },
        { cost: 1, icon: 'spellamp', titleZh: '技能增强', titleEn: 'Spell Amplification', descZh: '技能增强 +2%。', descEn: '+2% spell amplification.' },
        { cost: 1, icon: 'castrange', titleZh: '施法距离', titleEn: 'Cast Range', descZh: '施法距离 +40。', descEn: '+40 cast range.' },
        { cost: 3, major: true, icon: 'cdr', titleZh: '冷却时间减少', titleEn: 'Cooldown Reduction', descZh: '冷却时间减少 +5%。', descEn: '+5% cooldown reduction.' },
        { cost: 2, icon: 'spellamp', titleZh: '技能增强', titleEn: 'Spell Amplification', descZh: '技能增强 +2%。', descEn: '+2% spell amplification.' },
        { cost: 4, major: true, icon: 'aoe', titleZh: '作用范围', titleEn: 'Area of Effect', descZh: '技能作用范围加成 +50。', descEn: '+50 AoE bonus.' },
        { cost: 2, icon: 'spellamp', titleZh: '技能增强', titleEn: 'Spell Amplification', descZh: '技能增强 +2%。', descEn: '+2% spell amplification.' },
        { cost: 6, capstone: true, icon: 'spellls', titleZh: '技能吸血', titleEn: 'Spell Lifesteal', descZh: '技能吸血 +8%。', descEn: '+8% spell lifesteal.' },
      ],
    },
    {
      id: 'survival',
      label: '生存',
      labelEn: 'Survival',
      nodes: [
        { cost: 1, icon: 'mres', titleZh: '魔法抗性', titleEn: 'Magic Resistance', descZh: '魔法抗性 +2%。', descEn: '+2% magic resistance.' },
        { cost: 1, icon: 'ms', titleZh: '迅捷', titleEn: 'Swiftness', descZh: '移动速度 +4。', descEn: '+4 movement speed.' },
        { cost: 1, icon: 'armor', titleZh: '护甲', titleEn: 'Armor', descZh: '护甲 +2。', descEn: '+2 armor.' },
        { cost: 3, major: true, icon: 'evasion', titleZh: '闪避', titleEn: 'Evasion', descZh: '闪避 +4%。', descEn: '+4% evasion.' },
        { cost: 2, icon: 'ms', titleZh: '迅捷', titleEn: 'Swiftness', descZh: '移动速度 +4。', descEn: '+4 movement speed.' },
        { cost: 2, icon: 'mres', titleZh: '魔法抗性', titleEn: 'Magic Resistance', descZh: '魔法抗性 +4%。', descEn: '+4% magic resistance.' },
        { cost: 2, icon: 'ms', titleZh: '迅捷', titleEn: 'Swiftness', descZh: '移动速度 +4。', descEn: '+4 movement speed.' },
        { cost: 6, capstone: true, icon: 'mspct', titleZh: '极速迅捷', titleEn: 'Greater Swiftness', descZh: '移动速度 +5%。', descEn: '+5% movement speed.' },
      ],
    },
    {
      id: 'shop',
      label: '商店',
      labelEn: 'Shop',
      nodes: [
        { cost: 1, icon: 'gold', titleZh: '初始金钱', titleEn: 'Starting Gold', descZh: '每局游戏开始时额外获得 25 金钱。', descEn: 'Start each run with 25 additional gold.' },
        { cost: 1, icon: 'rerollcost', titleZh: '低价刷新', titleEn: 'Cheaper Rerolls', descZh: '商店刷新费用降低 5%。', descEn: 'Shop rerolls cost 5% less.' },
        { cost: 1, icon: 'gold', titleZh: '初始金钱', titleEn: 'Starting Gold', descZh: '每局游戏开始时额外获得 25 金钱。', descEn: 'Start each run with 25 additional gold.' },
        { cost: 3, major: true, icon: 'lto', titleZh: '额外限时优惠', titleEn: 'Extra Limited Offer', descZh: '商店额外提供 1 个限时优惠栏位。', descEn: 'The shop offers one additional Limited Offer.' },
        { cost: 2, icon: 'freereroll', titleZh: '免费刷新', titleEn: 'Free Reroll', descZh: '每局游戏获得 1 次免费刷新商店机会。', descEn: 'Gain 1 free shop reroll per run.' },
        { cost: 2, icon: 'gold', titleZh: '初始金钱', titleEn: 'Starting Gold', descZh: '每局游戏开始时额外获得 50 金钱。', descEn: 'Start each run with 50 additional gold.' },
        { cost: 2, icon: 'freereroll', titleZh: '免费刷新', titleEn: 'Free Reroll', descZh: '每局游戏获得 1 次免费刷新商店机会。', descEn: 'Gain 1 free shop reroll per run.' },
        { cost: 6, capstone: true, icon: 'shopslot', titleZh: '额外商品栏位', titleEn: 'Extra Shop Slot', descZh: '商店额外提供 1 件商品。', descEn: 'The shop offers one additional item.' },
      ],
    },
    {
      id: 'discounts',
      label: '折扣',
      labelEn: 'Discounts',
      nodes: [
        { cost: 1, icon: 'discount', titleZh: '更大折扣', titleEn: 'Bigger Discounts', descZh: '商店打折商品的折扣力度额外提升 1%。', descEn: 'Discounted shop items are an additional 1% off.' },
        { cost: 1, icon: 'augcost', titleZh: '低价强化', titleEn: 'Cheaper Augments', descZh: '商店中强化的金钱费用降低 1%。', descEn: 'Augments in the shop cost 1% less gold.' },
        { cost: 1, icon: 'discount', titleZh: '更大折扣', titleEn: 'Bigger Discounts', descZh: '商店打折商品的折扣力度额外提升 1%。', descEn: 'Discounted shop items are an additional 1% off.' },
        { cost: 3, major: true, icon: 'lifecost', titleZh: '低价生命', titleEn: 'Cheaper Lives', descZh: '购买生命的费用降低 15%。', descEn: 'Lives cost 15% less.' },
        { cost: 2, icon: 'augcost', titleZh: '低价强化', titleEn: 'Cheaper Augments', descZh: '商店中强化的金钱费用降低 2%。', descEn: 'Augments in the shop cost 2% less gold.' },
        { cost: 2, icon: 'discount', titleZh: '更大折扣', titleEn: 'Bigger Discounts', descZh: '商店打折商品的折扣力度额外提升 3%。', descEn: 'Discounted shop items are an additional 3% off.' },
        { cost: 2, icon: 'augcost', titleZh: '低价强化', titleEn: 'Cheaper Augments', descZh: '商店中强化的金钱费用降低 2%。', descEn: 'Augments in the shop cost 2% less gold.' },
        { cost: 6, capstone: true, icon: 'moredisc', titleZh: '更多折扣', titleEn: 'More Discounts', descZh: '每次商店刷新有 50% 几率额外使 1 件商品打折。', descEn: '50% chance for each shop roll to discount an additional item.' },
      ],
    },
    {
      id: 'fortune',
      label: '运气',
      labelEn: 'Fortune',
      nodes: [
        { cost: 1, icon: 'luck', titleZh: '幸运护符', titleEn: 'Lucky Charm', descZh: '运气提升。', descEn: 'More luck.' },
        { cost: 1, icon: 'luck', titleZh: '幸运护符', titleEn: 'Lucky Charm', descZh: '运气提升。', descEn: 'More luck.' },
        { cost: 1, icon: 'luck', titleZh: '幸运护符', titleEn: 'Lucky Charm', descZh: '运气提升。', descEn: 'More luck.' },
        { cost: 3, major: true, icon: 'legendary', titleZh: '传说强化', titleEn: 'Legendary Augments', descZh: '强化出现传说品质的概率翻倍。', descEn: 'Doubles chance for Augments to be Legendary.' },
        { cost: 2, icon: 'luck', titleZh: '幸运护符', titleEn: 'Lucky Charm', descZh: '更多运气提升。', descEn: 'Even more luck.' },
        { cost: 2, icon: 'luck', titleZh: '幸运护符', titleEn: 'Lucky Charm', descZh: '更多运气提升。', descEn: 'Even more luck.' },
        { cost: 2, icon: 'luck', titleZh: '幸运护符', titleEn: 'Lucky Charm', descZh: '更多运气提升。', descEn: 'Even more luck.' },
        { cost: 6, capstone: true, icon: 'extraaug', titleZh: '额外强化', titleEn: 'Extra Augments', descZh: '商店刷新时额外多出 1 件带有强化的物品组件。', descEn: 'Shop rolls 1 additional item component with an Augment.' },
      ],
    },
  ];

  const MAX_UPGRADE_POINTS = UPGRADE_ROWS.reduce(
    (sum, row) => sum + row.nodes.reduce((a, n) => a + n.cost, 0),
    0
  );

  const I18N = {
    zh: {
      eyebrowMode: 'DOTA 2 · 暗黑狂欢 · 迷乱奇境',
      posterTitle: '迷乱奇境 · 成就墙',
      posterSub: '记录你的最高通关难度、升级加点与图鉴点亮进度，所有数据自动保存在当前浏览器',
      totalLabel: '图鉴收集进度',
      shareBtn: '生成分享图',
      shareGenerating: '生成分享图中…',
      importBtn: '截图导入识别',
      jsonImportBtn: '导入 JSON',
      jsonTitle: 'JSON 导入成就',
      jsonSub: '上传或粘贴本地同步脚本导出的 midway-unlocks.json，所有解析均在本地浏览器完成，不上传服务器。',
      jsonDropTitle: '拖入或点击选择 JSON 文件',
      jsonDropHint: '支持 .json 文件 · 支持直接粘贴（Ctrl/Cmd + V）· 纯本地解析',
      jsonPlaceholder: '也可直接在此粘贴 midway-unlocks.json 内容…',
      jsonTipPrefix: '需要自动导出本地 Steam 进度？查看 ',
      jsonTipLink: 'Steam 只读同步脚本',
      jsonNoneYet: '选择或粘贴 JSON 后即可预览将导入的进度',
      jsonDiffLabel: (d) => `通关难度：${d}`,
      jsonReplace: '覆盖当前进度',
      jsonApply: '确认导入',
      jsonClear: '清空',
      jsonErrSyntax: 'JSON 格式无效，请检查文件内容是否完整',
      jsonErrSchema: '不支持的 JSON 格式版本，仅支持 midway_ach_v1',
      jsonErrEmpty: '未在 JSON 中找到可导入的成就进度字段',
      impTitle: '截图自动导入成就',
      impSub: '请上传游戏内「迷乱奇境」全屏截图，成就弹窗也可以只截弹窗本身（需包含标题栏），中英文客户端均支持。可一次拖入多张或按 Ctrl/Cmd + V 直接粘贴，系统会自动识别分类并提取左上角通关难度。',
      impDropTitle: '拖入或点击选择 1–5 张截图',
      impDropHint: '支持自动识别截图类型 · 支持 Ctrl/Cmd + V 直接粘贴 · 全程本地浏览器处理，不上传服务器',
      impSlotBtn: '上传截图',
      impExampleTag: '查看示例',
      impWait: '未上传',
      impScanning: '识别中…',
      impErr: '未检测到目标界面，请使用全屏截图或包含标题栏的完整弹窗截图',
      impMerge: '增量合并',
      impReplace: '覆盖已识别项',
      impApply: '确认同步到成就墙',
      impClear: '清空待导入',
      impNoneYet: '上传任意一张截图后即可预览识别结果',
      impDiffDetected: (d) => `自动识别难度：${d}`,
      impSlots: {
        upgrades: { title: '1. 升级点数与难度', hint: '迷乱奇境主界面（无弹窗遮挡），同步 8×8 加点与难度' },
        heroes: { title: '2. 已解锁英雄', hint: '悬停成就「解锁所有英雄」弹窗，自动计入 9 位初始英雄' },
        heroes5: { title: '3. 肉山奖励英雄', hint: '悬停成就「在难度 5 木偶王或更高难度击败科里奥克奇」弹窗' },
        antiques: { title: '4. 已打造古董', hint: '悬停成就「打造 22 件不同的古董」弹窗' },
        souvenirs: { title: '5. 已收集纪念品', hint: '悬停成就「收集所有纪念品」弹窗' },
      },
      resetBtn: '清空全部',
      resetConfirm: '再次点击确认清空',
      secDifficulty: '通关难度',
      secDifficultyTitle: '通关难度等级',
      secDifficultySub: '点击下方难度徽章标记最高通关等级，疯魔难度支持 6+ 无限递增',
      diffUnclear: '未通关',
      diffHighest: '已通关最高难度',
      diffLevelFmt: (lvl, name) => `${lvl} · ${name}`,
      secUpgrades: '升级点数',
      secUpgradesTitle: '升级点数',
      secUpgradesSub: '按行从左至右点击节点点亮升级效果，再次点击末尾节点可逐级取消',
      upgTotalFmt: (spent, max) => `升级点数（共 ${spent} / ${max} 点）`,
      upgShortFmt: (spent, max) => `${spent} / ${max} 点`,
      upgResetBtn: '重置加点',
      upgCostWord: (c) => `消耗 ${c} 点`,
      upgNodeFmt: (col) => `节点 ${col} / 8`,
      secHeroes: '英雄',
      secHeroes5: '肉山奖励',
      secSouvenirs: '纪念品',
      secAntiques: '古董',
      secHeroesTitle: '英雄展示墙',
      secHeroesSub: '点击切换：未解锁 → 已解锁 → 肉山奖励',
      diff5TagFmt: (n, tot) => `肉山奖励 · ${n} / ${tot}`,
      secSouvenirsTitle: '纪念品展示墙',
      svGroupOther: '其他',
      secAntiquesTitle: '古董展示墙',
      popSouvenirs: '可用纪念品',
      popAntiques: '可用古董',
      popHeroes: '适用英雄',
      popViewHeroSkills: '查看英雄详情',
      popViewSouvenir: '查看纪念品介绍',
      popViewAntique: '查看古董详情',
      litWord: '已点亮',
      unlitWord: '未点亮',
      heroStates: ['未解锁', '已解锁', '肉山奖励'],
      modalTitle: '成就墙分享图',
      modalHint: '已按当前难度、加点与点亮状态生成高清长图，支持直接下载或复制到剪贴板',
      downloadBtn: '下载 PNG',
      copyBtn: '复制图片',
      copiedBtn: '已复制 ✓',
      copyFailed: '当前浏览器不支持直接复制图片，请点击下载',
      closeBtn: '关闭',
      shareFooterSite: 'highestop.github.io/dota2-midway-of-madness',
      shareFileName: 'midway-of-madness-achievements.png',
      patchText: (m) => `${(m && m.patch) || '7.42a'} 版本`,
      svKind: { specific: '专属', hybrid: '共享', flex: '通用' },
    },
    en: {
      eyebrowMode: 'DOTA 2 · Dark Carnival · Midway of Madness',
      posterTitle: 'Midway of Madness · Achievement Wall',
      posterSub: 'Track your cleared difficulty, upgrade points, and collection — saved locally in your browser.',
      totalLabel: 'Collection Progress',
      shareBtn: 'Share Image',
      shareGenerating: 'Generating…',
      importBtn: 'Import Screenshots',
      jsonImportBtn: 'Import JSON',
      jsonTitle: 'Import Progress JSON',
      jsonSub: 'Upload or paste midway-unlocks.json exported by the local sync script — parsed 100% locally in your browser.',
      jsonDropTitle: 'Drop or click to select a JSON file',
      jsonDropHint: 'Supports .json files · Supports Ctrl/Cmd + V paste · 100% local in-browser parsing',
      jsonPlaceholder: 'Or paste midway-unlocks.json content directly here…',
      jsonTipPrefix: 'Need to export your local Steam progress? See ',
      jsonTipLink: 'Read-only Steam Sync Script',
      jsonNoneYet: 'Select or paste a JSON file to preview detected progress',
      jsonDiffLabel: (d) => `Difficulty: ${d}`,
      jsonReplace: 'Replace',
      jsonApply: 'Apply to Wall',
      jsonClear: 'Clear',
      jsonErrSyntax: 'Invalid JSON syntax — please check the file content.',
      jsonErrSchema: 'Unsupported JSON schema — expected midway_ach_v1.',
      jsonErrEmpty: 'No recognized Achievement Wall progress fields found in JSON.',
      impTitle: 'Auto-Import from Screenshots',
      impSub: 'Upload full-screen Midway of Madness screenshots, or crop achievement tooltips with their title bar included (works in both EN & ZH clients). Drop multiple files at once or press Ctrl/Cmd + V to paste — difficulty is detected automatically.',
      impDropTitle: 'Drop or click to select 1–5 screenshots',
      impDropHint: 'Auto-detects screenshot type · Supports Ctrl/Cmd + V paste · 100% local in-browser processing',
      impSlotBtn: 'Upload',
      impExampleTag: 'Example',
      impWait: 'Not uploaded',
      impScanning: 'Analyzing…',
      impErr: 'Target UI not detected — use a full-screen screenshot or a whole tooltip with its title bar',
      impMerge: 'Merge',
      impReplace: 'Replace',
      impApply: 'Apply to Wall',
      impClear: 'Clear',
      impNoneYet: 'Upload any screenshot to preview detected progress',
      impDiffDetected: (d) => `Difficulty detected: ${d}`,
      impSlots: {
        upgrades: { title: '1. Upgrades & Difficulty', hint: 'Main Midway screen (no tooltip open) for 8×8 upgrades & difficulty' },
        heroes: { title: '2. Unlocked Heroes', hint: 'Hover "Unlock every hero" tooltip (9 starter heroes auto-included)' },
        heroes5: { title: '3. Roshan Reward Heroes', hint: 'Hover "Defeat Cogliacci on 5 Puppet King..." tooltip' },
        antiques: { title: '4. Crafted Antiques', hint: 'Hover "Build 22 different antiques" tooltip' },
        souvenirs: { title: '5. Collected Souvenirs', hint: 'Hover "Collect every souvenir" tooltip' },
      },
      resetBtn: 'Reset All',
      resetConfirm: 'Click again to clear',
      secDifficulty: 'Difficulty',
      secDifficultyTitle: 'Cleared Difficulty',
      secDifficultySub: 'Click any badge to set your highest cleared difficulty; Insanity supports endless 6+ levels.',
      diffUnclear: 'Not Cleared',
      diffHighest: 'Highest Cleared',
      diffLevelFmt: (lvl, name) => `${lvl} · ${name}`,
      secUpgrades: 'Upgrades',
      secUpgradesTitle: 'Upgrade Points',
      secUpgradesSub: 'Click nodes left-to-right in each track to allocate points; click the last lit node to step back.',
      upgTotalFmt: (spent, max) => `Upgrade Points: ${spent} / ${max} PTS`,
      upgShortFmt: (spent, max) => `${spent} / ${max} PTS`,
      upgResetBtn: 'Reset',
      upgCostWord: (c) => `Cost: ${c}`,
      upgNodeFmt: (col) => `Node ${col} / 8`,
      secHeroes: 'Heroes',
      secHeroes5: 'Roshan Reward',
      secSouvenirs: 'Souvenirs',
      secAntiques: 'Antiques',
      secHeroesTitle: 'Heroes Wall',
      secHeroesSub: 'Click to cycle: Locked → Unlocked → Roshan Reward',
      diff5TagFmt: (n, tot) => `Roshan Reward · ${n} / ${tot}`,
      secSouvenirsTitle: 'Souvenirs Wall',
      svGroupOther: 'Other',
      secAntiquesTitle: 'Antiques Wall',
      popSouvenirs: 'Souvenirs',
      popAntiques: 'Antiques',
      popHeroes: 'Eligible Heroes',
      popViewHeroSkills: 'View Hero',
      popViewSouvenir: 'View Souvenir',
      popViewAntique: 'View Antique',
      litWord: 'Collected',
      unlitWord: 'Uncollected',
      heroStates: ['Locked', 'Unlocked', 'Roshan Reward'],
      modalTitle: 'Achievement Wall Share Card',
      modalHint: 'High-resolution card generated from your current progress — download or copy directly.',
      downloadBtn: 'Download PNG',
      copyBtn: 'Copy Image',
      copiedBtn: 'Copied ✓',
      copyFailed: 'Clipboard image copy is not supported here — use Download PNG.',
      closeBtn: 'Close',
      shareFooterSite: 'highestop.github.io/dota2-midway-of-madness',
      shareFileName: 'midway-of-madness-achievements.png',
      patchText: (m) => `Patch ${(m && m.patch) || '7.42a'}`,
      svKind: { specific: 'Hero', hybrid: 'Shared', flex: 'Flex' },
    },
  };

  const SVGS = {
    camera: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.2 5.2A1.4 1.4 0 0 1 3.6 3.8h1.5l.9-1.4h4l.9 1.4h1.5a1.4 1.4 0 0 1 1.4 1.4v6.6a1.4 1.4 0 0 1-1.4 1.4H3.6a1.4 1.4 0 0 1-1.4-1.4V5.2z"/><circle cx="8" cy="8.4" r="2.5"/></svg>',
    json: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.4 2.5C4.2 2.5 3.8 3.2 3.8 4.4v1.8c0 .8-.5 1.4-1.3 1.8.8.4 1.3 1 1.3 1.8v1.8c0 1.2.4 1.9 1.6 1.9"/><path d="M10.6 2.5c1.2 0 1.6.7 1.6 1.9v1.8c0 .8.5 1.4 1.3 1.8-.8.4-1.3 1-1.3 1.8v1.8c0 1.2-.4 1.9-1.6 1.9"/></svg>',
    upload: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 10.6V2.8M5 5.6 8 2.6l3 3"/><path d="M2.5 10.5v2.2A1.3 1.3 0 0 0 3.8 14h8.4a1.3 1.3 0 0 0 1.3-1.3v-2.2"/></svg>',
    reset: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 7.5a4.8 4.8 0 1 1 1.2 3.8"/><path d="M3.2 4.3v3.2h3.2"/></svg>',
    diff: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><polygon points="8,1.8 14,6.1 11.7,13.6 4.3,13.6 2,6.1"/></svg>',
    upg: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="2.6"/><path d="M8 1.8v1.6M8 12.6v1.6M1.8 8h1.6M12.6 8h1.6M3.6 3.6l1.1 1.1M11.3 11.3l1.1 1.1M12.4 3.6l-1.1 1.1M4.7 11.3l-1.1 1.1"/></svg>',
    hero: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="5.4" r="2.7"/><path d="M2.8 13.6c.6-2.7 2.4-4 5.2-4s4.6 1.3 5.2 4"/></svg>',
    skill: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M7 2l1.3 3.7L12 7l-3.7 1.3L7 12l-1.3-3.7L2 7l3.7-1.3z"/><path d="M12.3 10.6l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6z" fill="currentColor" stroke-width="1"/></svg>',
    souvenir: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4.5h12v2.2a1.5 1.5 0 0 0 0 2.6v2.2H2V9.3a1.5 1.5 0 0 0 0-2.6z"/><path d="M10.2 4.8v6.4" stroke-dasharray="1.2 1.6"/></svg>',
    antique: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.8 1.8h4.4M6.4 1.8v2.4C4.4 5 3 6.9 3 9.2 3 12.1 5.2 14.2 8 14.2s5-2.1 5-5c0-2.3-1.4-4.2-3.4-5V1.8"/><path d="M3.4 8.2h9.2"/></svg>',
    download: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.2v8.2M4.8 7.6 8 10.8l3.2-3.2M2.5 13.2h11"/></svg>',
    copy: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.2" y="5.2" width="8" height="8" rx="1.6"/><path d="M10.8 5.2V3.6A1.4 1.4 0 0 0 9.4 2.2H3.6A1.4 1.4 0 0 0 2.2 3.6v5.8a1.4 1.4 0 0 0 1.4 1.4h1.6"/></svg>',
    close: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>',
  };

  // In-game-faithful filled vector glyphs (24x24) matching Valve's Dark Carnival upgrade icons.
  const NODE_ICONS = {
    // Power
    attr: '<path fill-rule="evenodd" d="M12 2.6a9.4 9.4 0 1 0 0 18.8 9.4 9.4 0 0 0 0-18.8zm0 2c1.1 0 2.1.2 3 .7-1.6.4-2.9 1.6-3.4 3.2-.6-1.4-1.8-2.5-3.2-3 .9-.6 2.2-.9 3.6-.9zm5.9 2.9c.9 1.2 1.5 2.7 1.5 4.4-1.2-1.2-2.9-1.7-4.5-1.3 1.1-1.1 2-2.2 3-3.1zm1.2 6.8c-.6 1.5-1.6 2.8-3 3.7.4-1.6-.1-3.4-1.2-4.6 1.5.5 3 .8 4.2.9zm-5.4 5c-1.6.2-3.3-.2-4.6-1 1.7-.4 3-1.6 3.5-3.2.5 1.5 1 2.9 1.1 4.2zm-6.5-2.6c-1.1-1.2-1.8-2.8-1.8-4.6 1.2 1.2 2.9 1.8 4.6 1.4-1.1 1.1-2 2.2-2.8 3.2zM5.6 9.6c.5-1.5 1.5-2.8 2.8-3.6-.4 1.6.1 3.3 1.3 4.5-1.5-.5-2.9-.8-4.1-.9zM12 10.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6z"/>',
    allstat: '<path fill-rule="evenodd" d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19zm0 2.1a7.4 7.4 0 1 1 0 14.8 7.4 7.4 0 0 1 0-14.8z"/><path d="M12 5.6c2.2 0 3.7 1.6 3.5 3.6-.1 1-.7 1.8-1.5 2.2.3-1.2-.2-2.6-1.5-3.1-1.3-.5-2.6.1-3.4 1.1-.1-2.1 1.1-3.8 2.9-3.8zm5.5 9.5c-1.1 1.9-3.2 2.4-4.9 1.2-.8-.6-1.3-1.4-1.3-2.3 1 .8 2.4 1 3.5.1 1.1-.8 1.3-2.2.9-3.4 1.8.9 2.7 2.8 1.8 4.4zm-11 0c-.9-1.6 0-3.5 1.8-4.4-.4 1.2-.2 2.6.9 3.4 1.1.9 2.5.7 3.5-.1 0 .9-.5 1.7-1.3 2.3-1.7 1.2-3.8.7-4.9-1.2z"/>',
    gear: '<path fill-rule="evenodd" d="M10.4 2.4h3.2l.8 2.2 2.1.9 2.1-1.1 2.2 2.2-1.1 2.1.9 2.1 2.2.8v3.2l-2.2.8-.9 2.1 1.1 2.1-2.2 2.2-2.1-1.1-2.1.9-.8 2.2h-3.2l-.8-2.2-2.1-.9-2.1 1.1-2.2-2.2 1.1-2.1-.9-2.1-2.2-.8v-3.2l2.2-.8.9-2.1-1.1-2.1 2.2-2.2 2.1 1.1 2.1-.9.8-2.2zM12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z"/>',
    gearup: '<path fill-rule="evenodd" d="M9.6 2.5h2.8l.7 1.9 1.8.8 1.8-.9 1.9 1.9-.9 1.8.7 1.7 1.8.7v2.3a5.4 5.4 0 0 0-2-.4 5.3 5.3 0 0 0-5.3 5.3c0 .7.1 1.4.4 2l-.9.3-.7 1.8H9.6l-.7-1.9-1.8-.8-1.8.9-1.9-1.9.9-1.8-.8-1.8-1.9-.7v-2.8l1.9-.7.8-1.8-.9-1.8 1.9-1.9 1.8.9 1.8-.8.7-1.9zM11 7.2a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6z"/><path fill-rule="evenodd" d="M18.1 13.7a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6zm0 1.6 2.4 2.5h-1.5v2.7h-1.8v-2.7h-1.5l2.4-2.5z"/>',
    // Resources
    hp: '<path fill-rule="evenodd" d="M9.4 3h5.2v2.2h-1v2.1c2.7.7 4.7 3.1 4.7 6 0 3.5-2.8 6.3-6.3 6.3s-6.3-2.8-6.3-6.3c0-2.9 2-5.3 4.7-6V5.2h-1V3zm2.6 6.2a4.1 4.1 0 1 0 0 8.2 4.1 4.1 0 0 0 0-8.2zm-.9 1.7h1.8v1.5h1.5v1.8h-1.5v1.5h-1.8v-1.5H9.6v-1.8h1.5v-1.5z"/>',
    mana: '<path fill-rule="evenodd" d="M9.2 3h5.6v2h-1v3.7l4.3 9.2c.5 1.1-.3 2.3-1.5 2.3H7.4c-1.2 0-2-1.2-1.5-2.3l4.3-9.2V5h-1V3zm2 7.2L8.4 16h7.2l-2.8-5.8h-1.6z"/>',
    potion: '<path fill-rule="evenodd" d="M14.7 3.2 18.8 7.3l-1.3 1.3-.7-.7-1.7 1.7.7 6.8c.1 1.1-.8 2-1.9 1.9l-7.2-.8c-1-.1-1.6-1.3-1-2.2l5.2-7.8 2.4-2.4-.7-.7 2.1-1.2zm-2.3 7.1-3.8 5.5 5.1.5-.5-5.2-.8-.8z"/><circle cx="19.6" cy="4.2" r="1.2"/><circle cx="20.4" cy="9.8" r="1"/>',
    life: '<path fill-rule="evenodd" d="M12 20.6C7 16.9 3.2 13.6 3.2 8.8c0-3 2.3-5.2 5.1-5.2 1.7 0 3.1.8 3.7 2.1.6-1.3 2-2.1 3.7-2.1 2.8 0 5.1 2.2 5.1 5.2 0 4.8-3.8 8.1-8.8 11.8zM8.3 10.6h1.6V9h1.3v1.6h1.6v1.3h-1.6v1.6H9.9v-1.6H8.3v-1.3zm5.9-1.6h1.4v4.5h-1.3v-3.2l-1 .6-.6-1 1.5-.9z"/>',
    maxlife: '<path d="M11 19.3C6.6 16 3.2 13.1 3.2 8.8c0-2.7 2.1-4.7 4.7-4.7 1.5 0 2.8.8 3.4 1.9.6-1.1 1.9-1.9 3.4-1.9 2.5 0 4.6 1.9 4.7 4.5-1.1-.2-2.3.1-3.3.9-.6-.4-1.3-.6-2.1-.6-2.1 0-3.8 1.7-3.8 3.8 0 2.6 1.7 4.7 3.7 6.5l-2.9.1z"/><path d="M16.5 21.1c-2.6-2-4.6-3.7-4.6-6.2 0-1.6 1.2-2.8 2.7-2.8.9 0 1.6.4 1.9 1.1.3-.7 1-1.1 1.9-1.1 1.5 0 2.7 1.2 2.7 2.8 0 2.5-2 4.2-4.6 6.2z"/>',
    // Attack
    dmg: '<path d="M9.6 3.5c-2.5.7-4.7 2.5-5.7 5-.4 1-.6 2.1-.6 3.2l4.8 1 2.4-2.4 7.7 7.7-1.1 1.1 1.9 1.9 2-2-1.9-1.9-1 1-7.7-7.7 2.5-2.5L9.6 3.5z"/>',
    as: '<path d="M5 4.2 15.8 12.6l1.7-1.7 1.6 1.6-1.9 1.9 3.1 3.1-2.1 2.1-3.1-3.1-1.9 1.9-1.6-1.6 1.7-1.7L4.2 5l.8-.8z"/>',
    range: '<path d="M14.2 3.2c3.2 2.4 5.1 6.1 5.1 10.1 0 2.5-.8 5-2.2 7l-2.1-1.4c1.2-1.6 1.8-3.6 1.8-5.6 0-3.1-1.4-6-3.9-7.9l1.3-2.2z"/><path d="M4.2 4.2l6.4 1.2-1.7 1.7 10.1 10.1-1.8 1.8L7.1 8.9l-1.7 1.7-1.2-6.4z"/><path d="M13.3 5.2L6.6 18.6l1.5.8 6.7-13.4-1.5-.8z"/>',
    as_pct: '<path d="M6.4 6.2 15.5 13.4l1.4-1.4 1.5 1.5-1.6 1.6 2.7 2.7-1.9 1.9-2.7-2.7-1.6 1.6-1.5-1.5 1.4-1.4L5.6 7l.8-.8z"/><path d="M10.4 3.2c3.8.3 7.3 2.5 9.2 5.9l-1.9 1c-1.5-2.6-4.2-4.4-7.3-4.7v-2.2zm1.2 3.4c2.4.3 4.6 1.7 5.8 3.8l-1.8 1c-.9-1.5-2.4-2.5-4.1-2.7l.1-2.1z"/>',
    lifesteal: '<path fill-rule="evenodd" d="M12 3.2c-4.5 0-7.8 3.2-7.8 7.5 0 2.9 1.3 5.2 3.1 6.7l1.4 3.2 1.6-2.4 1.7 2.5 1.7-2.5 1.6 2.4 1.4-3.2c1.8-1.5 3.1-3.8 3.1-6.7 0-4.3-3.3-7.5-7.8-7.5zm-4.5 7.4c1.3-.3 2.6.2 3.3 1.3-1.2.8-2.6.8-3.8-.1l.5-1.2zm9 0 .5 1.2c-1.2.9-2.6.9-3.8.1.7-1.1 2-1.6 3.3-1.3zm-4.5 3.3 1.1 1.9h-2.2L12 13.9z"/>',
    // Spells
    castrange: '<path d="M3 6.2h2.2v11.6H3V6.2zm15.8 0H21v11.6h-2.2V6.2zM10.1 8.4v2.4h3.8V8.4l4.1 3.6-4.1 3.6v-2.4h-3.8v2.4L6 12l4.1-3.6z"/>',
    spellamp: '<path d="M10.2 6.8 11.7 11.2 16.1 12.7 11.7 14.2 10.2 18.6 8.7 14.2 4.3 12.7 8.7 11.2 10.2 6.8zm6.4-3.3.9 2.5 2.5.9-2.5.9-.9 2.5-.9-2.5-2.5-.9 2.5-.9.9-2.5zm1.2 10.7.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7.7-1.9z"/>',
    cdr: '<path fill-rule="evenodd" d="M6.2 3.4h11.6v2.2h-1.1c-.1 2.7-1.5 5-3.4 6.4 1.9 1.4 3.3 3.7 3.4 6.4h1.1v2.2H6.2v-2.2h1.1c.1-2.7 1.5-5 3.4-6.4-1.9-1.4-3.3-3.7-3.4-6.4H6.2V3.4zm3.2 2.2c.2 2.1 1.2 3.8 2.6 4.7 1.4-.9 2.4-2.6 2.6-4.7H9.4zm2.6 8.1c-1.4.9-2.4 2.6-2.6 4.7h5.2c-.2-2.1-1.2-3.8-2.6-4.7z"/>',
    aoe: '<path fill-rule="evenodd" d="M12 6.8a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4zm0 2a3.2 3.2 0 1 1 0 6.4 3.2 3.2 0 0 1 0-6.4z"/><circle cx="12" cy="12" r="8.4" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="2.1 2.3"/>',
    spellls: '<path fill-rule="evenodd" d="M5.2 4.2 8.2 7h2.4l1.4-2.6L13.4 7h2.4l3-2.8-.8 8.3c-.3 3.6-2.6 6.4-6 7.4-3.4-1-5.7-3.8-6-7.4l-.8-8.3zm4.3 5.9a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm5 0a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm-4.7 5.2h4.4l-.9 1.6h-2.6l-.9-1.6z"/>',
    // Survival
    mres: '<path fill-rule="evenodd" d="M12 3.2 19.2 6v5.7c0 4.4-3 7.6-7.2 9.1-4.2-1.5-7.2-4.7-7.2-9.1V6L12 3.2zm-1.1 4.1-.8 2.2-2.2.8 2.2.8.8 2.2.8-2.2 2.2-.8-2.2-.8-.8-2.2zm3.7 4.7-.5 1.4-1.4.5 1.4.5.5 1.4.5-1.4 1.4-.5-1.4-.5-.5-1.4z"/>',
    ms: '<path d="M8.6 4.4h5.4l-.7 6.8 4.4 2.8c1 .6 1.5 1.6 1.5 2.7v2.1H6.2v-3.2l2.1-3.3.3-7.9z"/>',
    armor: '<path fill-rule="evenodd" d="M7.6 4.4 10 5.4h4l2.4-1 3.2 2.8-2.2 3.6-1.4-.8v9.4H8V10l-1.4.8-2.2-3.6 3.2-2.8zm3.6 3.8v4.2h1.6V8.2h-1.6z"/>',
    evasion: '<path d="M12 3.4a8.6 8.6 0 0 1 7.6 4.6c-2-.9-4.5-.6-6.2 1-.3-2.1-1.5-3.9-3.4-5.2.6-.3 1.3-.4 2-.4zm8.5 8.1a8.6 8.6 0 0 1-7.8 9c1.9-1.4 2.9-3.7 2.4-6 1.9.8 4.1.6 5.9-.5-.1-.9-.3-1.7-.5-2.5zM10.8 20.5a8.6 8.6 0 0 1-7.1-9.4c1.3 1.9 3.6 3 6 2.8-.8 1.9-.6 4.1.5 5.9l.6.7zM4.2 8.7A8.6 8.6 0 0 1 9.6 3.8c-.9 2-.6 4.5 1 6.2-2.1.3-4.1 1.5-5.3 3.4-.8-1.4-1.2-3-1.1-4.7z"/>',
    mspct: '<path d="M10.6 4.6h5l-.6 6.4 4.1 2.6c.9.6 1.4 1.5 1.4 2.5V18H8.6v-3l1.8-3 .2-7.4zM3.6 6.2h5.2v1.8H3.6V6.2zm1 3.4h4v1.8h-4V9.6zm-1.4 3.4h4.4v1.8H3.2V13z"/>',
    // Shop
    gold: '<ellipse cx="9.6" cy="8.2" rx="4.6" ry="2.5"/><path d="M5 10.4c0 1.4 2.1 2.5 4.6 2.5s4.6-1.1 4.6-2.5v2c0 1.4-2.1 2.5-4.6 2.5S5 13.8 5 12.4v-2z"/><ellipse cx="14.8" cy="13.5" rx="4.4" ry="2.3"/><path d="M10.4 15.6c0 1.3 2 2.3 4.4 2.3s4.4-1 4.4-2.3v1.8c0 1.3-2 2.3-4.4 2.3s-4.4-1-4.4-2.3v-1.8z"/>',
    rerollcost: '<path fill-rule="evenodd" d="M12 3.2 20.8 12 12 20.8 3.2 12 12 3.2zm-.1 4.4a4.4 4.4 0 0 0-3.8 2.3l1.3.7a2.9 2.9 0 0 1 4.9-.5l-1 .9h3.1V7.9l-1 .9a4.4 4.4 0 0 0-3.5-1.2zm2.7 5.8a2.9 2.9 0 0 1-4.9.5l1-.9H7.6v3.1l1-.9a4.4 4.4 0 0 0 7.3-1.1l-1.3-.7z"/>',
    lto: '<path fill-rule="evenodd" d="M12 2.4 14.4 5l3.5-.4.6 3.5 3.1 1.7-1.6 3.1 1.6 3.1-3.1 1.7-.6 3.5-3.5-.4L12 21.6 9.6 19l-3.5.4-.6-3.5-3.1-1.7L4 11.1 2.4 8l3.1-1.7.6-3.5 3.5.4L12 2.4zm-1.4 5.2v3H7.6v2.8h3v3h2.8v-3h3v-2.8h-3v-3h-2.8z"/>',
    freereroll: '<path d="M12 4.2a7.8 7.8 0 0 1 6.7 3.8l1.6-1.5v5.3H15l1.8-1.7a5.2 5.2 0 0 0-9.3 1.1L5 10.1A7.8 7.8 0 0 1 12 4.2zm7 9.7A7.8 7.8 0 0 1 5.3 16l-1.6 1.5v-5.3H9l-1.8 1.7a5.2 5.2 0 0 0 9.3-1.1l2.5 1.1z"/>',
    shopslot: '<path fill-rule="evenodd" d="M3.4 7.4h2.1v9.2H3.4V7.4zm3.4 0h2.1v9.2H6.8V7.4zm3.4 0h2.1v9.2h-2.1V7.4zm3.4-1.2h7v11.6h-7V6.2zm2.6 2.8v2.1h-1.8v1.8h1.8V15H18v-2.1h1.8v-1.8H18V9h-1.8z"/>',
    // Discounts
    discount: '<path fill-rule="evenodd" d="M12.2 4h6.4v6.4l-2.4 2.4a5.1 5.1 0 0 0-5.4 5.2l-1.2 1.2-6-6L12.2 4zm3.2 2.4a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z"/><path fill-rule="evenodd" d="M16.9 13.5a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6zm0 1.6 2.3 2.4h-1.4v2.6h-1.8v-2.6h-1.4l2.3-2.4z"/>',
    augcost: '<path fill-rule="evenodd" d="M12.4 3.6h7.2v7.2l-9.2 9.2-7.2-7.2 9.2-9.2zm3.8 2.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zm-5.4 3.4-.5 1.2-1.2.4-.7 1.4.8 1 .1 1.3 1.2.4.7 1.1 1.3-.3 1.2.5.9-1 1.2-.4-.1-1.3.7-1.1-.8-1 .2-1.3-1.2-.4-.7-1-1.3.3-1.1-.5-.7.7zm.6 2.2a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4z"/>',
    lifecost: '<path fill-rule="evenodd" d="M12.4 3.6h7.2v7.2l-9.2 9.2-7.2-7.2 9.2-9.2zm3.8 2.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zm-5.3 9.7c-1.8-1.3-3.1-2.5-3.1-4.1 0-1.1.8-1.9 1.8-1.9.6 0 1.1.3 1.3.8.2-.5.7-.8 1.3-.8 1 0 1.8.8 1.8 1.9 0 1.6-1.3 2.8-3.1 4.1z"/>',
    moredisc: '<path fill-rule="evenodd" d="M11.6 3.6h6.6v6.6l-8.4 8.4-6.6-6.6 8.4-8.4zm3.4 2.4a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zm-4.5 2.7h1.2v.9c.7.1 1.2.5 1.4 1.1l-1 .4c-.1-.3-.4-.5-.8-.5-.5 0-.8.2-.8.5 0 .4.4.5 1.1.7 1 .3 1.6.7 1.6 1.6 0 .8-.5 1.4-1.5 1.6v.9h-1.2v-.9c-.8-.1-1.4-.6-1.6-1.3l1-.4c.2.4.5.7 1 .7.5 0 .9-.2.9-.6 0-.4-.3-.6-1.1-.8-1-.3-1.6-.7-1.6-1.6 0-.8.6-1.3 1.4-1.5v-.8z"/><path d="M19.8 7.8v4.6l-7.8 7.8-1.3-1.3 7.3-7.3V7.8h1.8z"/>',
    // Fortune
    luck: '<path fill-rule="evenodd" d="M13.6 3.8l4.8 2.8-.6 3.7-2.1 1.1a6.4 6.4 0 1 1-6.9-5.1l1.2-2.1 3.6-.4zm-.1 2.1-1.7.3-.9 1.6 2.9 1.7 1.6-.9.3-1.7-2.2-1zm-2.8 3.6a3.9 3.9 0 1 0 3.4 6.5 3.9 3.9 0 0 0-3.4-6.5z"/>',
    legendary: '<path fill-rule="evenodd" d="M10.4 3.4h3.2l.7 2 1.9.8 1.9-1 2 2-1 1.9.8 1.9 2 .7v3.2l-2 .7-.8 1.9 1 1.9-2 2-1.9-1-1.9.8-.7 2h-3.2l-.7-2-1.9-.8-1.9 1-2-2 1-1.9-.8-1.9-2-.7v-3.2l2-.7.8-1.9-1-1.9 2-2 1.9 1 1.9-.8.7-2zM12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6z"/><path d="M6.4 3.2 7.2 5.4 9.4 6.2 7.2 7 6.4 9.2 5.6 7 3.4 6.2 5.6 5.4 6.4 3.2zm11.8 11.4.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z"/>',
    extraaug: '<path fill-rule="evenodd" d="M10.4 2.8h3.2l.8 2.1 2 .8 2-1 2.1 2.1-1 2 .8 2 2.1.8v3.2l-2.1.8-.8 2 1 2-2.1 2.1-2-1-2 .8-.8 2.1h-3.2l-.8-2.1-2-.8-2 1-2.1-2.1 1-2-.8-2-2.1-.8v-3.2l2.1-.8.8-2-1-2 2.1-2.1 2 1 2-.8.8-2.1zM12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6z"/><path d="M12 9a3 3 0 0 1 2.8 4l-2.1-.9A1.2 1.2 0 0 0 11 11l-.9-1.7c.6-.2 1.2-.3 1.9-.3z"/>',
  };

  const state = {
    lang: 'zh',
    data: null,
    host: null,
    difficulty: 0,
    upgrades: Object.fromEntries(UPGRADE_ROWS.map((r) => [r.id, 0])),
    lit: {
      heroes: new Set(),
      heroes5: new Set(),
      souvenirs: new Set(),
      antiques: new Set(),
    },
    loadedFromStorage: false,
    resetArmed: false,
    resetTimer: 0,
    isGenerating: false,
    modalEl: null,
    modalBlob: null,
    modalObjUrl: '',
    impModalEl: null,
    impState: null,
    impMode: 'merge',
    jsonModalEl: null,
    jsonParsed: null,
    jsonError: '',
    jsonMode: 'merge',
    lastRenderedLang: null,
    built: false,
    relations: null,
    onNavigate: null,
    popEl: null,
    popAnchor: null,
    popOpenTimer: 0,
    popCloseTimer: 0,
    popPendingBadge: null,
    upgTipEl: null,
    upgTipAnchor: null,
    grayCache: new Map(),
    grayQueue: [],
    grayRunning: false,
  };

  const POP_OPEN_MS = 150;
  const POP_CLOSE_MS = 220;

  // Bake dimmed grayscale bitmaps once on idle so 246 badges require ZERO live CSS filter passes.
  const bakeCanvas = document.createElement('canvas');
  bakeCanvas.width = 112;
  bakeCanvas.height = 112;
  const bakeCtx = bakeCanvas.getContext('2d', { willReadFrequently: true });
  let supportsWebpEncode = null;

  function bakeGrayDataUrl(img, alignY) {
    if (!bakeCtx || !img || !img.naturalWidth || !img.naturalHeight) return '';
    bakeCtx.clearRect(0, 0, 112, 112);
    const ir = img.naturalWidth / img.naturalHeight;
    let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
    if (ir > 1) {
      sw = img.naturalHeight;
      sx = (img.naturalWidth - sw) / 2;
    } else if (ir < 1) {
      sh = img.naturalWidth;
      sy = (img.naturalHeight - sh) * alignY;
    }
    bakeCtx.drawImage(img, sx, sy, sw, sh, 0, 0, 112, 112);
    try {
      const idata = bakeCtx.getImageData(0, 0, 112, 112);
      const p = idata.data;
      for (let i = 0; i < p.length; i += 4) {
        const lum = (0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]) * 0.42;
        p[i] = lum;
        p[i + 1] = lum * 0.98;
        p[i + 2] = lum * 1.06;
      }
      bakeCtx.putImageData(idata, 0, 0);
      if (supportsWebpEncode === null) {
        const probe = bakeCanvas.toDataURL('image/webp', 0.8);
        supportsWebpEncode = probe.startsWith('data:image/webp');
        if (supportsWebpEncode) return probe;
      }
      return supportsWebpEncode
        ? bakeCanvas.toDataURL('image/webp', 0.8)
        : bakeCanvas.toDataURL('image/jpeg', 0.8);
    } catch (_) {
      return '';
    }
  }

  function applyBadgeBitmap(btn, isLit) {
    const img = btn && btn.querySelector('.ach-orb > img');
    if (!img) return;
    const colorSrc = img.dataset.colorSrc;
    if (!colorSrc) return;
    if (isLit) {
      if (img.getAttribute('src') !== colorSrc) img.src = colorSrc;
      img.classList.remove('is-baked-gray');
    } else {
      const graySrc = state.grayCache.get(colorSrc);
      if (graySrc) {
        if (img.getAttribute('src') !== graySrc) img.src = graySrc;
        img.classList.add('is-baked-gray');
      }
    }
  }

  function drainGrayQueue() {
    if (!state.grayQueue.length) {
      state.grayRunning = false;
      return;
    }
    const BATCH = 14;
    let processed = 0;
    while (state.grayQueue.length && processed < BATCH) {
      const item = state.grayQueue.shift();
      const { img, btn, alignY } = item;
      const colorSrc = img.dataset.colorSrc;
      if (!colorSrc) continue;
      let graySrc = state.grayCache.get(colorSrc);
      if (!graySrc) {
        if (!img.complete || !img.naturalWidth) continue;
        graySrc = bakeGrayDataUrl(img, alignY);
        if (graySrc) state.grayCache.set(colorSrc, graySrc);
      }
      if (graySrc && !btn.classList.contains('is-lit')) {
        img.src = graySrc;
        img.classList.add('is-baked-gray');
      }
      processed += 1;
    }
    if (state.grayQueue.length) {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(drainGrayQueue, { timeout: 250 });
      } else {
        setTimeout(drainGrayQueue, 16);
      }
    } else {
      state.grayRunning = false;
    }
  }

  function scheduleGrayBake(img, btn, alignY) {
    state.grayQueue.push({ img, btn, alignY });
    if (state.grayRunning) return;
    state.grayRunning = true;
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(drainGrayQueue, { timeout: 250 });
    } else {
      setTimeout(drainGrayQueue, 16);
    }
  }

  function initGrayscaleBaking() {
    if (!state.host) return;
    state.grayQueue.length = 0;
    state.host.querySelectorAll('.ach-badge').forEach((btn) => {
      const img = btn.querySelector('.ach-orb > img');
      if (!img) return;
      const colorSrc = img.dataset.colorSrc;
      if (!colorSrc) return;
      const alignY = btn.dataset.achCat === 'heroes' ? 0.18 : 0.5;
      const cached = state.grayCache.get(colorSrc);
      if (cached) {
        if (!btn.classList.contains('is-lit')) {
          img.src = cached;
          img.classList.add('is-baked-gray');
        }
        return;
      }
      if (img.complete && img.naturalWidth) {
        scheduleGrayBake(img, btn, alignY);
      } else {
        img.addEventListener('load', () => {
          if (!state.grayCache.has(colorSrc)) scheduleGrayBake(img, btn, alignY);
        }, { once: true });
      }
    });
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function tr() {
    return I18N[state.lang] || I18N.zh;
  }

  function itemName(item) {
    return state.lang === 'en' ? (item.nameEn || item.name) : (item.name || item.nameEn);
  }

  function diffInfo(level) {
    if (!level || level <= 0) return null;
    const idx = Math.min(level, 6) - 1;
    const base = DIFFICULTIES[idx];
    return {
      level,
      name: state.lang === 'en' ? base.nameEn : base.name,
      desc: state.lang === 'en' ? base.descEn : base.desc,
    };
  }

  function getUpgradeStats() {
    let spent = 0;
    const byRow = {};
    for (let i = 0; i < UPGRADE_ROWS.length; i += 1) {
      const row = UPGRADE_ROWS[i];
      const lvl = Math.max(0, Math.min(row.nodes.length, state.upgrades[row.id] || 0));
      let rowSpent = 0;
      let rowMax = 0;
      for (let j = 0; j < row.nodes.length; j += 1) {
        rowMax += row.nodes[j].cost;
        if (j < lvl) rowSpent += row.nodes[j].cost;
      }
      byRow[row.id] = { level: lvl, spent: rowSpent, max: rowMax };
      spent += rowSpent;
    }
    return { spent, max: MAX_UPGRADE_POINTS, byRow };
  }

  function loadProgress(data) {
    if (state.loadedFromStorage) return;
    state.loadedFromStorage = true;
    const valid = {
      heroes: new Set((data.heroes || []).map((x) => x.id)),
      souvenirs: new Set((data.souvenirs || []).map((x) => x.id)),
      antiques: new Set((data.antiques || []).map((x) => x.id)),
    };
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      ['heroes', 'souvenirs', 'antiques'].forEach((cat) => {
        const arr = Array.isArray(parsed && parsed[cat]) ? parsed[cat] : [];
        arr.forEach((id) => {
          if (valid[cat].has(id)) state.lit[cat].add(id);
        });
      });
      const h5Arr = Array.isArray(parsed && parsed.heroes5) ? parsed.heroes5 : [];
      h5Arr.forEach((id) => {
        if (valid.heroes.has(id)) {
          state.lit.heroes5.add(id);
          state.lit.heroes.add(id);
        }
      });
      if (parsed && Number.isInteger(parsed.difficulty) && parsed.difficulty >= 0 && parsed.difficulty <= 99) {
        state.difficulty = parsed.difficulty;
      }
      if (parsed && parsed.upgrades && typeof parsed.upgrades === 'object') {
        UPGRADE_ROWS.forEach((row) => {
          const v = parsed.upgrades[row.id];
          if (Number.isInteger(v) && v >= 0 && v <= row.nodes.length) {
            state.upgrades[row.id] = v;
          }
        });
      }
    } catch (_) {
      // Ignore corrupt or blocked localStorage gracefully.
    }
  }

  function saveProgress() {
    try {
      const payload = {
        difficulty: state.difficulty,
        upgrades: { ...state.upgrades },
        heroes: Array.from(state.lit.heroes),
        heroes5: Array.from(state.lit.heroes5),
        souvenirs: Array.from(state.lit.souvenirs),
        antiques: Array.from(state.lit.antiques),
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {
      // Ignore storage quota or private mode restrictions.
    }
  }

  function getCounts() {
    const d = state.data || { heroes: [], souvenirs: [], antiques: [] };
    const hTot = d.heroes.length;
    const sTot = d.souvenirs.length;
    const aTot = d.antiques.length;
    const hLit = state.lit.heroes.size;
    const h5Lit = state.lit.heroes5.size;
    const sLit = state.lit.souvenirs.size;
    const aLit = state.lit.antiques.size;
    const total = hTot + sTot + aTot;
    const lit = hLit + sLit + aLit;
    const pct = total ? Math.round((lit / total) * 100) : 0;
    const upg = getUpgradeStats();
    const hasAnyProgress = lit > 0 || h5Lit > 0 || state.difficulty > 0 || upg.spent > 0;
    return { hLit, h5Lit, hTot, sLit, sTot, aLit, aTot, lit, total, pct, upg, difficulty: state.difficulty, hasAnyProgress };
  }

  function updateProgressDom() {
    if (!state.host) return;
    const c = getCounts();
    const t = tr();
    const setText = (sel, text) => {
      const n = state.host.querySelector(sel);
      if (n) n.textContent = text;
    };
    const setWidth = (sel, ratio) => {
      const n = state.host.querySelector(sel);
      if (n) n.style.width = `${Math.max(0, Math.min(100, ratio * 100)).toFixed(1)}%`;
    };

    setText('[data-ach-total-frac]', `${c.lit} / ${c.total}`);
    setText('[data-ach-total-pct]', `${c.pct}%`);
    setWidth('[data-ach-total-bar]', c.total ? c.lit / c.total : 0);

    const dInfo = diffInfo(state.difficulty);
    const diffText = dInfo ? t.diffLevelFmt(dInfo.level, dInfo.name) : t.diffUnclear;
    setText('[data-ach-stat="difficulty"]', diffText);
    setText('[data-ach-stat="upgrades"]', t.upgShortFmt(c.upg.spent, c.upg.max));
    setText('[data-ach-stat="heroes"]', `${c.hLit} / ${c.hTot}`);
    setText('[data-ach-stat="heroes5"]', `${c.h5Lit} / ${c.hTot}`);
    setText('[data-ach-stat="souvenirs"]', `${c.sLit} / ${c.sTot}`);
    setText('[data-ach-stat="antiques"]', `${c.aLit} / ${c.aTot}`);

    setText('[data-ach-sec-frac="heroes"]', `${c.hLit} / ${c.hTot}`);
    setText('[data-ach-sec-d5="heroes"]', t.diff5TagFmt(c.h5Lit, c.hTot));
    setText('[data-ach-sec-frac="souvenirs"]', `${c.sLit} / ${c.sTot}`);
    setText('[data-ach-sec-frac="antiques"]', `${c.aLit} / ${c.aTot}`);

    setWidth('[data-ach-sec-bar="heroes"]', c.hTot ? c.hLit / c.hTot : 0);
    setWidth('[data-ach-sec-bar="souvenirs"]', c.sTot ? c.sLit / c.sTot : 0);
    setWidth('[data-ach-sec-bar="antiques"]', c.aTot ? c.aLit / c.aTot : 0);

    getSouvenirGroups().forEach((g) => {
      setText(`[data-ach-sv-group="${g.key}"]`, `${countLitSouvenirs(g.items)} / ${g.items.length}`);
    });

    // Update difficulty UI
    setText('[data-ach-diff-cur]', diffText);
    const stepWrap = state.host.querySelector('[data-ach-diff-stepper]');
    if (stepWrap) stepWrap.hidden = state.difficulty < 6;
    const endlessNum = state.host.querySelector('[data-ach-diff-num="6"]');
    if (endlessNum) endlessNum.textContent = String(state.difficulty >= 6 ? state.difficulty : 6);
    state.host.querySelectorAll('.ach-diff-card').forEach((card) => {
      const lvl = parseInt(card.dataset.achDiff, 10);
      const isCleared = state.difficulty >= lvl;
      const isTop = (lvl < 6 && state.difficulty === lvl) || (lvl === 6 && state.difficulty >= 6);
      card.classList.toggle('is-cleared', isCleared);
      card.classList.toggle('is-top', isTop);
      card.setAttribute('aria-pressed', isCleared ? 'true' : 'false');
    });

    // Update upgrades UI
    setText('[data-ach-upg-frac]', t.upgShortFmt(c.upg.spent, c.upg.max));
    setText('[data-ach-upg-total-num]', String(c.upg.spent));
    setText('[data-ach-upg-total-text]', t.upgTotalFmt(c.upg.spent, c.upg.max));
    setWidth('[data-ach-upg-bar]', c.upg.max ? c.upg.spent / c.upg.max : 0);
    const upgReset = state.host.querySelector('[data-ach-upg-reset]');
    if (upgReset) upgReset.disabled = c.upg.spent === 0;

    UPGRADE_ROWS.forEach((row) => {
      const st = c.upg.byRow[row.id];
      setText(`[data-ach-upg-row-pts="${row.id}"]`, `${st.spent}/${st.max}`);
      const rowEl = state.host.querySelector(`[data-ach-upg-row="${row.id}"]`);
      if (!rowEl) return;
      rowEl.querySelectorAll('.ach-upg-slot').forEach((slotEl) => {
        const idx = parseInt(slotEl.dataset.achUpgIdx, 10);
        const lit = idx <= st.level;
        const linkLit = idx < st.level;
        slotEl.classList.toggle('is-lit', lit);
        slotEl.classList.toggle('is-link-lit', linkLit);
        const btn = slotEl.querySelector('.ach-upg-node');
        if (btn) btn.setAttribute('aria-pressed', lit ? 'true' : 'false');
      });
    });

    const resetBtn = state.host.querySelector('[data-ach-reset]');
    if (resetBtn) {
      resetBtn.disabled = !c.hasAnyProgress;
    }
  }

  function heroLevel(id) {
    if (state.lit.heroes5.has(id)) return 2;
    if (state.lit.heroes.has(id)) return 1;
    return 0;
  }

  function litRank(cat, id) {
    if (cat === 'heroes') return heroLevel(id);
    return state.lit[cat].has(id) ? 1 : 0;
  }

  // Lit items first (Roshan Reward heroes before unlocked ones); data order is kept within each rank.
  function sortLitFirst(cat, items) {
    return [...items].sort((a, b) => litRank(cat, b.id) - litRank(cat, a.id));
  }

  // One group per hero for its own souvenirs, then everything usable by several heroes.
  function getSouvenirGroups() {
    const byHero = new Map(state.data.heroes.map((h) => [h.id, []]));
    const other = [];
    state.data.souvenirs.forEach((sv) => {
      const heroes = state.relations.souvenirToHeroes.get(sv.id) || [];
      if (sv.kind === 'specific' && heroes.length === 1) byHero.get(heroes[0].id).push(sv);
      else other.push(sv);
    });
    const groups = state.data.heroes.map((hero) => ({ key: hero.id, hero, items: byHero.get(hero.id) }));
    groups.push({ key: 'other', hero: null, items: other });
    return groups.filter((g) => g.items.length);
  }

  function countLitSouvenirs(items) {
    return items.filter((sv) => state.lit.souvenirs.has(sv.id)).length;
  }

  function resortBadges(cat) {
    if (!state.host) return false;
    const order = new Map(state.data[cat].map((item, i) => [item.id, i]));
    let moved = false;
    state.host.querySelectorAll(`[data-ach-grid="${cat}"]`).forEach((grid) => {
      const current = Array.from(grid.children);
      const next = [...current].sort((a, b) => (
        litRank(cat, b.dataset.achId) - litRank(cat, a.dataset.achId)
        || order.get(a.dataset.achId) - order.get(b.dataset.achId)
      ));
      if (next.every((btn, i) => btn === current[i])) return;
      moved = true;
      const popInGrid = (state.popAnchor && grid.contains(state.popAnchor))
        || (state.popPendingBadge && grid.contains(state.popPendingBadge));
      const focused = grid.contains(document.activeElement) ? document.activeElement : null;
      const keepFocus = Boolean(focused && focused.matches(':focus-visible'));
      grid.append(...next);
      if (popInGrid) hideAchPop();
      if (keepFocus) focused.focus({ preventScroll: true });
    });
    return moved;
  }

  function resortAllBadges() {
    ['heroes', 'souvenirs', 'antiques'].forEach(resortBadges);
  }

  function badgeTitle(cat, item, isLit) {
    const t = tr();
    const name = itemName(item);
    if (cat === 'heroes') {
      const lvl = typeof isLit === 'number' ? isLit : heroLevel(item.id);
      return `${name} · ${t.heroStates[lvl] || t.heroStates[0]}`;
    }
    const status = isLit ? t.litWord : t.unlitWord;
    if (cat === 'souvenirs' && item.kind && t.svKind[item.kind]) {
      return `${name} · ${t.svKind[item.kind]} · ${status}`;
    }
    return `${name} · ${status}`;
  }

  function buildDifficultySectionHtml() {
    const t = tr();
    const cur = diffInfo(state.difficulty);
    const curText = cur ? t.diffLevelFmt(cur.level, cur.name) : t.diffUnclear;

    const cardsHtml = DIFFICULTIES.map((d) => {
      const isCleared = state.difficulty >= d.level;
      const isTop = (d.level < 6 && state.difficulty === d.level) || (d.level === 6 && state.difficulty >= 6);
      const dispNum = d.level === 6 && state.difficulty >= 6 ? state.difficulty : d.level;
      const name = state.lang === 'en' ? d.nameEn : d.name;
      const desc = state.lang === 'en' ? d.descEn : d.desc;
      return `<button type="button" class="ach-diff-card${isCleared ? ' is-cleared' : ''}${isTop ? ' is-top' : ''}" data-ach-diff="${d.level}" aria-pressed="${isCleared ? 'true' : 'false'}">
        <span class="ach-diff-crest" aria-hidden="true">
          <svg viewBox="0 0 80 76" class="ach-diff-svg">
            <polygon class="crest-outer" points="40,3 76,28 62,72 18,72 4,28"/>
            <polygon class="crest-inner" points="40,9 70,30 58,66 22,66 10,30"/>
            <circle class="crest-swirl" cx="40" cy="40" r="19"/>
          </svg>
          <span class="ach-diff-num" data-ach-diff-num="${d.level}">${dispNum}</span>
        </span>
        <span class="ach-diff-ribbon">${esc(name)}</span>
        <span class="ach-diff-desc">${esc(desc)}</span>
      </button>`;
    }).join('');

    return `<section class="ach-section ach-sec-difficulty" id="ach-sec-difficulty">
      <div class="ach-sec-head">
        <div class="ach-sec-title-wrap">
          <span class="ach-sec-ico is-crimson">${SVGS.diff}</span>
          <h3 class="ach-sec-title">${esc(t.secDifficultyTitle)}</h3>
          <span class="ach-sec-sub">${esc(t.secDifficultySub)}</span>
        </div>
        <div class="ach-diff-head-right">
          <span class="ach-diff-badge" data-ach-diff-cur>${esc(curText)}</span>
          <span class="ach-diff-stepper" data-ach-diff-stepper ${state.difficulty < 6 ? 'hidden' : ''}>
            <button type="button" class="ach-step-btn" data-ach-diff-step="-1" aria-label="-">−</button>
            <button type="button" class="ach-step-btn" data-ach-diff-step="1" aria-label="+">+</button>
          </span>
        </div>
      </div>
      <div class="ach-diff-grid">${cardsHtml}</div>
    </section>`;
  }

  function buildUpgradesSectionHtml() {
    const t = tr();
    const upg = getUpgradeStats();
    const pct = upg.max ? (upg.spent / upg.max) * 100 : 0;

    const rowsHtml = UPGRADE_ROWS.map((row) => {
      const st = upg.byRow[row.id];
      const rowName = state.lang === 'en' ? row.labelEn : row.label;
      const nodesHtml = row.nodes.map((node, i) => {
        const idx = i + 1;
        const lit = idx <= st.level;
        const linkLit = idx < st.level;
        const sizeCls = node.capstone ? ' is-capstone' : (node.major ? ' is-major' : '');
        const nTitle = state.lang === 'en' ? node.titleEn : node.titleZh;
        const nDesc = state.lang === 'en' ? node.descEn : node.descZh;
        const ariaText = `${rowName} · ${nTitle}: ${nDesc} (${t.upgCostWord(node.cost)})`;
        const svgPath = NODE_ICONS[node.icon] || NODE_ICONS.gear;
        return `<div class="ach-upg-slot${sizeCls}${lit ? ' is-lit' : ''}${linkLit ? ' is-link-lit' : ''}" data-ach-upg-idx="${idx}">
          <button type="button" class="ach-upg-node" data-ach-upg-row-id="${row.id}" data-ach-upg-col="${idx}" aria-pressed="${lit ? 'true' : 'false'}" aria-label="${esc(ariaText)}">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${svgPath}</svg>
          </button>
          <span class="ach-upg-cost">${node.cost}</span>
        </div>`;
      }).join('');

      return `<div class="ach-upg-row" data-ach-upg-row="${row.id}">
        <div class="ach-upg-row-label">
          <span class="ach-upg-row-name">${esc(rowName)}</span>
          <span class="ach-upg-row-pts" data-ach-upg-row-pts="${row.id}">${st.spent}/${st.max}</span>
        </div>
        <div class="ach-upg-track">${nodesHtml}</div>
      </div>`;
    }).join('');

    return `<section class="ach-section ach-sec-upgrades" id="ach-sec-upgrades">
      <div class="ach-sec-head">
        <div class="ach-sec-title-wrap">
          <span class="ach-sec-ico is-gold">${SVGS.upg}</span>
          <h3 class="ach-sec-title">${esc(t.secUpgradesTitle)}</h3>
          <span class="ach-sec-sub">${esc(t.secUpgradesSub)}</span>
        </div>
        <div class="ach-sec-progress">
          <span class="ach-sec-bar-track"><span class="ach-sec-bar-fill" data-ach-upg-bar style="width:${pct.toFixed(1)}%"></span></span>
          <span class="ach-sec-frac" data-ach-upg-frac>${esc(t.upgShortFmt(upg.spent, upg.max))}</span>
        </div>
      </div>
      <div class="ach-upg-tree">${rowsHtml}</div>
      <div class="ach-upg-foot">
        <span class="ach-upg-pill" data-ach-upg-total-num>${upg.spent}</span>
        <span class="ach-upg-summary" data-ach-upg-total-text>${esc(t.upgTotalFmt(upg.spent, upg.max))}</span>
        <button type="button" class="ach-upg-reset-btn" data-ach-upg-reset ${upg.spent === 0 ? 'disabled' : ''}>${esc(t.upgResetBtn)}</button>
      </div>
    </section>`;
  }

  function buildSectionHtml(cat, title, iconSvg, items, isHero) {
    const c = getCounts();
    const t = tr();
    const litCount = cat === 'heroes' ? c.hLit : (cat === 'souvenirs' ? c.sLit : c.aLit);
    const totCount = items.length;
    const pct = totCount ? (litCount / totCount) * 100 : 0;

    const badgesHtml = (list) => sortLitFirst(cat, list).map((item) => {
      const isLit = state.lit[cat].has(item.id);
      const isDiff5 = isHero && state.lit.heroes5.has(item.id);
      const imgUrl = isHero ? item.portrait : item.icon;
      const kindCls = cat === 'souvenirs' && item.kind ? ` kind-${item.kind}` : '';
      const name = itemName(item);
      const d5Pin = isHero
        ? `<span class="ach-d5-pin" aria-hidden="true"><img src="${ROSHAN_ICON_URL}" alt="" decoding="async"></span>`
        : '';
      return `<button type="button" class="ach-badge ach-cat-${cat}${kindCls}${isLit ? ' is-lit' : ''}${isDiff5 ? ' is-diff5' : ''}" data-ach-cat="${cat}" data-ach-id="${esc(item.id)}" aria-pressed="${isLit ? 'true' : 'false'}" title="${esc(badgeTitle(cat, item, isHero ? heroLevel(item.id) : isLit))}">
        <span class="ach-orb"><img src="${esc(imgUrl)}" data-color-src="${esc(imgUrl)}" alt="${esc(name)}" loading="lazy" decoding="async">${d5Pin}</span>
        <span class="ach-name">${esc(name)}</span>
      </button>`;
    }).join('');

    const bodyHtml = cat === 'souvenirs'
      ? `<div class="ach-sv-groups">${getSouvenirGroups().map((g) => `<div class="ach-sv-group${g.hero ? '' : ' is-other'}" style="--sv-cols:${g.items.length}">
          <div class="ach-sv-group-head">
            ${g.hero ? `<img class="ach-sv-group-ico" src="${esc(g.hero.portrait)}" alt="" decoding="async">` : ''}
            <span class="ach-sv-group-name">${esc(g.hero ? itemName(g.hero) : t.svGroupOther)}</span>
            <span class="ach-sv-group-frac" data-ach-sv-group="${esc(g.key)}">${countLitSouvenirs(g.items)} / ${g.items.length}</span>
          </div>
          <div class="ach-grid ach-grid-souvenirs" data-ach-grid="souvenirs">${badgesHtml(g.items)}</div>
        </div>`).join('')}</div>`
      : `<div class="ach-grid ach-grid-${cat}" data-ach-grid="${cat}">${badgesHtml(items)}</div>`;

    const subHtml = isHero ? `<span class="ach-sec-sub">${esc(t.secHeroesSub)}</span>` : '';
    const d5PillHtml = isHero
      ? `<span class="ach-sec-d5-pill" data-ach-sec-d5="heroes">${esc(t.diff5TagFmt(c.h5Lit, totCount))}</span>`
      : '';

    return `<section class="ach-section ach-sec-${cat}" id="ach-sec-${cat}">
      <div class="ach-sec-head">
        <div class="ach-sec-title-wrap">
          <span class="ach-sec-ico">${iconSvg}</span>
          <h3 class="ach-sec-title">${esc(title)}</h3>
          ${subHtml}
        </div>
        <div class="ach-sec-progress">
          ${d5PillHtml}
          <span class="ach-sec-bar-track"><span class="ach-sec-bar-fill" data-ach-sec-bar="${cat}" style="width:${pct.toFixed(1)}%"></span></span>
          <span class="ach-sec-frac" data-ach-sec-frac="${cat}">${litCount} / ${totCount}</span>
        </div>
      </div>
      ${bodyHtml}
    </section>`;
  }

  function renderWall() {
    const t = tr();
    const d = state.data;
    const c = getCounts();
    const meta = d.meta || {};
    const datePill = meta.buildDate ? `<span class="ach-meta-pill">${esc(meta.buildDate)}</span>` : '';
    const emblemUrl = EMBLEM_URLS[state.lang] || EMBLEM_URLS.zh;
    const dInfo = diffInfo(state.difficulty);
    const diffText = dInfo ? t.diffLevelFmt(dInfo.level, dInfo.name) : t.diffUnclear;

    state.host.innerHTML = `
      <div class="ach-wall">
        <section class="ach-poster">
          <img class="ach-poster-bg" src="${POSTER_URL}" alt="" decoding="async">
          <div class="ach-poster-inner">
            <div class="ach-poster-copy">
              <div class="ach-eyebrow">
                <span class="ach-meta-pill is-gold">${esc(t.patchText(meta))}</span>
                ${datePill}
                <span class="ach-eyebrow-text">${esc(t.eyebrowMode)}</span>
              </div>
              <h2 class="ach-poster-title">${esc(t.posterTitle)}</h2>
              <p class="ach-poster-sub">${esc(t.posterSub)}</p>
              <div class="ach-total-box">
                <div class="ach-total-row">
                  <span class="ach-total-label">${esc(t.totalLabel)}</span>
                  <span class="ach-total-nums">
                    <strong data-ach-total-frac>${c.lit} / ${c.total}</strong>
                    <span class="ach-total-pct" data-ach-total-pct>${c.pct}%</span>
                  </span>
                </div>
                <div class="ach-total-track">
                  <div class="ach-total-fill" data-ach-total-bar style="width:${c.pct}%"></div>
                </div>
                <div class="ach-stat-pills">
                  <button type="button" class="ach-stat-pill is-difficulty" data-ach-jump="difficulty">
                    <span class="ach-stat-dot"></span><span>${esc(t.secDifficulty)}</span><strong data-ach-stat="difficulty">${esc(diffText)}</strong>
                  </button>
                  <button type="button" class="ach-stat-pill is-upgrades" data-ach-jump="upgrades">
                    <span class="ach-stat-dot"></span><span>${esc(t.secUpgrades)}</span><strong data-ach-stat="upgrades">${esc(t.upgShortFmt(c.upg.spent, c.upg.max))}</strong>
                  </button>
                  <button type="button" class="ach-stat-pill is-heroes" data-ach-jump="heroes">
                    <span class="ach-stat-dot"></span><span>${esc(t.secHeroes)}</span><strong data-ach-stat="heroes">${c.hLit} / ${c.hTot}</strong>
                  </button>
                  <button type="button" class="ach-stat-pill is-heroes5" data-ach-jump="heroes">
                    <span class="ach-stat-dot"></span><span>${esc(t.secHeroes5)}</span><strong data-ach-stat="heroes5">${c.h5Lit} / ${c.hTot}</strong>
                  </button>
                  <button type="button" class="ach-stat-pill is-souvenirs" data-ach-jump="souvenirs">
                    <span class="ach-stat-dot"></span><span>${esc(t.secSouvenirs)}</span><strong data-ach-stat="souvenirs">${c.sLit} / ${c.sTot}</strong>
                  </button>
                  <button type="button" class="ach-stat-pill is-antiques" data-ach-jump="antiques">
                    <span class="ach-stat-dot"></span><span>${esc(t.secAntiques)}</span><strong data-ach-stat="antiques">${c.aLit} / ${c.aTot}</strong>
                  </button>
                </div>
              </div>
            </div>
            <div class="ach-poster-right">
              <img class="ach-poster-emblem" src="${emblemUrl}" alt="${esc(t.eyebrowMode)}" decoding="async">
              <div class="ach-poster-actions">
                <button type="button" class="ach-share-btn" data-ach-share>
                  ${SVGS.camera}<span>${esc(t.shareBtn)}</span>
                </button>
                <button type="button" class="ach-import-btn" data-ach-import>
                  ${SVGS.upload}<span>${esc(t.importBtn)}</span>
                </button>
                <button type="button" class="ach-import-btn" data-ach-json-import>
                  ${SVGS.json}<span>${esc(t.jsonImportBtn)}</span>
                </button>
                <button type="button" class="ach-reset-btn" data-ach-reset ${!c.hasAnyProgress ? 'disabled' : ''}>
                  ${SVGS.reset}<span data-ach-reset-label>${esc(t.resetBtn)}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        ${buildDifficultySectionHtml()}
        ${buildUpgradesSectionHtml()}
        ${buildSectionHtml('heroes', t.secHeroesTitle, SVGS.hero, d.heroes, true)}
        ${buildSectionHtml('souvenirs', t.secSouvenirsTitle, SVGS.souvenir, d.souvenirs, false)}
        ${buildSectionHtml('antiques', t.secAntiquesTitle, SVGS.antique, d.antiques, false)}
      </div>`;

    state.built = true;
    state.lastRenderedLang = state.lang;
    hideAchPop();
    initGrayscaleBaking();
  }

  function buildRelations(data) {
    if (state.relations) return;
    const heroById = new Map();
    const heroIdByName = new Map();
    const svById = new Map();
    const antById = new Map();
    const heroToSouvenirs = new Map();
    const heroToAntiques = new Map();
    const souvenirToHeroes = new Map();
    const antiqueToHeroes = new Map();

    (data.heroes || []).forEach((h) => {
      heroById.set(h.id, h);
      heroIdByName.set(h.name, h.id);
      if (h.nameEn) heroIdByName.set(h.nameEn, h.id);
      heroToSouvenirs.set(h.id, []);
      heroToAntiques.set(h.id, []);
    });

    (data.souvenirs || []).forEach((sv) => {
      svById.set(sv.id, sv);
      const heroes = [];
      (sv.heroes || []).forEach((hn) => {
        const hid = heroIdByName.get(hn);
        if (hid) {
          heroes.push(heroById.get(hid));
          heroToSouvenirs.get(hid).push(sv);
        }
      });
      souvenirToHeroes.set(sv.id, heroes);
    });

    (data.antiques || []).forEach((ant) => {
      antById.set(ant.id, ant);
      const heroes = [];
      (ant.heroes || []).forEach((hn) => {
        const hid = heroIdByName.get(hn);
        if (hid) {
          heroes.push(heroById.get(hid));
          heroToAntiques.get(hid).push(ant);
        }
      });
      antiqueToHeroes.set(ant.id, heroes);
    });

    state.relations = { heroById, svById, antById, heroToSouvenirs, heroToAntiques, souvenirToHeroes, antiqueToHeroes };
  }

  function clearPopTimers() {
    if (state.popOpenTimer) {
      clearTimeout(state.popOpenTimer);
      state.popOpenTimer = 0;
    }
    if (state.popCloseTimer) {
      clearTimeout(state.popCloseTimer);
      state.popCloseTimer = 0;
    }
    state.popPendingBadge = null;
  }

  function hideUpgTip() {
    state.upgTipAnchor = null;
    if (state.upgTipEl) {
      state.upgTipEl.classList.remove('is-open');
      state.upgTipEl.hidden = true;
    }
  }

  function ensureUpgTip() {
    if (state.upgTipEl) return state.upgTipEl;
    const tip = document.createElement('div');
    tip.className = 'ach-upg-tip';
    tip.hidden = true;
    tip.setAttribute('role', 'tooltip');
    document.body.appendChild(tip);
    state.upgTipEl = tip;
    return tip;
  }

  function showUpgTip(nodeBtn) {
    if (!nodeBtn) return;
    const rowId = nodeBtn.dataset.achUpgRowId;
    const col = parseInt(nodeBtn.dataset.achUpgCol, 10);
    const row = UPGRADE_ROWS.find((r) => r.id === rowId);
    const node = row && row.nodes[col - 1];
    if (!row || !node) return;

    const t = tr();
    const isLit = (state.upgrades[rowId] || 0) >= col;
    const rowName = state.lang === 'en' ? row.labelEn : row.label;
    const title = state.lang === 'en' ? node.titleEn : node.titleZh;
    const desc = state.lang === 'en' ? node.descEn : node.descZh;

    const tip = ensureUpgTip();
    tip.innerHTML = `<div class="ach-upg-tip-meta">
      <span>${esc(rowName)} · ${esc(t.upgNodeFmt(col))}</span>
      <span class="ach-upg-tip-state${isLit ? ' is-lit' : ''}">${esc(isLit ? t.litWord : t.unlitWord)}</span>
    </div>
    <div class="ach-upg-tip-head">
      <strong class="ach-upg-tip-title">${esc(title)}</strong>
      <span class="ach-upg-tip-cost">${esc(t.upgCostWord(node.cost))}</span>
    </div>
    <p class="ach-upg-tip-desc">${esc(desc)}</p>`;

    state.upgTipAnchor = nodeBtn;
    tip.hidden = false;
    positionAchPop(tip, nodeBtn);
    tip.classList.add('is-open');
  }

  function hideAchPop() {
    clearPopTimers();
    state.popAnchor = null;
    if (state.popEl) {
      state.popEl.classList.remove('is-open');
      state.popEl.hidden = true;
    }
    hideUpgTip();
  }

  function ensureAchPop() {
    if (state.popEl) return state.popEl;
    const pop = document.createElement('div');
    pop.className = 'ach-pop';
    pop.hidden = true;
    pop.setAttribute('role', 'dialog');
    document.body.appendChild(pop);

    pop.addEventListener('pointerenter', () => {
      if (state.popCloseTimer) {
        clearTimeout(state.popCloseTimer);
        state.popCloseTimer = 0;
      }
    });
    pop.addEventListener('pointerleave', () => {
      schedulePopClose();
    });
    pop.addEventListener('click', (ev) => {
      const navBtn = ev.target.closest('[data-ach-nav-tab]');
      if (navBtn) {
        const tab = navBtn.dataset.achNavTab;
        const heroId = navBtn.dataset.achNavHero || '';
        const targetId = navBtn.dataset.achNavTarget || '';
        hideAchPop();
        if (typeof state.onNavigate === 'function') {
          state.onNavigate({ heroId, tab, targetId });
        }
        return;
      }
      const btn = ev.target.closest('[data-ach-scroll-cat]');
      if (!btn) return;
      const cat = btn.dataset.achScrollCat;
      const id = btn.dataset.achScrollId || '';
      hideAchPop();
      scrollToWallBadge(cat, id);
    });

    state.popEl = pop;
    return pop;
  }

  function scrollToWallBadge(cat, id) {
    if (!state.host || !cat || !id) return;
    const escAttr = (v) => (window.CSS && typeof window.CSS.escape === 'function' ? window.CSS.escape(v) : String(v).replace(/["\\]/g, '\\$&'));
    const target = state.host.querySelector(`.ach-badge[data-ach-cat="${escAttr(cat)}"][data-ach-id="${escAttr(id)}"]`);
    if (!target) return;
    const topbar = document.querySelector('.topbar');
    const topbarH = topbar ? Math.round(topbar.getBoundingClientRect().height) : 64;
    const secHead = target.closest('.ach-section') && target.closest('.ach-section').querySelector('.ach-sec-head');
    const secHeadH = secHead ? Math.round(secHead.getBoundingClientRect().height) : 56;
    const rect = target.getBoundingClientRect();
    const availH = Math.max(120, window.innerHeight - topbarH - secHeadH);
    const targetTop = Math.max(0, Math.round(rect.top + window.scrollY - topbarH - secHeadH - (availH - rect.height) / 2));
    const triggerFlash = () => {
      if (target._flashTimer) clearTimeout(target._flashTimer);
      target.classList.remove('is-flash');
      void target.offsetWidth;
      target.classList.add('is-flash');
      target._flashTimer = setTimeout(() => {
        target.classList.remove('is-flash');
        target._flashTimer = 0;
      }, 1900);
    };
    if (typeof window.__smoothScrollTo === 'function') {
      window.__smoothScrollTo(targetTop, triggerFlash);
    } else {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: targetTop, behavior: reduced ? 'auto' : 'smooth' });
      triggerFlash();
    }
  }

  function positionAchPop(pop, anchor) {
    const r = anchor.getBoundingClientRect();
    if (typeof window.__placePopover === 'function') {
      window.__placePopover(pop, r, { pad: 12, gap: 8 });
      return;
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pad = 12;
    const gap = 8;

    pop.style.maxHeight = '';
    pop.style.maxWidth = '';
    pop.style.left = '0px';
    pop.style.top = '0px';
    let pw = pop.offsetWidth;
    let ph = pop.offsetHeight;

    const spaceBelow = Math.max(0, vh - pad - (r.bottom + gap));
    const spaceAbove = Math.max(0, r.top - gap - pad);
    const spaceRight = Math.max(0, vw - pad - (r.right + gap));
    const spaceLeft = Math.max(0, r.left - gap - pad);
    const clampX = (w) => Math.max(pad, Math.min(r.left + r.width / 2 - w / 2, vw - w - pad));
    const clampY = (h) => Math.max(pad, Math.min(r.top + r.height / 2 - h / 2, vh - h - pad));

    let left;
    let top;
    if (ph <= spaceBelow) {
      top = r.bottom + gap;
      left = clampX(pw);
    } else if (ph <= spaceAbove) {
      top = r.top - gap - ph;
      left = clampX(pw);
    } else if (pw <= spaceRight || pw <= spaceLeft) {
      left = (pw <= spaceRight && (spaceRight >= spaceLeft || pw > spaceLeft))
        ? r.right + gap
        : r.left - gap - pw;
      top = clampY(ph);
    } else {
      const useBelow = spaceBelow >= spaceAbove;
      const availH = Math.floor(useBelow ? spaceBelow : spaceAbove);
      if (availH > 0) pop.style.maxHeight = `${availH}px`;
      pw = pop.offsetWidth;
      ph = pop.offsetHeight;
      left = clampX(pw);
      top = useBelow ? r.bottom + gap : r.top - gap - ph;
    }

    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
  }

  function showAchPop(badge) {
    if (!badge || !state.relations) return;
    const cat = badge.dataset.achCat;
    const id = badge.dataset.achId;
    if (!cat || !id) return;

    const t = tr();
    const rel = state.relations;
    let title = '';
    let bodyHtml = '';

    const renderPopImg = (colorSrc, alt, isLit) => {
      if (isLit) return `<img src="${esc(colorSrc)}" alt="${esc(alt)}" decoding="async">`;
      const graySrc = state.grayCache.get(colorSrc);
      if (graySrc) return `<img class="is-baked-gray" src="${esc(graySrc)}" alt="${esc(alt)}" decoding="async">`;
      return `<img src="${esc(colorSrc)}" alt="${esc(alt)}" decoding="async">`;
    };

    if (cat === 'heroes') {
      const hero = rel.heroById.get(id);
      if (!hero) return;
      title = itemName(hero);
      const svs = rel.heroToSouvenirs.get(id) || [];
      const ants = rel.heroToAntiques.get(id) || [];
      if (!svs.length && !ants.length) return;

      if (svs.length) {
        let svLit = 0;
        const icons = svs.map((sv) => {
          const isLit = state.lit.souvenirs.has(sv.id);
          if (isLit) svLit += 1;
          const nm = itemName(sv);
          const kindCls = sv.kind ? ` kind-${sv.kind}` : '';
          const tip = `${nm} · ${isLit ? t.litWord : t.unlitWord}`;
          return `<button type="button" class="ach-pop-icon is-item${kindCls}${isLit ? ' is-lit' : ''}" data-ach-scroll-cat="souvenirs" data-ach-scroll-id="${esc(sv.id)}" title="${esc(tip)}" aria-label="${esc(tip)}">${renderPopImg(sv.icon, nm, isLit)}</button>`;
        }).join('');
        bodyHtml += `<div class="ach-pop-group">
          <div class="ach-pop-ghead"><span>${esc(t.popSouvenirs)}</span><strong>${svLit} / ${svs.length}</strong></div>
          <div class="ach-pop-icons">${icons}</div>
        </div>`;
      }
      if (ants.length) {
        let antLit = 0;
        const icons = ants.map((ant) => {
          const isLit = state.lit.antiques.has(ant.id);
          if (isLit) antLit += 1;
          const nm = itemName(ant);
          const tip = `${nm} · ${isLit ? t.litWord : t.unlitWord}`;
          return `<button type="button" class="ach-pop-icon is-item is-antique${isLit ? ' is-lit' : ''}" data-ach-scroll-cat="antiques" data-ach-scroll-id="${esc(ant.id)}" title="${esc(tip)}" aria-label="${esc(tip)}">${renderPopImg(ant.icon, nm, isLit)}</button>`;
        }).join('');
        bodyHtml += `<div class="ach-pop-group">
          <div class="ach-pop-ghead"><span>${esc(t.popAntiques)}</span><strong>${antLit} / ${ants.length}</strong></div>
          <div class="ach-pop-icons">${icons}</div>
        </div>`;
      }
    } else if (cat === 'souvenirs' || cat === 'antiques') {
      const item = cat === 'souvenirs' ? rel.svById.get(id) : rel.antById.get(id);
      const heroes = (cat === 'souvenirs' ? rel.souvenirToHeroes.get(id) : rel.antiqueToHeroes.get(id)) || [];
      if (!item || !heroes.length) return;
      title = itemName(item);
      let hLit = 0;
      const icons = heroes.map((h) => {
        const lvl = heroLevel(h.id);
        const isLit = lvl >= 1;
        const isD5 = lvl >= 2;
        if (isLit) hLit += 1;
        const nm = itemName(h);
        const tip = `${nm} · ${t.heroStates[lvl]}`;
        return `<button type="button" class="ach-pop-icon is-hero${isLit ? ' is-lit' : ''}${isD5 ? ' is-diff5' : ''}" data-ach-scroll-cat="heroes" data-ach-scroll-id="${esc(h.id)}" title="${esc(tip)}" aria-label="${esc(tip)}">${renderPopImg(h.portrait, nm, isLit)}</button>`;
      }).join('');
      bodyHtml = `<div class="ach-pop-group">
        <div class="ach-pop-ghead"><span>${esc(t.popHeroes)}</span><strong>${hLit} / ${heroes.length}</strong></div>
        <div class="ach-pop-icons is-heroes">${icons}</div>
      </div>`;
    } else {
      return;
    }

    const pop = ensureAchPop();
    pop.classList.toggle('is-wide', cat === 'heroes');
    let actionBtn = '';
    if (cat === 'heroes') {
      actionBtn = `<button type="button" class="ach-pop-jump-btn" data-ach-nav-tab="heroes" data-ach-nav-hero="${esc(id)}" data-ach-nav-target="${esc(id)}"><span>${esc(t.popViewHeroSkills)}</span><span class="ach-pop-jump-arr" aria-hidden="true">→</span></button>`;
    } else if (cat === 'souvenirs') {
      actionBtn = `<button type="button" class="ach-pop-jump-btn is-souvenir" data-ach-nav-tab="souvenirs" data-ach-nav-target="${esc(id)}"><span>${esc(t.popViewSouvenir)}</span><span class="ach-pop-jump-arr" aria-hidden="true">→</span></button>`;
    } else if (cat === 'antiques') {
      actionBtn = `<button type="button" class="ach-pop-jump-btn is-antique" data-ach-nav-tab="antiques" data-ach-nav-target="${esc(id)}"><span>${esc(t.popViewAntique)}</span><span class="ach-pop-jump-arr" aria-hidden="true">→</span></button>`;
    }
    const footerHtml = actionBtn ? `<div class="ach-pop-foot">${actionBtn}</div>` : '';
    pop.innerHTML = `<div class="ach-pop-head">
      <div class="ach-pop-title-row">
        <span class="ach-pop-title">${esc(title)}</span>
      </div>
    </div>${bodyHtml}${footerHtml}`;

    state.popAnchor = badge;
    pop.hidden = false;
    positionAchPop(pop, badge);
    pop.classList.add('is-open');
  }

  function schedulePopOpen(badge) {
    if (!badge) return;
    if (state.popCloseTimer) {
      clearTimeout(state.popCloseTimer);
      state.popCloseTimer = 0;
    }
    if (state.popAnchor === badge && state.popEl && !state.popEl.hidden) {
      if (state.popOpenTimer) {
        clearTimeout(state.popOpenTimer);
        state.popOpenTimer = 0;
      }
      state.popPendingBadge = null;
      return;
    }
    if (state.popPendingBadge === badge && state.popOpenTimer) return;
    if (state.popOpenTimer) clearTimeout(state.popOpenTimer);
    state.popPendingBadge = badge;
    state.popOpenTimer = setTimeout(() => {
      state.popOpenTimer = 0;
      const target = state.popPendingBadge;
      state.popPendingBadge = null;
      if (target && state.host && state.host.contains(target)) {
        showAchPop(target);
      }
    }, POP_OPEN_MS);
  }

  function schedulePopClose() {
    if (state.popOpenTimer) {
      clearTimeout(state.popOpenTimer);
      state.popOpenTimer = 0;
    }
    state.popPendingBadge = null;
    if (!state.popEl || state.popEl.hidden) return;
    if (state.popCloseTimer) return;
    state.popCloseTimer = setTimeout(() => {
      state.popCloseTimer = 0;
      hideAchPop();
    }, POP_CLOSE_MS);
  }

  function disarmReset() {
    state.resetArmed = false;
    if (state.resetTimer) {
      clearTimeout(state.resetTimer);
      state.resetTimer = 0;
    }
    if (!state.host) return;
    const btn = state.host.querySelector('[data-ach-reset]');
    const lbl = state.host.querySelector('[data-ach-reset-label]');
    if (btn) btn.classList.remove('is-armed');
    if (lbl) lbl.textContent = tr().resetBtn;
  }

  function handleResetClick() {
    if (!state.resetArmed) {
      state.resetArmed = true;
      const btn = state.host.querySelector('[data-ach-reset]');
      const lbl = state.host.querySelector('[data-ach-reset-label]');
      if (btn) btn.classList.add('is-armed');
      if (lbl) lbl.textContent = tr().resetConfirm;
      state.resetTimer = setTimeout(disarmReset, 4000);
      return;
    }
    disarmReset();
    state.difficulty = 0;
    UPGRADE_ROWS.forEach((r) => { state.upgrades[r.id] = 0; });
    state.lit.heroes.clear();
    state.lit.heroes5.clear();
    state.lit.souvenirs.clear();
    state.lit.antiques.clear();
    saveProgress();
    state.host.querySelectorAll('.ach-badge.is-lit, .ach-badge.is-diff5').forEach((btn) => {
      btn.classList.remove('is-lit', 'is-diff5');
      btn.setAttribute('aria-pressed', 'false');
      applyBadgeBitmap(btn, false);
    });
    resortAllBadges();
    updateProgressDom();
  }

  function handleDifficultyClick(lvl) {
    if (lvl === 6) {
      state.difficulty = state.difficulty >= 6 ? 5 : 6;
    } else {
      state.difficulty = state.difficulty === lvl ? lvl - 1 : lvl;
    }
    saveProgress();
    updateProgressDom();
    if (state.resetArmed) disarmReset();
  }

  function handleDifficultyStep(delta) {
    const next = Math.max(6, Math.min(99, (state.difficulty || 6) + delta));
    state.difficulty = next;
    saveProgress();
    updateProgressDom();
    if (state.resetArmed) disarmReset();
  }

  function handleUpgradeNodeClick(rowId, colIdx) {
    if (!(rowId in state.upgrades)) return;
    const cur = state.upgrades[rowId] || 0;
    state.upgrades[rowId] = cur === colIdx ? colIdx - 1 : colIdx;
    saveProgress();
    updateProgressDom();
    if (state.resetArmed) disarmReset();
  }

  function handleUpgradeReset() {
    UPGRADE_ROWS.forEach((r) => { state.upgrades[r.id] = 0; });
    saveProgress();
    updateProgressDom();
    if (state.resetArmed) disarmReset();
  }

  function handleBadgeToggle(btn) {
    const cat = btn.dataset.achCat;
    const id = btn.dataset.achId;
    if (!cat || !id || !state.lit[cat]) return;
    const list = state.data[cat] || [];
    const item = list.find((x) => x.id === id);

    if (cat === 'heroes') {
      const nextLvl = (heroLevel(id) + 1) % 3; // 0 locked -> 1 unlocked -> 2 diff5+ -> 0
      if (nextLvl === 0) {
        state.lit.heroes.delete(id);
        state.lit.heroes5.delete(id);
      } else if (nextLvl === 1) {
        state.lit.heroes.add(id);
        state.lit.heroes5.delete(id);
      } else {
        state.lit.heroes.add(id);
        state.lit.heroes5.add(id);
      }
      const isLit = nextLvl >= 1;
      btn.classList.toggle('is-lit', isLit);
      btn.classList.toggle('is-diff5', nextLvl >= 2);
      btn.setAttribute('aria-pressed', isLit ? 'true' : 'false');
      applyBadgeBitmap(btn, isLit);
      if (item) btn.title = badgeTitle(cat, item, nextLvl);
    } else {
      const set = state.lit[cat];
      const nextLit = !set.has(id);
      if (nextLit) set.add(id);
      else set.delete(id);
      btn.classList.toggle('is-lit', nextLit);
      btn.setAttribute('aria-pressed', nextLit ? 'true' : 'false');
      applyBadgeBitmap(btn, nextLit);
      if (item) btn.title = badgeTitle(cat, item, nextLit);
    }
    resortBadges(cat);

    saveProgress();
    updateProgressDom();
    if (state.resetArmed) disarmReset();
  }

  function bindHostEvents(host) {
    if (host.dataset.achBound === '1') return;
    host.dataset.achBound = '1';
    host.addEventListener('click', (ev) => {
      const badge = ev.target.closest('.ach-badge');
      if (badge) {
        handleBadgeToggle(badge);
        return;
      }
      const diffBtn = ev.target.closest('[data-ach-diff]');
      if (diffBtn) {
        handleDifficultyClick(parseInt(diffBtn.dataset.achDiff, 10));
        return;
      }
      const stepBtn = ev.target.closest('[data-ach-diff-step]');
      if (stepBtn) {
        handleDifficultyStep(parseInt(stepBtn.dataset.achDiffStep, 10));
        return;
      }
      const upgNode = ev.target.closest('[data-ach-upg-col]');
      if (upgNode) {
        handleUpgradeNodeClick(upgNode.dataset.achUpgRowId, parseInt(upgNode.dataset.achUpgCol, 10));
        if (state.upgTipAnchor === upgNode) showUpgTip(upgNode);
        return;
      }
      if (ev.target.closest('[data-ach-upg-reset]')) {
        handleUpgradeReset();
        return;
      }
      const jump = ev.target.closest('[data-ach-jump]');
      if (jump) {
        const sec = document.getElementById(`ach-sec-${jump.dataset.achJump}`);
        if (sec) {
          const topOffset = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--stage-top')) || 64;
          const y = Math.max(0, Math.round(sec.getBoundingClientRect().top + window.scrollY - topOffset - 12));
          if (typeof window.__smoothScrollTo === 'function') window.__smoothScrollTo(y);
          else window.scrollTo({ top: y, behavior: 'smooth' });
        }
        return;
      }
      if (ev.target.closest('[data-ach-reset]')) {
        handleResetClick();
        return;
      }
      if (ev.target.closest('[data-ach-import]')) {
        openImportModal();
        return;
      }
      if (ev.target.closest('[data-ach-json-import]')) {
        openJsonImportModal();
        return;
      }
      if (ev.target.closest('[data-ach-share]')) {
        openShareImage();
      }
    });

    // Floating icon-only popover on badge hover + instant rich tooltip on upgrade node hover.
    host.addEventListener('pointerover', (ev) => {
      if (ev.pointerType === 'touch') return;
      const upgNode = ev.target.closest('.ach-upg-node');
      if (upgNode) {
        showUpgTip(upgNode);
        return;
      }
      const badge = ev.target.closest('.ach-badge');
      if (badge) schedulePopOpen(badge);
    });
    host.addEventListener('pointerout', (ev) => {
      if (ev.pointerType === 'touch') return;
      const upgNode = ev.target.closest('.ach-upg-node');
      if (upgNode) {
        const nextUpg = ev.relatedTarget && ev.relatedTarget.closest ? ev.relatedTarget.closest('.ach-upg-node') : null;
        if (nextUpg !== upgNode) {
          if (nextUpg && host.contains(nextUpg)) showUpgTip(nextUpg);
          else hideUpgTip();
        }
        return;
      }
      const badge = ev.target.closest('.ach-badge');
      if (!badge) return;
      const rel = ev.relatedTarget;
      if (rel && state.popEl && state.popEl.contains(rel)) return;
      const next = rel && rel.closest ? rel.closest('.ach-badge') : null;
      if (next !== badge) {
        if (next && host.contains(next)) schedulePopOpen(next);
        else schedulePopClose();
      }
    });
    host.addEventListener('focusin', (ev) => {
      const upgNode = ev.target.closest('.ach-upg-node');
      if (upgNode) showUpgTip(upgNode);
    });
    host.addEventListener('focusout', (ev) => {
      if (ev.target.closest && ev.target.closest('.ach-upg-node')) hideUpgTip();
    });
    host.addEventListener('pointerleave', (ev) => {
      hideUpgTip();
      if (ev.relatedTarget && state.popEl && state.popEl.contains(ev.relatedTarget)) return;
      schedulePopClose();
    });
    window.addEventListener('scroll', () => {
      if (state.upgTipEl && !state.upgTipEl.hidden) hideUpgTip();
      if (state.popEl && !state.popEl.hidden) hideAchPop();
      else clearPopTimers();
    }, { passive: true });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        if (state.upgTipEl && !state.upgTipEl.hidden) hideUpgTip();
        if (state.popEl && !state.popEl.hidden) hideAchPop();
      }
    });
  }

  /* ==========================================================================
     High-resolution whole-page share image generator (HTML5 Canvas)
     ========================================================================== */

  function loadImage(url) {
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawCoverImage(ctx, img, dx, dy, dw, dh, alignY = 0.5) {
    if (!img || !img.naturalWidth || !img.naturalHeight) return;
    const ir = img.naturalWidth / img.naturalHeight;
    const dr = dw / dh;
    let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
    if (ir > dr) {
      sw = img.naturalHeight * dr;
      sx = (img.naturalWidth - sw) / 2;
    } else {
      sh = img.naturalWidth / dr;
      sy = (img.naturalHeight - sh) * alignY;
    }
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  function truncateText(ctx, text, maxW) {
    if (ctx.measureText(text).width <= maxW) return text;
    let s = text;
    while (s.length > 1 && ctx.measureText(`${s}…`).width > maxW) {
      s = s.slice(0, -1);
    }
    return `${s}…`;
  }

  // Break by word for Latin names and by character for Chinese ones; the second line is truncated.
  function wrapTwoLines(ctx, text, maxW) {
    if (ctx.measureText(text).width <= maxW) return [text];
    const parts = text.includes(' ') ? text.match(/\S+\s*/g) : Array.from(text);
    let first = '';
    while (parts.length && ctx.measureText((first + parts[0]).trimEnd()).width <= maxW) first += parts.shift();
    if (!first) return [truncateText(ctx, text, maxW)];
    return [first.trimEnd(), truncateText(ctx, parts.join(''), maxW)];
  }

  function drawPentagonShield(ctx, cx, cy, r, cleared, isTop, numText, fontFamily) {
    const pts = [];
    for (let i = 0; i < 5; i += 1) {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      pts.push([cx + Math.cos(ang) * r, cy + Math.sin(ang) * r]);
    }
    const trace = (scale) => {
      ctx.beginPath();
      for (let i = 0; i < 5; i += 1) {
        const px = cx + (pts[i][0] - cx) * scale;
        const py = cy + (pts[i][1] - cy) * scale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    ctx.save();
    if (isTop) {
      ctx.shadowColor = 'rgba(220, 66, 76, 0.72)';
      ctx.shadowBlur = 18;
    }
    trace(1);
    const outerGrad = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
    if (cleared) {
      outerGrad.addColorStop(0, '#f3d79b');
      outerGrad.addColorStop(1, '#8d6437');
    } else {
      outerGrad.addColorStop(0, '#494756');
      outerGrad.addColorStop(1, '#262430');
    }
    ctx.fillStyle = outerGrad;
    ctx.fill();
    ctx.shadowBlur = 0;

    trace(0.86);
    const innerGrad = ctx.createRadialGradient(cx, cy - r * 0.15, 2, cx, cy, r * 0.9);
    if (cleared) {
      innerGrad.addColorStop(0, '#b92b35');
      innerGrad.addColorStop(1, '#4c0f16');
    } else {
      innerGrad.addColorStop(0, '#2a2735');
      innerGrad.addColorStop(1, '#14121b');
    }
    ctx.fillStyle = innerGrad;
    ctx.fill();

    // Center the drawn glyph itself instead of relying on font baselines, which differ across browsers.
    // Measure at 100px because browsers may round glyph bounds at small badge sizes.
    const label = String(numText);
    const fontPx = Math.round(r * 0.72);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `900 100px ${fontFamily}`;
    const box = ctx.measureText(label);
    const k = fontPx / 100;
    // Sit midway between the pentagon's centroid (cy) and the middle of its height (about 0.1r higher).
    const opticalCy = cy - r * 0.05;
    ctx.font = `900 ${fontPx}px ${fontFamily}`;
    ctx.fillStyle = cleared ? '#fff8ec' : '#7b748b';
    ctx.fillText(
      label,
      cx + ((box.actualBoundingBoxLeft - box.actualBoundingBoxRight) / 2) * k,
      opticalCy + ((box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2) * k,
    );
    ctx.restore();
  }

  function drawRoshanPin(ctx, cx, cy, r, roshanImg) {
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
    ctx.shadowBlur = 7;
    ctx.shadowOffsetY = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    const bg = ctx.createRadialGradient(cx - r * 0.2, cy - r * 0.3, 1, cx, cy, r);
    bg.addColorStop(0, '#d94350');
    bg.addColorStop(1, '#7d1420');
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(255, 214, 178, 0.6)';
    ctx.stroke();

    if (roshanImg && roshanImg.naturalWidth && roshanImg.naturalHeight) {
      const icoSize = r * 1.5;
      ctx.drawImage(roshanImg, cx - icoSize / 2, cy - icoSize / 2, icoSize, icoSize);
    }
    ctx.restore();
  }

  // Pixel-accurate dimmed grayscale circle renderer (works identically across Chrome/Firefox/Safari).
  const grayScratch = document.createElement('canvas');
  grayScratch.width = 128;
  grayScratch.height = 128;
  const grayCtx = grayScratch.getContext('2d', { willReadFrequently: true });

  function drawCircleIcon(ctx, img, cx, cy, radius, isLit, alignY, ringColor, glowColor) {
    const diam = radius * 2;
    ctx.save();
    if (isLit) {
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = '#0e0c14';
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    ctx.fillStyle = '#0d0b14';
    ctx.fillRect(cx - radius, cy - radius, diam, diam);

    if (img) {
      if (isLit) {
        drawCoverImage(ctx, img, cx - radius, cy - radius, diam, diam, alignY);
      } else {
        grayCtx.clearRect(0, 0, 128, 128);
        drawCoverImage(grayCtx, img, 0, 0, 128, 128, alignY);
        try {
          const idata = grayCtx.getImageData(0, 0, 128, 128);
          const p = idata.data;
          for (let i = 0; i < p.length; i += 4) {
            const lum = (0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]) * 0.42;
            p[i] = lum;
            p[i + 1] = lum * 0.98;
            p[i + 2] = lum * 1.06;
          }
          grayCtx.putImageData(idata, 0, 0);
          ctx.drawImage(grayScratch, cx - radius, cy - radius, diam, diam);
        } catch (_) {
          ctx.globalAlpha = 0.35;
          drawCoverImage(ctx, img, cx - radius, cy - radius, diam, diam, alignY);
          ctx.globalAlpha = 1;
        }
      }
    }
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius - 0.75, 0, Math.PI * 2);
    ctx.lineWidth = isLit ? 2.4 : 1.4;
    ctx.strokeStyle = isLit ? ringColor : 'rgba(255, 255, 255, 0.13)';
    ctx.stroke();
    ctx.restore();
  }

  async function buildShareCanvas() {
    const t = tr();
    const d = state.data;
    const c = getCounts();
    const meta = d.meta || {};
    const fontFamily = '"Plus Jakarta Sans", "LXGW WenKai", -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
    if (document.fonts) {
      try {
        if (state.lang !== 'en') {
          const sample = [
            t.posterTitle, t.eyebrowMode, t.totalLabel, t.patchText(meta),
            t.secDifficulty, t.secDifficultyTitle, t.diffUnclear,
            t.secUpgrades, t.secUpgradesTitle, t.upgShortFmt(c.upg.spent, c.upg.max),
            t.secHeroes, t.secHeroes5, t.secSouvenirs, t.secAntiques,
            ...DIFFICULTIES.map((x) => `${x.name || ''}${x.desc || ''}`),
            ...UPGRADE_ROWS.map((x) => x.label || ''),
            ...(d.heroes || []).map((x) => x.name_zh || ''),
            ...(d.souvenirs || []).map((x) => x.name_zh || ''),
            ...(d.antiques || []).map((x) => x.name_zh || '')
          ].join('');
          await Promise.all([
            document.fonts.load('400 14px "LXGW WenKai"', sample),
            document.fonts.load('700 14px "LXGW WenKai"', sample)
          ]);
        }
        if (document.fonts.ready) await document.fonts.ready;
      } catch (_) {}
    }

    const emblemUrl = EMBLEM_URLS[state.lang] || EMBLEM_URLS.zh;
    const urls = new Set([POSTER_URL, emblemUrl, ROSHAN_ICON_URL]);
    d.heroes.forEach((x) => urls.add(x.portrait));
    d.souvenirs.forEach((x) => urls.add(x.icon));
    d.antiques.forEach((x) => urls.add(x.icon));

    const imgMap = new Map();
    await Promise.all(Array.from(urls).map(async (u) => {
      const img = await loadImage(u);
      if (img) imgMap.set(u, img);
    }));

    const W = 1280;
    const PAD = 34;
    const CARD_W = W - PAD * 2;
    const POSTER_H = 326;
    const DIFF_H = 226;
    const UPG_H = 496;
    const GAP = 22;

    const sections = [
      {
        cat: 'heroes',
        title: t.secHeroesTitle,
        items: sortLitFirst('heroes', d.heroes),
        isHero: true,
        cols: 11,
        radius: 34,
        rowH: 98,
        accent: '#e2bd78',
        accentGlow: 'rgba(226, 189, 120, 0.58)',
        hairline: 'rgba(245, 217, 152, 0.72)',
        litCount: c.hLit,
        totCount: c.hTot,
      },
      {
        cat: 'souvenirs',
        title: t.secSouvenirsTitle,
        items: d.souvenirs,
        groups: getSouvenirGroups(),
        isHero: false,
        cols: 12,
        radius: 27,
        rowH: 98,
        accent: '#b79cf7',
        accentGlow: 'rgba(183, 156, 247, 0.52)',
        hairline: 'rgba(183, 156, 247, 0.72)',
        litCount: c.sLit,
        totCount: c.sTot,
      },
      {
        cat: 'antiques',
        title: t.secAntiquesTitle,
        items: sortLitFirst('antiques', d.antiques),
        isHero: false,
        cols: 11,
        radius: 32,
        rowH: 96,
        accent: '#e2bd78',
        accentGlow: 'rgba(226, 189, 120, 0.58)',
        hairline: 'rgba(245, 217, 152, 0.72)',
        litCount: c.aLit,
        totCount: c.aTot,
      },
    ];

    const SEC_HEAD_H = 62;
    const SEC_PAD_B = 22;
    const SV_HEAD_H = 42;
    const SV_GAP = 10;
    let totalH = PAD + POSTER_H + GAP + DIFF_H + GAP + UPG_H + GAP;
    sections.forEach((sec) => {
      if (sec.groups) {
        // Hero groups fill a panel grid (wider panels for longer English names); the shared group takes a
        // full-width panel below it.
        const perRow = state.lang === 'en' ? 3 : 4;
        const panelW = (CARD_W - 44 - SV_GAP * (perRow - 1)) / perRow;
        const heroPanelH = SV_HEAD_H + sec.rowH + 6;
        let gy = SEC_HEAD_H + 4;
        sec.panels = sec.groups.map((g, i) => {
          if (g.hero) {
            const col = i % perRow;
            const top = gy;
            if (col === perRow - 1 || !sec.groups[i + 1] || !sec.groups[i + 1].hero) gy += heroPanelH + SV_GAP;
            return { ...g, x: PAD + 22 + col * (panelW + SV_GAP), top, w: panelW, h: heroPanelH, cols: g.items.length };
          }
          const h = SV_HEAD_H + Math.ceil(g.items.length / sec.cols) * sec.rowH + 6;
          const panel = { ...g, x: PAD + 22, top: gy, w: CARD_W - 44, h, cols: sec.cols };
          gy += h + SV_GAP;
          return panel;
        });
        sec.cardH = gy - SV_GAP + SEC_PAD_B;
      } else {
        sec.rows = Math.ceil(sec.items.length / sec.cols);
        sec.cardH = SEC_HEAD_H + sec.rows * sec.rowH + SEC_PAD_B;
      }
      totalH += sec.cardH + GAP;
    });
    const FOOTER_H = 44;
    totalH += FOOTER_H + 14;

    const SCALE = 1.5;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(W * SCALE);
    canvas.height = Math.round(totalH * SCALE);
    const ctx = canvas.getContext('2d');
    ctx.scale(SCALE, SCALE);

    // Base dark background
    ctx.fillStyle = '#09080d';
    ctx.fillRect(0, 0, W, totalH);

    // ---- 1. Poster Banner ----
    let y = PAD;
    ctx.save();
    roundRectPath(ctx, PAD, y, CARD_W, POSTER_H, 22);
    ctx.clip();
    ctx.fillStyle = '#14111c';
    ctx.fillRect(PAD, y, CARD_W, POSTER_H);
    const posterImg = imgMap.get(POSTER_URL);
    if (posterImg) drawCoverImage(ctx, posterImg, PAD, y, CARD_W, POSTER_H, 0.24);
    const scrim = ctx.createLinearGradient(PAD, y, PAD + CARD_W, y);
    scrim.addColorStop(0, 'rgba(9, 8, 14, 0.94)');
    scrim.addColorStop(0.5, 'rgba(11, 10, 18, 0.8)');
    scrim.addColorStop(0.8, 'rgba(11, 10, 18, 0.34)');
    scrim.addColorStop(1, 'rgba(9, 8, 14, 0.24)');
    ctx.fillStyle = scrim;
    ctx.fillRect(PAD, y, CARD_W, POSTER_H);
    const bottomScrim = ctx.createLinearGradient(0, y + POSTER_H * 0.55, 0, y + POSTER_H);
    bottomScrim.addColorStop(0, 'rgba(9, 8, 14, 0)');
    bottomScrim.addColorStop(1, 'rgba(9, 8, 14, 0.78)');
    ctx.fillStyle = bottomScrim;
    ctx.fillRect(PAD, y, CARD_W, POSTER_H);
    ctx.restore();

    const emblemImg = imgMap.get(emblemUrl);
    if (emblemImg && emblemImg.naturalWidth && emblemImg.naturalHeight) {
      const ew = 300;
      const eh = ew * (emblemImg.naturalHeight / emblemImg.naturalWidth);
      const ex = PAD + CARD_W - ew - 34;
      const ey = y + (POSTER_H - eh) / 2;
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 8;
      ctx.drawImage(emblemImg, ex, ey, ew, eh);
      ctx.restore();
    }

    ctx.save();
    roundRectPath(ctx, PAD + 0.75, y + 0.75, CARD_W - 1.5, POSTER_H - 1.5, 22);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = 'rgba(226, 189, 120, 0.46)';
    ctx.stroke();
    ctx.restore();

    const px = PAD + 36;
    let py = y + 34;
    const patchLabel = t.patchText(meta);
    ctx.font = `700 13px ${fontFamily}`;
    const patchW = ctx.measureText(patchLabel).width + 22;
    roundRectPath(ctx, px, py, patchW, 26, 13);
    ctx.fillStyle = 'rgba(226, 189, 120, 0.16)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(226, 189, 120, 0.58)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#f5d998';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText(patchLabel, px + 11, py + 13.5);

    ctx.font = `600 13px ${fontFamily}`;
    ctx.fillStyle = 'rgba(241, 236, 228, 0.72)';
    ctx.fillText(t.eyebrowMode, px + patchW + 14, py + 13.5);

    py += 56;
    const titleGrad = ctx.createLinearGradient(px, py - 24, px, py + 16);
    titleGrad.addColorStop(0, '#fff5dc');
    titleGrad.addColorStop(1, '#e6be74');
    ctx.font = `800 ${state.lang === 'en' ? 32 : 36}px ${fontFamily}`;
    ctx.fillStyle = titleGrad;
    ctx.fillText(t.posterTitle, px, py);

    py += 44;
    const barW = 560;
    ctx.font = `600 14px ${fontFamily}`;
    ctx.fillStyle = '#c8c0d4';
    ctx.fillText(t.totalLabel, px, py);
    ctx.font = `800 18px ${fontFamily}`;
    ctx.fillStyle = '#f5d998';
    ctx.textAlign = 'right';
    ctx.fillText(`${c.lit} / ${c.total}  (${c.pct}%)`, px + barW, py);
    ctx.textAlign = 'left';

    py += 18;
    roundRectPath(ctx, px, py, barW, 11, 5.5);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.fill();
    if (c.total > 0 && c.lit > 0) {
      const fillW = Math.max(12, barW * (c.lit / c.total));
      const fillGrad = ctx.createLinearGradient(px, py, px + barW, py);
      fillGrad.addColorStop(0, '#62d3a4');
      fillGrad.addColorStop(0.55, '#e2bd78');
      fillGrad.addColorStop(1, '#ffd98a');
      roundRectPath(ctx, px, py, fillW, 11, 5.5);
      ctx.fillStyle = fillGrad;
      ctx.fill();
    }

    py += 26;
    const dInfo = diffInfo(state.difficulty);
    const diffText = dInfo ? t.diffLevelFmt(dInfo.level, dInfo.name) : t.diffUnclear;
    const statItems = [
      { label: t.secDifficulty, val: diffText, dot: '#e05760' },
      { label: t.secUpgrades, val: t.upgShortFmt(c.upg.spent, c.upg.max), dot: '#f7d88b' },
      { label: t.secHeroes, val: `${c.hLit}/${c.hTot}`, dot: '#e2bd78' },
      { label: t.secHeroes5, val: `${c.h5Lit}/${c.hTot}`, dot: '#e65864' },
      { label: t.secSouvenirs, val: `${c.sLit}/${c.sTot}`, dot: '#b79cf7' },
      { label: t.secAntiques, val: `${c.aLit}/${c.aTot}`, dot: '#f5c86b' },
    ];
    let sx = px;
    let sy = py;
    statItems.forEach((st) => {
      ctx.font = `600 13px ${fontFamily}`;
      const lw = ctx.measureText(st.label).width;
      ctx.font = `800 13.5px ${fontFamily}`;
      const vw = ctx.measureText(st.val).width;
      const pillW = 26 + lw + 8 + vw + 14;
      if (sx + pillW > px + 760) {
        sx = px;
        sy += 40;
      }
      roundRectPath(ctx, sx, sy, pillW, 32, 10);
      ctx.fillStyle = 'rgba(12, 10, 19, 0.82)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sx + 14, sy + 16, 4, 0, Math.PI * 2);
      ctx.fillStyle = st.dot;
      ctx.fill();

      ctx.font = `600 13px ${fontFamily}`;
      ctx.fillStyle = '#c8c0d4';
      ctx.fillText(st.label, sx + 24, sy + 16.5);

      ctx.font = `800 13.5px ${fontFamily}`;
      ctx.fillStyle = '#f5f0e8';
      ctx.fillText(st.val, sx + 24 + lw + 8, sy + 16.5);
      sx += pillW + 10;
    });

    y += POSTER_H + GAP;

    // Helper for card surface + top hairline + header
    const drawCardFrame = (cy, ch, accent, hairline, title, rightText) => {
      ctx.save();
      roundRectPath(ctx, PAD, cy, CARD_W, ch, 18);
      ctx.fillStyle = '#14111c';
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.stroke();
      const hl = ctx.createLinearGradient(PAD + 24, cy, PAD + CARD_W - 24, cy);
      hl.addColorStop(0, 'rgba(255,255,255,0)');
      hl.addColorStop(0.5, hairline);
      hl.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = hl;
      ctx.fillRect(PAD + 24, cy, CARD_W - 48, 1.5);
      ctx.restore();

      const hx = PAD + 26;
      const hy = cy + 32;
      ctx.beginPath();
      ctx.arc(hx + 5, hy, 5, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.font = `700 18.5px ${fontFamily}`;
      ctx.fillStyle = '#f3eee6';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillText(title, hx + 18, hy);

      if (rightText) {
        ctx.font = `800 16px ${fontFamily}`;
        ctx.fillStyle = accent;
        ctx.textAlign = 'right';
        ctx.fillText(rightText, PAD + CARD_W - 26, hy);
      }
      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.fillRect(PAD + 22, cy + 54, CARD_W - 44, 1);
    };

    // ---- 2. Cleared Difficulty Card ----
    drawCardFrame(y, DIFF_H, '#e56870', 'rgba(229, 104, 112, 0.72)', t.secDifficultyTitle, diffText);
    const diffInnerPad = 28;
    const diffCellW = (CARD_W - diffInnerPad * 2) / 6;
    DIFFICULTIES.forEach((df, idx) => {
      const cx = PAD + diffInnerPad + diffCellW * (idx + 0.5);
      const isCleared = state.difficulty >= df.level;
      const isTop = (df.level < 6 && state.difficulty === df.level) || (df.level === 6 && state.difficulty >= 6);
      const dispNum = df.level === 6 && state.difficulty >= 6 ? state.difficulty : df.level;

      if (isTop) {
        roundRectPath(ctx, PAD + diffInnerPad + diffCellW * idx + 6, y + 66, diffCellW - 12, DIFF_H - 80, 12);
        ctx.fillStyle = 'rgba(205, 58, 68, 0.14)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(229, 104, 112, 0.58)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      drawPentagonShield(ctx, cx, y + 112, 30, isCleared, isTop, dispNum, fontFamily);

      const dName = state.lang === 'en' ? df.nameEn : df.name;
      ctx.font = `700 13.5px ${fontFamily}`;
      ctx.fillStyle = isCleared ? '#f5e2ba' : '#7b748b';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(dName, cx, y + 150);

      const dDesc = state.lang === 'en' ? df.descEn : df.desc;
      ctx.font = `500 11px ${fontFamily}`;
      ctx.fillStyle = isCleared ? '#bcb4c8' : '#655f73';
      ctx.fillText(truncateText(ctx, dDesc, diffCellW - 22), cx, y + 174);
    });
    y += DIFF_H + GAP;

    // ---- 3. Upgrade Points 8x8 Tree Card ----
    drawCardFrame(y, UPG_H, '#f0cc84', 'rgba(245, 217, 152, 0.72)', t.secUpgradesTitle, t.upgShortFmt(c.upg.spent, c.upg.max));
    const upgLabelW = 148;
    const upgTrackX = PAD + 26 + upgLabelW;
    const upgTrackW = CARD_W - 52 - upgLabelW - 86;
    const upgStepX = upgTrackW / 7;
    const upgRowH = 51;

    UPGRADE_ROWS.forEach((row, rIdx) => {
      const ry = y + 86 + rIdx * upgRowH;
      const st = c.upg.byRow[row.id];
      const rName = state.lang === 'en' ? row.labelEn : row.label;

      ctx.font = `700 14px ${fontFamily}`;
      ctx.fillStyle = st.level > 0 ? '#f3eee6' : '#8a8298';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(rName, PAD + 28, ry);

      // Connecting track segments
      for (let j = 0; j < 7; j += 1) {
        const x1 = upgTrackX + j * upgStepX;
        const x2 = upgTrackX + (j + 1) * upgStepX;
        const litSeg = j + 1 < st.level;
        ctx.beginPath();
        ctx.moveTo(x1, ry);
        ctx.lineTo(x2, ry);
        ctx.lineWidth = litSeg ? 3 : 2;
        ctx.strokeStyle = litSeg ? '#e8c277' : 'rgba(255, 255, 255, 0.12)';
        ctx.stroke();
      }

      // 8 nodes
      row.nodes.forEach((node, nIdx) => {
        const nx = upgTrackX + nIdx * upgStepX;
        const lit = nIdx + 1 <= st.level;
        const isMajor = nIdx === 3 || nIdx === 7;
        const nr = isMajor ? 18 : 15;

        ctx.save();
        if (lit) {
          ctx.shadowColor = 'rgba(240, 200, 114, 0.7)';
          ctx.shadowBlur = 14;
        }
        ctx.beginPath();
        ctx.arc(nx, ry, nr, 0, Math.PI * 2);
        if (lit) {
          const ng = ctx.createRadialGradient(nx - 3, ry - 4, 2, nx, ry, nr);
          ng.addColorStop(0, '#fff7db');
          ng.addColorStop(0.65, '#e8bc63');
          ng.addColorStop(1, '#9d6d22');
          ctx.fillStyle = ng;
        } else {
          ctx.fillStyle = '#151926';
        }
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.lineWidth = isMajor ? 2.2 : 1.6;
        ctx.strokeStyle = lit ? '#fff0c4' : 'rgba(255, 255, 255, 0.22)';
        ctx.stroke();

        // Cost number right inside node on share card for crisp readability
        ctx.font = `800 ${isMajor ? 13 : 11.5}px ${fontFamily}`;
        ctx.fillStyle = lit ? '#241706' : '#857d94';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(node.cost), nx, ry + 0.5);
        ctx.restore();
      });

      // Row points on right
      ctx.font = `700 13px ${fontFamily}`;
      ctx.fillStyle = st.spent > 0 ? '#f0cc84' : '#6c657b';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${st.spent}/${st.max}`, PAD + CARD_W - 28, ry);
    });
    y += UPG_H + GAP;

    // ---- 4. Three Circular Showcase Walls ----
    const svRing = {
      specific: { ring: '#f0cc84', glow: 'rgba(226, 189, 120, 0.56)' },
      hybrid: { ring: '#c6afff', glow: 'rgba(183, 156, 247, 0.54)' },
      flex: { ring: '#7ee6ba', glow: 'rgba(98, 211, 164, 0.54)' },
    };

    sections.forEach((sec) => {
      const rightTxt = sec.isHero
        ? `${sec.litCount} / ${sec.totCount}   ·   ${t.diff5TagFmt(c.h5Lit, sec.totCount)}`
        : `${sec.litCount} / ${sec.totCount}`;
      drawCardFrame(y, sec.cardH, sec.accent, sec.hairline, sec.title, rightTxt);

      const innerPadX = 24;
      const litSet = state.lit[sec.cat];

      const drawItems = (items, cols, left, top, cellW) => items.forEach((item, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const cx = left + cellW * (col + 0.5);
        const cy = top + row * sec.rowH + sec.radius + 6;
        const radius = Math.min(sec.radius, cellW / 2 - 2.5);
        const isLit = litSet.has(item.id);
        const isD5 = sec.isHero && state.lit.heroes5.has(item.id);
        const img = imgMap.get(sec.isHero ? item.portrait : item.icon);
        let ringColor = sec.accent;
        let glowColor = sec.accentGlow;
        if (isD5) {
          ringColor = '#f26d75';
          glowColor = 'rgba(232, 78, 90, 0.72)';
        } else if (sec.cat === 'souvenirs' && item.kind && svRing[item.kind]) {
          ringColor = svRing[item.kind].ring;
          glowColor = svRing[item.kind].glow;
        }
        drawCircleIcon(ctx, img, cx, cy, radius, isLit, sec.isHero ? 0.18 : 0.5, ringColor, glowColor);

        if (isD5) {
          drawRoshanPin(ctx, cx + sec.radius * 0.68, cy - sec.radius * 0.68, 12, imgMap.get(ROSHAN_ICON_URL));
        }

        ctx.font = `${isLit ? 700 : 500} 11.5px ${fontFamily}`;
        ctx.fillStyle = isLit ? '#f3eee6' : '#736c82';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        const lines = sec.groups ? wrapTwoLines(ctx, itemName(item), cellW - 6) : [truncateText(ctx, itemName(item), cellW - 8)];
        lines.forEach((line, i) => ctx.fillText(line, cx, cy + sec.radius + 7 + i * 14));
      });

      if (sec.panels) {
        sec.panels.forEach((p) => {
          const top = y + p.top;
          roundRectPath(ctx, p.x, top, p.w, p.h, 12);
          ctx.fillStyle = 'rgba(10, 9, 16, 0.5)';
          ctx.fill();
          let nameX = p.x + 14;
          const portrait = p.hero && imgMap.get(p.hero.portrait);
          if (portrait) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(p.x + 24, top + 22, 12, 0, Math.PI * 2);
            ctx.clip();
            drawCoverImage(ctx, portrait, p.x + 12, top + 10, 24, 24, 0.18);
            ctx.restore();
            nameX = p.x + 44;
          }
          ctx.textBaseline = 'middle';
          ctx.textAlign = 'left';
          ctx.font = `700 13.5px ${fontFamily}`;
          ctx.fillStyle = '#c6bfcf';
          ctx.fillText(p.hero ? itemName(p.hero) : t.svGroupOther, nameX, top + 22.5);
          ctx.textAlign = 'right';
          ctx.font = `700 12.5px ${fontFamily}`;
          ctx.fillStyle = '#d8c7ff';
          ctx.fillText(`${countLitSouvenirs(p.items)} / ${p.items.length}`, p.x + p.w - 14, top + 22.5);
          drawItems(sortLitFirst('souvenirs', p.items), p.cols, p.x + 6, top + SV_HEAD_H - 4, (p.w - 12) / p.cols);
        });
      } else {
        drawItems(sec.items, sec.cols, PAD + innerPadX, y + SEC_HEAD_H, (CARD_W - innerPadX * 2) / sec.cols);
      }

      y += sec.cardH + GAP;
    });

    // ---- 5. Footer ----
    const today = new Date().toISOString().slice(0, 10);
    ctx.font = `600 13px ${fontFamily}`;
    ctx.fillStyle = '#8b8399';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${t.posterTitle} · ${t.patchText(meta)}`, PAD + 6, y + 14);
    ctx.textAlign = 'right';
    const liveHost = (window.location.host && !/^(localhost|127\.0\.0\.1|\[::1\])(:|$)/.test(window.location.host))
      ? (window.location.host + window.location.pathname.replace(/\/index\.html$/, '').replace(/\/+$/, ''))
      : t.shareFooterSite;
    ctx.fillText(`${liveHost}  ·  ${today}`, PAD + CARD_W - 6, y + 14);

    return canvas;
  }

  function closeModal() {
    if (state.modalEl) {
      state.modalEl.classList.remove('is-open');
      state.modalEl.hidden = true;
    }
    if (state.modalObjUrl) {
      URL.revokeObjectURL(state.modalObjUrl);
      state.modalObjUrl = '';
    }
    state.modalBlob = null;
  }

  function ensureModal() {
    if (state.modalEl) return state.modalEl;
    const el = document.createElement('div');
    el.className = 'ach-modal';
    el.hidden = true;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.innerHTML = `
      <div class="ach-modal-backdrop" data-ach-modal-close></div>
      <div class="ach-modal-dialog">
        <div class="ach-modal-head">
          <div>
            <h3 class="ach-modal-title" data-ach-m-title></h3>
            <p class="ach-modal-hint" data-ach-m-hint></p>
          </div>
          <button type="button" class="ach-modal-close" data-ach-modal-close aria-label="Close">${SVGS.close}</button>
        </div>
        <div class="ach-modal-body">
          <img class="ach-modal-img" data-ach-m-img alt="">
        </div>
        <div class="ach-modal-foot">
          <span class="ach-modal-msg" data-ach-m-msg></span>
          <div class="ach-modal-btns">
            <button type="button" class="ach-btn-secondary" data-ach-copy>${SVGS.copy}<span data-ach-copy-lbl></span></button>
            <button type="button" class="ach-btn-primary" data-ach-download>${SVGS.download}<span data-ach-dl-lbl></span></button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(el);

    el.addEventListener('click', async (ev) => {
      if (ev.target.closest('[data-ach-modal-close]')) {
        closeModal();
        return;
      }
      if (ev.target.closest('[data-ach-download]')) {
        if (!state.modalObjUrl) return;
        const a = document.createElement('a');
        a.href = state.modalObjUrl;
        a.download = tr().shareFileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        return;
      }
      if (ev.target.closest('[data-ach-copy]')) {
        const msg = el.querySelector('[data-ach-m-msg]');
        const lbl = el.querySelector('[data-ach-copy-lbl]');
        if (!state.modalBlob || !navigator.clipboard || typeof ClipboardItem === 'undefined') {
          if (msg) msg.textContent = tr().copyFailed;
          return;
        }
        try {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': state.modalBlob })]);
          if (lbl) lbl.textContent = tr().copiedBtn;
          if (msg) msg.textContent = '';
          setTimeout(() => { if (lbl) lbl.textContent = tr().copyBtn; }, 2200);
        } catch (_) {
          if (msg) msg.textContent = tr().copyFailed;
        }
      }
    });

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && state.modalEl && !state.modalEl.hidden) {
        closeModal();
      }
    });

    state.modalEl = el;
    return el;
  }

  async function openShareImage() {
    if (state.isGenerating) return;
    state.isGenerating = true;
    const shareBtn = state.host && state.host.querySelector('[data-ach-share]');
    const shareSpan = shareBtn && shareBtn.querySelector('span');
    if (shareBtn) shareBtn.disabled = true;
    if (shareSpan) shareSpan.textContent = tr().shareGenerating;

    try {
      const canvas = await buildShareCanvas();
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('Canvas export failed');
      const modal = ensureModal();
      if (state.modalObjUrl) URL.revokeObjectURL(state.modalObjUrl);
      state.modalBlob = blob;
      state.modalObjUrl = URL.createObjectURL(blob);

      const t = tr();
      modal.querySelector('[data-ach-m-title]').textContent = t.modalTitle;
      modal.querySelector('[data-ach-m-hint]').textContent = t.modalHint;
      modal.querySelector('[data-ach-copy-lbl]').textContent = t.copyBtn;
      modal.querySelector('[data-ach-dl-lbl]').textContent = t.downloadBtn;
      modal.querySelector('[data-ach-m-msg]').textContent = '';
      const img = modal.querySelector('[data-ach-m-img]');
      img.src = state.modalObjUrl;
      img.alt = t.posterTitle;

      modal.hidden = false;
      requestAnimationFrame(() => modal.classList.add('is-open'));
    } catch (_) {
      // Fail gracefully without crashing UI
    } finally {
      state.isGenerating = false;
      if (shareBtn) shareBtn.disabled = false;
      if (shareSpan) shareSpan.textContent = tr().shareBtn;
    }
  }

  function syncWallBadgesDom() {
    if (!state.host) return;
    state.host.querySelectorAll('.ach-badge').forEach((btn) => {
      const cat = btn.dataset.achCat;
      const id = btn.dataset.achId;
      if (!cat || !id || !state.lit[cat]) return;
      const lit = state.lit[cat].has(id);
      const d5 = cat === 'heroes' && state.lit.heroes5.has(id);
      btn.classList.toggle('is-lit', lit);
      btn.classList.toggle('is-diff5', d5);
      btn.setAttribute('aria-pressed', lit ? 'true' : 'false');
      applyBadgeBitmap(btn, lit);
      const list = (state.data && state.data[cat]) || [];
      const item = list.find((x) => x.id === id);
      if (item) btn.title = badgeTitle(cat, item, cat === 'heroes' ? heroLevel(id) : lit);
    });
    resortAllBadges();
  }

  function render(host, opts) {
    state.host = host;
    state.data = opts.data;
    state.lang = opts.lang === 'en' ? 'en' : 'zh';
    state.onNavigate = typeof opts.onNavigate === 'function' ? opts.onNavigate : state.onNavigate;
    hideAchPop();
    loadProgress(state.data);
    buildRelations(state.data);
    bindHostEvents(host);

    if (!state.built || state.lastRenderedLang !== state.lang || !host.firstElementChild) {
      disarmReset();
      renderWall();
    } else {
      resortAllBadges();
      updateProgressDom();
    }
  }

  /* ==========================================================================
     Screenshot Auto-Import Modal (pure client-side Canvas recognition)
     ========================================================================== */

  const IMP_SLOT_ORDER = ['upgrades', 'heroes', 'heroes5', 'antiques', 'souvenirs'];

  function createEmptyImpState() {
    return {
      difficulty: null,
      slots: {
        upgrades: null,
        heroes: null,
        heroes5: null,
        antiques: null,
        souvenirs: null,
      },
      scanning: new Set(),
      errors: {},
    };
  }

  function closeImportModal() {
    if (state.impModalEl) {
      state.impModalEl.classList.remove('is-open');
      state.impModalEl.hidden = true;
    }
  }

  function calcUpgradesSpent(upgObj) {
    if (!upgObj) return 0;
    let total = 0;
    UPGRADE_ROWS.forEach((row) => {
      const lvl = upgObj[row.id] || 0;
      for (let i = 0; i < lvl && i < row.nodes.length; i += 1) total += row.nodes[i].cost;
    });
    return total;
  }

  function renderImportModalBody() {
    if (!state.impModalEl) return;
    const t = tr();
    const st = state.impState || createEmptyImpState();
    const importer = window.MidwayScreenshotImport;
    const examples = (importer && importer.EXAMPLE_URLS) || {};

    state.impModalEl.querySelector('[data-imp-title]').textContent = t.impTitle;
    state.impModalEl.querySelector('[data-imp-sub]').textContent = t.impSub;
    state.impModalEl.querySelector('[data-imp-drop-title]').textContent = t.impDropTitle;
    state.impModalEl.querySelector('[data-imp-drop-hint]').textContent = t.impDropHint;
    state.impModalEl.querySelector('[data-imp-mode="merge"]').textContent = t.impMerge;
    state.impModalEl.querySelector('[data-imp-mode="replace"]').textContent = t.impReplace;
    state.impModalEl.querySelector('[data-imp-mode="merge"]').classList.toggle('is-active', state.impMode === 'merge');
    state.impModalEl.querySelector('[data-imp-mode="replace"]').classList.toggle('is-active', state.impMode === 'replace');
    state.impModalEl.querySelector('[data-imp-clear]').textContent = t.impClear;
    state.impModalEl.querySelector('[data-imp-apply]').textContent = t.impApply;

    const slotsEl = state.impModalEl.querySelector('[data-imp-slots]');
    slotsEl.innerHTML = IMP_SLOT_ORDER.map((key) => {
      const meta = t.impSlots[key];
      const val = st.slots[key];
      const isScan = st.scanning.has(key);
      const err = st.errors[key];
      let statusCls = '';
      let statusTxt = t.impWait;
      if (isScan) {
        statusCls = ' is-busy';
        statusTxt = t.impScanning;
      } else if (err) {
        statusCls = ' is-err';
        statusTxt = t.impErr;
      } else if (val) {
        statusCls = ' is-ok';
        if (key === 'upgrades') statusTxt = `✓ ${t.upgShortFmt(calcUpgradesSpent(val), MAX_UPGRADE_POINTS)}`;
        else if (key === 'heroes') statusTxt = `✓ ${val.length} / ${(state.data.heroes || []).length}`;
        else if (key === 'heroes5') statusTxt = `✓ ${val.length} / ${(state.data.heroes || []).length}`;
        else if (key === 'antiques') statusTxt = `✓ ${val.length} / ${(state.data.antiques || []).length}`;
        else if (key === 'souvenirs') statusTxt = `✓ ${val.length} / ${(state.data.souvenirs || []).length}`;
      }
      const exUrl = examples[key] || '';
      return `<div class="ach-imp-card${val ? ' is-done' : ''}${err ? ' is-err' : ''}" data-imp-card="${key}">
        <div class="ach-imp-card-top">
          <strong class="ach-imp-card-title">${esc(meta.title)}</strong>
          <span class="ach-imp-status${statusCls}">${esc(statusTxt)}</span>
        </div>
        <p class="ach-imp-card-hint">${esc(meta.hint)}</p>
        ${exUrl ? `<button type="button" class="ach-imp-ex" data-imp-preview="${esc(exUrl)}" title="${esc(t.impExampleTag)}"><img src="${esc(exUrl)}" alt="${esc(meta.title)}" loading="lazy" decoding="async"><span class="ach-imp-ex-tag">${esc(t.impExampleTag)}</span></button>` : ''}
        <div class="ach-imp-card-foot">
          <button type="button" class="ach-imp-pick-btn" data-imp-pick="${key}">${SVGS.upload}<span>${esc(t.impSlotBtn)}</span></button>
        </div>
      </div>`;
    }).join('');

    // Build summary line
    const chips = [];
    if (st.difficulty) {
      const di = diffInfo(st.difficulty);
      const dTxt = di ? t.diffLevelFmt(di.level, di.name) : String(st.difficulty);
      chips.push(`<span class="ach-imp-chip is-diff">${esc(t.impDiffDetected(dTxt))}</span>`);
    }
    if (st.slots.upgrades) chips.push(`<span class="ach-imp-chip">${esc(t.secUpgrades)}: ${esc(t.upgShortFmt(calcUpgradesSpent(st.slots.upgrades), MAX_UPGRADE_POINTS))}</span>`);
    if (st.slots.heroes) chips.push(`<span class="ach-imp-chip">${esc(t.secHeroes)}: ${st.slots.heroes.length}/${state.data.heroes.length}</span>`);
    if (st.slots.heroes5) chips.push(`<span class="ach-imp-chip is-diff">${esc(t.secHeroes5)}: ${st.slots.heroes5.length}/${state.data.heroes.length}</span>`);
    if (st.slots.antiques) chips.push(`<span class="ach-imp-chip">${esc(t.secAntiques)}: ${st.slots.antiques.length}/${state.data.antiques.length}</span>`);
    if (st.slots.souvenirs) chips.push(`<span class="ach-imp-chip">${esc(t.secSouvenirs)}: ${st.slots.souvenirs.length}/${state.data.souvenirs.length}</span>`);

    const sumEl = state.impModalEl.querySelector('[data-imp-summary]');
    // Files dropped without a target slot have no card of their own, so report their state here.
    let autoNote = '';
    if (st.scanning.has('auto')) autoNote = `<span class="ach-imp-status is-busy">${esc(t.impScanning)}</span>`;
    else if (st.errors.auto) autoNote = `<span class="ach-imp-status is-err">${esc(t.impErr)}</span>`;
    sumEl.innerHTML = (chips.join('') + autoNote) || `<span class="ach-imp-empty">${esc(t.impNoneYet)}</span>`;
    const hasAny = chips.length > 0;
    state.impModalEl.querySelector('[data-imp-apply]').disabled = !hasAny || st.scanning.size > 0;
    state.impModalEl.querySelector('[data-imp-clear]').disabled = !hasAny && Object.keys(st.errors).length === 0;
  }

  async function processImportFiles(fileList, hintSlot) {
    const importer = window.MidwayScreenshotImport;
    if (!importer || !state.data || !fileList || !fileList.length) return;
    if (!state.impState) state.impState = createEmptyImpState();
    const files = Array.from(fileList).filter((f) => f && f.type && f.type.startsWith('image/'));
    if (!files.length) return;

    const scanKey = hintSlot || 'auto';
    delete state.impState.errors[scanKey];
    for (const file of files) {
      state.impState.scanning.add(scanKey);
      renderImportModalBody();
      const objUrl = URL.createObjectURL(file);
      try {
        const img = await loadImage(objUrl);
        if (!img) throw new Error('decode_failed');
        const res = await importer.analyzeScreenshot(img, state.data, hintSlot || null);
        const slot = res.slot;
        if (res.difficulty && (!state.impState.difficulty || res.difficulty > state.impState.difficulty)) {
          state.impState.difficulty = res.difficulty;
        }
        if (res.error) {
          state.impState.errors[slot || scanKey] = res.error;
        } else {
          delete state.impState.errors[slot];
          if (slot === 'upgrades' && res.upgrades) state.impState.slots.upgrades = res.upgrades;
          else if (slot === 'heroes' && res.heroes) {
            const prev = state.impState.slots.heroes || [];
            state.impState.slots.heroes = Array.from(new Set([...prev, ...res.heroes]));
          } else if (slot === 'heroes5' && res.heroes5) {
            const prev = state.impState.slots.heroes5 || [];
            state.impState.slots.heroes5 = Array.from(new Set([...prev, ...res.heroes5]));
          } else if (slot === 'antiques' && res.antiques) {
            const prev = state.impState.slots.antiques || [];
            state.impState.slots.antiques = Array.from(new Set([...prev, ...res.antiques]));
          } else if (slot === 'souvenirs' && res.souvenirs) {
            const prev = state.impState.slots.souvenirs || [];
            state.impState.slots.souvenirs = Array.from(new Set([...prev, ...res.souvenirs]));
          }
        }
      } catch (_) {
        state.impState.errors[scanKey] = 'decode_failed';
      } finally {
        URL.revokeObjectURL(objUrl);
        state.impState.scanning.delete(scanKey);
        renderImportModalBody();
      }
    }
  }

  function applyImportedProgress() {
    const st = state.impState;
    if (!st) return;
    const isReplace = state.impMode === 'replace';

    if (st.difficulty) {
      state.difficulty = isReplace ? st.difficulty : Math.max(state.difficulty || 0, st.difficulty);
    }
    if (st.slots.upgrades) {
      UPGRADE_ROWS.forEach((row) => {
        const next = st.slots.upgrades[row.id] || 0;
        state.upgrades[row.id] = isReplace ? next : Math.max(state.upgrades[row.id] || 0, next);
      });
    }
    if (st.slots.heroes) {
      if (isReplace) state.lit.heroes.clear();
      st.slots.heroes.forEach((id) => state.lit.heroes.add(id));
    }
    if (st.slots.heroes5) {
      if (isReplace) state.lit.heroes5.clear();
      st.slots.heroes5.forEach((id) => {
        state.lit.heroes5.add(id);
        state.lit.heroes.add(id);
      });
    }
    if (st.slots.antiques) {
      if (isReplace) state.lit.antiques.clear();
      st.slots.antiques.forEach((id) => state.lit.antiques.add(id));
    }
    if (st.slots.souvenirs) {
      if (isReplace) state.lit.souvenirs.clear();
      st.slots.souvenirs.forEach((id) => state.lit.souvenirs.add(id));
    }

    saveProgress();
    syncWallBadgesDom();
    updateProgressDom();
    if (state.resetArmed) disarmReset();
    closeImportModal();
  }

  function ensureImportModal() {
    if (state.impModalEl) return state.impModalEl;
    const el = document.createElement('div');
    el.className = 'ach-modal ach-imp-modal';
    el.hidden = true;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.innerHTML = `
      <div class="ach-modal-backdrop" data-imp-close></div>
      <div class="ach-modal-dialog ach-imp-dialog">
        <div class="ach-modal-head">
          <div>
            <h3 class="ach-modal-title" data-imp-title></h3>
            <p class="ach-modal-hint" data-imp-sub></p>
          </div>
          <button type="button" class="ach-modal-close" data-imp-close aria-label="Close">${SVGS.close}</button>
        </div>
        <div class="ach-imp-body">
          <div class="ach-imp-drop" data-imp-drop tabindex="0">
            <span class="ach-imp-drop-ico">${SVGS.upload}</span>
            <strong data-imp-drop-title></strong>
            <span class="ach-imp-drop-hint" data-imp-drop-hint></span>
            <input type="file" accept="image/*" multiple hidden data-imp-file-input>
          </div>
          <div class="ach-imp-slots" data-imp-slots></div>
          <div class="ach-imp-preview" data-imp-lightbox hidden>
            <img data-imp-lightbox-img alt="">
          </div>
        </div>
        <div class="ach-modal-foot ach-imp-foot">
          <div class="ach-imp-summary" data-imp-summary></div>
          <div class="ach-imp-actions">
            <div class="ach-imp-mode-seg" role="group">
              <button type="button" class="ach-imp-mode-btn is-active" data-imp-mode="merge"></button>
              <button type="button" class="ach-imp-mode-btn" data-imp-mode="replace"></button>
            </div>
            <button type="button" class="ach-btn-secondary" data-imp-clear></button>
            <button type="button" class="ach-btn-primary" data-imp-apply disabled></button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(el);

    const fileInput = el.querySelector('[data-imp-file-input]');
    let activeHintSlot = null;
    fileInput.addEventListener('change', () => {
      const files = fileInput.files;
      const hint = activeHintSlot;
      activeHintSlot = null;
      if (files && files.length) processImportFiles(files, hint);
      fileInput.value = '';
    });

    const drop = el.querySelector('[data-imp-drop]');
    drop.addEventListener('click', () => { activeHintSlot = null; fileInput.click(); });
    drop.addEventListener('dragover', (ev) => { ev.preventDefault(); drop.classList.add('is-over'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('is-over'));
    drop.addEventListener('drop', (ev) => {
      ev.preventDefault();
      drop.classList.remove('is-over');
      if (ev.dataTransfer && ev.dataTransfer.files) processImportFiles(ev.dataTransfer.files, null);
    });

    el.addEventListener('click', (ev) => {
      if (ev.target.closest('[data-imp-close]')) {
        closeImportModal();
        return;
      }
      const lb = el.querySelector('[data-imp-lightbox]');
      if (ev.target.closest('[data-imp-lightbox]')) {
        lb.hidden = true;
        return;
      }
      const prevBtn = ev.target.closest('[data-imp-preview]');
      if (prevBtn) {
        lb.querySelector('[data-imp-lightbox-img]').src = prevBtn.dataset.impPreview;
        lb.hidden = false;
        return;
      }
      const pickBtn = ev.target.closest('[data-imp-pick]');
      if (pickBtn) {
        activeHintSlot = pickBtn.dataset.impPick;
        fileInput.click();
        return;
      }
      const modeBtn = ev.target.closest('[data-imp-mode]');
      if (modeBtn) {
        state.impMode = modeBtn.dataset.impMode;
        renderImportModalBody();
        return;
      }
      if (ev.target.closest('[data-imp-clear]')) {
        state.impState = createEmptyImpState();
        renderImportModalBody();
        return;
      }
      if (ev.target.closest('[data-imp-apply]')) {
        applyImportedProgress();
      }
    });

    document.addEventListener('paste', (ev) => {
      if (!state.impModalEl || state.impModalEl.hidden) return;
      const items = ev.clipboardData && ev.clipboardData.items;
      if (!items) return;
      const imgs = [];
      for (const it of items) {
        if (it.type && it.type.startsWith('image/')) {
          const f = it.getAsFile();
          if (f) imgs.push(f);
        }
      }
      if (imgs.length) {
        ev.preventDefault();
        processImportFiles(imgs, null);
      }
    });

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && state.impModalEl && !state.impModalEl.hidden) {
        const lb = state.impModalEl.querySelector('[data-imp-lightbox]');
        if (lb && !lb.hidden) lb.hidden = true;
        else closeImportModal();
      }
    });

    state.impModalEl = el;
    return el;
  }

  function openImportModal() {
    hideAchPop();
    state.impState = createEmptyImpState();
    const modal = ensureImportModal();
    renderImportModalBody();
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('is-open'));
  }


  const SYNC_TOOL_URLS = {
    zh: 'https://github.com/highestop/dota2-midway-of-madness/blob/main/tools/sync-midway-unlocks/README-CN.md',
    en: 'https://github.com/highestop/dota2-midway-of-madness/blob/main/tools/sync-midway-unlocks/README.md',
  };

  function parseProgressJson(input, data) {
    const d = data || state.data || { heroes: [], souvenirs: [], antiques: [] };
    let parsed = input;
    if (typeof input === 'string') {
      const trimmed = input.trim();
      if (!trimmed) return { ok: false, error: '' };
      try {
        parsed = JSON.parse(trimmed);
      } catch (_) {
        return { ok: false, error: 'syntax' };
      }
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: 'syntax' };
    }
    if (parsed.schema !== undefined && parsed.schema !== STORAGE_KEY) {
      return { ok: false, error: 'schema' };
    }

    const valid = {
      heroes: new Set((d.heroes || []).map((x) => x.id)),
      souvenirs: new Set((d.souvenirs || []).map((x) => x.id)),
      antiques: new Set((d.antiques || []).map((x) => x.id)),
    };

    const res = {
      hasDifficulty: false,
      difficulty: 0,
      upgrades: null,
      heroes: null,
      heroes5: null,
      antiques: null,
      souvenirs: null,
    };

    if (Number.isInteger(parsed.difficulty) && parsed.difficulty >= 0 && parsed.difficulty <= 99) {
      res.hasDifficulty = true;
      res.difficulty = parsed.difficulty;
    }

    if (parsed.upgrades && typeof parsed.upgrades === 'object' && !Array.isArray(parsed.upgrades)) {
      const upg = {};
      let anyRow = false;
      UPGRADE_ROWS.forEach((row) => {
        const v = parsed.upgrades[row.id];
        if (Number.isInteger(v) && v >= 0 && v <= row.nodes.length) {
          upg[row.id] = v;
          anyRow = true;
        }
      });
      if (anyRow) res.upgrades = upg;
    }

    if (Array.isArray(parsed.heroes)) {
      res.heroes = Array.from(new Set(parsed.heroes.filter((id) => valid.heroes.has(id))));
    }
    if (Array.isArray(parsed.heroes5)) {
      res.heroes5 = Array.from(new Set(parsed.heroes5.filter((id) => valid.heroes.has(id))));
    }
    if (Array.isArray(parsed.antiques)) {
      res.antiques = Array.from(new Set(parsed.antiques.filter((id) => valid.antiques.has(id))));
    }
    if (Array.isArray(parsed.souvenirs)) {
      res.souvenirs = Array.from(new Set(parsed.souvenirs.filter((id) => valid.souvenirs.has(id))));
    }

    const hasAny = res.hasDifficulty || res.upgrades || res.heroes || res.heroes5 || res.antiques || res.souvenirs;
    if (!hasAny) {
      return { ok: false, error: 'empty' };
    }
    return { ok: true, data: res };
  }

  function applyParsedProgressJson(parsedData, mode) {
    const isReplace = mode === 'replace';

    if (parsedData.hasDifficulty) {
      state.difficulty = isReplace
        ? parsedData.difficulty
        : Math.max(state.difficulty || 0, parsedData.difficulty);
    }
    if (parsedData.upgrades) {
      UPGRADE_ROWS.forEach((row) => {
        if (Object.prototype.hasOwnProperty.call(parsedData.upgrades, row.id)) {
          const next = parsedData.upgrades[row.id];
          state.upgrades[row.id] = isReplace ? next : Math.max(state.upgrades[row.id] || 0, next);
        } else if (isReplace) {
          state.upgrades[row.id] = 0;
        }
      });
    }
    if (parsedData.heroes) {
      if (isReplace) state.lit.heroes.clear();
      parsedData.heroes.forEach((id) => state.lit.heroes.add(id));
    }
    if (parsedData.heroes5) {
      if (isReplace) state.lit.heroes5.clear();
      parsedData.heroes5.forEach((id) => {
        state.lit.heroes5.add(id);
        state.lit.heroes.add(id);
      });
    }
    if (parsedData.antiques) {
      if (isReplace) state.lit.antiques.clear();
      parsedData.antiques.forEach((id) => state.lit.antiques.add(id));
    }
    if (parsedData.souvenirs) {
      if (isReplace) state.lit.souvenirs.clear();
      parsedData.souvenirs.forEach((id) => state.lit.souvenirs.add(id));
    }

    saveProgress();
    if (state.built && state.host) {
      syncWallBadgesDom();
      updateProgressDom();
    }
    if (state.resetArmed) disarmReset();
  }

  function importProgressJson(input, mode = 'replace', data) {
    const d = data || state.data;
    if (!state.loadedFromStorage && d) loadProgress(d);
    const parsed = parseProgressJson(input, d);
    if (!parsed.ok) return parsed;
    applyParsedProgressJson(parsed.data, mode === 'merge' ? 'merge' : 'replace');
    return { ok: true, counts: getCounts() };
  }

  function closeJsonImportModal() {
    if (state.jsonModalEl) {
      state.jsonModalEl.classList.remove('is-open');
      state.jsonModalEl.hidden = true;
    }
  }

  function renderJsonImportModalBody() {
    const el = state.jsonModalEl;
    if (!el) return;
    const t = tr();

    el.querySelector('[data-json-title]').textContent = t.jsonTitle;
    el.querySelector('[data-json-sub]').textContent = t.jsonSub;
    el.querySelector('[data-json-drop-title]').textContent = t.jsonDropTitle;
    el.querySelector('[data-json-drop-hint]').textContent = t.jsonDropHint;
    el.querySelector('[data-json-input]').placeholder = t.jsonPlaceholder;
    el.querySelector('[data-json-tip-prefix]').textContent = t.jsonTipPrefix;
    const tipLink = el.querySelector('[data-json-tip-link]');
    tipLink.textContent = t.jsonTipLink;
    tipLink.href = SYNC_TOOL_URLS[state.lang] || SYNC_TOOL_URLS.en;
    el.querySelector('[data-json-mode="merge"]').textContent = t.impMerge;
    el.querySelector('[data-json-mode="replace"]').textContent = t.jsonReplace;
    el.querySelector('[data-json-mode="merge"]').classList.toggle('is-active', state.jsonMode === 'merge');
    el.querySelector('[data-json-mode="replace"]').classList.toggle('is-active', state.jsonMode === 'replace');
    el.querySelector('[data-json-clear]').textContent = t.jsonClear;
    el.querySelector('[data-json-apply]').textContent = t.jsonApply;

    const errEl = el.querySelector('[data-json-error]');
    if (state.jsonError) {
      const msgMap = {
        syntax: t.jsonErrSyntax,
        schema: t.jsonErrSchema,
        empty: t.jsonErrEmpty,
      };
      errEl.textContent = msgMap[state.jsonError] || t.jsonErrSyntax;
      errEl.hidden = false;
    } else {
      errEl.textContent = '';
      errEl.hidden = true;
    }

    const chips = [];
    const p = state.jsonParsed;
    if (p) {
      if (p.hasDifficulty) {
        const di = diffInfo(p.difficulty);
        const dTxt = di ? t.diffLevelFmt(di.level, di.name) : t.diffUnclear;
        chips.push(`<span class="ach-imp-chip is-diff">${esc(t.jsonDiffLabel(dTxt))}</span>`);
      }
      if (p.upgrades) {
        chips.push(`<span class="ach-imp-chip">${esc(t.secUpgrades)}: ${esc(t.upgShortFmt(calcUpgradesSpent(p.upgrades), MAX_UPGRADE_POINTS))}</span>`);
      }
      if (p.heroes) chips.push(`<span class="ach-imp-chip">${esc(t.secHeroes)}: ${p.heroes.length}/${(state.data.heroes || []).length}</span>`);
      if (p.heroes5) chips.push(`<span class="ach-imp-chip is-diff">${esc(t.secHeroes5)}: ${p.heroes5.length}/${(state.data.heroes || []).length}</span>`);
      if (p.antiques) chips.push(`<span class="ach-imp-chip">${esc(t.secAntiques)}: ${p.antiques.length}/${(state.data.antiques || []).length}</span>`);
      if (p.souvenirs) chips.push(`<span class="ach-imp-chip">${esc(t.secSouvenirs)}: ${p.souvenirs.length}/${(state.data.souvenirs || []).length}</span>`);
    }

    const sumEl = el.querySelector('[data-json-summary]');
    sumEl.innerHTML = chips.length ? chips.join('') : `<span class="ach-imp-empty">${esc(t.jsonNoneYet)}</span>`;

    const hasRaw = Boolean(el.querySelector('[data-json-input]').value.trim());
    el.querySelector('[data-json-apply]').disabled = !p;
    el.querySelector('[data-json-clear]').disabled = !hasRaw && !p && !state.jsonError;
  }

  function updateJsonImportText(text) {
    if (!state.jsonModalEl) return;
    const ta = state.jsonModalEl.querySelector('[data-json-input]');
    if (ta.value !== text) ta.value = text;
    if (!text.trim()) {
      state.jsonParsed = null;
      state.jsonError = '';
    } else {
      const res = parseProgressJson(text, state.data);
      if (res.ok) {
        state.jsonParsed = res.data;
        state.jsonError = '';
      } else {
        state.jsonParsed = null;
        state.jsonError = res.error || 'syntax';
      }
    }
    renderJsonImportModalBody();
  }

  function readJsonFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateJsonImportText(typeof reader.result === 'string' ? reader.result : '');
    };
    reader.onerror = () => {
      state.jsonParsed = null;
      state.jsonError = 'syntax';
      renderJsonImportModalBody();
    };
    reader.readAsText(file);
  }

  function ensureJsonImportModal() {
    if (state.jsonModalEl) return state.jsonModalEl;
    const el = document.createElement('div');
    el.className = 'ach-modal ach-json-modal';
    el.hidden = true;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.innerHTML = `
      <div class="ach-modal-backdrop" data-json-close></div>
      <div class="ach-modal-dialog ach-json-dialog">
        <div class="ach-modal-head">
          <div>
            <h3 class="ach-modal-title" data-json-title></h3>
            <p class="ach-modal-hint" data-json-sub></p>
          </div>
          <button type="button" class="ach-modal-close" data-json-close aria-label="Close">${SVGS.close}</button>
        </div>
        <div class="ach-imp-body ach-json-body">
          <div class="ach-imp-drop ach-json-drop" data-json-drop tabindex="0">
            <span class="ach-imp-drop-ico">${SVGS.json}</span>
            <strong data-json-drop-title></strong>
            <span class="ach-imp-drop-hint" data-json-drop-hint></span>
            <input type="file" accept=".json,application/json" hidden data-json-file-input>
          </div>
          <textarea class="ach-json-input" data-json-input rows="6" spellcheck="false"></textarea>
          <p class="ach-json-error" data-json-error hidden></p>
          <p class="ach-json-tip"><span data-json-tip-prefix></span><a href="${SYNC_TOOL_URLS.en}" target="_blank" rel="noopener noreferrer" data-json-tip-link></a></p>
        </div>
        <div class="ach-modal-foot ach-imp-foot">
          <div class="ach-imp-summary" data-json-summary></div>
          <div class="ach-imp-actions">
            <div class="ach-imp-mode-seg" role="group">
              <button type="button" class="ach-imp-mode-btn is-active" data-json-mode="merge"></button>
              <button type="button" class="ach-imp-mode-btn" data-json-mode="replace"></button>
            </div>
            <button type="button" class="ach-btn-secondary" data-json-clear></button>
            <button type="button" class="ach-btn-primary" data-json-apply disabled></button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(el);

    const fileInput = el.querySelector('[data-json-file-input]');
    const drop = el.querySelector('[data-json-drop]');
    const ta = el.querySelector('[data-json-input]');

    fileInput.addEventListener('change', () => {
      if (fileInput.files && fileInput.files[0]) readJsonFile(fileInput.files[0]);
      fileInput.value = '';
    });

    drop.addEventListener('click', () => fileInput.click());
    drop.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        fileInput.click();
      }
    });
    drop.addEventListener('dragover', (ev) => { ev.preventDefault(); drop.classList.add('is-over'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('is-over'));
    drop.addEventListener('drop', (ev) => {
      ev.preventDefault();
      drop.classList.remove('is-over');
      if (ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0]) {
        readJsonFile(ev.dataTransfer.files[0]);
      }
    });

    ta.addEventListener('input', () => updateJsonImportText(ta.value));

    el.addEventListener('click', (ev) => {
      if (ev.target.closest('[data-json-close]')) {
        closeJsonImportModal();
        return;
      }
      const modeBtn = ev.target.closest('[data-json-mode]');
      if (modeBtn) {
        state.jsonMode = modeBtn.dataset.jsonMode;
        renderJsonImportModalBody();
        return;
      }
      if (ev.target.closest('[data-json-clear]')) {
        updateJsonImportText('');
        return;
      }
      if (ev.target.closest('[data-json-apply]')) {
        if (!state.jsonParsed) return;
        applyParsedProgressJson(state.jsonParsed, state.jsonMode);
        closeJsonImportModal();
      }
    });

    document.addEventListener('paste', (ev) => {
      if (!state.jsonModalEl || state.jsonModalEl.hidden) return;
      if (document.activeElement === ta) return;
      const txt = ev.clipboardData && ev.clipboardData.getData('text/plain');
      if (txt && txt.trim()) {
        ev.preventDefault();
        updateJsonImportText(txt);
      }
    });

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && state.jsonModalEl && !state.jsonModalEl.hidden) {
        closeJsonImportModal();
      }
    });

    state.jsonModalEl = el;
    return el;
  }

  function openJsonImportModal() {
    hideAchPop();
    const modal = ensureJsonImportModal();
    state.jsonParsed = null;
    state.jsonError = '';
    const ta = modal.querySelector('[data-json-input]');
    if (ta) ta.value = '';
    renderJsonImportModalBody();
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('is-open'));
  }

  function isLit(cat, id, data) {
    const d = data || state.data;
    if (!state.loadedFromStorage && d) loadProgress(d);
    if (!cat || !id || !state.lit[cat]) return false;
    return state.lit[cat].has(id);
  }

  function toggleLit(cat, id, data) {
    const d = data || state.data;
    if (!state.loadedFromStorage && d) loadProgress(d);
    if (!cat || !id || !state.lit[cat]) return false;
    const next = !state.lit[cat].has(id);
    if (next) state.lit[cat].add(id);
    else state.lit[cat].delete(id);
    saveProgress();
    if (state.built && state.host) {
      syncWallBadgesDom();
      updateProgressDom();
    }
    return next;
  }

  window.MidwayAchievements = {
    render,
    getCounts,
    hidePop: hideAchPop,
    importProgressJson,
    isLit,
    toggleLit,
  };
})();
