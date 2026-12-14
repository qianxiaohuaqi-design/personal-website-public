export interface LabExperiment {
  id: string;
  slug: string;
  title: string;
  enTitle: string;
  medium: string;
  status: string;
  stack: string[];
  concept: string;
  interactionHighlights: string[];
  accentPalette: [string, string];
  liveUrl?: string;
  localPathNote: string;
}

export interface ThreeJsDiorama {
  id: string;
  num: string;
  room: string;
  category: 'villa' | 'jacaranda' | string;
  categoryLabel: string;
  title: string;
  enTitle: string;
  spec: string;
  desc: string;
  tags: string[];
  dayImage: string;
  nightImage: string;
  dayBadge: string;
  nightBadge: string;
  liveUrl: string;
  dayBg: string;
  nightBg: string;
}

export const CLOUD_LETTER_EXHIBIT: {
  id: string;
  slug: string;
  title: string;
  enTitle: string;
  subtitle: string;
  status: string;
  concept: string;
  tags: string[];
  liveUrl: string;
  liveLabel: string;
  xhsUrl?: string;
  xhsQrImage?: string;
} = {
  id: 'C05',
  slug: 'cloud-typography',
  title: '云中来信',
  enTitle: 'Cloud Typography',
  subtitle: '会呼吸的晴空动态书信',
  status: '纯静态可交互',
  concept:
    '把文字化作天空中的流动云絮。轻触字母沿笔画化雾消散，长按拖拽召唤白鸽携信吹散云字，支持晴午/晨曦/晚霞/暮蓝四套天色、三种诗笺排版与高清云中明信片导出。',
  tags: ['4 套晴空时刻', '白鸽拖尾风场', '书信 / 诗笺 / 竖排', '1080×1440 明信片', '程序化风声'],
  liveUrl: '/lab-apps/cloud-typography/index.html',
  liveLabel: '全屏打开云中来信',
  xhsUrl: 'https://xhslink.cn/o/6gRsz2225cG'
};

/**
 * C02 Three.js 微缩世界馆（光影随展漫步长廊）
 * 后续新增 3D 小屋展品：只需将静态包放入 site/public/lab-apps/<slug>/
 * 并在此数组末尾追加一条记录，展厅轨道、分类计数与底部导览尺会自动扩充。
 */
