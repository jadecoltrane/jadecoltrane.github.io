window.PORTFOLIO_DATA = {
  cases: {
    "daily-english": {
      code: "CASE 01 · 旗舰主案 · 2026",
      title: "Daily English：从自用练习页到商业级 AI 口语 PWA",
      sub: "横跨两个多月、历经 4 阶段演进，把 15 分钟英语输入变成带连续剧情、实时 AI 语音陪练与防积压调度的真实产品。",
      facts: [
        ["角色", "独立产品定义 · UX/UI · AI 全栈"],
        ["形态", "React / Firebase / Gemini Live"],
        ["进度", "已上线实机 · 10 页视觉案初版"]
      ],
      galleryLayout: "phones",
      gallery: [
        { src: "./assets/daily-english/story-light.jpg", caption: "亮色剧情页 · 荧光笔高亮" },
        { src: "./assets/daily-english/live-voice.jpg", caption: "实时 AI 语音陪练浮层" },
        { src: "./assets/daily-english/phrasebank-dark.jpg", caption: "Twilight Slate 暗黑表达库" },
        { src: "./assets/daily-english/guest-light.jpg", caption: "免登录游客迷你试学" },
        { src: "./assets/daily-english/tutor-drawer.jpg", caption: "上下文 AI 辅导抽屉" },
        { src: "./assets/daily-english/story-dark.jpg", caption: "暗黑模式剧情阅读" }
      ],
      problem: "语言工具最常在“冷启动注册墙”和“复习雪崩”两处流失。最初我给自己做了一个单用户文本练习页并持续迭代；要面向真实外部用户，必须补齐真实开口、免登录试学与明暗一致的设计系统。",
      decisions: [
        "免登录游客迷你试学（剧情→复习→造句），草稿本地持久化，登录后无缝带入进度不丢失。",
        "实时 AI 语音浮层处理双通道声波电平、通话静音隔离、用户插话时的字幕安全落盘与弱网温和兜底。",
        "上下文 AI 辅导不是普通聊天框，而是随问随存的结构化表达/用法卡片入口，直接进入下一轮间隔复习。",
        "经四轮视觉收敛定型 Bright Cobalt 瑞士编辑风（纯白画布 + Twilight Slate 暗黑），统一全站荧光笔语义与组件尺度。"
      ],
      boundary: "核心演进均有真实代码提交与实机界面可核对；外部试测与体验迭代持续进行中，商业化数据不做虚构夸大。"
    },

    "festival-hmi": {
      code: "CASE 02 · 商业量产规范 · 2025",
      title: "车机节日彩蛋：多屏情感化与系统事件仲裁",
      sub: "在中控与副驾双屏定义叠加边界、相对层级与事件响应规则，一套规范面向春节、圣诞等 6 个节日统一规划，支撑 4 团队并行评审落地。",
      facts: [
        ["角色", "外部设计服务方 · 交互规范"],
        ["协作方", "3D / 动效 / 语音 / 开发"],
        ["范围", "双屏载体分配 · 面向 6 节日规划"]
      ],
      galleryLayout: "single",
      gallery: [
        { src: "./assets/festival-hmi/layer-arbitration.svg", caption: "脱敏相对显示层级（2025 交付规范 · 不含内部 Z-index）" },
        { src: "./assets/festival-hmi/interaction-spec.svg", caption: "壁纸与导航桌面核心交互连拍（脱敏交互线框）" }
      ],
      problem: "节日彩蛋要带来情绪惊喜，但车载座舱是强安全、高频多任务场景：绝不能遮挡安全提示、与语音抢注意力，或和地图拖拽手势打架。",
      decisions: [
        "建立相对显示层级：无条件让位于安全提示与系统状态，高于普通桌面内容，且不覆盖 Dock 与高频快捷区。",
        "定义触发、遮挡、弱化与退出条件，让 3D、动效、语音和开发团队按同一份规则并行交付，壁纸与导航两个动效桌面各完成十次负载检查。"
      ],
      boundary: "明确口径：视觉、动效表现与 3D 资产非本人产出；原项目按「不打断/打断」二元落地，四级仲裁模型为 2026 个人复盘分析框架；规范面向 6 个节日统一规划，离开项目后实际沿用情况不作声称；图示均已脱敏，不含客户实屏或内部编号。"
    },

    "hmi-case03": {
      code: "CASE 03 · 商业压舱石 · 2026.12 整理中",
      title: "量产车机精选（天气跨屏 / 控制中心规范）",
      sub: "聚焦多端组件形态探索、不同车型配置的槽位自动补位机制与跨功能控件一致性。",
      facts: [
        ["角色", "量产车机 UX · 方案与规范"],
        ["代表成果", "天气小窗多方案采纳上线"],
        ["进度", "2026.12 脱敏重绘与精排中"]
      ],
      galleryLayout: "single",
      gallery: [],
      problem: "车机系统横跨不同车型配置，功能随时增减；如何在不破坏视觉秩序和学习成本的前提下，处理组件自适应与控件一致性，是系统侧 UX 的核心挑战。",
      decisions: [
        "主导天气小窗形态设计与多方案探索，所选方案经项目采纳并上线。",
        "在控制中心依据产品功能优先级定义不同车型配置下的缺项跳过与槽位自动补位机制，并输出交互规范。",
        "主动梳理跨功能的控件类型、状态差异与异常反馈走查建议。"
      ],
      boundary: "当前诚实标注为整理中，将在 2026.12 脱敏重绘定稿后直接补充真实视觉稿，不提前放未核实截图或甲方内部文件。"
    },

    "clean-reading": {
      code: "SIDE PROJECT 01 · 排版工艺 · 2026",
      title: "Clean Reading：让界面退后，让阅读发生",
      sub: "以 Obsidian 长文阅读为中心的单文件 CSS 样式片段。正文舒展、标题克制、明暗共享同一套中性灰阶秩序。",
      facts: [
        ["定位", "开源 CSS 排版主题（MIT）"],
        ["规格", "65% 栏宽（上限 820px）· 1.8 行距"],
        ["特点", "单文件 · 零插件 · 零外链字体"]
      ],
      galleryLayout: "two",
      gallery: [
        { src: "./assets/clean-reading/reading-before.jpg", caption: "改前 · 默认样式实机截图" },
        { src: "./assets/clean-reading/reading-after.jpg", caption: "改后 · Clean Reading 实机截图" },
        { src: "./assets/clean-reading/dark-mode-reading.jpg", caption: "夜间模式实机 · #1a1b1f 中性灰阶" },
        { src: "./assets/clean-reading/heading-hierarchy.svg", caption: "六级标题轻量标记体系" },
        { src: "./assets/clean-reading/table-before-after.svg", caption: "表格去粗框与轻横线改前/改后" }
      ],
      problem: "多数笔记主题装饰过重或行距偏紧，长文阅读容易疲劳；表格、引用、侧边栏与正文争夺注意力，且浅色与深色模式常出现视觉割裂。",
      decisions: [
        "桌面阅读列以面板宽度的约 65% 居中（最大 820px），缩短视线折返距离；把字体选择权交还读者，排版只负责建立节奏。",
        "六级标题以顶部短线、折角、短底线与柔和色阶区分，避免与列表圆点混淆；表格去外框，只留轻量横线辅助横向比较。",
        "明暗两套模式遵循同一灰阶层次（浅色白纸 + #fcfcfc 侧栏；深色 #1a1b1f 正文 + #202124 侧栏），变化的是光照条件，不变的是信息秩序。"
      ],
      boundary: "真实开源自用项目，无任何第三方脚本依赖；首页的对比滑块直接使用真实 Obsidian 实机改前/改后截图。"
    },

    "obsidian-home": {
      code: "SIDE PROJECT 02 · 生活工作台 · 2026",
      title: "一页日常：把生活、知识与审美收进一页",
      sub: "基于 Obsidian + AI 的个人生活主页——把今日计划、每日一画、生活地图与 AI 编排的「今日一读」收进同一页电子杂志。",
      facts: [
        ["定位", "个人生活与知识工作台"],
        ["核心机制", "重逢 / 抽卡 / 延伸 / AI 今日一读"],
        ["状态", "长期日用 · 已产出九图与实机演示"]
      ],
      galleryLayout: "two",
      gallery: [
        { src: "./assets/obsidian-home/cover.jpg", caption: "封面 · 把自己的生活做成一本电子杂志" },
        { src: "./assets/obsidian-home/home-overview.jpg", caption: "桌面首页总览 · 计划、每日一画与探索" },
        { src: "./assets/obsidian-home/theme-colors.jpg", caption: "随 Obsidian 主题自然切换明暗与色系" }
      ],
      problem: "记了很多笔记却很少再打开，日常待办、阅读与审美灵感分散在多个软件里，打开工具像在打卡上班。",
      decisions: [
        "在首页设计「知识探索区」：随机重逢、今日抽卡、今日延伸，以及让 AI 把几篇散落旧笔记合成一篇「今日一读」短文并落到一件今天就能做的小事。",
        "把高频计划与慢阅读收进同一页，严格克制单页信息密度，并随 Obsidian 主题自动切换明暗与色系。"
      ],
      boundary: "所有展示素材均使用公开演示数据（Mia 示例库），不含个人隐私笔记内容。"
    },

    "ai-coach": {
      code: "SIDE PROJECT 03 · 人机协作协议 · 2026",
      title: "AI Coach 协议：跨模型可迁移的长期训练系统",
      sub: "不是写一个更长的 Prompt，而是把「交互层、规则层、状态层」拆开，用纯 Markdown + Git 搭出任何获授权 AI 都能接续的语音/思维教练。",
      facts: [
        ["实例", "English Coach & UX Voice Coach"],
        ["架构", "AGENTS.md + 手册 + 证据状态库"],
        ["特性", "不绑死单一模型 · 语音/文字双模"]
      ],
      galleryLayout: "two",
      gallery: [
        { src: "./assets/ai-coach/cover.svg", caption: "核心理念 · 不是更长的 Prompt" },
        { src: "./assets/ai-coach/three-layers.svg", caption: "三层系统架构 · 交互 / 规则 / 状态" },
        { src: "./assets/ai-coach/session-loop.svg", caption: "训练、复盘、归档、更新与接续闭环" }
      ],
      problem: "AI 对话天然容易失忆且绑定单一平台；一旦换模型或新开窗口，学习画像、复习证据和训练节奏全部归零。",
      decisions: [
        "将「教学手册（coach/handbook.md）」与「个人状态与证据（context/、bank/、logs/）」解耦为纯 Markdown 仓库，换用任意 AI 读入口协议即可无缝续接。",
        "定义严格的证据与反馈边界：区分“独立输出”与“提示后输出”，不把 AI 示范算作用户已掌握；按表达影响分层纠错，不打断思路。",
        "设计显式隐私与权限校验流程：归档前确认仓库私有与写入授权，不自动编造历史进度。"
      ],
      boundary: "本项展示的是系统架构与协作规则设计（不含任何私人训练转写或个人学习记录），体现 AI 时代 UX 设计师设计「长期人机协作协议」的能力。"
    }
  },

  voiceStates: {
    idle: {
      badge: "待机",
      timer: "00:00",
      cls: "",
      caption: "点击蓝色声波球，体验 Daily English 里「监听 → 回复 → 插话安全落盘」的真实状态切换。",
      chips: [false, false, false]
    },
    listening: {
      badge: "监听中",
      timer: "00:08",
      cls: "listening",
      caption: "正在听你说 · 已自动静音系统微提示音防止串入麦克风。你刚用出了表达「catch up」。",
      chips: [true, false, false]
    },
    speaking: {
      badge: "Maya 回复",
      timer: "00:14",
      cls: "speaking",
      caption: "Maya: “That sounds intense! Take a breather — no rush on anything this weekend, right?”",
      chips: [true, true, false]
    },
    interrupted: {
      badge: "插话保字幕",
      timer: "00:17",
      cls: "interrupted",
      caption: "检测到用户开口打断：AI 已说前半段已切分为独立轮次落盘保存，字幕不丢、不串行。",
      chips: [true, true, true]
    }
  },

  homeSyntheses: [
    {
      notes: ["[[散步时收集颜色]]", "[[把灵感变成小实验]]"],
      linkHint: "交集：日常观察 → 轻量化动手验证",
      title: "把刚拍下的光影，变成今天的小实验",
      text: "散步时顺手记下的配色和光影，常常躺进文件夹就再没翻开；另一篇旧笔记写过，灵感只有在当天变成一件小事时才真正活过来。把两篇合在一起，今天不用做大工程，只要迈出一小步。",
      action: "从最近随手拍的照片里挑 3 种颜色，做一张今日配色卡。"
    },
    {
      notes: ["[[优雅设计符合懒人动线]]", "[[风格长在具体细节上]]"],
      linkHint: "交集：克制秩序 → 顺手而耐看的界面",
      title: "让工具像家具一样安静待命",
      text: "好用的产品很少靠堆砌功能赢，而是顺着人的自然惯性，把高频动作放进顺手的位置；而个人风格也从来不在宏大形容词里，它长在统一的留白、行距与克制的交互反馈上。",
      action: "打开手头在做的页面，删掉一处多余边框或无效装饰。"
    },
    {
      notes: ["[[写了那么多笔记很少再看]]", "[[每日一画与日常仪式感]]"],
      linkHint: "交集：降低重访门槛 → 把知识放回日常视野",
      title: "不用专门腾出时间复习，推门就能重逢",
      text: "大部分笔记写完就沉进目录，不是因为没价值，而是“专门复习”门槛太高。把旧笔记放进每天本来就要打开的首页，和一幅每日一画排在一起，重逢才会自然发生。",
      action: "随机翻开一篇三个月前的旧笔记，只补写一句当下的想法。"
    }
  ],

  hmiStates: {
    normal: {
      rule: "L1 · 策略：继续",
      status: "彩蛋正常运行 · Dock 零侵入",
      eventCls: "hmi-bp-event",
      eventText: "轻量状态更新 · 不遮挡挂件",
      eggCls: "hmi-bp-widget",
      eggSub: "轻动效播放 · 仅单热区",
      passBody: "同步延展节日背景氛围，无额外交互热区。",
      passStatus: "状态：联屏同步中",
      explain: "Toast 或轻提示出现时不与挂件竞争注意力，彩蛋保持当前状态继续执行，无需恢复。",
      danger: false
    },
    map: {
      rule: "L2 · 策略：弱化（让注意力）",
      status: "半透明不可点击 · 防手势误触",
      eventCls: "hmi-bp-event",
      eventText: "驾驶者正在拖动地图 / 操作控件",
      eggCls: "hmi-bp-widget weak",
      eggSub: "半透明弱化 · 屏蔽点击",
      passBody: "主屏地图操作期间，副屏背景保持静默不抢视觉。",
      passStatus: "状态：静默保持",
      explain: "操作地图时降低彩蛋视觉权重并锁死点击热区，操作结束后恢复静默态，不自动重播。",
      danger: false
    },
    voice: {
      rule: "L3 · 策略：暂停（让屏幕）",
      status: "停动效保进度 · 原桌面可恢复",
      eventCls: "hmi-bp-event voice",
      eventText: "语音 GUI 浮层唤醒中 · 覆盖交互区",
      eggCls: "hmi-bp-widget paused",
      eggSub: "已暂停 · 保留进度",
      passBody: "主屏语音交互期间暂停联屏动效，等待语音退场。",
      passStatus: "状态：已暂停等待恢复",
      explain: "语音浮层实际会遮挡挂件，挂件停止动效与响应并保留进度；仍在原桌面时恢复执行。",
      danger: false
    },
    sos: {
      rule: "L4 · 策略：终止（清状态）",
      status: "安全红线 · 双屏无条件让路",
      eventCls: "hmi-bp-event sos",
      eventText: "SOS / 热失控 / AVM 安全预警 · 最高层级接管",
      eggCls: "hmi-bp-widget killed",
      eggSub: "已清除状态",
      passBody: "应急安全事件触发，副驾屏同步撤掉节日氛围层。",
      passStatus: "状态：双屏统一清屏让路",
      explain: "安全与紧急系统事件无条件压过一切界面，彩蛋立即隐藏并清除本次状态，不自动续播。",
      danger: true
    }
  },

  coachLayers: [
    {
      num: "01",
      name: "交互层",
      role: "Voice + Text",
      path: "AGENTS.md · 通用 AI 入口协议",
      title: "不绑死单一平台，有语音优先语音、无语音降级文字",
      desc: "把对话界面视为「临时工作台」而不是唯一存储地。任何获得授权的 AI 只要读取入口协议，就能立即进入训练状态，视觉与音频仅按真实可见/可听证据反馈。",
      points: ["4 种训练模式显式选择", "跨模型零迁移成本", "权限不足时明说边界"]
    },
    {
      num: "02",
      name: "规则层",
      role: "Handbook",
      path: "coach/handbook.md · 唯一教学规范",
      title: "先保证表达意图不断流，再按影响分层纠错",
      desc: "把教学节奏、纠错强度、复习判据和隐私归档红线沉淀在单一权威手册中，避免把上千字提示词糊在对话框里越改越乱。",
      points: ["不打断开口流", "区分独立提取与跟读", "公开仓库绝不写入个人记录"]
    },
    {
      num: "03",
      name: "状态层",
      role: "Markdown + Git",
      path: "context/ · bank/ · logs/",
      title: "长期性不靠 AI 嘴上说「我记得」，而靠可核对的状态文件",
      desc: "学习画像、连续剧情进度、表达库与复盘证据以纯 Markdown 存放在私有仓库。每次结束经用户确认后归档回读，下次训练从真实状态自然接续。",
      points: ["纯文本长期可读", "归档前显式确认", "空白库不脑补历史"]
    }
  ]
};
