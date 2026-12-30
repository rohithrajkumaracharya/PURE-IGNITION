import { useEffect, useRef } from 'react';

interface HeroFlowCanvasProps {
  /** Ref to the parent hero section to sync line parting with scroll */
  sectionRef: React.RefObject<HTMLElement | null>;
}

/**
 * Interactive architectural airflow/light-ribbon canvas across the hero stage.
 * Thin ignition-orange & warm-white lines gently wave, part around the cursor,
 * and expand outward as the visitor scrolls downward.
 */
export function HeroFlowCanvas({ sectionRef }: HeroFlowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let smoothX = -9999;
    let smoothY = -9999;
    let scrollRatio = 0;
    const lineCount = 15;

    let isVisible = true;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    const draw = (time: number) => {
      rafId = 0;
      if (!isVisible) return;

      const t = time * 0.00055;
      // Ease pointer smoothly
      if (pointerX < -500) {
        smoothX += (-9999 - smoothX) * 0.05;
        smoothY += (-9999 - smoothY) * 0.05;
      } else {
        smoothX = smoothX < -500 ? pointerX : smoothX + (pointerX - smoothX) * 0.1;
        smoothY = smoothY < -500 ? pointerY : smoothY + (pointerY - smoothY) * 0.1;
      }

      ctx.clearRect(0, 0, width, height);

      const stepX = Math.max(28, width / 36);
      const center = (lineCount - 1) / 2;

      for (let i = 0; i < lineCount; i++) {
        const norm = i / (lineCount - 1);
        const distFromMid = (i - center) / center; // -1..1
        // Lines gently part outward vertically as user scrolls down
        const baseY =
          height * (0.1 + norm * 0.8) + distFromMid * scrollRatio * 115;

        const isAccent = i === 5 || i === 9 || i === 12;
        const alpha = (isAccent ? 0.24 : 0.085) * (1 - scrollRatio * 0.72);
        if (alpha <= 0.005) continue;

        ctx.beginPath();
        ctx.lineWidth = isAccent ? 1.1 : 0.75;
        ctx.strokeStyle = isAccent
          ? `rgba(255, 106, 26, ${alpha.toFixed(3)})`
          : `rgba(245, 242, 235, ${alpha.toFixed(3)})`;

        for (let x = -20; x <= width + 20; x += stepX) {
          const wave =
            Math.sin(x * 0.0042 + t + i * 0.45) * 18 +
            Math.cos(x * 0.0021 - t * 0.65 + i * 0.2) * 10;

          let pushY = 0;
          if (smoothX > -400) {
            const dx = x - smoothX;
            const dy = baseY + wave - smoothY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const radius = 210;
            if (dist < radius) {
              const force = Math.pow(1 - dist / radius, 2);
              const dir = dy >= 0 ? 1 : -1;
              pushY = dir * force * 56;
            }
          }

          const y = baseY + wave + pushY;
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.stroke();
      }

      rafId = requestAnimationFrame(draw);
    };

    const ensureRunning = () => {
      if (isVisible && !rafId) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const onScroll = () => {
      const sec = sectionRef.current;
      if (!sec) return;
      const h = Math.max(1, sec.offsetHeight);
      scrollRatio = Math.max(0, Math.min(1, window.scrollY / h));
      const nowVisible = scrollRatio < 0.99;
      if (nowVisible !== isVisible) {
        isVisible = nowVisible;
        if (isVisible) ensureRunning();
        else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }
    };

    resize();
    onScroll();
    ensureRunning();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    canvas.parentElement?.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.parentElement?.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      canvas.parentElement?.removeEventListener('pointermove', onPointerMove);
      canvas.parentElement?.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [sectionRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
