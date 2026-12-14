import { useEffect, useState } from 'react';
import { ArrowUpRight, Film, Play, Sparkles, Volume2 } from 'lucide-react';
import type { WorkItem } from '../data/works';

interface HeroCinemaPlayerProps {
  work: WorkItem;
  variant?: 'compact' | 'wide';
}

export function HeroCinemaPlayer({ work, variant = 'wide' }: HeroCinemaPlayerProps) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(false);
  }, [work.slug]);

  const accent = work.theme?.accent ?? '#D9F94D';
  const accentDark = work.theme?.accentDark ?? '#111111';
  const accentSoft = work.theme?.accentSoft ?? '#D9F94D';
  const poster = work.videoPoster ?? work.coverImage;
  const interactiveDemos = work.interactiveDemos ?? [];

  if (!work.demoVideo) return null;

  if (variant === 'compact') {
    return (
      <div
        className="group relative flex aspect-[16/10] flex-col overflow-hidden rounded-[22px] border-[1.5px] border-[#111111] text-white shadow-[0_14px_36px_rgba(17,17,17,0.08)] transition-shadow duration-300 hover:shadow-[0_22px_48px_rgba(17,17,17,0.14)]"
        style={{ backgroundColor: accentDark }}
      >
        <div className="relative h-full w-full overflow-hidden">
          {playing ? (
            <video
              src={work.demoVideo}
              poster={poster}
              controls
              autoPlay
              playsInline
              className="h-full w-full bg-black object-contain"
            />
          ) : (
            <div className="relative flex h-full w-full items-center justify-center bg-white">
              {poster && (
                <img
                  src={poster}
                  alt={`${work.title} 宣传片封面`}
                  loading="lazy"
                  className="media-zoom h-full w-full object-cover object-center"
                />
              )}

              {/* Top minimal cinema pill (no dark wash over poster) */}
              <div className="pointer-events-none absolute inset-x-3.5 top-3 flex items-center justify-between gap-2">
                <span
                  className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-white/25 px-2.5 py-0.5 text-[10px] font-bold shadow-sm backdrop-blur-md"
                  style={{ backgroundColor: 'rgba(17,17,17,0.82)', color: '#FFFFFF' }}
                >
                  <Film className="h-3 w-3" style={{ color: accentSoft }} />
                  <span>{work.videoMeta ?? '产品宣传片'}</span>
                </span>
                {work.screens?.length ? (
                  <span className="font-mono-tech rounded-full border border-white/20 bg-[#111111]/78 px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-sm backdrop-blur-md">
                    +{work.screens.length} 张实机界面
                  </span>
                ) : null}
              </div>

              {/* Clean bottom-right play trigger without darkening poster */}
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label={`播放 ${work.title} 产品宣传片`}
                className="btn-tactile absolute right-3.5 bottom-3.5 inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111111] px-4 py-2 text-xs font-black shadow-[0_8px_22px_rgba(0,0,0,0.22)] transition-transform group-hover:scale-[1.03]"
                style={{ backgroundColor: accent, color: '#FFFFFF' }}
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>播放宣传片</span>
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className="overflow-hidden rounded-[26px] border-2 border-[#111111] text-white shadow-[0_20px_54px_rgba(17,17,17,0.14)]"
      style={{
        backgroundColor: accentDark,
        backgroundImage: `radial-gradient(640px 260px at 85% 0%, ${accent}24, transparent 70%)`
      }}
    >
      {/* Top Cinema Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 bg-black/25 px-5 py-3.5 backdrop-blur-sm sm:px-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className="font-mono-tech inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold"
            style={{ backgroundColor: accent, color: '#FFFFFF' }}
          >
            <Film className="h-3.5 w-3.5" />
            <span>OFFICIAL FILM · {work.videoMeta ?? '产品宣传片'}</span>
          </span>
          <span className="hidden items-center gap-1 text-xs text-white/75 sm:inline-flex">
            <Volume2 className="h-3.5 w-3.5" />
            <span>有声实录 · 下方独立提供实机界面巡览</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {interactiveDemos.map((demo, idx) => (
            <a
              key={demo.url}
              href={demo.url}
              target="_blank"
              rel="noreferrer"
              className="btn-tactile inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11px] font-bold transition-colors"
              style={
                idx === 0
                  ? { backgroundColor: '#D9F94D', borderColor: '#111111', color: '#111111' }
                  : {
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      borderColor: 'rgba(255,255,255,0.28)',
                      color: '#FFFFFF'
                    }
              }
            >
              <Sparkles className="h-3 w-3" />
              <span>{demo.label}</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          ))}
          {work.screens?.length ? (
            <a
              href="#screens"
              className="font-mono-tech inline-flex items-center gap-1 rounded-full border border-white/22 bg-white/8 px-3 py-1 text-[11px] font-semibold text-white/90 transition-colors hover:bg-white hover:text-[#111111]"
            >
              <span>直达实机界面 ({work.screens.length})</span>
            </a>
          ) : null}
        </div>
      </div>

      {/* Pure 16:9 Cinema Stage */}
      <div className="p-3.5 sm:p-5">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] border border-white/14 bg-black shadow-[0_18px_42px_rgba(0,0,0,0.45)]">
          {playing ? (
            <video
              src={work.demoVideo}
              poster={poster}
              controls
              autoPlay
              playsInline
              className="h-full w-full bg-black object-contain"
            />
          ) : (
            <div className="group relative flex h-full w-full items-center justify-center bg-white">
              {poster && (
                <img
                  src={poster}
                  alt={`${work.title} 宣传片封面`}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.012]"
                />
              )}

              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label={`播放 ${work.title} 宣传片`}
                className="btn-tactile absolute right-5 bottom-5 inline-flex items-center gap-2.5 rounded-full border-2 border-[#111111] px-6 py-3 text-sm font-black shadow-[0_10px_26px_rgba(0,0,0,0.24)] transition-transform hover:scale-[1.03] sm:right-7 sm:bottom-7"
                style={{ backgroundColor: accent, color: '#FFFFFF' }}
              >
                <Play className="h-4 w-4 fill-current" />
                <span>播放宣传片</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
