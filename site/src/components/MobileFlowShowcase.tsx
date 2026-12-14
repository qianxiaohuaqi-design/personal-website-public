import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Mouse, QrCode, Sparkles, X, ZoomIn } from 'lucide-react';
import type { WorkItem } from '../data/works';

interface MobileFlowShowcaseProps {
  work: WorkItem;
  variant?: 'compact' | 'wide';
}

export function MobileFlowShowcase({ work, variant = 'wide' }: MobileFlowShowcaseProps) {
  const steps = work.flowSteps ?? [];
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const wheelLockRef = useRef(0);
  const activeIdxRef = useRef(0);
  activeIdxRef.current = activeIdx;

  // Reset active step when switching work
  useEffect(() => {
    setActiveIdx(0);
    setLightboxOpen(false);
    setQrOpen(false);
  }, [work.id]);

  // Native non-passive wheel listener on the flow stage so mouse wheel cleanly selects 01 -> 05
  useEffect(() => {
    const el = stageRef.current;
    if (!el || steps.length <= 1) return;

    const handleWheel = (e: WheelEvent) => {
      const primaryDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(primaryDelta) < 8) return;

      const current = activeIdxRef.current;
      const dir = primaryDelta > 0 ? 1 : -1;
      const next = current + dir;

      // At boundaries (first step scrolling up, or last step scrolling down), allow page scroll naturally
      if (next < 0 || next >= steps.length) {
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      const now = performance.now();
      if (now - wheelLockRef.current < 165) return;
      wheelLockRef.current = now;

      setActiveIdx(next);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [steps.length]);

  // Lock background scroll & handle Escape / Arrow keys when lightbox or QR modal is open
  useEffect(() => {
    if (!lightboxOpen && !qrOpen) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
        setQrOpen(false);
      } else if (lightboxOpen && e.key === 'ArrowRight') {
        setActiveIdx((prev) => (prev + 1) % steps.length);
      } else if (lightboxOpen && e.key === 'ArrowLeft') {
        setActiveIdx((prev) => (prev - 1 + steps.length) % steps.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, qrOpen, steps.length]);

  if (steps.length === 0) return null;

  const activeStep = steps[Math.min(activeIdx, steps.length - 1)];
  const isWide = variant === 'wide';

  return (
    <div
      ref={stageRef}
      data-lenis-prevent
      data-lenis-prevent-wheel
      className="relative overflow-hidden rounded-[22px] border-[1.5px] border-[#111111] text-[#3B2230] shadow-[0_14px_36px_rgba(17,17,17,0.06)] transition-shadow duration-300 hover:shadow-[0_20px_48px_rgba(216,75,120,0.14)]"
      style={{
        background:
          'radial-gradient(circle at 12% 14%, rgba(255, 205, 224, 0.55), transparent 42%), radial-gradient(circle at 88% 85%, rgba(248, 187, 208, 0.48), transparent 44%), linear-gradient(155deg, #FFF7FA 0%, #FCEBF2 52%, #FFF9FB 100%)'
      }}
    >
      {/* Subtle cherry-blossom dot texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: 'radial-gradient(rgba(216, 75, 120, 0.14) 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}
      />

      <div className={`relative z-10 flex flex-col ${isWide ? 'gap-5 p-5 sm:gap-6 sm:p-7' : 'gap-4 p-4 sm:p-5'}`}>
        {/* Top bar: Project identity + Core innovation badge + Wheel cue */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D84B78] px-3 py-1 text-[11px] font-bold text-white shadow-xs">
              <span>{work.miniProgramName ?? work.title}</span>
              <span className="opacity-75">· 微信小程序</span>
            </span>
            {work.innovationBadge && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#D84B78]/30 bg-white/92 px-3 py-1 text-[11px] font-bold text-[#9F2B52]">
                <Sparkles className="h-3 w-3 text-[#D84B78]" />
                <span>{work.innovationBadge}</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-[#D84B78]/20 bg-white/85 px-2.5 py-1 text-[11px] font-medium text-[#7C4458] sm:inline-flex">
              <Mouse className="h-3 w-3 text-[#D84B78]" />
              <span>滚轮 / 点击切换流程</span>
            </span>
            <span className="font-mono-tech rounded-full bg-[#9F2B52] px-2.5 py-1 text-[11px] font-bold text-white">
              {String(activeIdx + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Center horizontal flow strip: all 5 screens laid out 01 -> 05 */}
        <div className="relative">
          {/* Connecting flow line behind the phones on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[44%] right-8 left-8 hidden h-[2px] -translate-y-1/2 rounded-full bg-gradient-to-r from-[#F4B4CA]/30 via-[#D84B78]/40 to-[#F4B4CA]/30 md:block"
          />

          <div
            className={`grid grid-cols-5 items-end ${
              isWide ? 'gap-2.5 pt-2 pb-1 sm:gap-4 md:gap-5' : 'gap-1.5 pt-1.5 pb-0.5 sm:gap-2.5'
            }`}
          >
            {steps.map((step, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div key={step.step} className="relative flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => {
                      if (isActive) {
                        setLightboxOpen(true);
                      } else {
                        setActiveIdx(idx);
                      }
                    }}
                    aria-pressed={isActive}
                    aria-label={`${step.step} ${step.label}：${step.caption}`}
                    className={`group relative w-full transition-all duration-300 ease-out focus:outline-none ${
                      isActive
                        ? 'z-20 -translate-y-1.5 scale-[1.05]'
                        : 'z-10 scale-[0.93] opacity-78 hover:-translate-y-0.5 hover:scale-[0.98] hover:opacity-100'
                    }`}
                  >
                    {/* Step chip */}
                    <div
                      className={`font-mono-tech absolute -top-2 left-1.5 z-20 inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-bold shadow-xs transition-colors sm:left-2 sm:px-2 sm:text-[10px] ${
                        isActive
                          ? 'bg-[#D84B78] text-white'
                          : 'border border-[#D84B78]/25 bg-white/95 text-[#9F2B52]'
                      }`}
                    >
                      <span>{step.step}</span>
                      {step.badge && isWide && (
                        <span className="hidden lg:inline">· {step.badge}</span>
                      )}
                    </div>

                    {/* Slim phone bezel */}
                    <div
                      className={`overflow-hidden rounded-[12px] bg-white p-[3px] transition-all duration-300 sm:rounded-[18px] sm:p-1 ${
                        isActive
                          ? 'ring-2 ring-[#D84B78] shadow-[0_18px_36px_rgba(216,75,120,0.26)]'
                          : 'ring-1 ring-[#D84B78]/22 shadow-[0_8px_18px_rgba(159,43,82,0.08)]'
                      }`}
                    >
                      <div className="relative overflow-hidden rounded-[9px] bg-[#FFF5F8] sm:rounded-[14px]">
                        <img
                          src={step.src}
                          alt={`${step.step} ${step.label} · ${step.caption}`}
                          loading="lazy"
                          className="aspect-[9/19] w-full object-cover object-top"
                        />
                        {isActive && isWide && (
                          <span className="pointer-events-none absolute right-2 bottom-2 hidden items-center gap-1 rounded-full bg-[#3B2230]/80 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs md:inline-flex">
                            <ZoomIn className="h-2.5 w-2.5" />
                            <span>放大</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </button>

                  {/* Step label below each phone */}
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`mt-2 truncate text-center text-[10px] font-bold transition-colors sm:mt-2.5 sm:text-xs ${
                      isActive ? 'text-[#9F2B52]' : 'text-[#8C5B6E] hover:text-[#9F2B52]'
                    }`}
                  >
                    {step.label}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom cohesive story bar + QR scan card */}
        <div
          className={`flex flex-col justify-between gap-3 rounded-2xl border border-[#D84B78]/20 bg-white/88 backdrop-blur-md sm:flex-row sm:items-center ${
            isWide ? 'p-4 sm:px-5 sm:py-4' : 'p-3 sm:px-4 sm:py-3'
          }`}
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-tech rounded-md bg-[#FCE7EF] px-2 py-0.5 text-[10px] font-bold text-[#9F2B52]">
                STEP {activeStep.step}
              </span>
              <span className="text-xs font-bold text-[#3B2230] sm:text-sm">{activeStep.label}</span>
              {activeStep.badge && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#D84B78] px-2 py-0.5 text-[10px] font-bold text-white">
                  <Sparkles className="h-2.5 w-2.5" />
                  <span>{activeStep.badge}</span>
                </span>
              )}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6E4454] sm:text-[13px]">
              {activeStep.caption}
            </p>

            {/* Step controls */}
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveIdx((prev) => (prev - 1 + steps.length) % steps.length)}
                  aria-label="上一步界面"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#D84B78]/30 bg-white text-[#9F2B52] transition-colors hover:border-[#D84B78] hover:bg-[#D84B78] hover:text-white"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <div className="flex items-center gap-1">
                  {steps.map((s, idx) => (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`切换到 ${s.step} ${s.label}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeIdx
                          ? 'w-6 bg-[#D84B78]'
                          : 'w-2 bg-[#D84B78]/25 hover:bg-[#D84B78]/55'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIdx((prev) => (prev + 1) % steps.length)}
                  aria-label="下一步界面"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#D84B78]/30 bg-white text-[#9F2B52] transition-colors hover:border-[#D84B78] hover:bg-[#D84B78] hover:text-white"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-1 rounded-full border border-[#D84B78]/25 bg-[#FFF5F8] px-2.5 py-0.5 text-[11px] font-semibold text-[#9F2B52] transition-colors hover:border-[#D84B78] hover:bg-[#D84B78] hover:text-white"
              >
                <ZoomIn className="h-3 w-3" />
                <span>放大看原图</span>
              </button>
            </div>
          </div>

          {/* Right scannable QR card */}
          {work.miniProgramQr && (
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="group flex shrink-0 items-center gap-2.5 rounded-xl border border-[#D84B78]/25 bg-[#FFF7FA] p-2 pr-3 text-left transition-all hover:border-[#D84B78] hover:bg-white hover:shadow-sm"
            >
              <img
                src={work.miniProgramQr}
                alt={`${work.miniProgramName ?? work.title} 微信小程序太阳码`}
                loading="lazy"
                className={`${isWide ? 'h-14 w-14' : 'h-12 w-12'} shrink-0 rounded-lg border border-[#D84B78]/15 bg-white object-contain p-0.5`}
              />
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[#9F2B52]">
                  <QrCode className="h-3 w-3 text-[#D84B78]" />
                  <span>微信扫码即玩</span>
                </div>
                <div className="mt-0.5 text-[10px] text-[#7C4458]">点击放大太阳码</div>
              </div>
            </button>
          )}
        </div>
      </div>

      {/* Fullscreen Screenshot Lightbox */}
      {lightboxOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeStep.step} ${activeStep.label} 原图预览`}
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
            onWheel={(e) => e.stopPropagation()}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#111111]/78 p-4 backdrop-blur-sm sm:p-8"
          >
            <div
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-[460px] flex-col overflow-hidden rounded-[24px] border-2 border-[#111111] bg-[#FFF7FA] shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
            >
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#D84B78]/20 bg-white px-5 py-3.5">
                <div className="min-w-0">
                  <div className="font-mono-tech text-[11px] font-bold text-[#D84B78]">
                    STEP {activeStep.step} / 0{steps.length} · {activeStep.label}
                  </div>
                  <div className="truncate text-xs text-[#6E4454]">{activeStep.caption}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="关闭大图预览"
                  className="btn-tactile inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#111111] bg-white text-[#111111] hover:bg-[#D9F94D]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div
                data-lenis-prevent
                data-lenis-prevent-wheel
                data-lenis-prevent-touch
                onWheel={(e) => e.stopPropagation()}
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 text-center"
              >
                <img
                  src={activeStep.src}
                  alt={`${activeStep.step} ${activeStep.label}`}
                  className="mx-auto max-h-[68vh] w-auto rounded-[18px] border border-[#D84B78]/25 bg-white shadow-md"
                />
              </div>

              <div className="flex shrink-0 items-center justify-between border-t border-[#D84B78]/20 bg-white px-5 py-3">
                <button
                  type="button"
                  onClick={() => setActiveIdx((prev) => (prev - 1 + steps.length) % steps.length)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#D84B78]/30 px-3 py-1 text-xs font-bold text-[#9F2B52] hover:bg-[#D84B78] hover:text-white"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>上一步</span>
                </button>
                <span className="font-mono-tech text-xs font-bold text-[#9F2B52]">
                  {activeStep.step} / 0{steps.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIdx((prev) => (prev + 1) % steps.length)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#D84B78]/30 px-3 py-1 text-xs font-bold text-[#9F2B52] hover:bg-[#D84B78] hover:text-white"
                >
                  <span>下一步</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* QR Code Modal */}
      {qrOpen &&
        work.miniProgramQr &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${work.miniProgramName ?? work.title} 微信小程序太阳码`}
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
            onWheel={(e) => e.stopPropagation()}
            onClick={() => setQrOpen(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#111111]/75 p-4 backdrop-blur-sm"
          >
            <div
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[380px] overflow-hidden rounded-[22px] border-2 border-[#111111] bg-[#FFF7FA] shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#D84B78]/20 bg-white px-5 py-3.5">
                <div>
                  <div className="font-mono-tech text-[11px] font-bold text-[#D84B78]">
                    WECHAT MINI PROGRAM
                  </div>
                  <div className="text-sm font-bold text-[#3B2230]">
                    《{work.miniProgramName ?? work.title}》小程序
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setQrOpen(false)}
                  aria-label="关闭太阳码弹窗"
                  className="btn-tactile inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#111111] bg-white text-[#111111] hover:bg-[#D9F94D]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6 text-center">
                <div className="mx-auto inline-block rounded-2xl border border-[#D84B78]/20 bg-white p-4 shadow-sm">
                  <img
                    src={work.miniProgramQr}
                    alt={`${work.miniProgramName ?? work.title} 微信小程序太阳码`}
                    className="h-56 w-56 object-contain"
                  />
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#6E4454]">
                  打开手机微信「扫一扫」，免下载即可直接体验自定义图片华容道！
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
