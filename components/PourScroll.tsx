"use client";

import { useEffect, useRef } from "react";

/** Page-long liquid that fills the background as you scroll. Decorative only. */
export default function PourScroll() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let level = 0;
    let slosh = 0;
    let lastY = window.scrollY;
    let frame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const wave = (top: number, amp: number, phase: number, color: string) => {
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width + 8; x += 8) {
        ctx.lineTo(x, top + Math.sin(x * 0.011 + phase) * amp);
      }
      ctx.lineTo(width + 8, height);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    };

    const draw = (time: number) => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      level = still ? target : level + (target - level) * 0.08;
      // Faster scrolling makes bigger waves, which then settle.
      slosh = Math.min(22, slosh * 0.95 + Math.abs(window.scrollY - lastY) * 0.05);
      lastY = window.scrollY;

      ctx.clearRect(0, 0, width, height);
      if (level > 0.002) {
        const amp = still ? 0 : 6 + slosh;
        const t = still ? 0 : time / 1000;
        // Never rises past 70% so text stays on the bright part of the page.
        const top = height - level * height * 0.7 + amp;
        wave(top, amp, t * 1.6, "rgba(14, 143, 138, 0.20)");
        wave(top + 10, amp * 0.8, -t * 2.1 + 2, "rgba(8, 145, 178, 0.18)");
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
