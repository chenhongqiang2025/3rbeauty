/* ==========================================================================
   3RBeauty · i18n
   Single-source bilingual dictionary. Add a new locale by copying the EN
   block and translating values. Keys never change.
   ========================================================================== */
(function (global) {
  'use strict';

  const DICT = {
    en: {
      description: 'A house of health, beauty, philosophy & brand — Reduce · Release · Restore.',
      'utility.tagline': 'A house of health, beauty, philosophy & brand.',
      'utility.newsroom': 'Newsroom',
      'utility.careers': 'Careers',
      'utility.investors': 'Investors',

      'brand.sub': 'Reduce · Release · Restore',

      'nav.philosophy': 'Philosophy',
      'nav.system': 'The 3R System',
      'nav.columns': 'Columns',
      'nav.journal': 'Journal',
      'nav.founders': 'Founders',
      'nav.membership': 'Membership',

      'cta.signin': 'Sign in',
      'cta.join': 'Join 3R',

      'hero.eyebrow': 'A new house of wellness beauty',
      'hero.title1': 'Reduce',
      'hero.title2': 'Release',
      'hero.title3': 'Restore',
      'hero.sub': 'An international body-recovery system built on three principles — an anti-inflammatory life, the release of physical tension, and the restoration of energy rhythm.',
      'hero.cta1': 'Discover the 3R System',
      'hero.cta2': 'Read the Journal',
      'hero.scroll': 'Scroll',

      'philosophy.eyebrow': 'Philosophy',
      'philosophy.title': 'Beauty is the visible result of an inwardly restored body.',
      'philosophy.p1': '3RBeauty is not a cosmetics brand. It is a long-form experiment in human recovery — documenting how the body changes when inflammation drops, tension is released, and energy returns.',
      'philosophy.p2': 'We believe true beauty is downstream of biology. So we study the foundations: food, fascia, sleep, breath, and rhythm. Every product, ritual and piece of writing we publish exists to serve those foundations.',
      'philosophy.quote': '"We are not selling beauty. We are documenting recovery — and beauty is the proof."',
      'philosophy.v1t': 'Health',
      'philosophy.v1d': 'Biology over cosmetics. Recovery over performance.',
      'philosophy.v2t': 'Beauty',
      'philosophy.v2d': 'The visible result of an inwardly restored body.',
      'philosophy.v3t': 'Philosophy',
      'philosophy.v3d': 'A discipline of rhythm, restraint and return.',
      'philosophy.v4t': 'Brand',
      'philosophy.v4d': 'A house built to outlast trends — for decades, not seasons.',

      'system.eyebrow': 'The 3R System',
      'system.title': 'Three principles. One recovery.',
      'system.lead': 'A framework that organizes nutrition, bodywork and sleep into one continuous practice of return.',
      'system.r1t': 'Reduce Inflammation',
      'system.r1zh': 'Lowering the inflammatory load',
      'system.r1d': "An anti-inflammatory life: food, micronutrients, gut health and metabolic rhythm. We lower the body's background noise so signal can return.",
      'system.r1l1': 'Anti-inflammatory nutrition',
      'system.r1l2': 'Gut & metabolic protocols',
      'system.r1l3': 'Targeted micronutrition',
      'system.r2t': 'Release Tension',
      'system.r2zh': 'Releasing the body’s tension',
      'system.r2d': 'Fascia, breath, posture and movement — a daily release system to unlock the structural and emotional tension the body silently carries.',
      'system.r2l1': 'Fascia & soft-tissue release',
      'system.r2l2': 'Breath & nervous-system work',
      'system.r2l3': 'Posture & movement rituals',
      'system.r3t': 'Restore Energy',
      'system.r3zh': 'Restoring the body’s rhythm',
      'system.r3d': 'Sleep architecture, circadian alignment and recovery rhythm — the deep work of putting energy back into the body so beauty can emerge.',
      'system.r3l1': 'Sleep architecture',
      'system.r3l2': 'Circadian alignment',
      'system.r3l3': 'Recovery & rhythm tracking',
      'system.ratio.title': 'Our first 30-day content rhythm',
      'system.ratio.food': 'Nutrition',
      'system.ratio.release': 'Release',
      'system.ratio.sleep': 'Sleep',

      'columns.eyebrow': 'Columns',
      'columns.title': 'Three columns. One ongoing study.',
      'columns.tag1': 'Reduce · Anti-inflammation',
      'columns.tag2': 'Release · Tension release',
      'columns.tag3': 'Restore · Recovery',
      'columns.t1': 'The Anti-Inflammatory Life',
      'columns.d1': 'Food protocols, gut work, and the daily practices that quiet the body.',
      'columns.t2': 'The Release System',
      'columns.d2': 'Fascia, breath, posture — the architecture of physical and emotional release.',
      'columns.t3': 'The Energy Return',
      'columns.d3': 'Sleep, circadian rhythm, and the slow craft of restoring your energy baseline.',
      'columns.read': 'Read the column →',

      'journal.eyebrow': 'Journal',
      'journal.title': 'The recovery, in writing.',
      'journal.all': 'View all entries →',
      'journal.cat1': 'Field Notes',
      'journal.cat2': 'Protocol',
      'journal.cat3': 'Release',
      'journal.cat4': 'Sleep',
      'journal.f1t': 'Why we chose recovery over performance.',
      'journal.f1d': "A founder's note on the decision to build 3RBeauty around recovery — not optimization, not productivity, not biohacking. Recovery is the harder, longer, more honest path.",
      'journal.f1a': 'By Richard Chen',
      'journal.j2t': 'A 14-day anti-inflammatory reset.',
      'journal.j2d': 'A complete protocol for the first two weeks of the 3R life.',
      'journal.j3t': 'Where the body hides its tension.',
      'journal.j3d': 'A mapping of the seven regions where modern life accumulates strain.',
      'journal.j4t': 'Designing the sleep that designs you.',
      'journal.j4d': 'How architecture, light and rhythm rebuild the night.',

      'founders.eyebrow': 'Founders',
      'founders.title': 'A house founded by two.',
      'founders.r1role': 'Co-Founder · Health & Brand Architecture',
      'founders.r1bio': 'Richard leads the philosophical and structural side of 3RBeauty — the system, the brand, and the long-form documentation of recovery.',
      'founders.t1role': 'Co-Founder · Beauty & Practice',
      'founders.t1bio': 'Tina leads the beauty and practice side of 3RBeauty — translating the system into rituals, products and the lived experience of recovery.',

      'member.eyebrow': 'Membership',
      'member.title': 'Join the 3R house.',
      'member.lead': 'A small, considered membership. Receive the journal, early access to protocols, and the long arc of the recovery — in your inbox, in your language.',
      'member.b1': 'Bilingual journal · 中英双语期刊',
      'member.b2': 'Early access to 3R protocols',
      'member.b3': "Founders' field notes",
      'member.b4': 'Invitations to private sessions',
      'member.hint': 'Membership is free during 2026 — the founding year.',

      'footer.tagline': 'A house of health, beauty, philosophy & brand — founded in 2026 by Richard Chen & Tina Liu.',
      'footer.c1t': 'The House',
      'footer.c1a': 'Philosophy',
      'footer.c1b': 'The 3R System',
      'footer.c1c': 'Founders',
      'footer.c1d': 'Ethos',
      'footer.c2t': 'Columns',
      'footer.c2a': 'Reduce',
      'footer.c2b': 'Release',
      'footer.c2c': 'Restore',
      'footer.c2d': 'Journal',
      'footer.c3t': 'House',
      'footer.c3a': 'Careers',
      'footer.c3b': 'Press',
      'footer.c3c': 'Contact',
      'footer.c3d': 'Partners',
      'footer.c4t': 'Legal',
      'footer.c4a': 'Privacy',
      'footer.c4b': 'Terms',
      'footer.c4c': 'Cookies',
      'footer.c4d': 'Trademarks',
      'footer.rights': 'All rights reserved.',

      'auth.tab.login': 'Sign in',
      'auth.tab.register': 'Join 3R',
      'auth.login.title': 'Welcome back.',
      'auth.login.sub': 'Continue your recovery.',
      'auth.login.submit': 'Sign in',
      'auth.register.title': 'Join the house.',
      'auth.register.sub': 'Create your 3R account — free during the founding year.',
      'auth.register.submit': 'Create account',
      'auth.field.name': 'Full name',
      'auth.field.email': 'Email',
      'auth.field.password': 'Password',
      'auth.remember': 'Remember me',
      'auth.forgot': 'Forgot password?',
      'auth.terms': 'I agree to the Privacy & Terms of 3RBeauty.',
      'auth.account.title': 'Your 3R account',
      'auth.account.member': 'Member since',
      'auth.account.tier': 'Tier',
      'auth.account.tierVal': 'Founding 2026',
      'auth.logout': 'Sign out',

      'msg.login.ok': 'Welcome back. Redirecting…',
      'msg.login.fail': 'Email or password is incorrect.',
      'msg.login.missing': 'Please complete all fields.',
      'msg.register.ok': 'Welcome to 3RBeauty.',
      'msg.register.exists': 'An account with this email already exists.',
      'msg.register.missing': 'Please complete all fields.',
      'msg.register.terms': 'Please accept the Privacy & Terms.',
      'msg.password.short': 'Password must be at least 6 characters.',
    },

    zh: {
      description: '3RBeauty — 抗炎 · 松解 · 恢复。一个关于身体恢复的国际级健康美学品牌。',
      'utility.tagline': '健康 · 美 · 理念 · 品牌 — 一座国际级美学之家。',
      'utility.newsroom': '新闻中心',
      'utility.careers': '招贤纳士',
      'utility.investors': '投资者关系',

      'brand.sub': '抗炎 · 松解 · 恢复',

      'nav.philosophy': '理念',
      'nav.system': '3R 体系',
      'nav.columns': '栏目',
      'nav.journal': '期刊',
      'nav.founders': '创始人',
      'nav.membership': '会员',

      'cta.signin': '登录',
      'cta.join': '加入 3R',

      'hero.eyebrow': '一座关于健康与美的新美学之家',
      'hero.title1': '抗炎',
      'hero.title2': '松解',
      'hero.title3': '恢复',
      'hero.sub': '一个国际级的身体恢复系统 — 由三条原则构成：以抗炎的生活降低身体负担、以松解释放积累的张力、以节律恢复身体的能量。',
      'hero.cta1': '了解 3R 体系',
      'hero.cta2': '阅读期刊',
      'hero.scroll': '向下',

      'philosophy.eyebrow': '理念',
      'philosophy.title': '美，是身体内在恢复之后可见的结果。',
      'philosophy.p1': '3RBeauty 不是一个化妆品品牌。它是一场关于人体恢复的长期实验 — 记录当炎症下降、张力松解、能量回归之后，身体如何重新生长。',
      'philosophy.p2': '我们相信，真正的美，源自生物学。因此我们专注于根基：食物、筋膜、睡眠、呼吸与节律。我们发布的每一款产品、每一份仪式、每一篇书写，都是为这些根基服务。',
      'philosophy.quote': '"我们不是在售卖美。我们在记录恢复 — 而美，是它显现出来的证据。"',
      'philosophy.v1t': '健康',
      'philosophy.v1d': '以生物学取代化妆品。以恢复取代表现。',
      'philosophy.v2t': '美',
      'philosophy.v2d': '身体内在恢复之后，可见的结果。',
      'philosophy.v3t': '理念',
      'philosophy.v3d': '一种关于节律、节制与回归的修养。',
      'philosophy.v4t': '品牌',
      'philosophy.v4d': '为穿越十年而生 — 而非每一季的潮流。',

      'system.eyebrow': '3R 身体恢复系统',
      'system.title': '三条原则，一场恢复。',
      'system.lead': '一个将营养、身体工作与睡眠组织成同一种回归实践的框架。',
      'system.r1t': '抗炎 · Reduce Inflammation',
      'system.r1zh': '降低身体的炎症负担',
      'system.r1d': '抗炎的生活：食物、微量元素、肠道健康与代谢节律。我们降低身体的背景噪音，让信号得以回归。',
      'system.r1l1': '抗炎饮食',
      'system.r1l2': '肠道与代谢方案',
      'system.r1l3': '针对性微量营养',
      'system.r2t': '松解 · Release Tension',
      'system.r2zh': '释放身体的张力',
      'system.r2d': '筋膜、呼吸、姿态与运动 — 一套每日的松解体系，释放身体中默默承载的结构与情绪张力。',
      'system.r2l1': '筋膜与软组织松解',
      'system.r2l2': '呼吸与神经系统调节',
      'system.r2l3': '体态与动作仪式',
      'system.r3t': '恢复 · Restore Energy',
      'system.r3zh': '恢复身体的能量节律',
      'system.r3d': '睡眠结构、昼夜节律与恢复节奏 — 这是将能量重新送回身体的深层工作，让美得以从内向外生长。',
      'system.r3l1': '睡眠结构',
      'system.r3l2': '昼夜节律对齐',
      'system.r3l3': '恢复与节律追踪',
      'system.ratio.title': '前 30 天内容节奏',
      'system.ratio.food': '饮食',
      'system.ratio.release': '松解',
      'system.ratio.sleep': '睡眠',

      'columns.eyebrow': '栏目',
      'columns.title': '三个栏目 · 一场持续的研究。',
      'columns.tag1': '抗炎 · Reduce',
      'columns.tag2': '松解 · Release',
      'columns.tag3': '恢复 · Restore',
      'columns.t1': '抗炎的生活',
      'columns.d1': '食物方案、肠道修复，以及那些让身体安静下来的日常实践。',
      'columns.t2': '松解体系',
      'columns.d2': '筋膜、呼吸、姿态 — 身体与情绪松解的建筑结构。',
      'columns.t3': '能量的回归',
      'columns.d3': '睡眠、昼夜节律，以及那门慢慢地把能量送回身体的手艺。',
      'columns.read': '进入栏目 →',

      'journal.eyebrow': '期刊',
      'journal.title': '让恢复，被书写。',
      'journal.all': '查看全部 →',
      'journal.cat1': '田野笔记',
      'journal.cat2': '方案',
      'journal.cat3': '松解',
      'journal.cat4': '睡眠',
      'journal.f1t': '为什么我们选择恢复，而不是表现。',
      'journal.f1d': '一封创始人的笔记 — 关于我们为什么把 3RBeauty 建立在「恢复」之上：不是优化，不是效率，不是 biohacking。恢复，是更难、更长、也更诚实的那条路。',
      'journal.f1a': '撰文 · 陳宏强 Richard Chen',
      'journal.j2t': '14 天抗炎重置。',
      'journal.j2d': '3R 生活的前两周，一份完整的方案。',
      'journal.j3t': '身体把张力藏在哪里。',
      'journal.j3d': '一份地图：现代生活在七个区域中悄然累积的紧张。',
      'journal.j4t': '设计那场重新设计你的睡眠。',
      'journal.j4d': '架构、光与节律，如何重新搭建你的夜。',

      'founders.eyebrow': '创始人',
      'founders.title': '由两位共同创立。',
      'founders.r1role': '联合创始人 · 健康与品牌架构',
      'founders.r1bio': '宏强主理 3RBeauty 的理念与结构 — 系统、品牌，以及关于恢复的长期书写。',
      'founders.t1role': '联合创始人 · 美与实践',
      'founders.t1bio': '婷主理 3RBeauty 的美与实践 — 将系统翻译成仪式、产品，以及恢复在日常中真实的样子。',

      'member.eyebrow': '会员',
      'member.title': '加入 3R 之家。',
      'member.lead': '一个小而克制的会员社群。收到期刊、提前进入 3R 方案、并跟随这场恢复的长弧线 — 用你的母语，进入你的信箱。',
      'member.b1': '中英双语期刊',
      'member.b2': '提前获得 3R 方案',
      'member.b3': '创始人田野笔记',
      'member.b4': '私享活动邀请',
      'member.hint': '2026 创立年，会员免费。',

      'footer.tagline': '健康 · 美 · 理念 · 品牌 — 由陳宏强 Richard Chen 与刘婷 Tina Liu 于 2026 年共同创立。',
      'footer.c1t': '本馆',
      'footer.c1a': '理念',
      'footer.c1b': '3R 体系',
      'footer.c1c': '创始人',
      'footer.c1d': '价值观',
      'footer.c2t': '栏目',
      'footer.c2a': '抗炎',
      'footer.c2b': '松解',
      'footer.c2c': '恢复',
      'footer.c2d': '期刊',
      'footer.c3t': '公司',
      'footer.c3a': '招贤纳士',
      'footer.c3b': '媒体',
      'footer.c3c': '联系我们',
      'footer.c3d': '合作伙伴',
      'footer.c4t': '法律',
      'footer.c4a': '隐私',
      'footer.c4b': '条款',
      'footer.c4c': 'Cookies',
      'footer.c4d': '商标',
      'footer.rights': '版权所有。',

      'auth.tab.login': '登录',
      'auth.tab.register': '加入 3R',
      'auth.login.title': '欢迎回来。',
      'auth.login.sub': '继续你的恢复。',
      'auth.login.submit': '登录',
      'auth.register.title': '加入本馆。',
      'auth.register.sub': '创建你的 3R 账户 — 2026 创立年免费。',
      'auth.register.submit': '创建账户',
      'auth.field.name': '姓名',
      'auth.field.email': '邮箱',
      'auth.field.password': '密码',
      'auth.remember': '记住我',
      'auth.forgot': '忘记密码？',
      'auth.terms': '我已阅读并同意 3RBeauty 的隐私条款。',
      'auth.account.title': '你的 3R 账户',
      'auth.account.member': '注册于',
      'auth.account.tier': '会员等级',
      'auth.account.tierVal': '2026 创立会员',
      'auth.logout': '退出登录',

      'msg.login.ok': '欢迎回来，正在跳转…',
      'msg.login.fail': '邮箱或密码不正确。',
      'msg.login.missing': '请填写完整信息。',
      'msg.register.ok': '欢迎加入 3RBeauty。',
      'msg.register.exists': '该邮箱已经注册。',
      'msg.register.missing': '请填写完整信息。',
      'msg.register.terms': '请阅读并同意隐私条款。',
      'msg.password.short': '密码至少 6 位。',
    },
  };

  const STORAGE_KEY = '3rb_lang';
  const DEFAULT_LANG = 'zh';

  function detectLang() {
    const stored = (function () {
      try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
    })();
    if (stored && DICT[stored]) return stored;
    const nav = (navigator.language || navigator.userLanguage || '').toLowerCase();
    if (nav.startsWith('zh')) return 'zh';
    if (nav.startsWith('en')) return 'en';
    return DEFAULT_LANG;
  }

  function t(key, lang) {
    const L = lang || global.I18N.current;
    return (DICT[L] && DICT[L][key]) || (DICT[DEFAULT_LANG] && DICT[DEFAULT_LANG][key]) || key;
  }

  function apply(lang) {
    lang = DICT[lang] ? lang : DEFAULT_LANG;
    global.I18N.current = lang;

    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    document.documentElement.setAttribute('data-lang', lang);

    // Text nodes
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      const v = t(k, lang);
      el.textContent = v;
    });

    // Attribute targets (e.g. <meta data-i18n-attr="description" data-i18n="...">)
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      const attr = el.getAttribute('data-i18n-attr');
      const k = el.getAttribute('data-i18n') || el.getAttribute('content');
      const value = DICT[lang][k] || el.getAttribute(attr);
      el.setAttribute(attr, value);
    });

    // Lang switch UI
    const cur = document.getElementById('langCurrent');
    const oth = document.getElementById('langOther');
    if (cur && oth) {
      cur.textContent = lang === 'zh' ? '中文' : 'EN';
      oth.textContent = lang === 'zh' ? 'EN' : '中文';
    }

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}

    document.dispatchEvent(new CustomEvent('i18n:changed', { detail: { lang } }));
  }

  function toggle() {
    apply(global.I18N.current === 'zh' ? 'en' : 'zh');
  }

  global.I18N = {
    current: DEFAULT_LANG,
    dict: DICT,
    t: t,
    apply: apply,
    toggle: toggle,
    detect: detectLang,
  };

  // Boot ASAP — language preference shouldn't flash.
  document.addEventListener('DOMContentLoaded', function () {
    apply(detectLang());
    const btn = document.getElementById('langSwitch');
    if (btn) btn.addEventListener('click', toggle);
  });
})(window);
