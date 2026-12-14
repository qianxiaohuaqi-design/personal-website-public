export type DeliveryGroup = 'shipped' | 'concept';

export type ProjectStatus =
  | '公网已上线'
  | '已部署 · 自托管就绪'
  | '部署联调中'
  | '发行包已发布'
  | '发行包整理中'
  | '服务已部署待验收'
  | '微信小程序已上线'
  | '方案原型'
  | '合作项目待授权';

export interface ArchitectureNode {
  stage: string;
  label: string;
  detail: string;
}

export interface FlowStep {
  step: string;
  label: string;
  src: string;
  caption: string;
  badge?: string;
  demoUrl?: string;
  demoLabel?: string;
}

export interface InteractiveDemoLink {
  label: string;
  url: string;
}

export interface ProductTradeOff {
  title: string;
  decision: string;
  rationale: string;
}

export interface BlueprintModule {
  tag: string;
  title: string;
  detail: string;
  impact: string;
}

export interface BlueprintMetric {
  name: string;
  target: string;
  why: string;
}

export interface DesignBlueprint {
  heading: string;
  scopeNote: string;
  modules: BlueprintModule[];
  metrics: BlueprintMetric[];
}

export interface WorkTheme {
  accent: string;
  accentDark: string;
  accentSoft: string;
  accentSurface: string;
}

export interface WorkItem {
  id: string;
  slug: string;
  title: string;
  enTitle: string;
  tagline: string;
  group: DeliveryGroup;
  categoryLabel: string;
  status: ProjectStatus;
  featured?: boolean;
  year: string;
  role: string;
  collaboration: string;
  stack: string[];
  /** Optional Scheme-C per-project theme accent tokens for detail page */
  theme?: WorkTheme;
  /** Verified local image path under /media/ if available */
  coverImage?: string;
  /** Optional vector brand app icon / logo shown next to project title */
  brandLogo?: string;
  /** Additional verified screenshots for interactive carousel switching */
  galleryImages?: { src: string; caption?: string }[];
  /** Optional ordered mobile flow strip (01 -> 05) with wheel selection */
  flowSteps?: FlowStep[];
  /** Optional dedicated layout for the separate Real UI Walkthrough section */
  showcaseLayout?: 'feature-dock' | 'stepper-stage' | 'editorial-bento';
  /** Separate real UI screens rendered below overview (decoupled from hero video) */
  screens?: FlowStep[];
  /** Optional custom header label for the screens showcase bar */
  screensFlowLabel?: string;
  /** Optional direct fullscreen interactive demo links */
  interactiveDemos?: InteractiveDemoLink[];
  /** Optional core innovation pill shown in flow showcase header */
  innovationBadge?: string;
  /** Use 'contain' for portrait mobile UI screenshots to avoid 16:10 cropping */
  mediaFit?: 'cover' | 'contain';
  /** Verified WeChat Mini Program official QR code image under /media/ */
  miniProgramQr?: string;
  /** Display name of the WeChat Mini Program for scan prompt */
  miniProgramName?: string;
  /** Optional short reel MP4 under /media/ once generated from real recording */
  demoVideo?: string;
  /** Dedicated first-frame / title-card poster for demoVideo */
  videoPoster?: string;
  /** Concise duration/audio label for hero cinema badge */
  videoMeta?: string;
  /** Only populated after real public URL verification */
  publicUrl?: string;
  publicUrlLabel?: string;
  accessNote: string;
  guestDemo?: InteractiveDemoLink;
  /** Only populated for public repositories */
  publicRepoUrl?: string;
  /** Visual blueprint summary for media frame when reel is pending */
  visualFocus: string;
  reelPlan?: string;
  tldr: {
    problem: string;
    solution: string;
    aiHighlight: string;
    boundary: string;
  };
  painPoints: string[];
  productDesign: string[];
  /** Optional concise PM product trade-offs & key decisions */
  tradeOffs?: ProductTradeOff[];
  /** Optional Next-Gen Product Design Blueprint & North-Star Metrics (for design/prototype case studies) */
  designBlueprint?: DesignBlueprint;
  aiDesign?: {
    architectureSummary: string;
    nodes: ArchitectureNode[];
    guardrails: string[];
  };
  contributions: string[];
  verificationNotes: {
    verified: string[];
    limitations: string[];
    nextSteps: string[];
  };
}

