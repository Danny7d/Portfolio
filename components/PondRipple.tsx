"use client";

import { useEffect, useRef } from "react";

const CELL = 5; // CSS pixels per simulation cell

/** Water surface that ripples under the pointer. Fills its parent. Decorative only. */
export default function PondRipple() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cols = 0;
    let rows = 0;
    let current = new Float32Array(0);
    let previous = new Float32Array(0);
    let image: ImageData;
    let frame = 0;

    const resize = () => {
      cols = Math.ceil(canvas.clientWidth / CELL) + 2;
      rows = Math.ceil(canvas.clientHeight / CELL) + 2;
      canvas.width = cols;
      canvas.height = rows;
      current = new Float32Array(cols * rows);
      previous = new Float32Array(cols * rows);
      image = ctx.createImageData(cols, rows);
    };

    const drop = (event: PointerEvent, strength: number) => {
      const rect = canvas.getBoundingClientRect();
      const x = Math.round((event.clientX - rect.left) / CELL);
      const y = Math.round((event.clientY - rect.top) / CELL);
      if (x < 0 || y < 0 || x >= cols || y >= rows) return;
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const px = x + dx;
          const py = y + dy;
          if (px < 1 || py < 1 || px >= cols - 1 || py >= rows - 1) continue;
          previous[py * cols + px] += strength * Math.max(0, 1 - Math.hypot(dx, dy) / 3);
        }
      }
    };

    const onMove = (event: PointerEvent) => drop(event, 0.7);
    const onDown = (event: PointerEvent) => drop(event, 4);

    const draw = () => {
      const data = image.data;
      for (let y = 1; y < rows - 1; y++) {
        for (let x = 1; x < cols - 1; x++) {
          const i = y * cols + x;
          current[i] =
            ((previous[i - 1] + previous[i + 1] + previous[i - cols] + previous[i + cols]) / 2 -
              current[i]) *
            0.975;
          // Shade by slope: bright crest on one side, deep teal trough on the other.
          const slope = current[i - 1] - current[i + 1] + current[i - cols] - current[i + cols];
          const o = i * 4;
          data[o] = slope > 0 ? 255 : 14;
          data[o + 1] = slope > 0 ? 255 : 143;
          data[o + 2] = slope > 0 ? 255 : 138;
          data[o + 3] = Math.min(190, Math.abs(slope) * 190);
        }
      }
      ctx.putImageData(image, 0, 0);
      [previous, current] = [current, previous];
      frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
  );
}
