import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, Moon, QrCode, Sun, Waves } from 'lucide-react';
import { GalleryCorridorSection } from '../components/GalleryCorridorSection';
import { PageAmbientBackdrop } from '../components/PageAmbientBackdrop';
import { StatusBadge } from '../components/StatusBadge';
import { XhsQrModal } from '../components/XhsQrModal';
import {
  CATHEDRAL_SPACES,
  CLOUD_LETTER_EXHIBIT,
  DEEP_SEA_EXHIBIT,
  HOLO_STUDIO_EXHIBIT,
  MONET_GALLERY_EXHIBIT,
  THREEJS_DIORAMAS
} from '../data/creativeLab';

const SKY_PRESETS = {
  noon: {
    label: '晴午',
    bg: 'radial-gradient(circle at 26% 74%, rgba(255,255,255,0.45), transparent 46%), radial-gradient(circle at 74% 36%, rgba(255,255,255,0.32), transparent 50%), linear-gradient(160deg, #4F9BE6 0%, #8BC7F4 54%, #DCF0FE 100%)'
  },
  dawn: {
    label: '晨曦',
    bg: 'radial-gradient(circle at 24% 72%, rgba(255,248,236,0.5), transparent 48%), radial-gradient(circle at 78% 32%, rgba(248,214,226,0.36), transparent 52%), linear-gradient(160deg, #6E93CF 0%, #C8A7C8 55%, #FCEBD9 100%)'
  },
  sunset: {
    label: '晚霞',
    bg: 'radial-gradient(circle at 28% 76%, rgba(255,220,178,0.48), transparent 48%), radial-gradient(circle at 72% 30%, rgba(235,148,142,0.32), transparent 50%), linear-gradient(160deg, #475A92 0%, #C97D7C 52%, #F4C48E 100%)'
  },
  dusk: {
    label: '暮蓝',
    bg: 'radial-gradient(circle at 26% 72%, rgba(164,196,238,0.28), transparent 48%), radial-gradient(circle at 74% 34%, rgba(114,148,204,0.24), transparent 52%), linear-gradient(160deg, #1D2B4A 0%, #344E82 54%, #6C86B8 100%)'
  }
} as const;

type SkyKey = keyof typeof SKY_PRESETS;

const CLOUD_WORDS = 'Letters in the Clouds'.split('');

