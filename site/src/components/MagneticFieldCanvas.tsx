import { useEffect, useRef } from 'react';

interface MagneticFieldCanvasProps {
  className?: string;
  opacity?: number;
}

export function MagneticFieldCanvas({
  className = '',
  opacity = 0.68
}: MagneticFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      w = Math.max(rect.width, 320);
      h = Math.max(rect.height, 260);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    const pointer = { x: -999, y: -999 };
    const ripples: Array<{ x: number; y: number; r: number; alpha: number }> = [];

    const onPointerMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
      } else {
        pointer.x = -999;
        pointer.y = -999;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        ripples.push({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          r: 0,
          alpha: 1
        });
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    let rafId = 0;

    const render = (now: number) => {
      const t = now * 0.001;
      ctx.clearRect(0, 0, w, h);

      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].r += 7.5;
        ripples[i].alpha *= 0.955;
        if (ripples[i].alpha < 0.03) ripples.splice(i, 1);
      }

      const spacing = w < 640 ? 44 : 52;
      const cols = Math.max(8, Math.floor((w - 48) / spacing));
      const rows = Math.max(6, Math.floor((h - 48) / spacing));
      const offsetX = (w - (cols - 1) * spacing) / 2;
      const offsetY = (h - (rows - 1) * spacing) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * spacing;
          const y = offsetY + r * spacing;

          const dx = pointer.x - x;
          const dy = pointer.y - y;
          const dist = Math.hypot(dx, dy);
          const influence = Math.max(0, 1 - dist / 210);

          let ripBoost = 0;
          for (const rp of ripples) {
            const rd = Math.abs(Math.hypot(rp.x - x, rp.y - y) - rp.r);
            if (rd < 52) {
              ripBoost = Math.max(ripBoost, (1 - rd / 52) * rp.alpha);
            }
          }

          const energy = Math.min(1, influence + ripBoost);
          const idleAngle =
            Math.sin(c * 0.34 + t * 0.95) * 0.36 + Math.cos(r * 0.34 - t * 0.8) * 0.36;
          const angle = dist < 240 ? Math.atan2(dy, dx) : idleAngle;
          const len = 8 + energy * 16;

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(angle);
          ctx.beginPath();
          ctx.moveTo(-len * 0.5, 0);
          ctx.lineTo(len * 0.5, 0);
          ctx.lineWidth = 1.4 + energy * 2.1;
          ctx.lineCap = 'round';
          ctx.strokeStyle =
            energy > 0.18
              ? `rgba(217, 249, 77, ${0.28 + energy * 0.68})`
              : 'rgba(255, 255, 255, 0.16)';
          ctx.stroke();
          ctx.restore();
        }
      }

      if (!reduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    if (reduced) {
      render(1000);
    } else {
      rafId = window.requestAnimationFrame(render);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ opacity }}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
