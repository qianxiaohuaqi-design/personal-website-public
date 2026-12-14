import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Image as ImageIcon,
  Layers,
  Play,
  Sparkles
} from 'lucide-react';
import type { WorkItem } from '../data/works';
import { HeroCinemaPlayer } from './HeroCinemaPlayer';
import { MobileFlowShowcase } from './MobileFlowShowcase';

interface ProjectMediaFrameProps {
  work: WorkItem;
  aspect?: 'video' | 'wide';
}

type MediaSlide =
  | { kind: 'video'; label: string; src: string; poster?: string }
  | { kind: 'image'; label: string; src: string; caption?: string }
  | { kind: 'architecture'; label: string }
  | { kind: 'highlights'; label: string };

export function ProjectMediaFrame({ work, aspect = 'video' }: ProjectMediaFrameProps) {
  if (work.flowSteps?.length) {
    return <MobileFlowShowcase work={work} variant={aspect === 'wide' ? 'wide' : 'compact'} />;
  }

  if (work.demoVideo) {
    return <HeroCinemaPlayer work={work} variant={aspect === 'wide' ? 'wide' : 'compact'} />;
  }

  if (work.coverImage && work.screens?.length) {
    return <PrototypeHeroFrame work={work} variant={aspect === 'wide' ? 'wide' : 'compact'} />;
  }

  return <StandardMediaFrame work={work} aspect={aspect} />;
}