export const THREEJS_DIORAMAS: ThreeJsDiorama[] = [
  {
    id: 'songyin-villa',
    num: '01',
    room: 'ROOM 01',
    category: 'villa',
    categoryLabel: '东方新中式宅邸',
    title: '松隐 · 三层新中式宅邸',
    enTitle: 'SONGYIN MODERN ORIENTAL VILLA',
    spec: '448㎡ · 3 层退台',
    desc: '白墙深木青石三层退台宅邸，含月洞门、镜水庭与听松亭，支持全栋剖切分层、24 小时昼夜时间轴与第一人称「进入小屋」生活模式。',
    tags: ['全栋分层剖切', '24h 昼夜光影', '进入小屋生活模式'],
    dayImage: '/media/lab/songyin-day.webp',
    nightImage: '/media/lab/songyin-night.webp',
    dayBadge: 'DAYLIGHT · 15:30 午后晴',
    nightBadge: 'NIGHT GALLERY · 庭院夜灯',
    liveUrl: '/lab-apps/songyin-villa/index.html',
    dayBg: 'radial-gradient(circle at 26% 18%, rgba(154, 184, 158, 0.34), transparent 56%), #F3F2EC',
    nightBg: 'radial-gradient(circle at 50% 10%, rgba(200, 163, 106, 0.24), transparent 55%), #131612'
  },
  {
    id: 'jacaranda-station',
    num: '02',
    room: 'ROOM 02',
    category: 'jacaranda',
    categoryLabel: '蓝花楹花季街景',
    title: '蓝花楹车站',
    enTitle: 'JACARANDA BUS STOP · KUNMING',
    spec: '23,000+ 实例化花冠',
    desc: '昆明五月午后的淡紫蓝花楹微缩车站：双层露天观光巴士、候车亭海报特写、点击树冠摇落花瓣，还可领取立体信封花票并沿齿孔撕下副票。',
    tags: ['立体信封撕花票', '点击摇落花瓣', '晴日 / 晚霞 / 花夜'],
    dayImage: '/media/lab/station-day.webp',
    nightImage: '/media/lab/station-night.webp',
    dayBadge: 'DAYLIGHT · 昆明五月晴日',
    nightBadge: 'NIGHT GALLERY · 花夜巴士暖光',
    liveUrl: '/lab-apps/jacaranda-station/index.html',
    dayBg: 'radial-gradient(circle at 28% 18%, rgba(186, 152, 232, 0.34), transparent 56%), #F6F3FA',
    nightBg: 'radial-gradient(circle at 50% 10%, rgba(167, 139, 250, 0.26), transparent 55%), #161321'
  },
  {
    id: 'qiting-villa',
    num: '03',
    room: 'ROOM 03',
    category: 'villa',
    categoryLabel: '东方新中式宅邸',
    title: '栖庭 · 三层现代新中式别墅',
    enTitle: 'QITING COURTYARD VILLA',
    spec: '25×22m · 三庭院落',
    desc: '面向南院的现代新中式私家别墅，串联入户庭、镜水庭与竹庭，支持三层竖向爆炸分解、房间聚焦标注、昼夜内透光影与角色生活模式。',
    tags: ['三层竖向分解', '三庭空间导览', '赛博小屋生活模式'],
    dayImage: '/media/lab/qiting-day.webp',
    nightImage: '/media/lab/qiting-night.webp',
    dayBadge: 'DAYLIGHT · 建筑白昼总览',
    nightBadge: 'NIGHT GALLERY · 暖光内透庭院',
    liveUrl: '/lab-apps/qiting-villa/index.html',
    dayBg: 'radial-gradient(circle at 26% 18%, rgba(163, 205, 194, 0.34), transparent 56%), #F1F5F3',
    nightBg: 'radial-gradient(circle at 50% 10%, rgba(110, 190, 175, 0.22), transparent 55%), #111918'
  },
  {
    id: 'sydney-jacaranda',
    num: '04',
    room: 'ROOM 04',
    category: 'jacaranda',
    categoryLabel: '蓝花楹花季街景',
    title: '悉尼蓝花楹街角',
    enTitle: 'SYDNEY JACARANDA CORNER',
    spec: '7 株花树 · 单文件 WebGL',
    desc: '柔和淡紫调的三层圆角街角建筑与铁艺阳台，七棵蓝花楹环抱街角，支持白天/黄昏/夜晚丝滑光照插值与点击树冠释放翻转落花雨。',
    tags: ['点击树冠花瓣雨', '白天 / 黄昏 / 夜晚', '纯单文件离线运行'],
    dayImage: '/media/lab/sydney-day.webp',
    nightImage: '/media/lab/sydney-night.webp',
    dayBadge: 'DAYLIGHT · 悉尼晴日街角',
    nightBadge: 'NIGHT GALLERY · 街角暖光路灯',
    liveUrl: '/lab-apps/sydney-jacaranda/index.html',
    dayBg: 'radial-gradient(circle at 28% 18%, rgba(206, 172, 238, 0.32), transparent 56%), #F7F4FA',
    nightBg: 'radial-gradient(circle at 50% 10%, rgba(216, 180, 254, 0.22), transparent 55%), #171422'
  }
];

/**
 * C01 古典教堂漫游馆（4 座第一人称 3D 教堂空间）
 */