export function LabPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const skyCardRef = useRef<HTMLDivElement | null>(null);

  // Interactive mood states for Monet Rotunda (C02) & Deep Sea (C03)
  const [monetMode, setMonetMode] = useState<'day' | 'night'>('day');
  const [deepSeaMode, setDeepSeaMode] = useState<'sunlight' | 'abyss'>('sunlight');

  // C05 state (interactive wind & mist cloud letters)
  const [skyKey, setSkyKey] = useState<SkyKey>('noon');
  const [skyCursor, setSkyCursor] = useState<{ x: number; y: number } | null>(null);
  const [dispersedIdx, setDispersedIdx] = useState<number[]>([]);
  const [activeQrExhibit, setActiveQrExhibit] = useState<{
    title: string;
    qrImage?: string;
    xhsUrl?: string;
  } | null>(null);

  useEffect(() => {
    if (dispersedIdx.length === 0) return;
    const timer = window.setTimeout(() => {
      setDispersedIdx([]);
    }, 4200);
    return () => window.clearTimeout(timer);
  }, [dispersedIdx]);

  const handleSkyMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSkyCursor({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height
    });
  };

  const toggleCloudLetter = (idx: number) => {
    setDispersedIdx((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  // C05 Holo 3D tilt state
  const [holoStyle, setHoloStyle] = useState<{
    transform: string;
    sheenOpacity: number;
    sheenPos: string;
  }>({
    transform: 'rotateX(0deg) rotateY(0deg) scale(1)',
    sheenOpacity: 0,
    sheenPos: '50% 50%'
  });

  // Entrance animations
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.lab-hero-anim', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
      gsap.from('.lab-hall-anim', {
        y: 28,
        opacity: 0,
        duration: 0.68,
        stagger: 0.12,
        delay: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const handleHoloMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 18;
    const ry = (px - 0.5) * 22;
    setHoloStyle({
      transform: `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) scale(1.03)`,
      sheenOpacity: 0.92,
      sheenPos: `${Math.round(px * 100)}% ${Math.round(py * 100)}%`
    });
  };

  const handleHoloLeave = () => {
    setHoloStyle({
      transform: 'rotateX(0deg) rotateY(0deg) scale(1)',
      sheenOpacity: 0,
      sheenPos: '50% 50%'
    });
  };

  const currentSky = SKY_PRESETS[skyKey];

  const hallAnchors = [
    { num: '01', label: '古典教堂漫游馆', meta: '4 座教堂', href: '#cathedral-sanctuary' },
    { num: '02', label: '莫奈艺术长廊', meta: '八景圆厅', href: `#${MONET_GALLERY_EXHIBIT.slug}` },
    { num: '03', label: '浮光之下 · 深海', meta: '3000m 潜航', href: `#${DEEP_SEA_EXHIBIT.slug}` },
    { num: '04', label: '微缩世界馆', meta: '4 件微缩', href: '#threejs-collection' },
    { num: '05', label: '云中来信', meta: '晴空云字', href: `#${CLOUD_LETTER_EXHIBIT.slug}` },
    { num: '06', label: '全息闪卡工作室', meta: 'WebGL 闪卡', href: `#${HOLO_STUDIO_EXHIBIT.slug}` }
  ];

  return (
    <PageAmbientBackdrop watermarkTop="EXHIBITION · LAB" watermarkBottom="WEBGL & INTERACTIVE ART">
      <div ref={pageRef}>
        {/* Header Band */}
        <div className="border-b border-[#111111]/15 pt-28 pb-10">
          <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="lab-hero-anim font-mono-tech text-xs font-semibold tracking-[0.14em] text-[#52525B]">
                  INTERACTIVE EXHIBITION · C01–C06
                </div>
                <h1 className="lab-hero-anim font-display mt-2 text-4xl font-black text-[#111111] sm:text-6xl">
                  互动展览 Exhibition
                </h1>
              </div>
              <p className="lab-hero-anim max-w-xl text-sm leading-relaxed text-[#52525B] sm:text-[15px]">
                六座可在浏览器全屏直开的纯静态 WebGL 与交互艺术展厅，涵盖古典建筑漫游、印象派圆厅、深海潜航、微缩世界与轻量创作工具。
              </p>
            </div>

            <div className="mt-4"><a href="https://github.com/qianxiaohuaqi-design/reina-web-exhibitions" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-bold border-[#111111] text-[#111111] hover:bg-[#D9F94D]">展览 GitHub 源码 ↗</a></div>

            {/* Museum Floor Index Directory (2x3 architectural hairline grid) */}
            <nav
              aria-label="展厅快速跳转"
              className="lab-hero-anim mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-[#111111]/15 bg-white/80 backdrop-blur-sm sm:grid-cols-3"
            >
              {hallAnchors.map((hall, idx) => (
                <a
                  key={hall.num}
                  href={hall.href}
                  className={`group flex flex-col justify-between gap-2 px-4 py-3.5 transition-colors duration-200 hover:bg-[#111111] hover:text-white ${
                    idx % 2 === 0 ? 'border-r border-[#111111]/10' : 'sm:border-r sm:border-[#111111]/10'
                  } ${idx % 3 === 2 ? 'sm:border-r-0' : ''} ${
                    idx < 4 ? 'border-b border-[#111111]/10' : ''
                  } ${idx >= 3 ? 'sm:border-b-0' : ''}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] font-bold tracking-[0.14em] text-[#71717A] transition-colors group-hover:text-[#D9F94D]">
                      HALL {hall.num}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[#71717A] transition-colors group-hover:text-white/65">
                      {hall.meta}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[13px] font-bold tracking-tight text-[#111111] transition-colors group-hover:text-white sm:text-sm">
                      {hall.label}
                    </span>
                    <ArrowDownRight className="h-3.5 w-3.5 shrink-0 text-[#A1A1AA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#D9F94D]" />
                  </div>
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mx-auto max-w-[1360px] space-y-20 px-6 pt-12 pb-24 sm:px-10">
          {/* ==================== HALL 01 · C01 古典教堂漫游馆 ==================== */}
          <GalleryCorridorSection
            id="cathedral-sanctuary"
            eyebrow="HALL 01 · C01 · SACRED CATHEDRALS WALKTHROUGH"
            title="古典教堂漫游馆 · 第一人称神圣空间"
            description="独立策展的四座第一人称古典教堂：巴黎圣礼拜堂、慕尼黑阿桑教堂两套不同光影诠释版本以及巴伐利亚维斯朝圣教堂，支持 WASD / 触屏漫步、四时段自然光与烛火切换、程序化管风琴声景与构图摄影。"
            items={CATHEDRAL_SPACES}
            allLabel="全部教堂"
            railSubtitle="FIRST-PERSON WEBGL2 WALKTHROUGH"
            dayToggleLabel="圣光 / 日光"
            nightToggleLabel="烛火 / 月夜"
            ctaLabel="全屏步入教堂"
            futureSlotLabel="未来新教堂展墙"
          />

          {/* ==================== HALL 02 · C02 莫奈沉浸艺术长廊 3.0 ==================== */}
          <section id={MONET_GALLERY_EXHIBIT.slug} className="lab-hall-anim scroll-mt-24 space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="font-mono-tech text-xs font-bold tracking-[0.14em] text-[#52525B]">
                  HALL 02 · {MONET_GALLERY_EXHIBIT.id} · IMPRESSIONIST ART GALLERY
                </div>
                <h2 className="font-display mt-1 text-2xl font-black text-[#111111] sm:text-3xl">
                  {MONET_GALLERY_EXHIBIT.title} · {MONET_GALLERY_EXHIBIT.enTitle}
                </h2>
              </div>
              <StatusBadge status={MONET_GALLERY_EXHIBIT.status} tone="light" />
            </div>

            <article className="grid overflow-hidden rounded-[26px] border-2 border-[#111111] bg-white shadow-[0_18px_44px_rgba(17,17,17,0.08)] lg:grid-cols-12">
              {/* Left Monet Rotunda Day/Twilight interactive preview */}
              <div
                className={`relative flex flex-col justify-between border-b-2 border-[#111111] p-5 transition-colors duration-500 sm:p-7 lg:col-span-6 lg:border-r-2 lg:border-b-0 ${
                  monetMode === 'day' ? 'bg-[#EEF3F7]' : 'bg-[#121827]'
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className={`font-mono-tech text-[11px] font-bold tracking-[0.12em] ${
                      monetMode === 'day' ? 'text-[#334155]' : 'text-[#CBD5E1]'
                    }`}
                  >
                    {monetMode === 'day' ? 'DAYLIGHT ROTUNDA · 日光圆厅' : 'TWILIGHT ROTUNDA · 暮光圆厅'}
                  </span>
                  <div className="inline-flex items-center gap-1 rounded-full border border-[#111111]/15 bg-white/85 p-1 backdrop-blur-md">
                    <button
                      type="button"
                      onClick={() => setMonetMode('day')}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                        monetMode === 'day'
                          ? 'bg-[#111111] text-[#D9F94D]'
                          : 'text-[#334155] hover:bg-[#111111]/5'
                      }`}
                    >
                      <Sun className="h-3 w-3" />
                      <span>日光</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMonetMode('night')}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                        monetMode === 'night'
                          ? 'bg-[#111111] text-[#D9F94D]'
                          : 'text-[#334155] hover:bg-[#111111]/5'
                      }`}
                    >
                      <Moon className="h-3 w-3" />
                      <span>暮光</span>
                    </button>
                  </div>
                </div>

                <a
                  href={MONET_GALLERY_EXHIBIT.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="全屏步入莫奈沉浸艺术长廊 3.0 八景圆厅"
                  className="group relative block overflow-hidden rounded-[18px] border border-[#111111]/15 bg-[#0F172A] shadow-[0_18px_40px_rgba(17,17,17,0.16)]"
                >
                  <img
                    src={monetMode === 'day' ? MONET_GALLERY_EXHIBIT.dayImage : MONET_GALLERY_EXHIBIT.nightImage}
                    alt={
                      monetMode === 'day'
                        ? '莫奈沉浸艺术长廊 3.0 日光八景圆厅实机效果'
                        : '莫奈沉浸艺术长廊 3.0 暮光八景圆厅实机效果'
                    }
                    loading="lazy"
                    className="block aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-[#111111] bg-[#D9F94D] px-3 py-1 text-[11px] font-black text-[#111111] shadow-md transition-transform duration-300 group-hover:translate-x-0.5">
                    <span>点击步入八景圆厅</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </div>
                </a>

                <div
                  className={`mt-4 flex flex-wrap items-center justify-between gap-2 text-xs ${
                    monetMode === 'day' ? 'text-[#475569]' : 'text-[#94A3B8]'
                  }`}
                >
                  <span className="font-mono-tech font-semibold">
                    THREE.JS · 8 INTERACTIVE PAINTING WORLDS
                  </span>
                  <span>点击画框走入画中 · 登船游览 · 自由飞行</span>
                </div>
              </div>

              {/* Right curatorial panel */}
              <div className="flex flex-col justify-between gap-6 bg-white p-7 sm:p-8 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tech rounded-full bg-[#111111] px-3 py-0.5 text-xs font-bold text-[#D9F94D]">
                      {MONET_GALLERY_EXHIBIT.badge}
                    </span>
                    <span className="rounded-full border border-[#111111]/15 bg-[#EEF3F7] px-3 py-0.5 text-xs font-medium text-[#334155]">
                      独立艺术长廊 · 零外链秒开
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-2xl font-black text-[#111111] sm:text-[1.7rem]">
                    {MONET_GALLERY_EXHIBIT.subtitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B4B48]">
                    {MONET_GALLERY_EXHIBIT.concept}
                  </p>

                  <div className="mt-5 grid gap-2.5 text-xs sm:grid-cols-2">
                    {MONET_GALLERY_EXHIBIT.features.map((feat) => (
                      <div
                        key={feat.title}
                        className="rounded-xl border border-[#111111]/10 bg-[#F8FAFC] p-3.5"
                      >
                        <div className="font-bold text-[#111111]">{feat.title}</div>
                        <div className="mt-1 leading-relaxed text-[#52525B]">{feat.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-[#111111]/10 pt-5">
                  <a
                    href={MONET_GALLERY_EXHIBIT.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-tactile inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-[#111111] px-5 py-2.5 text-xs font-bold text-[#D9F94D] hover:bg-[#D9F94D] hover:text-[#111111]"
                  >
                    <span>全屏步入莫奈八景圆厅</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          </section>

          {/* ==================== HALL 03 · C03 浮光之下 · 深海 ==================== */}
          <section id={DEEP_SEA_EXHIBIT.slug} className="lab-hall-anim scroll-mt-24 space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="font-mono-tech text-xs font-bold tracking-[0.14em] text-[#52525B]">
                  HALL 03 · {DEEP_SEA_EXHIBIT.id} · PROCEDURAL DEEP SEA VOYAGE
                </div>
                <h2 className="font-display mt-1 text-2xl font-black text-[#111111] sm:text-3xl">
                  {DEEP_SEA_EXHIBIT.title} · {DEEP_SEA_EXHIBIT.enTitle}
                </h2>
              </div>
              <StatusBadge status={DEEP_SEA_EXHIBIT.status} tone="light" />
            </div>

            <article className="grid overflow-hidden rounded-[26px] border-2 border-[#111111] bg-[#041426] text-white shadow-[0_18px_46px_rgba(4,20,38,0.28)] lg:grid-cols-12">
              {/* Left Deep Sea Sunlight/Abyss interactive preview */}
              <div
                className="relative flex flex-col justify-between border-b-2 border-white/10 p-5 sm:p-7 lg:col-span-6 lg:border-r-2 lg:border-b-0"
                style={{
                  background:
                    deepSeaMode === 'sunlight'
                      ? 'radial-gradient(circle at 28% 12%, rgba(56, 189, 248, 0.28), transparent 56%), #06213B'
                      : 'radial-gradient(circle at 65% 22%, rgba(99, 102, 241, 0.26), transparent 56%), #030C1A'
                }}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] font-bold tracking-[0.12em] text-cyan-200/90">
                    {deepSeaMode === 'sunlight'
                      ? 'EPIPELAGIC · 0–200M 浅海微光层'
                      : 'BATHYPELAGIC · 3000M 午夜深渊'}
                  </span>
                  <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/35 p-1 backdrop-blur-md">
                    <button
                      type="button"
                      onClick={() => setDeepSeaMode('sunlight')}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                        deepSeaMode === 'sunlight'
                          ? 'bg-[#D9F94D] text-[#111111]'
                          : 'text-white/80 hover:bg-white/10'
                      }`}
                    >
                      <Sun className="h-3 w-3" />
                      <span>浅海微光</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeepSeaMode('abyss')}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                        deepSeaMode === 'abyss'
                          ? 'bg-[#D9F94D] text-[#111111]'
                          : 'text-white/80 hover:bg-white/10'
                      }`}
                    >
                      <Waves className="h-3 w-3" />
                      <span>午夜深渊</span>
                    </button>
                  </div>
                </div>

                <a
                  href={DEEP_SEA_EXHIBIT.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="全屏潜入浮光之下深海实时世界"
                  className="group relative block overflow-hidden rounded-[18px] border border-white/15 bg-[#020A16] shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
                >
                  <img
                    src={
                      deepSeaMode === 'sunlight'
                        ? DEEP_SEA_EXHIBIT.sunlightImage
                        : DEEP_SEA_EXHIBIT.abyssImage
                    }
                    alt={
                      deepSeaMode === 'sunlight'
                        ? '浮光之下深海浅海微光层实机效果'
                        : '浮光之下深海午夜深渊发光水母实机效果'
                    }
                    loading="lazy"
                    className="block aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-[#111111] bg-[#D9F94D] px-3 py-1 text-[11px] font-black text-[#111111] shadow-md transition-transform duration-300 group-hover:translate-x-0.5">
                    <span>点击下潜深海世界</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </div>
                </a>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-cyan-100/75">
                  <span className="font-mono-tech font-semibold">
                    WEBGL2 · 0–3000M BIOLUMINESCENT OCEAN
                  </span>
                  <span>影院巡航 · 自由探索 · 深海声景与录屏</span>
                </div>
              </div>

              {/* Right dark ocean curatorial panel */}
              <div className="flex flex-col justify-between gap-6 p-7 sm:p-8 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tech rounded-full bg-[#D9F94D] px-3 py-0.5 text-xs font-bold text-[#111111]">
                      {DEEP_SEA_EXHIBIT.badge}
                    </span>
                    <span className="rounded-full border border-cyan-300/25 bg-cyan-400/10 px-3 py-0.5 text-xs font-medium text-cyan-100">
                      单文件零依赖 · 实时生物光
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-2xl font-black text-white sm:text-[1.7rem]">
                    {DEEP_SEA_EXHIBIT.subtitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-200/80">
                    {DEEP_SEA_EXHIBIT.concept}
                  </p>

                  <div className="mt-5 grid gap-2.5 text-xs sm:grid-cols-2">
                    {DEEP_SEA_EXHIBIT.features.map((feat) => (
                      <div
                        key={feat.title}
                        className="rounded-xl border border-white/12 bg-white/5 p-3.5"
                      >
                        <div className="font-bold text-[#D9F94D]">{feat.title}</div>
                        <div className="mt-1 leading-relaxed text-slate-300/80">{feat.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-white/12 pt-5">
                  <a
                    href={DEEP_SEA_EXHIBIT.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-tactile inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] border-[#D9F94D] bg-[#D9F94D] px-5 py-2.5 text-xs font-black text-[#111111] hover:border-white hover:bg-white"
                  >
                    <span>全屏潜入浮光之下</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          </section>

          {/* ==================== HALL 04 · C04 Three.js 微缩世界馆 ==================== */}
          <GalleryCorridorSection
            id="threejs-collection"
            eyebrow="HALL 04 · C04 · MOOD-LIT GALLERY CORRIDOR"
            title="Three.js 微缩世界馆 · 光影漫步长廊"
            description="独立呈现 4 件微缩宅邸与花季街景：切换模型时展厅氛围光同步流转，支持「白昼展厅 / 美术馆夜场」切换，点击即全屏 360° 交互把玩。"
            items={THREEJS_DIORAMAS}
            allLabel="全部微缩世界"
            railSubtitle="THREE.JS DIORAMA"
            dayToggleLabel="白昼展厅"
            nightToggleLabel="美术馆夜场"
            ctaLabel="全屏进入 3D 展室"
            futureSlotLabel="未来新小屋展墙"
          />

          {/* ==================== HALL 05 · C05 云中来信 ==================== */}
          <section id={CLOUD_LETTER_EXHIBIT.slug} className="lab-hall-anim scroll-mt-24 space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="font-mono-tech text-xs font-bold tracking-[0.14em] text-[#52525B]">
                  HALL 05 · {CLOUD_LETTER_EXHIBIT.id}
                </div>
                <h2 className="font-display mt-1 text-2xl font-black text-[#111111] sm:text-3xl">
                  {CLOUD_LETTER_EXHIBIT.title} · {CLOUD_LETTER_EXHIBIT.enTitle}
                </h2>
              </div>
              <StatusBadge status={CLOUD_LETTER_EXHIBIT.status} tone="light" />
            </div>

            <article className="grid overflow-hidden rounded-[26px] border-2 border-[#111111] bg-white shadow-[0_14px_36px_rgba(17,17,17,0.06)] lg:grid-cols-12">
              {/* Left interactive sky canvas: ONLY top-right 4 sky pills + interactive center cloud typography */}
              <div
                ref={skyCardRef}
                onMouseMove={handleSkyMove}
                onMouseLeave={() => setSkyCursor(null)}
                className="relative flex min-h-[310px] flex-col justify-between overflow-hidden p-6 transition-all duration-500 sm:p-7 lg:col-span-6"
                style={{ background: currentSky.bg }}
              >
                {/* Soft drifting ambient cloud wisps */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-64 rounded-full bg-white/25 blur-3xl transition-transform duration-700"
                  style={{
                    transform: skyCursor
                      ? `translate(${(skyCursor.x - 0.5) * -18}px, ${(skyCursor.y - 0.5) * -10}px)`
                      : 'translate(0px, 0px)'
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-10 -right-8 h-36 w-52 rounded-full bg-white/20 blur-3xl transition-transform duration-700"
                  style={{
                    transform: skyCursor
                      ? `translate(${(skyCursor.x - 0.5) * 20}px, ${(skyCursor.y - 0.5) * 12}px)`
                      : 'translate(0px, 0px)'
                  }}
                />

                {/* Top-right ONLY: 4 sky mood pills */}
                <div className="relative z-10 flex justify-end">
                  <div className="flex items-center gap-1 rounded-full bg-black/25 p-1 backdrop-blur-md">
                    {(Object.keys(SKY_PRESETS) as SkyKey[]).map((key) => {
                      const active = key === skyKey;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setSkyKey(key)}
                          className={`rounded-full px-2.5 py-1 text-xs font-bold transition ${
                            active
                              ? 'bg-white text-[#111111]'
                              : 'text-white/90 hover:bg-white/20'
                          }`}
                        >
                          {SKY_PRESETS[key].label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Center interactive cloud typography: reacts to cursor wind & click-to-mist */}
                <div className="relative z-10 my-auto py-8 text-center select-none">
                  <div className="font-display inline-flex flex-wrap items-center justify-center text-2xl font-bold tracking-[0.12em] text-white sm:text-3xl">
                    {CLOUD_WORDS.map((ch, idx) => {
                      if (ch === ' ') {
                        return <span key={`sp-${idx}`} className="inline-block w-2.5 sm:w-3" />;
                      }
                      const isDispersed = dispersedIdx.includes(idx);
                      const charPosX = (idx + 0.5) / CLOUD_WORDS.length;
                      let dx = 0;
                      let dy = 0;
                      let rot = 0;
                      let blur = 0;
                      if (skyCursor && !isDispersed) {
                        const distX = charPosX - skyCursor.x;
                        const distY = 0.5 - skyCursor.y;
                        const dist = Math.hypot(distX, distY * 0.8);
                        if (dist < 0.28) {
                          const force = (1 - dist / 0.28) * 16;
                          dx = (distX >= 0 ? 1 : -1) * force * 0.9;
                          dy = (distY >= 0 ? 1 : -1) * force * 0.7 - force * 0.25;
                          rot = (distX >= 0 ? 1 : -1) * force * 0.55;
                          blur = (1 - dist / 0.28) * 1.4;
                        }
                      }
                      return (
                        <span
                          key={`ch-${idx}`}
                          role="button"
                          tabIndex={0}
                          onClick={() => toggleCloudLetter(idx)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              toggleCloudLetter(idx);
                            }
                          }}
                          style={{
                            display: 'inline-block',
                            cursor: 'pointer',
                            textShadow:
                              '0 0 18px rgba(255,255,255,0.95), 0 4px 26px rgba(255,255,255,0.65)',
                            transform: isDispersed
                              ? `translate(${(idx % 2 === 0 ? 1 : -1) * 14}px, -28px) scale(1.45) rotate(${(idx % 3 - 1) * 14}deg)`
                              : `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) rotate(${rot.toFixed(1)}deg)`,
                            opacity: isDispersed ? 0 : 1,
                            filter: isDispersed ? 'blur(9px)' : blur > 0 ? `blur(${blur.toFixed(1)}px)` : 'none',
                            transition: isDispersed
                              ? 'transform 0.95s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.85s ease, filter 0.85s ease'
                              : 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.7s ease, filter 0.35s ease'
                          }}
                        >
                          {ch}
                        </span>
                      );
                    })}
                  </div>
                  <p className="mt-3 text-xs font-medium tracking-[0.2em] text-white/88">
                    云中来信 · 轻拂或点击云字化雾消散
                  </p>
                </div>

                <div className="h-4" aria-hidden="true" />
              </div>

              {/* Right curatorial panel */}
              <div className="flex flex-col justify-between gap-6 p-7 sm:p-8 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
                    <span className="font-mono-tech rounded-full bg-[#F7F7F2] px-2.5 py-0.5 font-semibold text-[#111111]">
                      Canvas 2D + Web Audio
                    </span>
                    <span>小红书小工具同源纯静态</span>
                  </div>

                  <h3 className="font-display mt-4 text-2xl font-black text-[#111111]">
                    {CLOUD_LETTER_EXHIBIT.subtitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B4B48]">
                    {CLOUD_LETTER_EXHIBIT.concept}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {CLOUD_LETTER_EXHIBIT.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-[#F7F7F2] px-2.5 py-1 text-xs font-medium text-[#111111]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-[#111111]/10 pt-5">
                  <a
                    href={CLOUD_LETTER_EXHIBIT.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-tactile inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-[#111111] px-5 py-2.5 text-xs font-bold text-[#D9F94D] hover:bg-[#D9F94D] hover:text-[#111111]"
                  >
                    <span>{CLOUD_LETTER_EXHIBIT.liveLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  {CLOUD_LETTER_EXHIBIT.xhsUrl && (
                    <a
                      href={CLOUD_LETTER_EXHIBIT.xhsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-tactile inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-white px-4 py-2.5 text-xs font-bold text-[#111111] hover:bg-[#F7F7F2]"
                    >
                      <span>小红书打开</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {CLOUD_LETTER_EXHIBIT.xhsQrImage && (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveQrExhibit({
                          title: CLOUD_LETTER_EXHIBIT.title,
                          qrImage: CLOUD_LETTER_EXHIBIT.xhsQrImage,
                          xhsUrl: CLOUD_LETTER_EXHIBIT.xhsUrl
                        })
                      }
                      className="btn-tactile inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-white px-4 py-2.5 text-xs font-bold text-[#111111] hover:bg-[#F7F7F2]"
                    >
                      <QrCode className="h-3.5 w-3.5 text-[#E11D48]" />
                      <span>小红书扫码</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          </section>

          {/* ==================== HALL 06 · C06 全息闪卡工作室 ==================== */}
          <section id={HOLO_STUDIO_EXHIBIT.slug} className="lab-hall-anim scroll-mt-24 space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="font-mono-tech text-xs font-bold tracking-[0.14em] text-[#52525B]">
                  HALL 06 · {HOLO_STUDIO_EXHIBIT.id}
                </div>
                <h2 className="font-display mt-1 text-2xl font-black text-[#111111] sm:text-3xl">
                  {HOLO_STUDIO_EXHIBIT.title} · {HOLO_STUDIO_EXHIBIT.enTitle}
                </h2>
              </div>
              <StatusBadge status={HOLO_STUDIO_EXHIBIT.status} tone="light" />
            </div>

            <article className="grid overflow-hidden rounded-[26px] border-2 border-[#111111] bg-[#0D111C] text-white shadow-[0_18px_46px_rgba(17,17,17,0.16)] lg:grid-cols-12">
              {/* Left interactive 3D tilt holo card -> direct fullscreen open */}
              <div
                className="relative flex flex-col items-center justify-center overflow-hidden p-8 lg:col-span-5"
                style={{
                  background:
                    'radial-gradient(circle at 30% 20%, rgba(56, 189, 248, 0.24), transparent 55%), radial-gradient(circle at 80% 80%, rgba(232, 121, 249, 0.24), transparent 55%), #090D16'
                }}
              >
                <div style={{ perspective: '900px' }}>
                  <a
                    href={HOLO_STUDIO_EXHIBIT.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onMouseMove={handleHoloMove}
                    onMouseLeave={handleHoloLeave}
                    style={{
                      transform: holoStyle.transform,
                      transformStyle: 'preserve-3d',
                      transition: 'transform 0.18s ease-out'
                    }}
                    className="relative block w-[210px] cursor-pointer overflow-hidden rounded-[20px] border border-white/25 shadow-[0_22px_50px_rgba(0,0,0,0.65)] sm:w-[235px]"
                  >
                    <img
                      src={HOLO_STUDIO_EXHIBIT.coverImage}
                      alt="全息闪卡实机效果"
                      loading="lazy"
                      className="block aspect-[3/4] w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      style={{
                        opacity: holoStyle.sheenOpacity,
                        background:
                          'linear-gradient(118deg, transparent 22%, rgba(125,211,252,0.34) 40%, rgba(217,249,77,0.28) 50%, rgba(244,114,182,0.32) 60%, transparent 78%)',
                        backgroundPosition: holoStyle.sheenPos,
                        mixBlendMode: 'screen',
                        transition: 'opacity 0.25s ease'
                      }}
                      className="pointer-events-none absolute inset-0"
                    />
                  </a>
                </div>
                <div className="font-mono-tech mt-4 text-xs text-white/70">
                  悬停感受 3D 扫光 · 点击全屏打开创作台
                </div>
              </div>

              {/* Right info panel */}
              <div className="flex flex-col justify-between gap-6 p-7 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tech rounded-full bg-[#D9F94D] px-3 py-0.5 text-xs font-bold text-[#111111]">
                      {HOLO_STUDIO_EXHIBIT.badge}
                    </span>
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-xs font-medium text-white/90">
                      电脑 & 手机浏览器免下载直开
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-2xl font-black text-white sm:text-3xl">
                    {HOLO_STUDIO_EXHIBIT.subtitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/78">
                    {HOLO_STUDIO_EXHIBIT.concept}
                  </p>

                  <div className="mt-5 grid gap-2.5 text-xs sm:grid-cols-2">
                    {HOLO_STUDIO_EXHIBIT.features.map((feat) => (
                      <div
                        key={feat.title}
                        className="rounded-xl border border-white/12 bg-white/5 p-3.5"
                      >
                        <div className="font-bold text-[#D9F94D]">{feat.title}</div>
                        <div className="mt-1 leading-relaxed text-white/70">{feat.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-white/12 pt-5">
                  <a
                    href={HOLO_STUDIO_EXHIBIT.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-tactile inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] border-[#D9F94D] bg-[#D9F94D] px-5 py-2.5 text-xs font-black text-[#111111] hover:border-white hover:bg-white"
                  >
                    <span>全屏打开全息闪卡工作室</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  {HOLO_STUDIO_EXHIBIT.xhsUrl && (
                    <a
                      href={HOLO_STUDIO_EXHIBIT.xhsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 px-4 py-2.5 text-xs font-bold text-white/90 transition hover:bg-white/10"
                    >
                      <span>小红书打开</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {HOLO_STUDIO_EXHIBIT.xhsQrImage && (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveQrExhibit({
                          title: '全息闪卡',
                          qrImage: HOLO_STUDIO_EXHIBIT.xhsQrImage,
                          xhsUrl: HOLO_STUDIO_EXHIBIT.xhsUrl
                        })
                      }
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 px-4 py-2.5 text-xs font-bold text-white/90 transition hover:bg-white/10"
                    >
                      <QrCode className="h-3.5 w-3.5 text-[#F43F5E]" />
                      <span>小红书扫码</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          </section>
        </div>
      </div>

      <XhsQrModal
        open={Boolean(activeQrExhibit)}
        onClose={() => setActiveQrExhibit(null)}
        title={activeQrExhibit?.title ?? ''}
        qrImage={activeQrExhibit?.qrImage}
        xhsUrl={activeQrExhibit?.xhsUrl}
      />
    </PageAmbientBackdrop>
  );
}