function PrototypeHeroFrame({
  work,
  variant
}: {
  work: WorkItem;
  variant: 'compact' | 'wide';
}) {
  const accent = work.theme?.accent ?? '#111111';
  const accentDark = work.theme?.accentDark ?? '#111111';
  const accentSoft = work.theme?.accentSoft ?? '#F0F0EA';
  const count = work.screens?.length ?? 0;
  const primaryDemo = work.interactiveDemos?.[0];

  if (variant === 'compact') {
    return (
      <div
        className="group relative flex aspect-[16/10] flex-col overflow-hidden rounded-[22px] border-[1.5px] border-[#111111] shadow-[0_14px_36px_rgba(17,17,17,0.08)] transition-shadow duration-300 hover:shadow-[0_22px_48px_rgba(17,17,17,0.14)]"
        style={{ backgroundColor: accentDark }}
      >
        <img
          src={work.coverImage}
          alt={`${work.title} 产品设计封面`}
          loading="lazy"
          className="media-zoom h-full w-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-x-3.5 top-3 flex items-center justify-between gap-2">
          <span
            className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-white/20 px-2.5 py-0.5 text-[10px] font-bold shadow-sm backdrop-blur-md"
            style={{ backgroundColor: 'rgba(17,17,17,0.82)', color: '#FFFFFF' }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accentSoft }} />
            <span>{primaryDemo ? '高保真可交互原型' : '实机原型'}</span>
          </span>
          <span className="font-mono-tech rounded-full border border-white/20 bg-[#111111]/78 px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-sm backdrop-blur-md">
            {count} 张界面拆解
          </span>
        </div>
        {primaryDemo && (
          <a
            href={primaryDemo.url}
            target="_blank"
            rel="noreferrer"
            className="btn-tactile absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#111111] px-4 py-2 text-xs font-black shadow-[0_8px_22px_rgba(0,0,0,0.24)] transition-transform group-hover:scale-[1.03]"
            style={{ backgroundColor: '#D9F94D', color: '#111111' }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>体验交互原型</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    );
  }

  return (
    <div
      className="overflow-hidden rounded-[26px] border-2 border-[#111111] text-white shadow-[0_20px_54px_rgba(17,17,17,0.14)]"
      style={{
        backgroundColor: accentDark,
        backgroundImage: `radial-gradient(640px 260px at 85% 0%, ${accent}28, transparent 70%)`
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 bg-black/20 px-5 py-3.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className="font-mono-tech inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold"
            style={{ backgroundColor: accent, color: '#FFFFFF' }}
          >
            <span>PROTOTYPE · 产品设计与可交互原型</span>
          </span>
          {work.innovationBadge && (
            <span className="hidden text-xs text-white/80 lg:inline">{work.innovationBadge}</span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {primaryDemo && (
            <a
              href={primaryDemo.url}
              target="_blank"
              rel="noreferrer"
              className="btn-tactile inline-flex items-center gap-1.5 rounded-full border border-[#111111] bg-[#D9F94D] px-4 py-1.5 text-xs font-black text-[#111111] hover:bg-white"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{primaryDemo.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          <a
            href="#screens"
            className="font-mono-tech inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-white hover:text-[#111111]"
          >
            <span>全部界面 ({count}) ↓</span>
          </a>
        </div>
      </div>

      <div className="p-3.5 sm:p-5">
        <div className="aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-white/15 bg-white shadow-[0_18px_42px_rgba(0,0,0,0.4)]">
          <img
            src={work.coverImage}
            alt={`${work.title} 产品设计主视觉`}
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>
    </div>
  );
}

function StandardMediaFrame({ work, aspect = 'video' }: ProjectMediaFrameProps) {
  const slides = useMemo<MediaSlide[]>(() => {
    const list: MediaSlide[] = [];

    if (work.demoVideo) {
      list.push({
        kind: 'video',
        label: '宣传短片',
        src: work.demoVideo,
        poster: work.coverImage
      });
    }

    if (work.coverImage) {
      list.push({
        kind: 'image',
        label: '实机界面',
        src: work.coverImage,
        caption: `${work.title} · 真实界面截图`
      });
    }

    if (work.galleryImages?.length) {
      work.galleryImages.forEach((img, i) => {
        list.push({
          kind: 'image',
          label: `画面 0${i + 2}`,
          src: img.src,
          caption: img.caption
        });
      });
    }

    // Only show blueprint fallback slides when no real media has been loaded yet
    if (list.length === 0) {
      list.push({ kind: 'architecture', label: '架构链路' });
      list.push({ kind: 'highlights', label: '产品亮点' });
    }
    return list;
  }, [work]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(false);

  const safeIdx = activeIdx < slides.length ? activeIdx : 0;
  const current = slides[safeIdx];
  const aspectClass = aspect === 'wide' ? 'aspect-[16/9]' : 'aspect-[16/10]';

  const switchSlide = (nextIndex: number) => {
    setVideoPlaying(false);
    setActiveIdx((nextIndex + slides.length) % slides.length);
  };

  const nodes = work.aiDesign?.nodes ?? [];

  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-[22px] border-[1.5px] border-[#111111] bg-[#EFEFE9] text-[#111111] shadow-[0_14px_36px_rgba(17,17,17,0.06)] transition-shadow duration-300 hover:shadow-[0_20px_48px_rgba(17,17,17,0.1)] ${aspectClass}`}
    >
      {/* Active Slide Viewport */}
      <div className="relative flex-1 overflow-hidden">
        {current.kind === 'video' && (
          <div className="relative h-full w-full bg-[#111111]">
            {videoPlaying ? (
              <video
                src={current.src}
                poster={current.poster}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-contain bg-[#111111]"
              />
            ) : (
              <div className="relative flex h-full w-full items-center justify-center">
                {current.poster ? (
                  <img
                    src={current.poster}
                    alt={`${work.title} 宣传短片封面`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top opacity-85 transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="h-full w-full bg-[#18181B]" />
                )}
                <button
                  type="button"
                  onClick={() => setVideoPlaying(true)}
                  aria-label={`播放 ${work.title} 宣传短片`}
                  className="btn-tactile absolute inline-flex items-center gap-2 rounded-full border-2 border-[#111111] bg-[#D9F94D] px-5 py-2.5 text-xs font-black text-[#111111] hover:bg-white sm:text-sm"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>播放宣传短片</span>
                </button>
              </div>
            )}
          </div>
        )}

        {current.kind === 'image' && work.mediaFit === 'contain' && (
          <div className="bg-dot-light relative flex h-full w-full items-center justify-center gap-5 p-3.5 pb-13 sm:gap-8 sm:px-8 sm:pt-5 sm:pb-14">
            <div className="relative flex h-full shrink-0 items-center justify-center">
              <img
                src={current.src}
                alt={current.caption ?? `${work.title} 真实界面预览`}
                loading="lazy"
                className="h-full w-auto max-w-full rounded-[16px] border-[1.5px] border-[#111111]/18 bg-white object-contain shadow-[0_14px_32px_rgba(17,17,17,0.12)]"
              />
            </div>

            <div className="hidden min-w-0 max-w-[270px] flex-col justify-between gap-3 sm:flex">
              <div>
                <span className="font-mono-tech inline-flex rounded-full bg-[#111111] px-2.5 py-0.5 text-[10px] font-bold text-[#D9F94D]">
                  {current.label}
                </span>
                <p className="mt-2.5 text-xs font-medium leading-relaxed text-[#3F3F3C] sm:text-sm">
                  {current.caption ?? `${work.title} · 实机界面`}
                </p>
              </div>

              {work.miniProgramQr && (
                <div className="flex items-center gap-3 rounded-2xl border border-[#111111]/14 bg-white p-2.5 shadow-sm">
                  <img
                    src={work.miniProgramQr}
                    alt={`${work.miniProgramName ?? work.title} 微信小程序太阳码`}
                    loading="lazy"
                    className="h-16 w-16 shrink-0 rounded-lg border border-[#111111]/10 bg-white object-contain p-0.5"
                  />
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-[#111111]">微信扫一扫试玩</div>
                    <div className="mt-0.5 text-[10px] leading-snug text-[#52525B]">
                      打开微信扫码体验《{work.miniProgramName ?? work.title}》小程序
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {current.kind === 'image' && work.mediaFit !== 'contain' && (
          <div className="relative h-full w-full bg-[#ECEEE8] p-2.5 pb-12 sm:p-3.5 sm:pb-12">
            <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#111111]/12 bg-white">
              <img
                src={current.src}
                alt={current.caption ?? `${work.title} 真实界面预览`}
                loading="lazy"
                className="media-zoom h-full w-full object-cover object-top"
              />
            </div>
          </div>
        )}

        {current.kind === 'architecture' && (
          <div className="bg-dot-light flex h-full w-full flex-col justify-between p-5 pb-14 sm:p-7 sm:pb-14">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono-tech rounded-full bg-[#111111] px-2.5 py-0.5 text-xs font-bold text-[#D9F94D]">
                  {work.id}
                </span>
                <span className="font-mono-tech text-xs font-medium text-[#52525B]">
                  {work.enTitle}
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#111111]/14 bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#111111]">
                <Film className="h-3.5 w-3.5 text-[#111111]" />
                <span>{work.demoVideo ? '可切至宣传短片' : '架构视图'}</span>
              </span>
            </div>

            <div className="my-auto py-3">
              <p className="font-display text-base font-bold leading-snug text-[#111111] sm:text-xl">
                {work.visualFocus}
              </p>

              {nodes.length > 0 && (
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {nodes.map((node) => (
                    <div
                      key={node.stage}
                      className="rounded-xl border border-[#111111]/12 bg-white p-2.5"
                    >
                      <div className="font-mono-tech text-[10px] font-bold text-[#52525B]">
                        {node.stage}
                      </div>
                      <div className="mt-0.5 text-xs font-semibold text-[#111111]">{node.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {current.kind === 'highlights' && (
          <div className="bg-dot-dark flex h-full w-full flex-col justify-between bg-[#141417] p-5 pb-14 text-white sm:p-7 sm:pb-14">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full bg-[#D9F94D] px-2.5 py-0.5 text-[11px] font-bold text-[#111111]">
                <Sparkles className="h-3 w-3" />
                <span>PRODUCT HIGHLIGHTS</span>
              </span>
              <span className="font-mono-tech text-[11px] text-white/65">{work.status}</span>
            </div>

            <div className="my-auto space-y-2.5 py-2">
              {work.productDesign.slice(0, 3).map((point, i) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 rounded-xl border border-white/12 bg-white/6 px-3.5 py-2.5 text-xs leading-relaxed text-[#F4F4F5]"
                >
                  <span className="font-mono-tech mt-0.5 shrink-0 font-bold text-[#D9F94D]">
                    0{i + 1}
                  </span>
                  <span className="line-clamp-2">{point}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Interactive Media Switcher Bar (Always Accessible for Images / Video / Blueprint) */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-2 border-t border-[#111111]/14 bg-white/94 px-3.5 py-2 backdrop-blur-md">
        <div className="flex items-center gap-1 overflow-x-auto">
          {slides.map((s, idx) => {
            const active = idx === safeIdx;
            return (
              <button
                key={`${s.kind}-${s.label}-${idx}`}
                type="button"
                onClick={() => switchSlide(idx)}
                className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  active
                    ? 'bg-[#111111] text-[#D9F94D]'
                    : 'text-[#52525B] hover:bg-[#111111]/8 hover:text-[#111111]'
                }`}
              >
                {s.kind === 'video' ? (
                  <Film className="h-3 w-3" />
                ) : s.kind === 'image' ? (
                  <ImageIcon className="h-3 w-3" />
                ) : (
                  <Layers className="h-3 w-3" />
                )}
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>

        {/* Prev / Counter / Next Controls */}
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="font-mono-tech hidden text-[10px] font-bold text-[#52525B] sm:inline">
            {safeIdx + 1} / {slides.length}
          </span>
          <button
            type="button"
            onClick={() => switchSlide(safeIdx - 1)}
            aria-label="上一张媒体预览"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#111111]/25 bg-white text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#D9F94D]"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => switchSlide(safeIdx + 1)}
            aria-label="下一张媒体预览"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#111111]/25 bg-white text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#D9F94D]"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