export const CATHEDRAL_SPACES: ThreeJsDiorama[] = [
  {
    id: 'sainte-chapelle',
    num: '01',
    room: 'CHAPEL 01',
    category: 'gothic',
    categoryLabel: '哥特彩窗礼拜堂',
    title: '巴黎圣礼拜堂',
    enTitle: 'SAINTE-CHAPELLE · PARIS UPPER CHAPEL',
    spec: '15 座哥特彩窗 · 管风琴',
    desc: '还原巴黎西堤岛上层礼拜堂的满壁哥特彩绘玻璃与丁达尔圣光束，支持 WASD 漫步中殿、回望玫瑰窗、晨曦/正午/黄金落日/月夜烛火四时段切换、程序化管风琴与纯画面摄影。',
    tags: ['彩窗体积光束', '4 时段自然光照', '管风琴合成器', 'WASD 第一人称漫游'],
    dayImage: '/media/lab/chapelle-day.webp',
    nightImage: '/media/lab/chapelle-night.webp',
    dayBadge: 'NOON · 12:00 彩窗圣光',
    nightBadge: 'CANDLELIGHT · 22:00 月夜烛火',
    liveUrl: '/lab-apps/sainte-chapelle/index.html',
    dayBg: 'radial-gradient(circle at 28% 18%, rgba(167, 139, 250, 0.28), transparent 56%), #F4F2FA',
    nightBg: 'radial-gradient(circle at 50% 10%, rgba(245, 158, 11, 0.22), transparent 55%), #11111C'
  },
  {
    id: 'asamkirche-v1',
    num: '02',
    room: 'CHAPEL 02',
    category: 'baroque',
    categoryLabel: '巴洛克 & 洛可可教堂',
    title: '阿桑教堂 · 金辉巴洛克版',
    enTitle: 'ASAMKIRCHE · MUNICH EDITION I',
    spec: '洛可可金光 · 5 机位导览',
    desc: '慕尼黑阿桑教堂初版空间表达：通透温暖的午后巴洛克圣光倾泻于镀金灰泥回廊与天顶壁画之间，内置中殿/主祭坛/天顶/侧廊/管风琴五组镜头、四套时段光照与构图摄影模式。',
    tags: ['通透金辉光照', '天顶壁画仰望', '5 组预设镜头', '程序管风琴 & 摄影'],
    dayImage: '/media/lab/asam-v1-day.webp',
    nightImage: '/media/lab/asam-v1-night.webp',
    dayBadge: 'SANCTUARY · 午后圣光中殿',
    nightBadge: 'MIDNIGHT · 深夜烛火巴洛克',
    liveUrl: '/lab-apps/asamkirche-v1/index.html',
    dayBg: 'radial-gradient(circle at 26% 18%, rgba(234, 179, 8, 0.24), transparent 56%), #FAF6EE',
    nightBg: 'radial-gradient(circle at 50% 10%, rgba(217, 119, 6, 0.26), transparent 55%), #19130E'
  },
  {
    id: 'asamkirche-v2',
    num: '03',
    room: 'CHAPEL 03',
    category: 'baroque',
    categoryLabel: '巴洛克 & 洛可可教堂',
    title: '阿桑教堂 · 圣光重制版',
    enTitle: 'ASAMKIRCHE · MUNICH EDITION II',
    spec: '螺旋金柱 · 晚祷音频',
    desc: '以更深邃的明暗戏剧感重构阿桑教堂空间：四根所罗门螺旋金柱环抱祭坛圣光窗，配实录级晚祷管风琴音频、侧廊穿行、触屏摇杆与双指变焦，可在晨曦微光至深夜烛火间丝滑流转。',
    tags: ['螺旋金柱高坛', '晚祷管风琴音频', '触屏摇杆 & 变焦', '明暗戏剧质感'],
    dayImage: '/media/lab/asam-v2-day.webp',
    nightImage: '/media/lab/asam-v2-night.webp',
    dayBadge: 'CHIAROSCURO · 午后圣光高坛',
    nightBadge: 'VESPERS · 深夜烛火晚祷',
    liveUrl: '/lab-apps/asamkirche-v2/index.html',
    dayBg: 'radial-gradient(circle at 26% 18%, rgba(180, 83, 9, 0.2), transparent 56%), #F7F2EC',
    nightBg: 'radial-gradient(circle at 50% 10%, rgba(245, 158, 11, 0.22), transparent 55%), #140E0C'
  },
  {
    id: 'wieskirche',
    num: '04',
    room: 'CHAPEL 04',
    category: 'baroque',
    categoryLabel: '巴洛克 & 洛可可教堂',
    title: '维斯朝圣教堂',
    enTitle: 'WIESKIRCHE · BAVARIAN ROCOCO',
    spec: '4K 天顶湿壁画 · D 大调管风琴',
    desc: '巴伐利亚洛可可巅峰之作：纯白列柱、镀金卷草贝壳雕饰与高解析彩虹天顶湿壁画交织，支持四时段自然光与烛火切换、多视点仰望、立体声卷积混响原创 D 大调管风琴与三分构图摄影。',
    tags: ['高解析彩虹穹顶', '晨光 / 正午 / 落日 / 月夜', 'D 大调多音栓管风琴', '摄影模式 & 触屏摇杆'],
    dayImage: '/media/lab/wieskirche-day.webp',
    nightImage: '/media/lab/wieskirche-night.webp',
    dayBadge: 'ROCOCO NOON · 中殿正午圣光',
    nightBadge: 'MOONLIGHT · 月夜蓝调烛光',
    liveUrl: '/lab-apps/wieskirche/index.html',
    dayBg: 'radial-gradient(circle at 26% 18%, rgba(251, 191, 36, 0.24), transparent 56%), #FAF9F4',
    nightBg: 'radial-gradient(circle at 50% 10%, rgba(96, 165, 250, 0.24), transparent 55%), #101624'
  }
];

