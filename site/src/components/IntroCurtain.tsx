import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface IntroCurtainProps {
  onRevealStart?: () => void;
}

const INTRO_SEEN_KEY = 'reina_intro_seen_v1';

export function IntroCurtain({ onRevealStart }: IntroCurtainProps) {
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    try {
      return window.sessionStorage.getItem(INTRO_SEEN_KEY) === '1';
    } catch {
      return false;
    }
  });

  const curtainRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (done) {
      onRevealStart?.();
      return;
    }

    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // ignore private storage restrictions
    }

    const curtain = curtainRef.current;
    const bar = progressBarRef.current;
    const counter = counterRef.current;
    const wordmark = wordmarkRef.current;
    if (!curtain || !bar || !counter || !wordmark) return;

    const state = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
      }
    });

    tl.fromTo(
      wordmark,
      { yPercent: 100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }
    )
      .to(
        state,
        {
          val: 100,
          duration: 0.72,
          ease: 'power2.inOut',
          onUpdate: () => {
            const pct = Math.round(state.val);
            counter.textContent = String(pct).padStart(3, '0');
            bar.style.transform = `scaleX(${pct / 100})`;
          }
        },
        '-=0.22'
      )
      .to(wordmark, {
        yPercent: -35,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in'
      })
      .call(() => {
        onRevealStart?.();
      })
      .to(
        curtain,
        {
          yPercent: -100,
          duration: 0.72,
          ease: 'power4.inOut'
        },
        '-=0.12'
      );

    return () => {
      tl.kill();
    };
  }, [done, onRevealStart]);

  if (done) return null;

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#111111] px-6 py-8 text-[#F7F7F2] sm:px-14 sm:py-12"
    >
      <div className="flex items-center justify-between font-mono-tech text-xs font-semibold tracking-[0.18em] text-[#A1A1AA] sm:text-sm">
        <span>REINA.WIKI · PORTFOLIO</span>
        <span className="hidden text-[#D9F94D] sm:inline">PROJECTS &amp; RESEARCH</span>
      </div>

      <div className="overflow-hidden py-4">
        <div ref={wordmarkRef} className="flex flex-col items-start gap-3.5">
          <div className="font-display text-[clamp(3.2rem,7vw,5.8rem)] font-black leading-[0.96] tracking-[-0.04em] text-white">
            reina<span className="text-[#D9F94D]">.wiki</span>
          </div>
          <span className="rounded-full bg-[#D9F94D] px-3.5 py-1 text-xs font-black tracking-wide text-[#111111] sm:text-sm">
            个人作品集
          </span>
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-end justify-between">
          <span className="font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#A1A1AA]">
            LOADING EXPERIENCE
          </span>
          <span
            ref={counterRef}
            className="font-display text-4xl font-black tabular-nums text-[#D9F94D] sm:text-5xl"
          >
            000
          </span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
          <div
            ref={progressBarRef}
            className="h-full origin-left bg-[#D9F94D]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </div>
  );
}
