export type CollectibleId =
  | 'shujian'
  | 'fitvision'
  | 'capswriter'
  | 'pottery'
  | 'cloud'
  | 'research'
  | 'threejs'
  | 'flashcard'
  | 'daylight'
  | 'circuit'
  | 'pintu'
  | 'draw'
  | 'hana'
  | 'tidal';

export interface CollectibleSpec {
  id: CollectibleId;
  code: string;
  shortName: string;
  title: string;
  category: string;
  summary: string;
  status: string;
  to: string;
  external?: boolean;
  ctaLabel: string;
  /** Physical bounding width & height in px for Matter.js rigid body */
  w: number;
  h: number;
  chamfer: number;
}

export const COLLECTIBLES: CollectibleSpec[] = [
  {
    id: 'shujian',
    code: 'P02',
    shortName: '数见·启思',
    title: '数见·启思 · Agent 2D/3D 几何教学平台',
    category: '产品实践',
    summary: 'SymPy 校验生成 2D/3D 可交互高数课件，串联师生双端备课发布与学情诊断闭环。',
    status: '公网已上线',
    to: '/works/shujian-qisi',
    ctaLabel: '查看项目复盘',
    w: 72,
    h: 72,
    chamfer: 14
  },
  {
    id: 'fitvision',
    code: 'P03',
    shortName: 'FitVision',
    title: 'FitVision AI 试衣镜',
    category: '产品实践',
    summary: 'WebRTC 实时视频换装、数字衣橱与会话急停防漏费/无 Key 模拟降级设计。',
    status: '部署联调中',
    to: '/works/fitvision',
    ctaLabel: '查看项目复盘',
    w: 56,
    h: 78,
    chamfer: 18
  },
  {
    id: 'capswriter',
    code: 'P01',
    shortName: 'CapsWriter',
    title: 'CapsWriter-Offline 控制中心',
    category: '产品实践',
    summary: 'Windows 离线语音听写桌面控制中心、热词历史、字幕转写与可选 AI 润色。',
    status: '发行包已发布',
    to: '/works/capswriter-offline',
    ctaLabel: '查看项目复盘',
    w: 74,
    h: 60,
    chamfer: 12
  },
  {
    id: 'pottery',
    code: 'G01',
    shortName: '小陶屋 3D',
    title: '小陶屋 3D',
    category: '游戏大厅',
    summary: '在陶轮上拉坯，给陶器上釉、烧制。成品可以放进收藏架，进度保存在本机。',
    status: '公网已上线 · 01 号卡带',
    to: 'https://play.reina.wiki/?game=ceramics',
    external: true,
    ctaLabel: '进入游戏大厅开玩',
    w: 62,
    h: 74,
    chamfer: 22
  },
  {
    id: 'cloud',
    code: 'C05',
    shortName: '云中来信',
    title: '云中来信 · Cloud Typography',
    category: '互动展览',
    summary: '自定义云朵文字、风场扰动、点击消散与白鸽掠过的浏览器实时艺术网页。',
    status: '互动展品',
    to: '/lab#cloud-typography',
    ctaLabel: '进入互动展览',
    w: 82,
    h: 58,
    chamfer: 22
  },
  {
    id: 'research',
    code: 'R+',
    shortName: '科研与学术',
    title: '科研与学术 · 5 篇遥感分割论文',
    category: '科研总览',
    summary: '收录 5 篇卫星遥感甲烷羽流分割论文（含 2 篇共同一作与 1 篇 IEEE TIP 已录用）。',
    status: '5 篇论文',
    to: '/research',
    ctaLabel: '进入科研展示页',
    w: 84,
    h: 54,
    chamfer: 10
  },
  {
    id: 'threejs',
    code: 'C04',
    shortName: 'Three.js 长廊',
    title: 'Three.js 微缩世界馆',
    category: '互动展览',
    summary: '松隐、蓝花楹车站、栖庭、悉尼街角 4 件可全屏 360° 交互的 3D 微缩景观。',
    status: '纯静态可交互',
    to: '/lab#threejs-collection',
    ctaLabel: '进入互动展览',
    w: 66,
    h: 72,
    chamfer: 16
  },
  {
    id: 'flashcard',
    code: 'C06',
    shortName: '全息闪卡',
    title: '全息闪卡工作室',
    category: '互动展览',
    summary: '零依赖离线 3D 全息闪卡 WebGL 创作台，支持自定义闪区与 12 款光绘贴纸。',
    status: '纯静态可交互',
    to: '/lab#xhs-flashcard-tool',
    ctaLabel: '进入互动展览',
    w: 74,
    h: 64,
    chamfer: 12
  },
  {
    id: 'daylight',
    code: 'P04',
    shortName: 'Daylight',
    title: 'Daylight Studio 个人工作台',
    category: '产品实践',
    summary: '集项目进度、日历热力图、6 类创意编辑器与可选 OAuth MCP 于一体的可自托管工作台。',
    status: '已部署 · 自托管就绪',
    to: '/works/daylight-studio',
    ctaLabel: '查看项目复盘',
    w: 68,
    h: 66,
    chamfer: 10
  },
  {
    id: 'circuit',
    code: 'P05',
    shortName: '数字电路',
    title: '数字电路虚拟仿真实验平台',
    category: '产品实践',
    summary: '12 组标准/拓展实验、实时逻辑分析仪波形、同源双级判分与师生教研闭环。',
    status: '公网已上线',
    to: '/works/digital-circuit-lab',
    ctaLabel: '查看项目复盘',
    w: 72,
    h: 60,
    chamfer: 8
  },
  {
    id: 'pintu',
    code: 'P06',
    shortName: '趣味华容道',
    title: '趣味华容道 · 拼图微信小程序',
    category: '产品实践',
    summary: '支持自定义相册图片出题、一步步提示引导与微信云端排行的原生小游戏。',
    status: '微信小程序已上线',
    to: '/works/pintu-game',
    ctaLabel: '查看项目复盘',
    w: 68,
    h: 68,
    chamfer: 14
  },
  {
    id: 'draw',
    code: 'G02',
    shortName: '你画我猜',
    title: '你画我猜 · Draw & Guess',
    category: '游戏大厅',
    summary: '创建房间，邀请朋友一起猜词或玩绘画接龙。支持 2 至 8 人联机。',
    status: '公网已上线 · 02 号卡带',
    to: 'https://play.reina.wiki/?game=draw',
    external: true,
    ctaLabel: '进入游戏大厅开玩',
    w: 76,
    h: 62,
    chamfer: 22
  },
  {
    id: 'hana',
    code: 'G03',
    shortName: '拾花 · HANA',
    title: '拾花 · HANA · 3D 桌面花艺',
    category: '游戏大厅',
    summary: '翻开植物相册取花入浅盘剑山，实时呈现水面倒影与触水涟漪，拿起黄铜剪刀连续修剪并制作花礼贺卡。',
    status: '纯静态可玩 · 03 号卡带',
    to: 'https://play.reina.wiki/?game=hana',
    external: true,
    ctaLabel: '进入游戏大厅开玩',
    w: 68,
    h: 72,
    chamfer: 18
  },
  {
    id: 'tidal',
    code: 'G04',
    shortName: '潮汐试验场',
    title: '潮汐试验场 · 3D FPS 射击',
    category: '游戏大厅',
    summary: '守住海上能源站，切换流光、折镜与弧闪三把能量武器，瞄准失控无人机核心打出 2.5 倍暴击。',
    status: '纯静态可玩 · 04 号卡带',
    to: 'https://play.reina.wiki/?game=tidal',
    external: true,
    ctaLabel: '进入游戏大厅开玩',
    w: 72,
    h: 68,
    chamfer: 20
  }
];