/**
 * C02 莫奈沉浸艺术长廊（独立展厅）
 */
export const MONET_GALLERY_EXHIBIT: {
  id: string;
  slug: string;
  title: string;
  enTitle: string;
  subtitle: string;
  status: string;
  badge: string;
  dayImage: string;
  nightImage: string;
  liveUrl: string;
  concept: string;
  features: { title: string; desc: string }[];
} = {
  id: 'C02',
  slug: 'monet-gallery',
  title: '莫奈沉浸艺术长廊 3.0',
  enTitle: 'MONET · LUMIÈRE & COULEUR · 8 WORLDS',
  subtitle: '可走入 8 幅名画三维世界的印象派八景圆厅',
  status: '纯静态可交互',
  badge: 'THREE.JS · 0.96 MB 纯程序化八景',
  dayImage: '/media/lab/monet-day.webp',
  nightImage: '/media/lab/monet-night.webp',
  liveUrl: '/lab-apps/monet-gallery/index.html',
  concept:
    '以纯程序化着色与几何在浏览器中构建莫奈八景圆厅：在日光与暮光双态古典展廊中漫步选画，点击画框或正面走近即可直接跨入《睡莲与日本桥》《印象·日出》等八个可自由行走、登船与变时的三维印象派世界。',
  features: [
    { title: '走进 8 幅莫奈画境', desc: '圆厅目录支持一键切换与步入八个独立三维世界，每幅画各自记忆时段光色' },
    { title: '日光 / 暮光双态展厅', desc: '随时切换展厅日光天顶与暮光氛围，双击物体表面还可近距环绕赏析细节' },
    { title: '登船游览 & 自由飞行', desc: '在《印象·日出》支持按 B 登船泛水，也可开启离地自由摄影视角环游' },
    { title: '0.96 MB 零外链秒开', desc: '全场景与程序化钢琴环境音不到 1 MB，纯静态离线直开无需等待大图' }
  ]
};

/**
 * C03 浮光之下 · 深海漫游（独立展厅）
 */
export const DEEP_SEA_EXHIBIT: {
  id: string;
  slug: string;
  title: string;
  enTitle: string;
  subtitle: string;
  status: string;
  badge: string;
  sunlightImage: string;
  abyssImage: string;
  liveUrl: string;
  concept: string;
  features: { title: string; desc: string }[];
} = {
  id: 'C03',
  slug: 'beneath-the-light',
  title: '浮光之下 · 深海',
  enTitle: 'BENEATH THE LIGHT · DEEP SEA VOYAGE',
  subtitle: '从浅海微光层直潜 3000 米午夜深渊的实时海底世界',
  status: '纯静态可交互',
  badge: 'WEBGL2 · 0.70 MB 纯程序化深海',
  sunlightImage: '/media/lab/deepsea-sunlight.webp',
  abyssImage: '/media/lab/deepsea-abyss.webp',
  liveUrl: '/lab-apps/beneath-the-light/index.html',
  concept:
    '纯前端 720 KB 程序化打造的立体深海漫游：拖动右侧深度标尺从透光波纹与鱼群环绕的浅海微光层一路下潜至暮光层与 3000 米发光水母漂浮的午夜深渊，支持影院自动巡航、自由环绕探索、三套氛围光色以及实时截图与视频录制。',
  features: [
    { title: '0–3000m 三层垂直下潜', desc: '在浅海微光层、暮光层与午夜深渊之间丝滑穿梭，光照、海雪与生物群落同步演化' },
    { title: '发光水母与海底礁石', desc: '实时程序化渲染半透明水母伞膜与飘动触手，搭配海底火山岩礁与洄游鱼群' },
    { title: '影院巡航 & 自由探索', desc: '一键切换电影级自动运镜与鼠标拖动自由环绕，内置深海声景合成器' },
    { title: '三套光色 & 录屏截图', desc: '支持极光蓝 / 海萤绿 / 星云紫氛围切换，内置纯净隐藏界面与一键截图/录视频' }
  ]
};

