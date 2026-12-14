import { useRef, type ReactNode } from 'react';

interface PageAmbientBackdropProps {
  watermarkTop: string;
  watermarkBottom?: string;
  children: ReactNode;
}

/**
 * Shared B+C inspired ambient backdrop for all inner pages:
 * - Full-page ultra-light drafting grid (never monotone, never hurts legibility)
 * - Soft warm-lime cursor ambient glow
 * - Faint oversized parallax hollow studio typography in the upper stage
 */
export function PageAmbientBackdrop({
  watermarkTop,
  watermarkBottom,
  children
}: PageAmbientBackdropProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const topMarkRef = useRef<HTMLDivElement | null>(null);
  const bottomMarkRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = wrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;

    if (glowRef.current) {
      glowRef.current.style.left = `${e.clientX}px`;
      glowRef.current.style.top = `${e.clientY}px`;
    }
    if (topMarkRef.current) {
      topMarkRef.current.style.transform = `translate3d(${nx * -18}px, ${ny * -8}px, 0)`;
    }
    if (bottomMarkRef.current) {
      bottomMarkRef.current.style.transform = `translate3d(${nx * 20}px, ${ny * 8}px, 0)`;
    }
  };

  return (
    <div
      ref={wrapperRef}
      onPointerMove={handlePointerMove}
      className="inner-arch-grid relative min-h-screen overflow-x-clip bg-[#F7F7F2] text-[#111111]"
    >
      {/* Fixed viewport soft warm-lime ambient cursor glow (subtle for long reading) */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed z-0 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[left,top] duration-300 ease-out"
        style={{
          left: '68%',
          top: '32%',
          background:
            'radial-gradient(circle, rgba(217,249,77,0.20) 0%, rgba(217,249,77,0.06) 42%, transparent 72%)',
          filter: 'blur(20px)'
        }}
      />

      {/* Oversized faint hollow outlined typography in upper backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[520px] overflow-hidden"
      >
        <div
          ref={topMarkRef}
          className="font-display hero-outline-type absolute top-16 -right-8 text-[clamp(4.2rem,9vw,8.6rem)] font-black leading-none tracking-tight opacity-80 transition-transform duration-300 ease-out"
        >
          {watermarkTop}
        </div>
        {watermarkBottom && (
          <div
            ref={bottomMarkRef}
            className="font-display hero-outline-type absolute top-64 -left-10 text-[clamp(3.6rem,7.8vw,7.2rem)] font-black leading-none tracking-tight opacity-65 transition-transform duration-300 ease-out"
          >
            {watermarkBottom}
          </div>
        )}
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
}