const INK = '#111111';
const LIME = '#D9F94D';

/**
 * Draws a bespoke designer toy collectible object centered at (0, 0).
 * Each object has a distinct silhouette, muted natural material palette, crisp 2px ink outlines,
 * and subtle highlight/shadow shading so it feels like a real physical blind-box figure.
 */
export function drawCollectible(
  ctx: CanvasRenderingContext2D,
  id: CollectibleId,
  highlighted = false
) {
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (highlighted) {
    ctx.shadowColor = 'rgba(217, 249, 77, 0.95)';
    ctx.shadowBlur = 14;
  } else {
    ctx.shadowColor = 'rgba(17, 17, 17, 0.14)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 3;
  }

  switch (id) {
    case 'shujian': {
      // 3D Isometric Geometric Polyhedron with lime accent facet
      const r = 32;
      const pts: [number, number][] = [];
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 - Math.PI / 2;
        pts.push([Math.cos(a) * r, Math.sin(a) * r]);
      }
      // Top facet (soft ice-blue)
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(pts[5][0], pts[5][1]);
      ctx.lineTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[1][0], pts[1][1]);
      ctx.closePath();
      ctx.fillStyle = '#DBEAFE';
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Left facet (electric lime)
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(pts[3][0], pts[3][1]);
      ctx.lineTo(pts[4][0], pts[4][1]);
      ctx.lineTo(pts[5][0], pts[5][1]);
      ctx.closePath();
      ctx.fillStyle = LIME;
      ctx.fill();
      ctx.stroke();

      // Right facet (matte slate blue)
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[2][0], pts[2][1]);
      ctx.lineTo(pts[3][0], pts[3][1]);
      ctx.closePath();
      ctx.fillStyle = '#60A5FA';
      ctx.fill();
      ctx.stroke();

      // Inner math triangle + coordinate dot
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(12, 8);
      ctx.lineTo(-12, 8);
      ctx.closePath();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -14, 3, 0, Math.PI * 2);
      ctx.fillStyle = INK;
      ctx.fill();
      break;
    }

    case 'fitvision': {
      // Standing Arched Full-Length Smart Mirror with studio sheen
      ctx.fillStyle = '#E5DFD5';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      // Outer arch frame
      ctx.beginPath();
      ctx.roundRect(-24, -36, 48, 68, [24, 24, 6, 6]);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Mirror glass surface
      ctx.beginPath();
      ctx.roundRect(-18, -30, 36, 56, [18, 18, 4, 4]);
      ctx.fillStyle = '#E0ECF8';
      ctx.fill();
      ctx.stroke();

      // Diagonal mirror reflection bands
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-10, -16);
      ctx.lineTo(10, -24);
      ctx.moveTo(-12, -2);
      ctx.lineTo(12, -12);
      ctx.stroke();

      // Minimal dress silhouette inside mirror
      ctx.fillStyle = '#111111';
      ctx.beginPath();
      ctx.arc(0, -12, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-5, -5);
      ctx.lineTo(5, -5);
      ctx.lineTo(9, 16);
      ctx.lineTo(-9, 16);
      ctx.closePath();
      ctx.fill();

      // Lime kill-switch status LED dot at bottom frame
      ctx.beginPath();
      ctx.arc(13, 26, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = LIME;
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Stand base
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.roundRect(-18, 30, 36, 6, 3);
      ctx.fill();
      break;
    }

    case 'capswriter': {
      // Sculpted Mechanical Keycap with mic waves
      ctx.fillStyle = '#D6D3CB';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-34, -24, 68, 52, 11);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Raised keycap top surface
      ctx.fillStyle = '#FAF8F4';
      ctx.beginPath();
      ctx.roundRect(-27, -20, 54, 38, 8);
      ctx.fill();
      ctx.stroke();

      // CAPS legend + lime sound wave bars
      ctx.fillStyle = INK;
      ctx.font = '800 10px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('CAPS', -20, -6);

      // Voice waveform bars
      const bars = [6, 13, 18, 11, 7];
      bars.forEach((bh, i) => {
        ctx.fillStyle = i === 2 ? LIME : INK;
        ctx.beginPath();
        ctx.roundRect(-14 + i * 7, 12 - bh, 4.5, bh, 2);
        ctx.fill();
        if (i === 2) {
          ctx.strokeStyle = INK;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      });
      break;
    }

    case 'pottery': {
      // Handcrafted Terracotta Ceramic Vase with twin ears & matte glaze sheen
      ctx.fillStyle = '#D9B39B';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;

      // Twin handles
      ctx.beginPath();
      ctx.arc(-20, -6, 9, Math.PI * 0.5, Math.PI * 1.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(20, -6, 9, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.stroke();

      // Vase organic body
      ctx.beginPath();
      ctx.moveTo(-12, -32);
      ctx.lineTo(12, -32);
      ctx.bezierCurveTo(10, -18, 26, -12, 24, 10);
      ctx.bezierCurveTo(22, 26, 14, 34, 0, 34);
      ctx.bezierCurveTo(-14, 34, -22, 26, -24, 10);
      ctx.bezierCurveTo(-26, -12, -10, -18, -12, -32);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Celadon ceramic glaze drip stripe
      ctx.fillStyle = '#C7DDE0';
      ctx.beginPath();
      ctx.moveTo(-22, 4);
      ctx.quadraticCurveTo(0, 12, 22, 4);
      ctx.lineTo(20, 15);
      ctx.quadraticCurveTo(0, 22, -20, 15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Rim ellipse
      ctx.fillStyle = '#B88D73';
      ctx.beginPath();
      ctx.ellipse(0, -32, 13, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Glaze highlight
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-13, -6);
      ctx.quadraticCurveTo(-16, 4, -12, 14);
      ctx.stroke();
      break;
    }

    case 'cloud': {
      // Fluffy Cloud cradling a sky-blue Wax-Sealed Letter
      // Envelope tucked slightly behind top-right
      ctx.save();
      ctx.rotate(0.14);
      ctx.fillStyle = '#C9E4FA';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-24, -26, 48, 32, 5);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.beginPath();
      ctx.moveTo(-23, -24);
      ctx.lineTo(0, -8);
      ctx.lineTo(23, -24);
      ctx.stroke();
      // Tiny lime wax seal
      ctx.beginPath();
      ctx.arc(0, -10, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = LIME;
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Foreground puffy cloud
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-26, 22);
      ctx.arc(-22, 10, 13, Math.PI * 0.5, Math.PI * 1.45);
      ctx.arc(-5, 2, 16, Math.PI * 1.1, Math.PI * 1.9);
      ctx.arc(16, 7, 14, Math.PI * 1.2, Math.PI * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'research': {
      // Earth Observation Methane Satellite (solar wings + optical sensor drum)
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;

      // Left & Right Solar Wings (muted aerospace blue-slate)
      ctx.fillStyle = '#93B4D8';
      ctx.beginPath();
      ctx.roundRect(-40, -14, 24, 28, 4);
      ctx.roundRect(16, -14, 24, 28, 4);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Solar grid lines
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-28, -14);
      ctx.lineTo(-28, 14);
      ctx.moveTo(-40, 0);
      ctx.lineTo(-16, 0);
      ctx.moveTo(28, -14);
      ctx.lineTo(28, 14);
      ctx.moveTo(16, 0);
      ctx.lineTo(40, 0);
      ctx.stroke();

      // Central bus body
      ctx.lineWidth = 2;
      ctx.fillStyle = '#F7F7F2';
      ctx.beginPath();
      ctx.roundRect(-16, -20, 32, 36, 7);
      ctx.fill();
      ctx.stroke();

      // Hyperspectral optical lens pointing down
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(0, -2, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = LIME;
      ctx.beginPath();
      ctx.arc(0, -2, 4, 0, Math.PI * 2);
      ctx.fill();

      // Dish antenna bottom
      ctx.beginPath();
      ctx.moveTo(-8, 16);
      ctx.lineTo(0, 24);
      ctx.lineTo(8, 16);
      ctx.stroke();
      break;
    }

    case 'threejs': {
      // Crystal Faceted Diamond Prism
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -33);
      ctx.lineTo(28, -4);
      ctx.lineTo(0, 33);
      ctx.lineTo(-28, -4);
      ctx.closePath();
      ctx.fillStyle = '#CFE8F7';
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Inner crystal facets
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(0, -33);
      ctx.lineTo(-10, -4);
      ctx.lineTo(-28, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#A7D3EC';
      ctx.beginPath();
      ctx.moveTo(0, 33);
      ctx.lineTo(10, -4);
      ctx.lineTo(28, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Glowing lime core
      ctx.fillStyle = LIME;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(10, -4);
      ctx.lineTo(0, 14);
      ctx.lineTo(-10, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'flashcard': {
      // Fanned Trio of Designer Flashcards
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;

      // Back card left
      ctx.save();
      ctx.rotate(-0.18);
      ctx.fillStyle = '#E8DFD3';
      ctx.beginPath();
      ctx.roundRect(-24, -24, 42, 52, 7);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Back card right
      ctx.save();
      ctx.rotate(0.18);
      ctx.fillStyle = LIME;
      ctx.beginPath();
      ctx.roundRect(-18, -24, 42, 52, 7);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Front hero card
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(-21, -26, 42, 52, 7);
      ctx.fill();
      ctx.stroke();

      // Card inner visual block + text lines
      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath();
      ctx.roundRect(-15, -20, 30, 20, 4);
      ctx.fill();
      ctx.fillStyle = INK;
      ctx.fillRect(-15, 6, 22, 3);
      ctx.fillRect(-15, 13, 15, 3);
      break;
    }

    case 'daylight': {
      // Spiral Desk Calendar with Heatmap Squares
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(-30, -24, 60, 54, 10);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Top dark header strip
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.roundRect(-30, -24, 60, 16, [10, 10, 0, 0]);
      ctx.fill();

      // Binding rings
      ctx.fillStyle = '#E5E7EB';
      [-16, 0, 16].forEach((rx) => {
        ctx.beginPath();
        ctx.roundRect(rx - 3, -31, 6, 13, 3);
        ctx.fill();
        ctx.stroke();
      });

      // Heatmap 4x3 squares
      const activeCells = [1, 2, 5, 6, 7, 10];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          const idx = r * 4 + c;
          ctx.fillStyle = activeCells.includes(idx) ? LIME : '#ECECE6';
          ctx.beginPath();
          ctx.roundRect(-22 + c * 11.5, -2 + r * 9.5, 9, 7.5, 2);
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      break;
    }

    case 'circuit': {
      // IC Logic Chip with metallic pins
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;

      // Metallic pins left & right + top & bottom
      ctx.fillStyle = '#CBD5E1';
      [-14, -5, 4, 13].forEach((py) => {
        ctx.fillRect(-35, py - 2.5, 11, 5);
        ctx.strokeRect(-35, py - 2.5, 11, 5);
        ctx.fillRect(24, py - 2.5, 11, 5);
        ctx.strokeRect(24, py - 2.5, 11, 5);
      });

      // Dark IC package body
      ctx.fillStyle = '#1E242B';
      ctx.beginPath();
      ctx.roundRect(-24, -26, 48, 52, 7);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Notch + logic wave trace
      ctx.beginPath();
      ctx.arc(0, -26, 5, 0, Math.PI);
      ctx.fillStyle = '#475569';
      ctx.fill();

      ctx.strokeStyle = LIME;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-15, 6);
      ctx.lineTo(-9, 6);
      ctx.lineTo(-9, -6);
      ctx.lineTo(1, -6);
      ctx.lineTo(1, 6);
      ctx.lineTo(9, 6);
      ctx.lineTo(9, -6);
      ctx.lineTo(15, -6);
      ctx.stroke();
      break;
    }

    case 'pintu': {
      // Interlocking Jigsaw Puzzle Piece
      ctx.fillStyle = '#EFE3A8';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;

      ctx.beginPath();
      ctx.moveTo(-22, -22);
      // Top tab out
      ctx.lineTo(-7, -22);
      ctx.arc(0, -28, 7.5, Math.PI * 0.85, Math.PI * 0.15, false);
      ctx.lineTo(22, -22);
      // Right tab out
      ctx.lineTo(22, -7);
      ctx.arc(28, 0, 7.5, Math.PI * 1.35, Math.PI * 0.65, false);
      ctx.lineTo(22, 22);
      // Bottom flat
      ctx.lineTo(-22, 22);
      // Left socket in
      ctx.lineTo(-22, 7);
      ctx.arc(-16, 0, 7, Math.PI * 0.6, Math.PI * 1.4, true);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Minimal graphic inner dot & corner mark
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(4, 2, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = LIME;
      ctx.beginPath();
      ctx.arc(-6, -8, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'draw': {
      // Artist Palette with Paint Daubs & Brush
      ctx.fillStyle = '#EFE6D8';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;

      ctx.beginPath();
      ctx.ellipse(-2, 2, 33, 25, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Thumb hole
      ctx.fillStyle = '#F7F7F2';
      ctx.beginPath();
      ctx.arc(14, 11, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Muted paint daubs
      const daubs: [number, number, string][] = [
        [-18, -5, '#E07A5F'],
        [-5, -12, LIME],
        [10, -10, '#60A5FA'],
        [-15, 11, '#111111']
      ];
      daubs.forEach(([dx, dy, col]) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(dx, dy, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });

      // Diagonal wooden brush
      ctx.save();
      ctx.rotate(-0.62);
      ctx.fillStyle = '#111111';
      ctx.beginPath();
      ctx.roundRect(-24, -26, 48, 5.5, 2.5);
      ctx.fill();
      ctx.fillStyle = LIME;
      ctx.beginPath();
      ctx.moveTo(24, -26);
      ctx.lineTo(34, -23);
      ctx.lineTo(24, -20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      break;
    }

    case 'hana': {
      // Shallow Ceramic Suiban Ikebana Bowl with Blooming Pink Flower & Sage Leaves
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;

      // Graceful curved woody stem rising from water bowl
      ctx.beginPath();
      ctx.moveTo(-2, 16);
      ctx.quadraticCurveTo(-8, -2, 2, -16);
      ctx.moveTo(-4, 6);
      ctx.quadraticCurveTo(10, -4, 18, -11);
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Two muted sage-green botanical leaves
      ctx.fillStyle = '#9BC48E';
      ctx.beginPath();
      ctx.ellipse(-14, 1, 10, 4.5, -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(15, 2, 9, 4, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Side pink flower bud
      ctx.fillStyle = '#F472B6';
      ctx.beginPath();
      ctx.arc(19, -12, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Main 5-petal layered sakura-peony blossom
      ctx.fillStyle = '#F7B2C4';
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
        const px = 2 + Math.cos(a) * 9.5;
        const py = -18 + Math.sin(a) * 9.5;
        ctx.beginPath();
        ctx.arc(px, py, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      // Golden-lime stamen center
      ctx.fillStyle = LIME;
      ctx.beginPath();
      ctx.arc(2, -18, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Shallow porcelain suiban dish at bottom
      ctx.fillStyle = '#FAF6F0';
      ctx.beginPath();
      ctx.moveTo(-28, 14);
      ctx.lineTo(28, 14);
      ctx.quadraticCurveTo(26, 31, 14, 33);
      ctx.lineTo(-14, 33);
      ctx.quadraticCurveTo(-26, 31, -28, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Calm celadon water ellipse inside rim
      ctx.fillStyle = '#CFE8F7';
      ctx.beginPath();
      ctx.ellipse(0, 14, 28, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Tiny water ripple arc
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(-2, 14, 11, 0.2, Math.PI * 0.85);
      ctx.stroke();
      break;
    }

    case 'tidal': {
      // Sector 07 Glowing-Core Tactical Drone (crimson armor fins + cyan halo + amber eye)
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;

      // Outer glowing cyan energy ring behind chassis
      ctx.strokeStyle = '#7DD3FC';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 27, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;

      // 4 angled armored wing pods (crimson-orange + gold tips)
      const wingAngles = [-Math.PI * 0.78, -Math.PI * 0.22, Math.PI * 0.22, Math.PI * 0.78];
      wingAngles.forEach((ang, i) => {
        ctx.save();
        ctx.rotate(ang);
        ctx.fillStyle = i < 2 ? '#E85D3F' : '#263448';
        ctx.beginPath();
        ctx.roundRect(14, -7, 19, 14, 4);
        ctx.fill();
        ctx.stroke();
        // Tactical gold stripe on upper armor wings
        if (i < 2) {
          ctx.fillStyle = '#FFCA36';
          ctx.fillRect(22, -4, 6, 8);
          ctx.strokeRect(22, -4, 6, 8);
        }
        ctx.restore();
      });

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Dark naval-slate armored core sphere
      ctx.fillStyle = '#1B2838';
      ctx.beginPath();
      ctx.arc(0, 0, 21, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Inner metallic bezel ring
      ctx.fillStyle = '#33465D';
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Glowing amber-orange weakpoint core (2.5x crit!)
      ctx.fillStyle = '#FF8A3D';
      ctx.beginPath();
      ctx.arc(0, 0, 10.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Hot gold center + crisp specular gleam
      ctx.fillStyle = '#FFCA36';
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-3.5, -3.5, 2.4, 0, Math.PI * 2);
      ctx.fill();

      // Top gold antenna chevron
      ctx.fillStyle = '#FFCA36';
      ctx.beginPath();
      ctx.roundRect(-6, -26, 12, 6, 3);
      ctx.fill();
      ctx.stroke();
      break;
    }
  }

  ctx.restore();
}