export const HOLO_STUDIO_EXHIBIT: {
  id: string;
  slug: string;
  title: string;
  enTitle: string;
  subtitle: string;
  status: string;
  badge: string;
  coverImage: string;
  liveUrl: string;
  concept: string;
  features: { title: string; desc: string }[];
  xhsUrl?: string;
  xhsQrImage?: string;
} = {
  id: 'C06',
  slug: 'xhs-flashcard-tool',
  title: '全息闪卡工作室',
  enTitle: 'Holographic Card Studio',
  subtitle: '零依赖离线 3D 全息闪卡创作台',
  status: '纯静态可交互',
  badge: 'WEBGL1 · 小红书小工具同源',
  coverImage: '/media/lab/holo-cover.webp',
  liveUrl: '/lab-apps/holographic-card/index.html',
  concept:
    '上传任意一张照片，实时生成带金属边框与虹彩全息镀膜的 3D 收藏级闪卡。支持 12 款光绘贴纸单次合批渲染、2D HSV 全色板取色、5 模式自定义涂抹闪区（双指缩放精涂）与自定义角度高清导出。',
  features: [
    { title: '12 款光绘贴纸', desc: 'WebGL1 动态顶点合批，不限数量拖拽摆放与缩放' },
    { title: '5 模式自定义闪区', desc: '全图 / 仅背景 / 仅主体 / 无闪底 / 画笔精细涂抹' },
    { title: '全谱 HSV 取色器', desc: '纯前端离线 2D 色板取色，实时预览贴纸流光色' },
    { title: '720P / 1080P 动态导出', desc: '自定义摆拍角度导出高清图片或动态全息视频' }
  ],
  xhsUrl: 'https://xhslink.cn/o/9xTwySJwgMD'
};

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: 'C01',
    slug: 'cathedral-sanctuary',
    title: '古典教堂漫游馆',
    enTitle: 'Sacred Cathedrals Walkthrough',
    medium: '第一人称 3D 古典教堂空间漫游',
    status: '纯静态可交互',
    stack: ['Three.js', 'WebGL2', '体积光束 / 4K 湿壁画', 'Web Audio 管风琴'],
    concept:
      '独立策展的四座第一人称古典教堂空间：收录《巴黎圣礼拜堂》《阿桑教堂 · 金辉版》《阿桑教堂 · 圣光重制版》与《维斯朝圣教堂》，支持自由漫步、四时段自然光与烛火切换、管风琴声景与摄影。',
    interactionHighlights: [
      '4 座教堂全部纯静态本地托管，支持 WASD / 触屏漫游、仰望穹顶壁画与无 UI 摄影保存。',
      '阿桑教堂两套不同光影诠释并置，维斯朝圣教堂支持高解析彩虹天顶与原创 D 大调管风琴。'
    ],
    accentPalette: ['#F59E0B', '#6366F1'],
    liveUrl: CATHEDRAL_SPACES[0].liveUrl,
    localPathNote: '4 座第一人称 3D 教堂已纯静态入库'
  },
  {
    id: 'C02',
    slug: 'monet-gallery',
    title: '莫奈沉浸艺术长廊 3.0',
    enTitle: 'Monet · Eight Worlds Rotunda',
    medium: '印象派八景圆厅 3D 交互画廊',
    status: '纯静态可交互',
    stack: ['Three.js', 'WebGL2', '纯程序化八景', '程序钢琴'],
    concept: MONET_GALLERY_EXHIBIT.concept,
    interactionHighlights: [
      '在日光与暮光双态圆厅中漫步选画，点击画框直接走入 8 幅莫奈名画三维世界。',
      '全场景仅 0.96 MB 零外链秒开，支持《印象·日出》登船游览与离地自由飞行。'
    ],
    accentPalette: ['#38BDF8', '#6366F1'],
    liveUrl: MONET_GALLERY_EXHIBIT.liveUrl,
    localPathNote: '纯静态 3D 艺术长廊已就绪：/lab-apps/monet-gallery/'
  },
  {
    id: 'C03',
    slug: 'beneath-the-light',
    title: '浮光之下 · 深海',
    enTitle: 'Beneath the Light · Deep Sea',
    medium: '实时程序化深海下潜与生物光漫游',
    status: '纯静态可交互',
    stack: ['WebGL2', '程序化水母与礁石', '0–3000m 深度光场', '声景 & 录屏'],
    concept: DEEP_SEA_EXHIBIT.concept,
    interactionHighlights: [
      '拖动深度标尺从浅海微光层一路潜入 3000 米午夜深渊，光照、水母群落与海雪实时演变。',
      '仅 0.70 MB 单文件纯程序化构建，支持影院巡航、自由探索、三套光色与实时录屏截图。'
    ],
    accentPalette: ['#06B6D4', '#4F46E5'],
    liveUrl: DEEP_SEA_EXHIBIT.liveUrl,
    localPathNote: '纯静态深海漫游已就绪：/lab-apps/beneath-the-light/'
  },
  {
    id: 'C04',
    slug: 'threejs-collection',
    title: 'Three.js 微缩世界馆',
    enTitle: 'Three.js & WebGL Diorama Corridor',
    medium: '3D 微缩建筑与花季艺术长廊',
    status: '纯静态可交互',
    stack: ['Three.js', 'WebGL2', '程序化建模', '实时昼夜光照'],
    concept:
      '收录《松隐》《蓝花楹车站》《栖庭》《悉尼蓝花楹街角》4 件独立交互式 3D 微缩景观，以光影随展漫步长廊策展呈现，支持美术馆夜场射灯与站内步入 3D 体验。',
    interactionHighlights: [
      '4 件 3D 微缩模型均已纯静态打包，支持站内沉浸步入与新窗口全屏旋转把玩。',
      '支持未来持续追加新小屋作品，数据配置驱动自动扩展展廊与平面导览尺。'
    ],
    accentPalette: ['#22D3EE', '#1D4ED8'],
    liveUrl: THREEJS_DIORAMAS[0].liveUrl,
    localPathNote: '4 件 3D 微缩世界纯静态包已全部就绪'
  },
  {
    id: 'C05',
    slug: 'cloud-typography',
    title: '云中来信',
    enTitle: 'Cloud Typography',
    medium: '浏览器实时交互艺术',
    status: '纯静态可交互',
    stack: ['HTML / CSS / JS', 'Canvas 2D / 风场粒子', 'Web Audio'],
    concept: CLOUD_LETTER_EXHIBIT.concept,
    interactionHighlights: [
      '支持晴午 / 晨曦 / 晚霞 / 暮蓝四套晴空时刻切换与 3 种诗笺排版。',
      '轻触字母化雾消散，长按拖拽白鸽携信吹散云字，支持导出 1080×1440 云中明信片。'
    ],
    accentPalette: ['#38BDF8', '#2563EB'],
    liveUrl: CLOUD_LETTER_EXHIBIT.liveUrl,
    localPathNote: '纯静态已入库：/lab-apps/cloud-typography/'
  },
  {
    id: 'C06',
    slug: 'xhs-flashcard-tool',
    title: '全息闪卡工作室',
    enTitle: 'Holographic Card Studio',
    medium: 'WebGL1 3D 创意创作工具',
    status: '纯静态可交互',
    stack: ['WebGL1 Shader', '纯前端离线', 'HSV 取色', '动态视频导出'],
    concept: HOLO_STUDIO_EXHIBIT.concept,
    interactionHighlights: [
      '与小红书全息闪卡小工具同源构建，电脑与手机浏览器均可免下载直接上传照片创作。',
      '支持 12 款光绘贴纸、5 模式自定义涂抹闪区与 720P/1080P 自定义角度导出。'
    ],
    accentPalette: ['#60A5FA', '#0EA5E9'],
    liveUrl: HOLO_STUDIO_EXHIBIT.liveUrl,
    localPathNote: '纯静态 WebGL1 工作室已就绪：/lab-apps/holographic-card/'
  }
];