export const WORKS: WorkItem[] = [
  {
    id: 'P02',
    slug: 'shujian-qisi',
    publicRepoUrl: 'https://github.com/qianxiaohuaqi-design/Shujian-Qisi-public',
    accessNote: '学生可自行注册，教师权限需申请。试玩课件无需登录。使用自己的 AI 接口时，请在个人账号中配置密钥。',
    title: '数见·启思',
    enTitle: 'Shujian Qisi',
    tagline:
      '面向高校高等数学与空间解析几何的 Agent-Native 交互课件生成与师生双端教学平台：拖动曲线、旋转几何体，串联备课、发布与学情诊断闭环',
    group: 'shipped',
    categoryLabel: 'Agent-Native 教育产品 · 已上线',
    status: '公网已上线',
    featured: true,
    year: '2026',
    role: '产品设计 / Agent 教学工作流与双端全栈落地',
    collaboration: '基于开源 HKUDS/DeepTutor 与 wy51ai/edulab 深度二次开发与产品重构',
    stack: [
      'Next.js 16',
      'React 19',
      'Three.js',
      'Canvas 2D',
      'FastAPI',
      'SymPy',
      'SQLite 事务快照',
      'DeepTutor Agent'
    ],
    theme: {
      accent: '#0F766E',
      accentDark: '#101E24',
      accentSoft: '#CCFBF1',
      accentSurface: '#F0FDFA'
    },
    coverImage: '/media/shujian-qisi/courseware-2d-cycloid.webp',
    demoVideo: '/media/shujian-qisi/demo.mp4',
    videoPoster: '/media/shujian-qisi/video-poster.webp',
    videoMeta: '1:25 · 有声完整版',
    showcaseLayout: 'editorial-bento',
    innovationBadge: '2D 曲线滑块 · 3D 空间旋转 · 师生双端备课/发布/学情闭环',
    interactiveDemos: [
      {
        label: '试玩 2D 摆线课件',
        url: '/lab-apps/shujian-courseware/2d-cycloid/index.html'
      },
      {
        label: '试玩 3D 棱锥课件',
        url: '/lab-apps/shujian-courseware/3d-pyramid/index.html'
      }
    ],
    screens: [
      {
        step: '01',
        label: '曲面登录门户',
        src: '/media/shujian-qisi/login-saddle.webp',
        badge: '交互双曲抛物面',
        caption:
          '「方程写下曲面，一转就看懂」：登录页内置可拖拽旋转的双曲抛物面、切平面 Π 与法向量示意图，登录后按账号角色进入教学空间。'
      },
      {
        step: '02',
        label: '可视化课件库',
        src: '/media/shujian-qisi/courseware-library.webp',
        badge: '师生双端工作台',
        caption:
          '左侧串联「教学管理（课程与班级、发布与记录、学情分析）」与「备课与资料（可视化课件、教案设计、题库组卷、资源库）」，课件按账号目录严格隔离并可一键用于课程发布。'
      },
      {
        step: '03',
        label: '2D 摆线密切圆',
        src: '/media/shujian-qisi/courseware-2d-cycloid.webp',
        badge: '可交互试玩',
        demoUrl: '/lab-apps/shujian-courseware/2d-cycloid/index.html',
        demoLabel: '全屏试玩 2D 课件',
        caption:
          '左栏参数滑块实时驱动切点沿摆线移动，中栏分步呈现严密微积分与曲率公式推导，右栏深蓝坐标网格同步绘制切线、法线与二阶密切曲率圆。'
      },
      {
        step: '04',
        label: '3D 正四棱锥',
        src: '/media/shujian-qisi/courseware-3d-pyramid.webp',
        badge: '可交互试玩',
        demoUrl: '/lab-apps/shujian-courseware/3d-pyramid/index.html',
        demoLabel: '全屏试玩 3D 课件',
        caption:
          'Three.js 3D 空间解析几何交互课件：支持 360° 自由旋转、长度标注开关与 4 步建系推导联动高亮直线 BE、平面 PAC 及法向量。'
      },
      {
        step: '05',
        label: '教学学情分析',
        src: '/media/shujian-qisi/learning-analytics.webp',
        badge: '免模型本地统计',
        caption:
          '同时支持在线作答与外部 CSV/XLSX 成绩导入，本地零额度快速算出班级均分、亟需重点讲评题、最薄弱知识模块与逐题得分率，并支持报告打印预览。'
      }
    ],
    publicUrl: 'https://shujian.reina.wiki/register',
    publicUrlLabel: '注册 / 登录',
    guestDemo: {
      label: '免登录试玩 3D 课件',
      url: '/lab-apps/shujian-courseware/3d-pyramid/index.html'
    },
    visualFocus: '多模态题干输入 → SymPy 符号校验 → 2D/3D 可交互课件 → 师生双端备课、发布与学情诊断',
    tldr: {
      problem:
        '高校高数与空间解析几何概念高度抽象，静态板书难以建立三维直觉；通用大模型直接给答案易现计算幻觉，且缺少能真正落地课堂的备课、发布与学情闭环。',
      solution:
        '打造 Agent-Native 交互课件生成与师生双端教学平台，打通「多模态题干输入 → SymPy 校验生成 2D/3D 动态课件 → 课程分班发布与作答 → 本地零额度学情诊断」全流程。',
      aiHighlight:
        'DeepTutor 智能体编排 + edulab 几何技能 + SymPy 符号兜底，把自然语言题目转化为可拖拽滑块、可 360° 旋转的自包含 HTML 交互课件，并与双端教学中心深度耦合。',
      boundary:
        '清晰标注 HKUDS/DeepTutor 与 wy51ai/edulab 开源基座边界；课件与班级数据按账号与课程权限严格隔离，学生入班学习、操作 3D 课件与学情统计均不依赖付费模型额度。'
    },
    painPoints: [
      '抽象几何直觉建立难：空间直线平面关系、二次曲面切平面与摆线密切曲率圆等高数难点，靠静态黑板和 PPT 很难让学生看清参数变化与三维空间遮挡。',
      '通用对话 AI 难以直接进课堂：纯文字大模型容易出现符号计算幻觉，且一次性抛出的静态答案缺少分步推导节奏，更没有班级分发与作答回收机制。',
      '教师备课与学情诊断割裂：制作动态演示课件、撰写教案、组卷发作业以及定位全班薄弱知识点往往分散在多个工具中，难以围绕同一批题目沉淀教学数据。'
    ],
    productDesign: [
      '「方程写下曲面，一转就看懂」多模态课件工作台：支持文本、图片（PNG/JPG/WEBP）与文档（PDF/DOCX）提交，按「解析几何 / 立体几何」路由至 Canvas 2D 或 Three.js 3D 引擎，生成带参数滑块、长度标注与分步高亮的自包含 HTML 课件。',
      '教师端全链教学与备课中心：支持一课多班与邀请码入班；在统一发布工作区隔离「学生正文」与「教师备注」，从课件库、教案与题库一键组装材料并按班生成不可变发布快照（支持单班撤回与学生视角完整预览）。',
      '正式作业、自由练习与防泄露机制：区分反复练手的「自由练习」与带截止时间、草稿自动恢复、幂等提交回执的「正式作业」；未到截止或教师公布反馈前，后端接口自动剥离标准答案与解析。',
      '在线 + 外部双源学情诊断：自动统计班级均分、完成率（未交不补零拉低均分）、亟需重点讲评题与知识点薄弱项，并支持 CSV/XLSX 外部成绩预检导入与打印报告，全程本地计算不消耗大模型额度。'
    ],
    tradeOffs: [
      {
        title: 'AI 表现力 vs 教学确定性与安全',
        decision: '采用「SymPy 符号推导兜底 + 自包含 HTML 沙盒课件」替代纯对话文本输出',
        rationale:
          '数学教学容错率极低；把符号演算交给确定性引擎并产出可在受控沙盒中反复拖拽旋转的 2D/3D HTML 课件，既降低计算幻觉，也让一份优质课件生成一次就能供全班零成本反复学习。'
      },
      {
        title: '教师备课灵活修改 vs 班级材料一致性',
        decision: '发布时将图文、公式与互动课件 HTML 随事务固化为班级快照，与教师私稿解耦',
        rationale:
          '教师常在发给 A 班后继续迭代原稿，如果学生端动态直连原稿会导致两个班看到不同版本或删稿断链；快照机制让原稿可自由迭代、删除，而各班已发布的课堂材料始终完整可读。'
      },
      {
        title: 'AI 增值能力 vs 大班额课堂可用性',
        decision: '把学生入班、阅读讲义、交互操作 2D/3D 课件、提交作答与教师学情统计全部做成零模型依赖',
        rationale:
          '公开教学场景中不能要求每名学生自备 API 额度；将大模型聚焦于教师备课生成与按需启发问答，保障课堂主链路在无模型额度或并发作答时依然 100% 稳定流畅。'
      }
    ],
    aiDesign: {
      architectureSummary:
        'Next.js 16 + React 19 前端与 Python FastAPI 后端解耦：教学中心基于 SQLite 事务与账号权限隔离运转；智能体层依托 DeepTutor 编排器协同 SymPy 与 edulab 几何技能生成独立 2D/3D HTML 课件。',
      nodes: [
        {
          stage: '01 输入与分流',
          label: '多模态题干 + 双身份登录',
          detail: '支持文本/图片/文档输入，并按学生与教师审核身份分流对应工作台'
        },
        {
          stage: '02 符号与路由',
          label: 'DeepTutor + SymPy 推导',
          detail: '识别解析/立体几何技能路由，用确定性符号引擎降低计算幻觉'
        },
        {
          stage: '03 交互课件',
          label: '2D Canvas / 3D Three.js',
          detail: '产出带滑块、分步公式与视角联动的沙盒化 HTML 课件，按账号目录隔离存储'
        },
        {
          stage: '04 课堂与学情',
          label: '分班快照发布与薄弱点诊断',
          detail: '支持多班发布撤回、幂等作答评分与本地零额度逐题/知识点学情分析'
        }
      ],
      guardrails: [
        '明确区分 HKUDS/DeepTutor、wy51ai/edulab 开源基座与自身双端教学产品重构边界，并在主站额外提供免登录 2D/3D 静态课件直接试玩。',
        '所有课件读取、发布快照与作答成绩均在后端按认证身份与班级归属校验，杜绝跨账号越权与未公布答案提前泄露。'
      ]
    },
    contributions: [
      '主导「数见·启思」从单人几何课件工具向高校师生双端教学平台的产品重构，完成课程班级、发布快照、教案/题库组卷与学情分析全链路信息架构设计。',
      '负责核心功能取舍与产品瘦身（清理与数学教学无关的冗余模块、实现按账号目录的课件权限隔离与全新双曲抛物面交互登录门户）。',
      '协同推进前后端回归验证、教学中心浏览器端到端验收及 `shujian.reina.wiki` 正式站部署落地。'
    ],
    verificationNotes: {
      verified: [],
      limitations: [],
      nextSteps: []
    }
  },
  {
    id: 'P03',
    slug: 'fitvision',
    publicRepoUrl: 'https://github.com/qianxiaohuaqi-design/FitVision-public',
    accessNote: '此处提供方案和交互流程展示，暂未开放在线试衣。',
    title: 'FitVision AI 试衣镜',
    enTitle: 'FitVision',
    tagline: '带防漏费急停与无 Key 模拟降级的实时视觉换装与数字衣橱',
    group: 'shipped',
    categoryLabel: '多模态 AI 应用',
    status: '部署联调中',
    featured: true,
    year: '2026',
    role: '产品设计 / 交互与全栈实现',
    collaboration: '个人主导开发（集成 Decart 实时视频重绘与 LLM 能力）',
    stack: ['Python', 'FastAPI', 'NiceGUI', 'WebRTC', 'Decart Lucy API', 'OpenAI 兼容 LLM', 'Pydantic'],
    visualFocus: '实时视频流试衣预览 · 数字衣橱管理 · 会话急停与成本兜底机制',
    reelPlan: '计划录制 18s 演示短片：衣橱挑款 → 实时试穿/模拟降级切换 → 会话急停与穿搭建议',
    tldr: {
      problem: '实时视频重绘类 AI 试衣应用 API 计费高昂、易因忘记关闭会话产生漏费，且摄像头权限与无 Key 场景体验易崩溃。',
      solution: '设计“实时换装 + 数字衣橱 + AI 穿搭顾问”闭环，并将成本控制、急停开关与本地模拟模式做成一等产品能力。',
      aiHighlight: 'WebRTC 低延迟视频通道对接实时重绘 API，结合 LLM 穿搭顾问输出场景化建议。',
      boundary: 'HTTPS 摄像头安全上下文校验、访客配额隔离、默认无 Key 自动切入模拟/本地顾问模式。'
    },
    painPoints: [
      '线上选衣难以直观判断上身风格与搭配协调度，而传统静态图换装缺乏实时动态感。',
      '实时视频生成按时长计费，一旦前端断连或用户遗忘关闭，极易造成额度迅速耗尽。',
      '面向作品集评审或无 Key 环境时，强依赖付费 API 会导致访客完全无法体验产品逻辑。'
    ],
    productDesign: [
      '围绕“数字衣橱管理 → 选择单品 → 实时试衣预览 → AI 穿搭建议”组织单屏高效操作流。',
      '将“会话急停（Kill Switch）”与状态指示器放在主操作区，确保用户随时感知是否处于计费流中。',
      '设计无 Key 模拟模式与本地顾问降级路径，让产品在无付费额度时依然可清晰展示完整交互。'
    ],
    aiDesign: {
      architectureSummary:
        'FastAPI 后端管理会话生命周期与健康检查，NiceGUI 与 Browser SDK/WebRTC 处理实时视频预览，按配置动态路由至实时重绘 API 或本地模拟降级引擎。',
      nodes: [
        { stage: '01 授权', label: 'HTTPS 摄像头与会话校验', detail: '检测安全上下文与当前可用配额状态' },
        { stage: '02 路由', label: '真实模式 / 模拟降级分流', detail: '无有效 API Key 或超额时无痛切入模拟演示' },
        { stage: '03 推理', label: '实时重绘 + 穿搭 LLM', detail: '分别负责视觉换装预览与自然语言风格建议' },
        { stage: '04 熔断', label: '会话急停与防漏费守护', detail: '提供显式急停与状态回收，杜绝后台静默扣费' }
      ],
      guardrails: [
        '明确区分“真实实时换装”与“模拟降级体验”，界面诚实提示当前运行模式。',
        '对外演示不公开个人真实衣橱数据，且严格限制公网访客 API 调用额度。'
      ]
    },
    contributions: [
      '完成服饰试穿场景需求定义、成本防漏费与失败降级产品设计。',
      '完成 FastAPI 后端、NiceGUI 界面及本地/预览发布脚本搭建。'
    ],
    verificationNotes: {
      verified: [
        '本地启动流程与健康检查接口（`/api/health`）已在开发文档中跑通。',
        '腾讯云服务器 `/opt/fitvision-preview` 已建好预览发布目录。'
      ],
      limitations: [
        '实时换装依赖摄像头、HTTPS 和可用的外部模型额度，当前页面仅展示方案。'
      ],
      nextSteps: [
        '录制带清晰状态标注的界面交互短片。',
        '完成在线试衣前的额度控制和摄像头权限测试。'
      ]
    }
  },
  {
    id: 'P01',
    slug: 'capswriter-offline',
    accessNote: '在发布页选择 Windows 安装包，语音模型需另行下载。离线听写无需密钥，云端润色可在客户端另行配置。',
    title: 'CapsWriter-Offline 控制中心',
    enTitle: 'CapsWriter-Offline',
    tagline:
      '面向 Windows 高频文字工作者的离线语音听写桌面产品：长按 Caps Lock 说话、松手秒速上屏，集成桌面控制中心、热词纠错、字幕批量转写与可选 AI 润色',
    group: 'shipped',
    categoryLabel: '桌面效率工具 · 开源产品化重构',
    status: '发行包已发布',
    featured: true,
    year: '2026',
    role: '产品化重构 / Windows 桌面控制中心与交互落地',
    collaboration: '基于开源 HaujetZhao/CapsWriter-Offline 深度二次开发',
    stack: [
      'Python 3.11',
      'Windows 桌面 GUI',
      'SenseVoice Small 离线 ASR',
      '热词与正则引擎',
      'OpenAI 兼容 API（可选）'
    ],
    theme: {
      accent: '#EA580C',
      accentDark: '#1F1713',
      accentSoft: '#FFEDD5',
      accentSurface: '#FFF8F3'
    },
    coverImage: '/media/capswriter/control-center-preview.png',
    demoVideo: '/media/capswriter/demo.mp4',
    videoPoster: '/media/capswriter/video-poster.webp',
    videoMeta: '0:51 · 有声实录',
    showcaseLayout: 'feature-dock',
    interactiveDemos: [
      {
        label: '查看独立产品说明页',
        url: '/lab-apps/capswriter/index.html'
      }
    ],
    screens: [
      {
        step: '01',
        label: '通用与交互',
        src: '/media/capswriter/control-center-preview.png',
        badge: '核心触发',
        caption:
          '围绕高频写作场景打造「长按 Caps Lock 对讲模式」与实时听写状态浮层，支持自由改键与直写光标位置/剪贴板输出，让用户始终明确当前录音与上屏状态。'
      },
      {
        step: '02',
        label: '语音识别与硬件',
        src: '/media/capswriter/engine-model.webp',
        badge: '离线模型校验',
        caption:
          '将 SenseVoice Small 等大体积本地模型从安装包中解耦，内置目录选择与文件完整性自动校验，无模型状态下也能清晰引导安装而不直接报错闪退。'
      },
      {
        step: '03',
        label: '热词与替换规则',
        src: '/media/capswriter/hotwords-rules.webp',
        badge: '精准纠错',
        caption:
          '把命令行文本配置图形化为分层纠错工作台：通过 hot.txt 解决中英文术语音近误识别，用 hot-rule.txt 正则规则一键格式化标点、专有名词与代码词条。'
      },
      {
        step: '04',
        label: '字幕批量转写',
        src: '/media/capswriter/subtitle-transcribe.webp',
        badge: '音视频离线处理',
        caption:
          '不仅支持实时语音输入，还支持本地长音频/视频离线批量转写，一键输出 TXT、JSON 与 SRT 时间轴字幕，并支持基于修改后 TXT 反向重建时间轴。'
      },
      {
        step: '05',
        label: 'AI 润色与角色',
        src: '/media/capswriter/ai-roles.webp',
        badge: '可选云端增强',
        caption:
          '严格解耦离线听写与云端增强：用户可按周报、邮件、学术笔记等场景配置多套 OpenAI 兼容润色角色；不填 API Key 时，本地离线听写功能 100% 不受影响。'
      }
    ],
    publicUrl: 'https://github.com/qianxiaohuaqi-design/CapsWriter-Offline/releases/tag/v2.6.2',
    publicUrlLabel: '前往 v2.6.2 发布页',
    publicRepoUrl: 'https://github.com/qianxiaohuaqi-design/CapsWriter-Offline',
    visualFocus: '长按 Caps Lock 离线语音上屏 · 桌面控制中心 · 热词/字幕/可选 AI 润色解耦',
    tldr: {
      problem:
        '原版开源离线语音工具偏极客命令行配置，普通文字工作者在模型下载排障、热词维护、多角色润色切换、字幕转写和换机备份上存在极高使用门槛。',
      solution:
        '把命令行脚本重构为面向高频写作人群的 Windows 桌面控制中心，围绕「长按说话 → 离线低延迟上屏 → 热词/润色按需增强 → 字幕与配置一站管理」打通开箱即用体验。',
      aiHighlight:
        '以本地 SenseVoice Small 离线 ASR 守住低延迟与绝对隐私底线，再叠加可选多角色 OpenAI 兼容 AI 润色，让口语一键变周报/文档且零强制云端依赖。',
      boundary:
        '明确区分「纯本地离线语音识别」与「可选云端 AI 润色」隐私边界，并规范署名上游开源项目 HaujetZhao/CapsWriter-Offline；安装包与大体积模型分离分发。'
    },
    painPoints: [
      '隐私与效率难以兼得：高频写周报、论文笔记或代码注释时，纯键盘打字速度受限，而云端输入法语音既受网络波动影响，又难以满足本地隐私文档的安全诉求。',
      '极客工具的产品化断层：原版开源项目依赖手动改配置文件、放模型目录、跑命令行启停，普通用户一旦遇到模型缺文件、端口异常或热词冲突几乎无从排障。',
      '口语直出与成稿间存在落差：语音听写天然带有口语停顿、中英混杂与专有名词谐音误差，缺少轻量可控的热词规则与按场景分角色的文本整理工作流。'
    ],
    productDesign: [
      '「按住说，松手上屏」低打扰交互范式：以左小指触手可及的 Caps Lock 为默认对讲热键，搭配屏幕轻量录音状态浮层与服务端/客户端实时状态指示，写周报与记笔记无需切换窗口。',
      '全图形化桌面控制中心（8 大模块归一）：将通用交互、本地数据与历史检索、AI 润色角色、热词与正则规则、离线识别引擎、音视频字幕转写、服务诊断以及配置一键备份迁移收口进统一桌面侧栏。',
      '双层热词纠错 + 离线字幕生产力闭环：用 `hot.txt` 处理专业术语/人名音近替换、用 `hot-rule.txt` 处理正则格式化，同时复⽤同一本地引擎支撑音视频离线批量出 SRT 字幕与 TXT 时间轴重建。',
      '无痛新手引导与覆盖升级保护：安装包与 SenseVoice Small 模型分离，软件启动自动做模型目录完整性体检并给出 4 步引导；覆盖升级时自动保留历史记录、热词表与用户配置。'
    ],
    tradeOffs: [
      {
        title: '离线隐私承诺 vs 智能润色效果',
        decision: '把「本地离线 ASR 听写」与「可选云端 AI 润色」做显式开关解耦，默认零 API 可用',
        rationale:
          '绝不把调用云端大模型的润色包装成“纯离线”。用户不配任何 API Key 即可完整使用离线听写、热词纠错与字幕转写；需要润色周报/邮件时再自主填写接口并按角色启用。'
      },
      {
        title: '安装包分发体积 vs 首次上手成功率',
        decision: '桌面安装包（~216 MB）与大体积语音模型分离分发，在控制中心内置目录完整性校验',
        rationale:
          '把几百 MB 的 ASR 模型硬塞进安装包会导致更新成本极高、下载易中断；分离分发后通过 GUI 自动扫描缺失文件并给出清晰路径指引，大幅降低配置失败率。'
      },
      {
        title: '极客灵活度 vs 普通用户易用性',
        decision: '保留纯文本 `hot.txt` / `hot-rule.txt` 底层存储，但在上层封装图形化编辑与一键备份',
        rationale:
          '既让普通用户点几下就能维护专属词库和换机迁移，又兼容开源社区已有词表生态，老用户可以直接无痛导入旧热词文件。'
      }
    ],
    aiDesign: {
      architectureSummary:
        '本地客户端监听全局热键并采集音频，通过回环连接本地离线 ASR 服务端完成毫秒级转写，经热词与正则规则后置处理即时上屏；仅当用户主动开启 AI 润色角色时，才将文本按选定提示词发往用户自配的 OpenAI 兼容接口。',
      nodes: [
        {
          stage: '01 触发采集',
          label: '长按 Caps Lock + 状态浮层',
          detail: '低打扰常驻系统托盘，长按对讲录音、松手即刻结束，浮层实时反馈拾音状态'
        },
        {
          stage: '02 离线识别',
          label: 'SenseVoice Small 本地引擎',
          detail: '纯本地 CPU/硬件推理转写，无网可用且原始音频绝不离开本机'
        },
        {
          stage: '03 规则与润色',
          label: '热词正则 + 可选多角色 AI',
          detail: '先过本地音近热词与正则清洗，再按需触发周报/邮件/笔记等角色润色'
        },
        {
          stage: '04 资产沉淀',
          label: '历史检索 / 字幕转写 / 备份迁移',
          detail: '支持音视频批量生成 TXT/JSON/SRT 字幕、历史回溯及一键打包迁移配置'
        }
      ],
      guardrails: [
        '明确告知离线核心与可选云端润色的隐私边界，不配置外部 API 也可 100% 使用全部离线听写与字幕转写能力。',
        '尊重并清晰标注上游开源仓库（HaujetZhao/CapsWriter-Offline）归属，安装包与独立产品说明页完整公开 SHA-256 校验值。'
      ]
    },
    contributions: [
      '主导从开源命令行脚本到桌面级效率产品的体验重构，完成控制中心信息架构、8 大功能模块交互规范与无模型首次启动引导设计。',
      '落地桌面控制中心 GUI、SenseVoice Small 模型完整性校验、图形化热词/正则编辑器、多角色可选 AI 润色以及配置备份迁移机制。',
      '推进 Windows x64 候选安装包隔离实测（无模型启动、模型校验、覆盖升级数据保留）与独立静态产品发布页搭建。'
    ],
    verificationNotes: {
      verified: [],
      limitations: [],
      nextSteps: []
    }
  },
  {
    id: 'P04',
    slug: 'daylight-studio',
    publicRepoUrl: 'https://github.com/qianxiaohuaqi-design/reina-project-hub-public',
    accessNote: '私有部署项目，可看演示视频和界面介绍，暂未开放在线注册。',
    title: 'Daylight Studio',
    enTitle: 'Self-Hosted Project Hub, 6-Editor Studio & OAuth MCP Workspace',
    tagline:
      '面向独立开发者与个人创作者的可自托管网页工作台：在自己电脑或服务器管理项目、任务、日历与 Studio 6 类创意文件；MCP 为可选 AI 协作入口，按成员与资源分权并由所有者在网页审批确认',
    group: 'shipped',
    categoryLabel: '自托管工作台 · MCP 协作',
    status: '已部署 · 自托管就绪',
    featured: true,
    year: '2026',
    role: '产品架构设计 / 全栈工程、自托管交付与 OAuth MCP 验收',
    collaboration: '个人独立开发与自用（腾讯云私有正式站已验收 + 首个 Docker Compose 自托管包就绪）',
    stack: [
      'Python 3.11+',
      'FastAPI',
      'SQLite WAL',
      'React 18 / TypeScript',
      'CodeMirror 6 / React Flow / Excalidraw',
      'ECharts / Formula Engine',
      'Docker Compose / OAuth 2.1 MCP'
    ],
    theme: {
      accent: '#3B82C4',
      accentDark: '#162844',
      accentSoft: '#E5F2FF',
      accentSurface: '#F5F9FE'
    },
    coverImage: '/media/daylight-studio/cover.webp',
    brandLogo: '/media/daylight-studio/brand/daylight-app-icon-256.png',
    demoVideo: '/media/daylight-studio/demo.mp4',
    videoPoster: '/media/daylight-studio/video-poster.webp',
    videoMeta: '0:59 · 有声完整版',
    innovationBadge: 'Docker Compose 自托管 · 真实 ChatGPT OAuth 审批闭环 · 6 类本地编辑器 · 151 项回归通过',
    showcaseLayout: 'editorial-bento',
    screensFlowLabel: 'DAYLIGHT V2 · 01 总览热力图 → 02 心情日历 → 03 分屏公式联动图表 → 04 流程架构画布 → 05 AI 成员权限与网页审批',
    screens: [
      {
        step: '01',
        label: 'Daylight V2 总览与今日焦点',
        src: '/media/daylight-studio/01-dashboard-heatmap.webp',
        badge: 'Daylight V2 实机',
        caption:
          '从 Docker Compose 自托管发行包启动的空白工作台界面：一屏汇总项目总数、进行中项目、今日目标进度与 7 天到期提醒，侧栏直达「创意工作室」与「AI 协作与日常」，底部记录最近 12 周真实活动脚印。'
      },
      {
        step: '02',
        label: '12 周脚印与心情印记日历',
        src: '/media/daylight-studio/02-calendar-heatmap.webp',
        badge: '隐私分层设计',
        caption:
          '支持切换「完成任务数 / 有记录的项目数」两种热力口径，并为每一天贴上心情与贴纸印记；关键隐私边界：网页登录态可读心情与日记，而对外 MCP / AI 协作严格按成员授权与资源作用域隔离私人记录。'
      },
      {
        step: '03',
        label: 'Studio 分屏：公式工作簿 ↔ 联动图表',
        src: '/media/daylight-studio/03-studio-split-formula.webp',
        badge: '全本地零 CDN',
        caption:
          '创意工作室 `/studio/` 原生支持分屏协同：右侧工作簿内置公式求值（SUM / AVERAGE / 循环引用 `#CYCLE!` 预警与 XLSX 公式原样往返），左侧 Apache ECharts 图表直接绑定单元格区域并随公式结果实时刷新。'
      },
      {
        step: '04',
        label: 'React Flow 架构流程图与多格式导出',
        src: '/media/daylight-studio/04-studio-flow-canvas.webp',
        badge: '6 类编辑器之一',
        caption:
          '除 Markdown（支持 KaTeX 公式与安全预览）、公式表格与 ECharts 外，还完整内嵌 React Flow 导图/流程图、Excalidraw 全本地自由白板与 Frappe Gantt 甘特图；全部资源本地构建交付，支持 PNG / SVG / XLSX / Markdown / ZIP 导出。'
      },
      {
        step: '05',
        label: 'AI 协作与日常：成员绑定、分权与网页审批',
        src: '/media/daylight-studio/05-studio-ai-collab.webp',
        badge: 'ChatGPT 实测闭环',
        caption:
          'Daylight V2 全新「AI 协作与日常」中心：先在 AI 客户端完成 OAuth 授权，再由所有者将对应授权族绑定到指定成员（身份不由 AI 自报名称决定），按模块与资源作用域精细配置权限，需审批操作均由所有者在网页确认后才入库。'
      }
    ],
    visualFocus: '可自托管个人项目与 Studio 6 类创意工作台 · 真实 ChatGPT OAuth 成员绑定与网页审批闭环',
    tldr: {
      problem:
        '独立开发者与个人创作者并行推进多条项目线时，任务计划、公式表格、图表、流程图与白板散落在多个云端工具，既难以私有自托管，也缺少按成员与资源精细分权、由人审批把关的 AI 协作入口。',
      solution:
        '打造面向个人与独立开发者的可自托管网页工作台 Daylight V2：用 Docker Compose 一键在本地电脑或自有服务器启动空白工作台（自动生成独立登录密码），统一承载项目、任务、日历与 Studio 6 类本地创意文件，并提供可选的 OAuth 2.1 远程 MCP 协作能力。',
      aiHighlight:
        '已在腾讯云私有正式工作台跑通真实 ChatGPT 端到端闭环：OAuth 授权 → 成员绑定 → 项目读取 → AI 提交新建任务 → 所有者在网页点击批准 → 任务正式入库 → ChatGPT 重新读取校验；成员身份与读写作用域均由所有者掌控。',
      boundary:
        '完成度与公开边界透明区分：私有正式站已完成真实 ChatGPT 验收，首个 Docker Compose 自托管 ZIP（提交 `3b67491`）已在 Windows Docker Desktop Linux 容器 + 真实 Chrome 完成首次启动、持久化、备份恢复、拒绝损坏备份与 151 项 Python 回归全通过；公开源码、下载入口与在线体验站将另行发布。'
    },
    painPoints: [
      '团队协作软件配置过重，且容易“靠计划日期制造虚假进度”——个人需要一个轻量、私有可控、只按真实完成与人工验收说话的项目与日历中枢。',
      'Markdown 笔记、公式表格、数据图表、流程图、自由白板与甘特图被迫分散在 5–6 个云端 SaaS 里，数据无法实时联动，也缺乏可靠的整库备份恢复与防损坏保护。',
      '希望把个人工作台通过 MCP 接给 ChatGPT 等外部 AI 助手协助管理任务和文档，但必须防止 AI 靠自报名称冒充身份、越权触碰私人数据或未经审批直接改写正式内容。'
    ],
    productDesign: [
      '开箱即用的自托管交付与数据安全：首个 Docker Compose 自托管包启动后为空白工作台并自动为该实例生成独立登录密码；内置整库备份与恢复流程，经真实容器与浏览器验证可持久化项目/Studio 数据并自动拦截损坏备份。',
      'Daylight 主工作台与 12 周活动节律：区分里程碑、功能清单、候选草案与人工验收标准，搭配 12 周活动脚印、今日焦点与心情贴纸日历，让长期积累一目了然。',
      'Studio 6 类全本地创意编辑器（零第三方 CDN）：统一收纳 Markdown（含数学公式）、公式电子表格（支持循环引用检测与 XLSX 往返）、React Flow 导图/流程图、Excalidraw 自由白板、Frappe Gantt 甘特图与 ECharts 联动图表，支持分屏实时联动。',
      '按成员与资源分权的网页审批制 MCP：将 MCP 作为可选独立扩展，先在 AI 客户端完成 OAuth 授权，再在网页将授权族绑定给具名 AI 成员；按模块和资源作用域精细配置读写或审批策略，需要审批的写操作必须由所有者在网页确认后才入库。'
    ],
    tradeOffs: [
      {
        title: '公共多租户 SaaS vs 可自托管单实例私有部署',
        decision: '优先交付 Docker Compose 自托管包与空白实例自动密码生成，全部编辑器资源本地构建打包，在线体验站留到后续单独建设',
        rationale:
          '独立开发者对个人项目与创意草稿最看重数据主权与可控恢复；先把自托管启动、数据持久化、备份恢复和损坏备份拦截打磨到 151 项回归全通过，比仓促开放公网多租户更有工程含金量。'
      },
      {
        title: '表格功能广度 vs 公式可靠与性能边界',
        decision: '聚焦高频四则运算、同表引用、SUM/AVERAGE/MIN/MAX/COUNT 与 `#CYCLE!` 检测，并显式设置重算预算上限，确保 XLSX 公式无损往返',
        rationale:
          '相比盲目堆砌全量 Excel 特性导致浏览器卡死，守住高频分析公式正确性、图表实时联动与文件导出保真，更能满足个人工作台日常分析与交付需求。'
      },
      {
        title: 'AI 接入便利性 vs 成员身份与审批防越权',
        decision: '采用 OAuth 授权 + 所有者网页显式成员绑定（不信任 AI 自报身份）+ 模块/资源作用域策略 + 网页人工审批入库',
        rationale:
          '真实 ChatGPT 联调证明，将身份绑定、权限边界与最终批准权全部收口在所有者网页控制台，既能顺畅协同新建任务与文档，又能彻底守住个人工作空间的安全底线。'
      }
    ],
    aiDesign: {
      architectureSummary:
        '主服务以 FastAPI + SQLite WAL 为核心交付 Daylight 工作台与本地打包的 React 18 Studio 前端，通过 Docker Compose 一键自托管运行；可选的统一远程 MCP 层独立配置，通过 OAuth 2.1 授权与成员绑定接入 ChatGPT 等客户端，并在网页端统一完成分权、审批与审计。',
      nodes: [
        {
          stage: '01 自托管底座',
          label: 'Docker Compose + 自动独立密码',
          detail: '空白工作台开箱启动、项目与 Studio 持久化、备份恢复与损坏备份拦截（151 项回归通过）'
        },
        {
          stage: '02 创意工作室',
          label: '6 类全本地编辑器 (/studio/)',
          detail: 'Markdown / 公式表格 / 联动 ECharts / 导图流程 / Excalidraw 白板 / 甘特图与分屏'
        },
        {
          stage: '03 成员与分权',
          label: 'OAuth 授权 + 成员绑定 (/collaboration/)',
          detail: '以 OAuth 授权族绑定具名 AI 成员，按项目、Studio 与日常模块/资源作用域配置权限'
        },
        {
          stage: '04 真实审批闭环',
          label: 'ChatGPT 提议 → 网页批准 → 入库复读',
          detail: '已在腾讯云私有正式站跑通真实 ChatGPT 授权、读项目、建任务审批入库与复读全链路'
        }
      ],
      guardrails: [
        '成员身份严格由 OAuth 授权族绑定确认，绝不由 AI 自报名称决定；高敏感操作必须由所有者在网页显式批准。',
        '支持整库备份恢复并自动校验拒绝损坏备份；私有正式库与对外展示彻底隔离，公开下载与在线体验留待后续发布。'
      ]
    },
    contributions: [
      '独立完成 Daylight V2 全栈产品与工程落地：覆盖项目任务、日历热力图、6 类全本地 Studio 编辑器、OAuth 成员分权审批体系及 Docker Compose 自托管发行包（151 项 Python 回归通过）。',
      '完成腾讯云私有正式站真实 ChatGPT 端到端闭环验收（OAuth 授权 → 成员绑定 → 读取项目 → 提交新建任务 → 网页批准入库 → ChatGPT 重新读取）及最终自托管 ZIP 容器与浏览器实测。'
    ],
    verificationNotes: {
      verified: [],
      limitations: [],
      nextSteps: []
    }
  },
  {
    id: 'P05',
    slug: 'digital-circuit-lab',
    accessNote: '学生注册后可自行练习，提示加入班级时可先跳过。班级码用于课堂提交，教师注册需邀请码。在线助教仅向授权账号开放，无需填写个人密钥。',
    title: '数字电路虚拟仿真实验平台',
    enTitle: 'Digital Circuit Simulation Lab',
    tagline:
      '免安装浏览器数字电路仿真与高校教学平台：在实验台搭线看波形，练习时可自测，课堂提交由服务端判分',
    group: 'shipped',
    categoryLabel: '教育仿真平台 · 已上线',
    status: '公网已上线',
    year: '2026',
    role: '产品设计 / 教学闭环与全栈工程落地',
    collaboration: '高校实验教学平台多版本演进（v1–v4 公网版）',
    stack: [
      '原生 HTML/CSS/JS',
      '事件驱动逻辑仿真',
      'FastAPI',
      'Node.js 权威判分',
      'SQLite WAL',
      'Web Audio',
      'Nginx'
    ],
    theme: {
      accent: '#2563EB',
      accentDark: '#0B2545',
      accentSoft: '#DBEAFE',
      accentSurface: '#F0F6FF'
    },
    coverImage: '/media/digital-circuit-lab/workbench-exp1.webp',
    demoVideo: '/media/digital-circuit-lab/demo.mp4',
    videoPoster: '/media/digital-circuit-lab/video-poster.webp',
    videoMeta: '0:43 · 有声实录',
    showcaseLayout: 'stepper-stage',
    innovationBadge: '12 组标准/拓展实验 · 仿真自测与课堂判分 · 13 套登录主题',
    screens: [
      {
        step: '01',
        label: '蓝图登录门户',
        src: '/media/digital-circuit-lab/login-pcb.webp',
        badge: '13 套主题',
        caption:
          '登录页提供 13 套主题，包括 PCB 电路蓝图和 Web Audio 合成音效。学生用用户名和密码注册，教师还需要邀请码。'
      },
      {
        step: '02',
        label: '实验一搭线仿真',
        src: '/media/digital-circuit-lab/workbench-exp1.webp',
        badge: '个人练习',
        caption:
          '在「实验」中打开「实验一 · TTL 基本门电路功能」画布，拖拽 74HC00 / 74HC20、开关与 LED 连线仿真，右侧同步提供先看现象、先预测与虚影步骤引导。'
      },
      {
        step: '03',
        label: '数字钟与逻辑波形',
        src: '/media/digital-circuit-lab/clock-waveform.webp',
        badge: '4 通道分析仪',
        caption:
          '覆盖 6 项主实验 + 6 项拓展实验（含 6 片 74HC160 + 74HC4511 级联的 24 小时数字时钟），内置多通道逻辑分析仪实时追踪分频方波与进位时序。'
      },
      {
        step: '04',
        label: '仿真自测',
        src: '/media/digital-circuit-lab/self-test-pass.webp',
        badge: '53/53 全通过',
        caption:
          '点击「仿真自测」查看接线和真值表检查结果。课堂作业需要单独提交。'
      },
      {
        step: '05',
        label: '教师全链学情教研',
        src: '/media/digital-circuit-lab/teacher-analytics.webp',
        badge: '六维画像',
        caption:
          '教师端串联「备课发任务 → 课堂实时监控 → 评测审批 → 学情教研」，呈现六维班级能力画像、共性错因复核并支持一键导出全班 12 实验 CSV 成绩表。'
      }
    ],
    publicUrl: 'https://circuit.reina.wiki/',
    publicUrlLabel: '学生注册 / 登录',
    visualFocus: '12 组标准/拓展实验 · 事件驱动实时仿真与逻辑分析仪 · 仿真自测与课堂判分',
    tldr: {
      problem:
        '线下数字电路实验受限于实体实验箱与机房课时，学生课后难以自行搭线与观测波形，教师批改真值表和定位班级共性错因也极为耗时。',
      solution:
        '打造免安装浏览器数字电路虚拟仿真与教学平台（v4 公网版），覆盖 6 项核心主实验与 6 项拓展实验，打通「先预测 → 观现象 → 搭电路 → 双级判分 → 学情教研」全链路。',
      aiHighlight:
        '前后端同源 `grade_checks.js` 双级判分引擎、事件驱动仿真与多通道逻辑分析仪，配 13 套 Web Audio 交互登录皮肤与服务端受控 AI 助教能力。',
      boundary:
        '个人练习与课堂考核清晰解耦：学生可注册后自行练习，正式计分须输入班级码入班；核心仿真与判分完全不依赖外部大模型，AI 助教仅对服务端白名单受控开放。'
    },
    painPoints: [
      '课外实操与调试断点：实体数字电路实验箱与示波器受限于实验室排课，学生课后无法随时验证门电路真值表与触发器、计数器时序。',
      '多芯片排错反馈滞后：面对译码器扩展或 60/24 进制数字时钟等几十根导线的电路，悬空引脚、单驱动冲突或逻辑接反极难靠肉眼快速排查。',
      '课堂判分与教研成本高：教师人工核对每个学生的接线与输出状态耗时巨大，缺少按班沉淀共性错因、二次评价和一键导出成绩的工具。'
    ],
    productDesign: [
      '个人练习不要求加入班级。学生可以从「实验」选择实验一，先观察参考电路，再自行搭线与自测。',
      '12 组阶梯实验与五环教学闭环：内置 6 项主实验（TTL 门电路、组合逻辑、译码器、数据选择器、触发器、计数器）与 6 项拓展实验（含 24 小时数字时钟综合设计）；每项贯穿「先预测 → 观察参考演示 → 动手搭建 → 仿真自测 → 教师评价」，观察演示态自动锁定判分并剥离水印防冒充。',
      '仿真自测可检查网表、真值表与数字钟回绕等用例，正式提交由服务端重新检查并记录成绩。',
      '教师全链教研台与 13 套登录主题：教师端支持按「班级 × 实验」批量发任务（草稿/发布/结束冻结基线）、审批导入导出权限、二次改分评语与一键导出全班 12 实验 BOM-CSV；登录页内置 13 套完整材质皮肤与 Web Audio 实时合成音效，强化工程产品质感。'
    ],
    tradeOffs: [
      {
        title: '高频试错体验 vs 成绩权威性',
        decision: '将「仿真自测」与「课堂提交」分开，正式成绩由服务端判定',
        rationale:
          '每次调整接线后都可以自测，不会把练习结果记为课堂成绩。正式提交按统一标准判分。'
      },
      {
        title: '首次体验转化 vs 真实课堂秩序',
        decision: '学生可免邮箱注册并开始个人练习，正式计分提交须输入班级加入码关联',
        rationale:
          '先让学生试用实验台。需要提交课堂作业时，再通过班级码关联课程及任务进度。'
      },
      {
        title: 'AI 助教探索 vs 公网成本与可用性',
        decision: '仿真、观察演示与自动判分 100% 脱离外部模型，在线 AI 助教实行服务端白名单授权',
        rationale:
          '教育工具的核心可用性不能被第三方 API 波动或额度卡死；普通学生端内置零成本本地接线诊断，在线模型助教仅面向授权账号开放并在请求上游前完成权限拦截，杜绝刷费风险。'
      }
    ],
    aiDesign: {
      architectureSummary:
        '前端以原生 HTML/CSS/JS 构建轻量零框架电路画布、事件驱动仿真器与逻辑分析仪；后端 FastAPI + Node.js 判分 Worker + SQLite WAL 负责用户鉴权、班级任务、权威判分与受控 AI 助教网关。',
      nodes: [
        {
          stage: '01 实时仿真',
          label: '浏览器画布与逻辑分析仪',
          detail: '支持 74HC 系列芯片、开关、七段数码管交互搭线与多通道方波探针实时追踪'
        },
        {
          stage: '02 双级判分',
          label: '同源 grade_checks.js 引擎',
          detail: '仿真自测与服务端提交判分（支持 24h 数字钟完整仿真）'
        },
        {
          stage: '03 教学教研',
          label: '师生双端闭环与数据隔离',
          detail: '备课批量发任务、课堂在线心跳、六维班级能力画像与全班成绩一键 CSV 导出'
        },
        {
          stage: '04 受控助教',
          label: '白名单模型网关 + 本地诊断',
          detail: '普通学生默认走本地零成本接线诊断，受控模型助教在服务端网关层鉴权隔离'
        }
      ],
      guardrails: [
        '观察演示态自动锁定判分与提交接口，且仅学生自行搭建画布带水印，防止截取参考电路冒充作业。',
        '所有密钥、模型网关令牌与数据库均驻留服务端私有环境，前端静态资源经逐文件密钥扫描零泄露。'
      ]
    },
    contributions: [
      '负责数字电路实验教学场景的产品流程梳理与多版本演进规划，明确学生「学习两部曲」与教师「备-教-学-评-研」五段全链闭环。',
      '主导同源双级判分体验设计、免邮箱注册和个人练习改版方案以及 13 套登录主题的品牌质感打磨。',
      '协同推进 v4 公网版服务部署（Nginx 强缓存与回源校验、systemd 守护、SQLite WAL 备份与回归验证），推动平台在 `circuit.reina.wiki` 上线运行。'
    ],
    verificationNotes: {
      verified: [],
      limitations: [],
      nextSteps: []
    }
  },
  {
    id: 'P06',
    slug: 'pintu-game',
    publicRepoUrl: 'https://github.com/qianxiaohuaqi-design/pintu-wechat',
    accessNote: '用微信扫描小程序码，可选择游客体验。',
    title: '趣味华容道 · 拼图微信小程序',
    enTitle: 'Pintu WeChat Mini Program',
    tagline:
      '支持自定义相册图片与一步步提示引导的原生微信华容道小游戏：把熟悉的照片变成可玩关卡，兼顾休闲解压与挑战冲榜',
    group: 'shipped',
    categoryLabel: '微信小程序 · 已上线',
    status: '微信小程序已上线',
    year: '2026',
    role: '独立产品设计 / 原生微信小程序开发与上线交付',
    collaboration: '个人独立完成（原生微信小程序 + 微信云开发）',
    stack: ['微信小程序原生', 'WXML / WXSS / JS', '微信云开发 CloudBase', '云数据库'],
    theme: {
      accent: '#D84B78',
      accentDark: '#9F2B52',
      accentSoft: '#FCE7EF',
      accentSurface: '#FFF7FA'
    },
    innovationBadge: '核心创新：自定义图片华容道 · 一步步提示引导',
    flowSteps: [
      {
        step: '01',
        label: '启动登录',
        src: '/media/pintu/login.webp',
        caption: '樱花粉治愈系首屏，支持设置昵称头像登录，也提供「游客登陆」免注册零门槛秒开。'
      },
      {
        step: '02',
        label: '模式难度',
        src: '/media/pintu/settings.webp',
        caption: '将休闲解压与计时冲榜分离为双模式，搭配 3×3 简单、4×4 中等、5×5 困难三档难度梯度。'
      },
      {
        step: '03',
        label: '自定义选图',
        src: '/media/pintu/gallery.webp',
        badge: '核心创新',
        caption: '打破传统数字华容道：除萌宠/表情包系统图库外，支持切至「我的图片」上传相册照片一键生成专属关卡。'
      },
      {
        step: '04',
        label: '实机对局',
        src: '/media/pintu/gameplay.webp',
        badge: '提示引导',
        caption: '逆向预打乱保证 100% 可解；内置一步步引导式提示模式与「长按看图」，手把手教玩家完成还原，告别卡关挫败。'
      },
      {
        step: '05',
        label: '云端排行',
        src: '/media/pintu/leaderboard.webp',
        caption: '接入微信云数据库分难度排行榜，挑战模式通关后按用时优先、同用时比步数自动刷新个人最佳纪录。'
      }
    ],
    miniProgramQr: '/media/pintu/wx-qr.webp',
    miniProgramName: '趣味华容道',
    visualFocus: '自定义图片华容道 · 一步步提示引导 · 双模式三档难度 · 云端分难度排行',
    tldr: {
      problem: '传统数字华容道形式单一、缺乏个性共鸣；高难度（4×4 / 5×5）卡关后又容易因无从下手而直接流失。',
      solution: '独立设计并上线原生微信小程序《趣味华容道》，以「自定义相册图片出题」重构内容供给，并用「一步步引导式提示模式」降低高难度挫败感。',
      aiHighlight: '两大产品创新：「自定义图片实时切片华容道」+「基于移动栈回溯的一步步教学提示模式」，配合逆向预打乱确保每局 100% 可解。',
      boundary: '坚持轻量化零打扰设计：首屏支持游客直接体验，云端排行榜仅在用户主动玩挑战模式通关后记录用时与步数。'
    },
    painPoints: [
      '内容同质化与新鲜感衰减：传统华容道只有冰冷数字或少量预设图，缺少情绪共鸣与个性化归属感，用户玩几局后复玩动力快速下降。',
      '高阶难度卡关流失：4×4 / 5×5 滑动拼图对新手门槛较高，一旦中途陷入死循环或拼错顺序，没有即时指引极易直接退出。',
      '首屏注册门槛高：碎片时间打开微信小游戏的用户耐心极短，若强制绑定授权登录，往往还没进入第一局就已流失。'
    ],
    productDesign: [
      '内容供给创新（自定义图片华容道）：在图库中并列「系统图片（小猫/小狗/表情包）」与「我的图片」，支持调用手机相册或拍照上传任意图片，前端按难度实时切分为 3×3 / 4×4 / 5×5 棋盘，让宠物、自拍、梗图秒变专属关卡。',
      '防挫败引导闭环（一步步提示模式 + 长按看图）：内置「提示模式」，开启后系统基于移动栈实时高亮下一步最优滑块，一步步带玩家把拼图拼好；同时配合「长按看图」随时核对原图构图，兼顾成就感与上手友好度。',
      '双心智分流设计（休闲模式 vs 挑战模式）：休闲模式面向解压与新手练手，可自由配合提示畅玩；挑战模式面向冲榜玩家，精确记录耗时与步数并自动写入分难度排行榜，兼顾两类人群诉求。',
      '低摩擦主路径（01 登录 → 05 排行）：首屏把「游客登陆」与「开始游戏」并置，5 秒内即可进入对局；统一樱花粉治愈系视觉语言与柔和触控反馈，贴合微信轻度休闲游戏调性。'
    ],
    tradeOffs: [
      {
        title: '可解性与引导成本权衡',
        decision: '采用「逆向预打乱 + 移动栈回溯」驱动提示模式',
        rationale: '相比纯随机打乱后再跑复杂启发式搜索，逆向步进天然保证 100% 可解，并能让手机端零延迟、零算力开销实现“一步步教你怎么拼好”的实时指引。'
      },
      {
        title: '首屏转化与用户体系权衡',
        decision: '提供「游客登陆」零门槛直通，不强绑强制授权',
        rationale: '休闲小游戏首局体验远比前置收集信息重要；先让用户零摩擦玩起来、体验自定义选图乐趣，产生挑战冲榜意愿后再用昵称写入榜单。'
      },
      {
        title: '新手友好与榜单公平权衡',
        decision: '将「休闲模式」与「挑战模式」在数据层严格解耦',
        rationale: '休闲模式鼓励使用提示引导和自由试错，挑战模式才计入微信云端分难度排行榜，按用时优先、同用时比步数自动择优更新，守住榜单竞技公平性。'
      }
    ],
    contributions: [
      '独立完成《趣味华容道》从 0 到 1 的产品定位、核心玩法创新（自定义图片华容道 + 一步步提示引导）与五步主流程信息架构设计。',
      '独立完成原生微信小程序全套视觉落地、动态图片切片、可解打乱与移动栈提示算法、微信云开发分难度排行榜接入。',
      '独立完成微信平台合规自查、审核提审与正式上线发布，形成真实可扫码体验的完整闭环产品。'
    ],
    verificationNotes: {
      verified: [],
      limitations: [],
      nextSteps: []
    }
  },
  {
    id: 'D01',
    slug: 'ai-voice-assistant',
    accessNote: '网页原型使用模拟账号，可体验语音打断与模型切换。无需密钥，刷新后重置。',
    title: '语汐',
    enTitle: 'Yuxi · Duplex Voice & English Learning Companion',
    tagline:
      '原 AI Voice Assistant 品牌升级：基于 V5.2 实机前端增量演进的全双工语音伴学伙伴，融合呼吸光球打断、26 周学习热力图与五合一英语中心、三层可控记忆及 AstrBot 跨端主动提醒',
    group: 'concept',
    categoryLabel: '语音 AI 交互',
    status: '方案原型',
    year: '2025–2026',
    role: '品牌与产品设计 / V5.2 实机实现与 V6.0 增量交互原型',
    collaboration: '个人公开项目（已有 V5.2 实机底座 + 基于原前端增量升级的 V6.0 交互原型）',
    stack: [
      '原生 HTML/CSS/JS',
      'Web Audio / Web Speech',
      'FastAPI',
      'SQLite',
      'ElevenLabs / Edge-TTS',
      'AstrBot 插件设计'
    ],
    theme: {
      accent: '#7C3AED',
      accentDark: '#130D24',
      accentSoft: '#EDE9FE',
      accentSurface: '#F8F5FF'
    },
    coverImage: '/media/ai-voice-assistant/cover.webp',
    brandLogo: '/media/ai-voice-assistant/brand/yuxi-app-icon.svg',
    innovationBadge: '语汐品牌视觉（汐环 Logo）· 全双工 Barge-in · 26 周学习热力图 · AstrBot 主动伴学',
    interactiveDemos: [
      {
        label: '全屏体验语汐 V6.0 增量原型',
        url: '/lab-apps/ai-voice-assistant-prototype/index.html'
      }
    ],
    showcaseLayout: 'feature-dock',
    screensFlowLabel: 'V5.2 VERIFIED + V6.0 INTERACTIVE PROTOTYPE',
    screens: [
      {
        step: '01',
        label: '全双工星云语音台',
        src: '/media/ai-voice-assistant/v6-duplex-orb.webp',
        badge: 'V6.0 交互原型',
        caption:
          '深空四环星云能量球叠加句级流式 TTS 与 VAD 语音打断（Barge-in）设计：首音延迟压进 1 秒内，用户插话瞬间静音并精准回写截断上下文，右侧实时给出生词高亮与 Native Rephrase 地道改写。'
      },
      {
        step: '02',
        label: '五位一体英语中心与热力图',
        src: '/media/ai-voice-assistant/v6-learning-heatmap.webp',
        badge: 'V6.0 交互原型',
        caption:
          '将原静态生词本升级为「学习日历与 26 周活跃热力图 + SM-2 单词闪卡 + 英文阅读划词 + 精听影子跟读 + 薄弱词智能刷题」完整习得闭环，跨角色共享账号学习档案。'
      },
      {
        step: '03',
        label: 'AstrBot 跨端主动伴学',
        src: '/media/ai-voice-assistant/v6-astrbot-remind.webp',
        badge: 'QQ / 微信插件',
        caption:
          '作为 AstrBot 插件接入用户已有 QQ / 微信机器人，沿用同一份角色 SOUL 人设，在遗忘曲线临界点或约定时间主动发起闪卡速刷与 3 分钟口语热身，破解学习 App 装完吃灰痛点。'
      },
      {
        step: '04',
        label: '角色工坊与 SOUL/Memory',
        src: '/media/ai-voice-assistant/soul-memory.webp',
        badge: 'V5.2 实机原型',
        caption:
          '已有 V5.2 实机界面：每个 AI 伙伴独立维护自由文本 SOUL 与长期记忆 Memory，并支持单角色独立开关语言学习模式与回收站安全删除。'
      },
      {
        step: '05',
        label: '多模型与三层 TTS 分流',
        src: '/media/ai-voice-assistant/settings-tts.webp',
        badge: 'V5.2 实机原型',
        caption:
          '已有 V5.2 设置分流界面：清晰拆分「模型与 API / 语音合成 / 翻译与语言 / 声音库管理」，兼顾 ElevenLabs 高拟真与 Edge-TTS 免 Key 降级。'
      }
    ],
    publicRepoUrl: 'https://github.com/qianxiaohuaqi-design/ai-voice-assistant',
    visualFocus: '全双工星云语音台 · 学习热力图与五位一体英语习得 · AstrBot 跨端主动伴学',
    tldr: {
      problem:
        '传统语音聊天工具存在等待延迟高、无法插话打断与单一 TTS 成本痛点；而普通英语学习 App 则是孤立的静态背词表，缺乏自然语境复现与跨端主动唤起机制，极易装完吃灰。',
      solution:
        '在已完成 V5.2 原生前端与隔离后端验证的基础上，升级出 V6.0 高保真交互方案：打通「全双工星云语音陪练 → 五位一体英语中心（热力图/闪卡/阅读/精听/刷题）→ AstrBot QQ/微信主动伴学提醒」完整习得闭环。',
      aiHighlight:
        '句级流式 TTS + VAD 打断上下文回写、对话隐式生词复习注入、三层可控记忆治理（画像/TTL事件/禁记），以及基于 AstrBot 插件的跨平台人设化伴学唤起。',
      boundary:
        '诚实区隔边界：V5.2 双视图、角色工坊、词库与 FastAPI 隔离后端已完成代码实现；V6.0 全双工、热力图、五模块英语中心与 AstrBot 插件为高保真交互设计方案（已提供可点击 HTML 原型体验）。'
    },
    painPoints: [
      '语音延迟与打断体验断层：整段文本生成完再整段合成音频会带来 4–6 秒等待；AI 长篇大论时用户无法自然插嘴，更缺乏对“半句被打断”的上下文精准截断处理。',
      '英语学习工具“收藏吃灰”：传统生词表与口语练习割裂，用户加完生词很少主动回头背；缺少学习日历/热力图等可见正反馈，也缺少在日常聊天工具里的低阻力唤起。',
      '成本、质感与记忆污染矛盾：ElevenLabs 音色逼真但按字计费，免费语音表现克制；长期陪伴如果无节制写入记忆，极易导致隐私泄露或过时信息污染对话。'
    ],
    productDesign: [
      'Orb 星云球与对话流双视图：沉浸口语练习时进入四环星云能量球，透明展示当前模型、TTS 路由与首音延迟；切回对话流即可查看字幕、点击词汇入库与阅读地道改写（Native Rephrase）。',
      '角色工坊与三层可控记忆：将角色维度 SOUL 与 Memory 严格隔离，进阶拆分为「核心画像（持久）+ 近期事件（带 TTL 自动衰减）+ 禁记红线（强拦截）」，每条记忆挂来源锚点并支持一键遗忘。',
      '账号级五位一体英语中心：将学习资产上提至账号层跨角色共享，整合 26 周学习热力图与连续打卡日历、SM-2 单词闪卡、分级英文阅读划词、0.85× 精听影子跟读及薄弱词自动刷题。',
      '三层语音路由与设置分流：采用「ElevenLabs（情绪高光/精听）→ Edge-TTS（日常高频免 Key）→ 浏览器朗读（零成本兜底）」三层降级，配合清晰四栏设置降低上手门槛。'
    ],
    tradeOffs: [
      {
        title: '语音拟真度 vs 零门槛可用性',
        decision: '设计「ElevenLabs + Edge-TTS + 浏览器朗读」三层自适应路由，默认免 Key 可用',
        rationale:
          '高频闲聊走免费低延迟通道省下 80% 语音成本，角色情绪高光或英语精听再切高拟真声线，兼顾新用户零门槛体验与老用户音质追求。'
      },
      {
        title: '角色独立人格 vs 学习数据持久化',
        decision: '角色 SOUL/Memory 严格隔离，英语学习热力图与闪卡词库上提至账号层共享',
        rationale:
          '聊天记忆属于特定角色关系，但积累的词汇、打卡天数与错题属于个人长期资产；删除某个角色后，其贡献的学习素材仍保留并标明来源。'
      },
      {
        title: '主动提醒留存 vs 过度打扰反感',
        decision: '以 AstrBot 插件复用 QQ/微信通道，仅在遗忘曲线临界点或约定静默外窗口触发，并支持聊天内 1 分钟速刷',
        rationale:
          '相比自己维护脆弱的推送通道或狂发 App 通知，让用户已熟悉的 AI 伙伴在合适时机发起轻量互动，既提升次日回访，又避免通知焦虑。'
      }
    ],
    designBlueprint: {
      heading: 'V6.0 进阶产品蓝图与指标体系',
      scopeNote:
        '以下模块基于原 V5.2 单文件前端代码直接增量升级为「语汐 V6.0」（保留全部原有深/浅主题、角色工坊、生词本与设置分流，纯前端本地模拟运行）；可点击上方「全屏体验语汐 V6.0 增量原型」实操体验。',
      modules: [
        {
          tag: '低延迟交互',
          title: '全双工流式合成与 Barge-in 上下文截断',
          detail:
            '模型输出首句标点即并行送入 TTS，把首音延迟（TTFB）压至 1 秒内；VAD 检测到用户插话瞬间停止播报，并仅把实际已播出的文本回写对话历史。',
          impact: '消除语音对话“对讲机等待感”，让口语陪练具备真实交流节奏。'
        },
        {
          tag: '习得闭环',
          title: '五位一体英语中心 + 26 周学习热力图',
          detail:
            '用学习日历与热力图可视化听/说/读/词投入；整合 SM-2 闪卡、阅读划词、精听影子跟读与薄弱词刷题，并在每次开聊时静默注入 1–2 个「学习中」生词实现语境复现。',
          impact: '把静态生词本转化为“聊中记、记中用、看得见坚持”的复利闭环。'
        },
        {
          tag: '跨端留存',
          title: 'AstrBot 插件化主动伴学（QQ / 微信）',
          detail:
            '封装为 AstrBot 插件复用用户已有机器人通道与同一份 SOUL 人设，在闪卡到期临界点或晚间约定时间主动发消息唤起，支持在 QQ/微信直接回复 1 键速刷 3 题。',
          impact: '零额外协议维护成本，显著拉升语言学习的 7 日留存与复习完成率。'
        },
        {
          tag: '记忆与成本',
          title: '三层可控记忆治理 & 场景化 TTS 预算路由',
          detail:
            '将记忆分为核心画像、TTL 衰减事件与禁记黑名单（附来源锚点与一键遗忘），并按对话场景自动调度免费/付费语音引擎与月度字符软提醒。',
          impact: '守住长期陪伴 AI 的隐私信任底线与可控单用户成本模型。'
        }
      ],
      metrics: [
        {
          name: '语音首音延迟 TTFB (P95)',
          target: '< 950 ms',
          why: '决定语音陪练能否从“机械问答”跨入“自然交谈”的核心体感门槛。'
        },
        {
          name: '生词 7 日语境复现掌握率',
          target: '≥ 75%',
          why: '衡量“闪卡 + 对话隐式注入 + 刷题”闭环是否真正带来习得转化。'
        },
        {
          name: 'AstrBot 主动提醒 24h 响应率',
          target: '≥ 38%',
          why: '验证跨端人设化伴学唤起是否有效破解学习工具装完吃灰。'
        }
      ]
    },
    aiDesign: {
      architectureSummary:
        '前端以零打包原生 HTML/CSS/JS（Web Speech + Web Audio Orb）呈现；后端 FastAPI + SQLite 负责账户鉴权、多模型代理、TTS 音频持久化与局部规则 Memory 维护；进阶方案通过 AstrBot 插件桥接 QQ/微信主动触达。',
      nodes: [
        {
          stage: '01 全双工感知',
          label: 'Web Speech + VAD + Orb 状态机',
          detail: '处理听写、打断截断回写与星云四环实时频谱可视化'
        },
        {
          stage: '02 模型与语音',
          label: '多厂商网关 + 三层 TTS 路由',
          detail: '兼容 DeepSeek / Claude / OpenAI 等，按场景在 ElevenLabs / Edge / 浏览器间降级'
        },
        {
          stage: '03 记忆与习得',
          label: '三层 Memory + 账号级五模块学习',
          detail: '隔离角色记忆、支持禁记保护，账号层沉淀热力图、SM-2 闪卡、阅读、精听与错题'
        },
        {
          stage: '04 跨端伴学',
          label: 'AstrBot 插件（QQ / 微信）',
          detail: '共享同一 SOUL 与学习进度，按遗忘曲线主动触达并在聊天内完成轻量复习'
        }
      ],
      guardrails: [
        'API Key 仅存服务端凭据槽位，前端 GET 仅回传 configured 状态元数据，不暴露明文密钥。',
        '清晰区分已有 V5.2 验证代码与 V6.0 进阶交互设计原型，页面中显式标注模拟数据边界。'
      ]
    },
    contributions: [
      '独立完成 V5.2 双视图语音助手原型验证（原生前端 + FastAPI 隔离后端 + 角色工坊与词库）及 V6.0 完整产品升级方案设计。',
      '独立设计并落地可点击的 V6.0 高保真前端交互原型，完整呈现全双工打断、26 周学习热力图、SM-2 闪卡与 AstrBot 跨端伴学链路。'
    ],
    verificationNotes: {
      verified: [],
      limitations: [],
      nextSteps: []
    }
  },
  {
    id: 'D02',
    slug: 'watchtower-mcp',
    publicRepoUrl: 'https://github.com/qianxiaohuaqi-design/watchtower-public',
    accessNote: '无需登录或密钥。网页原型使用示例数据，可模拟模型配置和测试，刷新后重置。',
    title: 'MindClip',
    enTitle: 'MindClip · MCP & AstrBot Social Knowledge Butler',
    tagline:
      '原 Watchtower MCP 品牌升级：基于 MCP 真实操控社交软件与 AstrBot 插件的全平台社交知识管家，帮你整理多平台收藏、提炼短视频 30 秒速读卡、追踪「稍后再看」并在 QQ/微信主动提醒，让碎片知识不再碎片',
    group: 'concept',
    categoryLabel: 'Agent 操控与知识管家',
    status: '方案原型',
    year: '2026',
    role: '品牌与产品架构设计 / V2.0 控制台与 V3.0 增量原型落地',
    collaboration: '个人全栈探索项目（已有 V2.0 macOS 控制台 + 基于原 web-admin 增量升级的 V3.0 原型）',
    stack: [
      'TypeScript 5',
      'Node.js 24',
      'MCP Server (JSON-RPC)',
      'AstrBot 插件设计',
      'SQLite WAL',
      '原生 HTML/CSS/JS 工作台'
    ],
    theme: {
      accent: '#0071E3',
      accentDark: '#0B1221',
      accentSoft: '#E0F2FE',
      accentSurface: '#F0F7FF'
    },
    coverImage: '/media/watchtower-mcp/cover.webp',
    brandLogo: '/media/watchtower-mcp/brand/mindclip-app-icon.svg',
    innovationBadge: 'MindClip 捕帧星 Logo · MCP 真实操控社交软件 · 「稍后再看」30 秒速读 · AstrBot 提醒',
    interactiveDemos: [
      {
        label: '全屏体验 MindClip V3.0 增量原型',
        url: '/lab-apps/watchtower-mcp-prototype/index.html'
      }
    ],
    showcaseLayout: 'stepper-stage',
    screensFlowLabel: 'SOCIAL KNOWLEDGE BUTLER · 01 统一收件箱 → 02 MCP 实操 → 03 AstrBot 提醒 → 04 规则配额 → 05 零明文安全',
    screens: [
      {
        step: '01',
        label: '统一收件箱与稍后再看',
        src: '/media/watchtower-mcp/v3-inbox-watchlater.webp',
        badge: 'V3.0 交互原型',
        caption:
          '打破小红书、B站、抖音、YouTube 平台孤岛：聚合收藏夹、「稍后再看」队列与跨源事件聚簇，右侧即时展开「30 秒知识速读卡」（核心结论 + 提炼要点 + 时间戳锚点），一键标记已消化并追踪 14 日消化率。'
      },
      {
        step: '02',
        label: 'MCP 社交软件受控操控中枢',
        src: '/media/watchtower-mcp/v3-mcp-social-hub.webp',
        badge: 'MCP 实操核心',
        caption:
          '核心差异化能力：AI 通过标准 MCP 工具链在授权边界内真实操作你的社交软件（同步收藏、读取稍后再看、按主题整理社交软件收藏分组），受「L1 读取 / L2 个人整理 / L3 对外写操作锁死审批」三级权限闸门与审计日志保护。'
      },
      {
        step: '03',
        label: 'AstrBot QQ/微信防拖延提醒',
        src: '/media/watchtower-mcp/v3-astrbot-im.webp',
        badge: 'AstrBot 插件',
        caption:
          '接入 AstrBot 插件复用 QQ / 微信机器人与 SOUL.md 角色人设：针对积压超 48h 的「稍后再看」视频主动推送 30 秒精要，支持在聊天里一键回复「已消化入库 / 明天再推 / 噪音校准」完成闭环。'
      },
      {
        step: '04',
        label: 'V2.0 多平台规则与配额审核',
        src: '/media/watchtower-mcp/ai-review.webp',
        badge: 'V2.0 实机控制台',
        caption:
          '已有 V2.0 本地控制台实机界面：支持基线去重不推历史、一个 AI 审核任务绑定多条监控流，并配置每轮/每日/每月硬配额上限控死模型预算。'
      },
      {
        step: '05',
        label: 'SOUL 隔离与零明文密钥',
        src: '/media/watchtower-mcp/model-config.webp',
        badge: 'V2.0 实机控制台',
        caption:
          '已有 V2.0 安全架构实机界面：API Key 仅保存环境变量名不落盘明文、支持保存前最小调用测试，角色卡仅覆写表达层 SOUL.md 而不触碰审核事实与工具边界。'
      }
    ],
    visualFocus: 'AI 通过 MCP 真实操作社交软件 · 30 秒短视频知识速读 · 「稍后再看」AstrBot QQ/微信追更沉淀',
    tldr: {
      problem:
        '用户在小红书、B站、抖音每天刷到大量高价值干货短视频，点了「收藏」或「稍后再看」后却因分散在不同 App、回看成本高而沦为“数字坟墓”；传统监控脚本又只懂报警、不懂整理与沉淀。',
      solution:
        '在已有 Watchtower MCP V2.0（多源监控/基线去重/配额 AI 审核/SOUL 角色卡）基础上，升维设计基于「MCP 社交实操 + AstrBot 插件」的全平台社交知识管家，打通“AI 代管收藏与稍后再看 → 30 秒速读拆解 → QQ/微信防拖延提醒 → 结构化知识库沉淀”闭环。',
      aiHighlight:
        '核心创新在于「AI 通过 MCP 真实操作社交软件的受控三级闸门」+「AstrBot 跨端主动追更与聊天内指令闭环」，把碎片化短视频消费转化为可衡量消化率的个人知识复利。',
      boundary:
        '诚实区隔边界：V2.0 Monorepo 4 包结构、本地控制台、基线去重、配额审核、SOUL 角色卡与零明文 Key 已完成代码原型；V3.0 跨平台「稍后再看」反碎片化中枢、L2 收藏整理与 AstrBot 插件为进阶产品设计方案（已提供可点击交互原型）。'
    },
    painPoints: [
      '收藏夹沦为“数字坟墓”：小红书、B站、抖音的干货分散在各自 App 封闭生态里，用户点完收藏和「稍后再看」后平均再也不打开，碎片短视频里的知识根本没有真正吸收。',
      '回看长视频时间门槛高 & 通知疲劳：15–30 分钟干货视频在碎片时间点不开；而传统监控工具只做“有更新就狂推”的二元报警，跨平台重复热点反复打断深度工作。',
      'AI 操控社交软件的信任与风控焦虑：用户希望 AI 帮忙自动整理收藏、同步清单，但又极度担心 AI 越权自动发帖点赞触发平台封号，或把个人账号 Cookie/API Key 写进明文文件。'
    ],
    productDesign: [
      '统一社交收件箱 &「稍后再看」反拖延队列：打破 App 孤岛，把多平台关注增量、收藏夹同步与「稍后再看」收口到统一工作台，并用「14 日收藏消化率」直接度量知识吸收效果。',
      '短视频/长视频 30 秒知识速读卡：对入库音视频自动提取字幕与核心信息，生成包含「一句话结论 + 3–5 条可执行要点 + 带时间戳关键节点」的速读卡，先用 30 秒决定“摘要消化”还是“跳时间戳精看”。',
      'MCP 社交软件受控操控（三级权限闸门）：让 AI 通过标准 MCP 工具链真实操作社交软件（同步收藏、读取稍后再看、整理收藏分组），并硬性划分 `L1 读取自动放行` / `L2 个人收藏整理授权` / `L3 对外发帖评论默认锁死需人工审批`。',
      'AstrBot 插件化 QQ/微信联动与人机校准：接入 AstrBot 复用 QQ/微信机器人和 SOUL.md 角色人设，实现 P0 即时 / P1 晚间简报 / 48h 未看视频主动追更；聊天内直接回复「已消化入库 / 明天再推 / 噪音屏蔽」同步反哺 AI 审核正负例回测飞轮。'
    ],
    tradeOffs: [
      {
        title: 'AI 实操社交软件的便利性 vs 账号风控安全',
        decision: '在 MCP Server 层设立 L1 读取 / L2 个人整理 / L3 对外写操作三级权限闸门，默认锁死对外互动并全程脱敏审计',
        rationale:
          '用户要的是“帮我管好自己的信息与收藏”，而非拿个人主号冒封号风险；明确分层授权既保留了 MCP 真实操控社交软件的独特价值，又守住了安全底线。'
      },
      {
        title: '跨平台触达覆盖 vs 协议维护成本',
        decision: '放弃单点脆弱推送脚本，改为标准 AstrBot 插件接入用户已配置的 QQ / 微信机器人，并解耦 SOUL.md 语气层',
        rationale:
          '直接复用 AstrBot 成熟的多端通道生态，同时强制角色卡只控制提醒语气而不改写事实、来源链接与工具权限。'
      },
      {
        title: 'AI 提炼深度 vs 模型预算与通知噪音',
        decision: '前置「基线去重 + 24h 跨源事件聚簇 + 硬配额审核」，再按 P0/P1/P2/Drop 四级节奏分流触达',
        rationale:
          '先用零成本规则与聚簇折叠 70%+ 重复热点，再把模型额度集中在高价值长视频速读提炼与「稍后再看」精准追更上。'
      }
    ],
    designBlueprint: {
      heading: 'V3.0 综合管理蓝图与指标体系',
      scopeNote:
        '以下体系直接在原 Watchtower MCP V2.0 的 macOS 风格 web-admin 控制台源码上增量升级为「MindClip V3.0」（保留原监控任务、沉浸视听笔记、知识资产库、AI 审核与审计日志，接入前端本地模拟桥接层）；可点击上方「全屏体验 MindClip V3.0 增量原型」直接试跑。',
      modules: [
        {
          tag: 'MCP 实操',
          title: 'AI 真实操作社交软件的 MCP 控制面与三级闸门',
          detail:
            '通过标准化 MCP JSON-RPC 工具链连接小红书/B站/抖音等客户端，支持自然语言一键同步收藏夹、拉取稍后再看并自动按主题归类收藏分组；对外写操作强制人工审批并落盘审计日志。',
          impact: '超越“只能发消息的被动机器人”，真正成为能动手帮你管账号信息的执行型管家。'
        },
        {
          tag: '反碎片化',
          title: '「稍后再看」防拖延队列 + 30 秒视频速读卡',
          detail:
            '为每条短视频/长视频生成一句话结论、可执行要点与时间戳跳转锚点；对超过 48 小时未看的积压条目自动触发摘要预览与消化状态追踪。',
          impact: '将回看成本从 20 分钟压到 30 秒，彻底终结收藏夹吃灰。'
        },
        {
          tag: 'AstrBot 生态',
          title: 'QQ / 微信跨端主动提醒与聊天内指令闭环',
          detail:
            '作为 AstrBot 插件按 P0 即时 / P1 晚间简报 / 稍后再看追更三档节奏在 QQ/微信发消息（沿用 SOUL.md 人设），支持直接在聊天里一键回复完成归档、延期或噪音屏蔽。',
          impact: '顺应用户日常高频社交动线，无需频繁切回桌面后台即可完成知识处理。'
        },
        {
          tag: '知识沉淀与飞轮',
          title: '跨源事件聚簇 + 知识资产库 + 影子回测校准',
          detail:
            '折叠 24h 内跨平台重复热点为单张印证卡片；所有已消化内容自动导出标准 Markdown 知识卡；聊天里的点赞/屏蔽反馈自动沉淀正负样本并支持 Shadow Eval 回测审核 Prompt。',
          impact: '形成“越用噪音越低、知识越攒越厚”的正向复利飞轮。'
        }
      ],
      metrics: [
        {
          name: '14 日收藏与稍后再看消化率',
          target: '≥ 65%',
          why: '直接衡量“反碎片化知识管家”是否真正把收藏转化为了个人吸收。'
        },
        {
          name: '跨平台推送信噪比（有用率）',
          target: '≥ 88%',
          why: '结合跨源聚簇与人机校准飞轮，确保每一条 QQ/微信提醒都值得点开。'
        },
        {
          name: 'L3 越权操作事故率',
          target: '0 次',
          why: 'MCP 真实操控社交软件的不可妥协安全底线，审计日志 100% 可回溯。'
        }
      ]
    },
    aiDesign: {
      architectureSummary:
        'Node.js + TypeScript 5 四包 Monorepo 架构（core / adapters / notifications / mcp-server）：通过 MCP Server 与三级权限闸门调度社交软件工具链，经基线去重、跨源聚簇与硬配额 AI 审核后，借由 AstrBot 插件触达 QQ/微信并沉淀至本地 SQLite WAL 知识库。',
      nodes: [
        {
          stage: '01 MCP 实操层',
          label: '社交工具链 + 三级权限闸门',
          detail: '通过 MCP 真实同步/整理多平台收藏与稍后再看，高风险对外写操作默认锁死审批'
        },
        {
          stage: '02 反碎片提炼',
          label: '去重聚簇 + 30 秒速读拆解',
          detail: '基线去重 + 24h 跨源折叠，受硬配额约束输出核心结论、要点与时间戳锚点'
        },
        {
          stage: '03 AstrBot 触达',
          label: 'QQ / 微信主动追更 + SOUL 语气',
          detail: '四级分流推送与「稍后再看」防拖延提醒，聊天内回复直接回写状态与校准样本'
        },
        {
          stage: '04 知识与安全',
          label: 'Markdown 资产库 + 零明文凭据',
          detail: '沉淀可检索知识卡片与消化率看板，API Key 仅存环境变量名不落盘明文'
        }
      ],
      guardrails: [
        'API Key 仅记录环境变量名而不落盘明文，绝不提交 Cookie、Token 或真实监控目标；所有 MCP 工具调用留存脱敏审计日志。',
        '严格区分已有 V2.0 本地控制台代码与 V3.0 交互原型设计方案，对高风控社交写操作坚持人工审批闸门。'
      ]
    },
    contributions: [
      '独立完成 Watchtower MCP V2.0 四包 Monorepo 架构、本地控制台、配额审核与 SOUL 角色边界原型实现。',
      '独立主导 V3.0 产品升维重构（MCP 社交受控操控 + 30 秒短视频速读 + 「稍后再看」AstrBot QQ/微信联动），并落地可点击高保真 HTML 交互原型。'
    ],
    verificationNotes: {
      verified: [],
      limitations: [],
      nextSteps: []
    }
  }
];

export const FEATURED_WORKS = WORKS.filter((w) => w.featured);
