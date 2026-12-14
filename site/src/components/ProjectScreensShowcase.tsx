import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  LayoutGrid,
  Maximize2,
  Monitor,
  X
} from 'lucide-react';
import type { WorkItem } from '../data/works';

interface ProjectScreensShowcaseProps {
  work: WorkItem;
}

export function ProjectScreensShowcase({ work }: ProjectScreensShowcaseProps) {
  const screens = work.screens ?? [];
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    setActiveIdx(0);
    setLightboxIdx(null);
  }, [work.slug]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + screens.length) % screens.length));
      }
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % screens.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx, screens.length]);

  if (screens.length === 0) return null;

  const accent = work.theme?.accent ?? '#111111';
  const accentDark = work.theme?.accentDark ?? '#111111';
  const accentSoft = work.theme?.accentSoft ?? '#F0F0EA';
  const accentSurface = work.theme?.accentSurface ?? '#FAF9F5';
  const layout = work.showcaseLayout ?? 'feature-dock';

  const safeIdx = activeIdx < screens.length ? activeIdx : 0;
  const activeScreen = screens[safeIdx];
  const lightboxScreen = lightboxIdx !== null ? screens[lightboxIdx] : null;

  return (
    <section id="screens" className="scroll-mt-28 border-t border-[#111111]/12 pt-12">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div
            className="font-mono-tech text-[11px] font-bold tracking-[0.12em]"
            style={{ color: accent }}
          >
            REAL UI WALKTHROUGH · {screens.length} SCREENS
          </div>
          <h2 className="font-display mt-1 text-2xl font-bold text-[#111111]">
            实机界面与核心交互巡览
          </h2>
        </div>
        <span className="text-xs text-[#52525B]">点击任意画面可全屏放大查看细节</span>
      </div>

      {/* LAYOUT A: P01 CapsWriter-Offline — Warm Desktop Feature Dock Inspector */}
      {layout === 'feature-dock' && (
        <div
          className="mt-6 overflow-hidden rounded-[24px] border-[1.5px] p-4 shadow-[0_14px_36px_rgba(17,17,17,0.06)] sm:p-5"
          style={{ backgroundColor: accentSurface, borderColor: `${accent}55` }}
        >
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Left Vertical Desktop Module Dock */}
            <div className="flex flex-col gap-2 lg:col-span-4">
              <div className="mb-1 flex items-center gap-2 px-1">
                <Monitor className="h-3.5 w-3.5" style={{ color: accent }} />
                <span
                  className="font-mono-tech text-[11px] font-bold tracking-[0.08em]"
                  style={{ color: accentDark }}
                >
                  {work.screensFlowLabel ?? 'CORE INTERFACE MODULES'}
                </span>
              </div>

              {screens.map((s, idx) => {
                const isSelected = idx === safeIdx;
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    style={
                      isSelected
                        ? {
                            backgroundColor: accentDark,
                            borderColor: accentDark,
                            color: '#FFFFFF'
                          }
                        : {
                            backgroundColor: '#FFFFFF',
                            borderColor: `${accent}26`
                          }
                    }
                    className={`group rounded-2xl border p-3.5 text-left transition-all ${
                      isSelected ? 'shadow-md' : 'hover:border-[#111111]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="font-mono-tech rounded-md px-1.5 py-0.5 text-[10px] font-bold"
                          style={
                            isSelected
                              ? { backgroundColor: accent, color: '#FFFFFF' }
                              : { backgroundColor: accentSoft, color: accentDark }
                          }
                        >
                          {s.step}
                        </span>
                        <span
                          className={`text-sm font-bold ${
                            isSelected ? 'text-white' : 'text-[#111111]'
                          }`}
                        >
                          {s.label}
                        </span>
                      </div>
                      {s.badge && (
                        <span
                          className="font-mono-tech shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold"
                          style={
                            isSelected
                              ? { backgroundColor: 'rgba(255,255,255,0.14)', color: '#FED7AA' }
                              : { backgroundColor: accentSurface, color: accent }
                          }
                        >
                          {s.badge}
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${
                        isSelected ? 'text-white/80' : 'text-[#52525B]'
                      }`}
                    >
                      {s.caption}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Framed Desktop Window Stage */}
            <div className="flex flex-col justify-between gap-3 lg:col-span-8">
              <div className="overflow-hidden rounded-2xl border-[1.5px] border-[#111111]/18 bg-white shadow-sm">
                {/* Tactile Window Title Bar */}
                <div
                  className="flex items-center justify-between gap-2 border-b border-[#111111]/10 px-4 py-2.5"
                  style={{ backgroundColor: accentDark }}
                >
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: accent }} />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="font-mono-tech ml-2 text-[11px] font-semibold text-white/85">
                      {activeScreen.step} · {activeScreen.label}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(safeIdx)}
                    className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2.5 py-0.5 text-[11px] font-bold text-white transition-colors hover:bg-white hover:text-[#111111]"
                  >
                    <Maximize2 className="h-3 w-3" />
                    <span>放大看界面</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIdx(safeIdx)}
                  className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-[#F4F4F0]"
                >
                  <img
                    src={activeScreen.src}
                    alt={activeScreen.caption}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                </button>
              </div>

              {/* Structured Feature Annotation Strip */}
              <div
                className="flex flex-col justify-between gap-3 rounded-2xl border bg-white p-4 sm:flex-row sm:items-center"
                style={{ borderColor: `${accent}35` }}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="font-mono-tech rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                      style={{ backgroundColor: accentSoft, color: accentDark }}
                    >
                      MODULE {activeScreen.step}
                    </span>
                    <span className="text-sm font-bold text-[#111111]">{activeScreen.label}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4B4B48]">
                    {activeScreen.caption}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => setActiveIdx((safeIdx - 1 + screens.length) % screens.length)}
                    aria-label="上一个模块"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#111111]/20 bg-white text-[#111111] hover:bg-[#111111] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIdx((safeIdx + 1) % screens.length)}
                    aria-label="下一个模块"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#111111]/20 bg-white text-[#111111] hover:bg-[#111111] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LAYOUT B: P05 Digital Circuit Lab — PCB Circuit Trace 5-Step Journey */}
      {layout === 'stepper-stage' && (
        <div
          className="mt-6 overflow-hidden rounded-[24px] border-2 border-[#111111] p-4 text-white shadow-[0_18px_46px_rgba(6,26,44,0.16)] sm:p-6"
          style={{
            backgroundColor: '#061A2C',
            backgroundImage:
              'linear-gradient(to right, rgba(56,189,248,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.07) 1px, transparent 1px)',
            backgroundSize: '26px 26px'
          }}
        >
          {/* Connected 5-Step Journey Trace */}
          <div className="flex items-center gap-2 text-[11px] font-bold text-[#7DD3FC]">
            <Cpu className="h-3.5 w-3.5" />
            <span className="font-mono-tech tracking-[0.1em]">
              {work.screensFlowLabel ?? 'USER FLOW · 注册 → 搭线 → 波形 → 自测 → 教研'}
            </span>
          </div>

          <div className="mt-3.5 grid gap-2 sm:grid-cols-5">
            {screens.map((s, idx) => {
              const active = idx === safeIdx;
              const passed = idx < safeIdx;
              return (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative rounded-xl border px-3 py-2.5 text-left transition-all ${
                    active
                      ? 'border-[#38BDF8] bg-[#0E3153] shadow-[0_0_16px_rgba(56,189,248,0.22)]'
                      : passed
                        ? 'border-[#38BDF8]/35 bg-[#0A243D]/80 hover:border-[#38BDF8]/70'
                        : 'border-white/12 bg-[#041220]/70 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`font-mono-tech text-[10px] font-bold ${
                        active ? 'text-[#38BDF8]' : passed ? 'text-[#7DD3FC]' : 'text-[#94A3B8]'
                      }`}
                    >
                      STEP {s.step}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        active
                          ? 'bg-[#D9F94D] shadow-[0_0_8px_#D9F94D]'
                          : passed
                            ? 'bg-[#38BDF8]'
                            : 'bg-white/20'
                      }`}
                    />
                  </div>
                  <div
                    className={`mt-1 truncate text-xs font-bold ${
                      active ? 'text-white' : 'text-[#CBD5E1]'
                    }`}
                  >
                    {s.label}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage + Side Spec Card */}
          <div className="mt-4 grid items-stretch gap-4 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <button
                type="button"
                onClick={() => setLightboxIdx(safeIdx)}
                aria-label={`放大查看：${activeScreen.label}`}
                className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[#38BDF8]/30 bg-[#030D17] shadow-xl"
              >
                <img
                  src={activeScreen.src}
                  alt={activeScreen.caption}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
                />
                <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#061A2C]/88 px-3 py-1 text-[11px] font-bold text-[#E0F2FE] opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3 w-3" />
                  <span>放大查看细节</span>
                </span>
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#38BDF8]/22 bg-[#041220]/90 p-5 lg:col-span-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-tech rounded-full bg-[#2563EB] px-2.5 py-0.5 text-[10px] font-bold text-white">
                    STEP {activeScreen.step} / 0{screens.length}
                  </span>
                  {activeScreen.badge && (
                    <span className="font-mono-tech rounded-full border border-[#D9F94D]/45 bg-[#D9F94D]/14 px-2 py-0.5 text-[10px] font-bold text-[#D9F94D]">
                      {activeScreen.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-display mt-3 text-lg font-bold text-white">
                  {activeScreen.label}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                  {activeScreen.caption}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(safeIdx)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/12 px-3 py-1.5 text-xs font-bold text-[#7DD3FC] hover:bg-[#38BDF8] hover:text-[#061A2C]"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>全屏细看</span>
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveIdx((safeIdx - 1 + screens.length) % screens.length)}
                    aria-label="上一步"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/6 text-white hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#061A2C]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIdx((safeIdx + 1) % screens.length)}
                    aria-label="下一步"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/6 text-white hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#061A2C]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LAYOUT C: P02 Shujian Qisi — Chronological 01->05 Emerald Editorial Bento (2 Platform + 2 Interactive 2D/3D + 1 Wide Analytics) */}
      {layout === 'editorial-bento' && (
        <div
          className="mt-6 space-y-4 rounded-[24px] border-[1.5px] p-4 sm:p-5"
          style={{ backgroundColor: accentSurface, borderColor: `${accent}45` }}
        >
          <div className="flex items-center gap-2 px-1">
            <LayoutGrid className="h-3.5 w-3.5" style={{ color: accent }} />
            <span
              className="font-mono-tech text-[11px] font-bold tracking-[0.1em]"
              style={{ color: accentDark }}
            >
              DUAL-END FLOW · 01 门户 → 02 课件库 → 03/04 交互试玩 → 05 学情诊断
            </span>
          </div>

          {/* Row 1: 01 Login Saddle + 02 Courseware Library */}
          <div className="grid gap-4 md:grid-cols-2">
            {screens.slice(0, 2).map((s, idx) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group flex cursor-zoom-in flex-col overflow-hidden rounded-2xl border border-[#111111]/16 bg-white text-left shadow-xs transition-all hover:border-[#0F766E] hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1F5F9]">
                  <img
                    src={s.src}
                    alt={s.caption}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span
                    className="font-mono-tech absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                    style={{ backgroundColor: accentDark, color: '#79E4CB' }}
                  >
                    {s.step} · {s.badge ?? '平台主界面'}
                  </span>
                </div>
                <div className="p-4">
                  <div className="text-base font-bold text-[#111111]">{s.label}</div>
                  <p className="mt-1 text-xs leading-relaxed text-[#52525B]">{s.caption}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Row 2: 03 2D Cycloid & 04 3D Pyramid — Deep Emerald Spotlight Cards with Live Fullscreen Demo Launchers */}
          {screens.length >= 4 && (
            <div className="grid gap-4 md:grid-cols-2">
              {screens.slice(2, 4).map((s, offset) => {
                const realIdx = offset + 2;
                return (
                  <div
                    key={s.step}
                    className="group flex flex-col overflow-hidden rounded-2xl border-[1.5px] border-[#111111] bg-[#101E24] text-white shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(realIdx)}
                      className="relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-[#091216]"
                    >
                      <img
                        src={s.src}
                        alt={s.caption}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="font-mono-tech absolute top-3 left-3 rounded-full bg-[#101E24]/88 px-2.5 py-0.5 text-[10px] font-bold text-[#79E4CB] backdrop-blur-md">
                        {s.step} · {s.badge ?? '可交互试玩'}
                      </span>
                    </button>
                    <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                      <div>
                        <div className="text-base font-bold text-white">{s.label}</div>
                        <p className="mt-1 text-xs leading-relaxed text-[#C6D7D3]">{s.caption}</p>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        {s.demoUrl && (
                          <a
                            href={s.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-tactile inline-flex items-center gap-1.5 rounded-full border border-[#111111] bg-[#79E4CB] px-3.5 py-1.5 text-xs font-black text-[#101E24] hover:bg-[#D9F94D]"
                          >
                            <span>{s.demoLabel ?? '免登录全屏试玩'}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => setLightboxIdx(realIdx)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#C6D7D3] hover:text-white"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                          <span>放大图</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Row 3: 05 Learning Analytics — Wide Split Diagnostic Card */}
          {screens[4] && (
            <button
              type="button"
              onClick={() => setLightboxIdx(4)}
              className="group grid w-full cursor-zoom-in items-center gap-4 overflow-hidden rounded-2xl border border-[#111111]/16 bg-white p-4 text-left shadow-xs transition-all hover:border-[#0F766E] hover:shadow-md md:grid-cols-12"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#111111]/10 bg-[#F1F5F9] md:col-span-7">
                <img
                  src={screens[4].src}
                  alt={screens[4].caption}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="md:col-span-5 md:px-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="font-mono-tech rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                    style={{ backgroundColor: accentDark, color: '#79E4CB' }}
                  >
                    {screens[4].step}
                  </span>
                  {screens[4].badge && (
                    <span
                      className="font-mono-tech rounded-full px-2 py-0.5 text-[10px] font-bold"
                      style={{ backgroundColor: accentSoft, color: accentDark }}
                    >
                      {screens[4].badge}
                    </span>
                  )}
                </div>
                <h3 className="font-display mt-3 text-lg font-bold text-[#111111]">
                  {screens[4].label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4B4B48] sm:text-sm">
                  {screens[4].caption}
                </p>
                <span
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold"
                  style={{ color: accent }}
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>点击放大查看完整报告</span>
                </span>
              </div>
            </button>
          )}
        </div>
      )}

      {/* Fullscreen Portal Lightbox (z-[80], Lenis-safe) */}
      {lightboxScreen &&
        lightboxIdx !== null &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${work.title} · ${lightboxScreen.label}`}
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
            onWheel={(e) => e.stopPropagation()}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#09090B]/88 p-4 backdrop-blur-md sm:p-8"
          >
            <div
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-[1260px] flex-col overflow-hidden rounded-[22px] border-2 border-white/25 bg-[#111111] text-white shadow-[0_28px_72px_rgba(0,0,0,0.65)]"
            >
              <div
                className="flex items-center justify-between gap-3 border-b border-white/12 px-5 py-3.5"
                style={{ backgroundColor: accentDark }}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="font-mono-tech shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                    style={{ backgroundColor: accent, color: '#FFFFFF' }}
                  >
                    {lightboxScreen.step} · {lightboxIdx + 1}/{screens.length}
                  </span>
                  <span className="truncate text-sm font-bold text-white">
                    {lightboxScreen.label}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {lightboxScreen.demoUrl && (
                    <a
                      href={lightboxScreen.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-tactile inline-flex items-center gap-1 rounded-full bg-[#D9F94D] px-3 py-1 text-[11px] font-black text-[#111111] hover:bg-white"
                    >
                      <span>{lightboxScreen.demoLabel ?? '全屏交互试玩'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((lightboxIdx - 1 + screens.length) % screens.length)}
                    aria-label="上一张"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white hover:bg-white hover:text-[#111111]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % screens.length)}
                    aria-label="下一张"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white hover:bg-white hover:text-[#111111]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(null)}
                    aria-label="关闭全屏预览"
                    className="btn-tactile inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white text-[#111111] hover:bg-[#D9F94D]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto overscroll-contain bg-[#09090B] p-3 sm:p-5">
                <img
                  src={lightboxScreen.src}
                  alt={lightboxScreen.caption}
                  className="mx-auto max-h-[72vh] w-auto rounded-xl border border-white/15 object-contain shadow-2xl"
                />
              </div>

              <div className="border-t border-white/12 bg-[#141417] px-5 py-3 text-xs leading-relaxed text-white/80">
                {lightboxScreen.caption}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
