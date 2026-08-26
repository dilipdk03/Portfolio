"use client";

import { useEffect, useRef } from "react";

const SPACING = 28; // px between dots
const RADIUS = 170; // pointer influence radius
const REPEL = 7; // max px a dot is pushed away

/**
 * Interactive dot field. A grid of dots that brighten, grow, and get nudged
 * away from the pointer, over a slow ambient breathing wave.
 *
 * Everything runs on one rAF loop against a ref-held pointer, so React never
 * re-renders while the mouse moves. The loop pauses when the field scrolls out
 * of view, and degrades to a single static paint under reduced motion.
 */
export default function DotField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Pointer target vs. the eased value actually used for drawing.
    const pointer = { x: -9999, y: -9999, strength: 0 };
    const eased = { x: -9999, y: -9999, strength: 0 };

    let width = 0;
    let height = 0;
    let frame = 0;
    let running = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      // Ease the pointer so fast flicks trail instead of snapping.
      eased.x += (pointer.x - eased.x) * 0.12;
      eased.y += (pointer.y - eased.y) * 0.12;
      eased.strength += (pointer.strength - eased.strength) * 0.08;

      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      // Centre the grid so it never looks cropped on one edge.
      const originX = (width - (cols - 1) * SPACING) / 2;
      const originY = (height - (rows - 1) * SPACING) / 2;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const baseX = originX + col * SPACING;
          const baseY = originY + row * SPACING;

          // Ambient wave: a slow diagonal ripple across the whole field.
          const wave = reduced
            ? 0
            : Math.sin(baseX * 0.012 + baseY * 0.014 + time * 0.0009) * 0.5 + 0.5;

          let x = baseX;
          let y = baseY;
          let heat = 0;

          if (eased.strength > 0.01) {
            const dx = baseX - eased.x;
            const dy = baseY - eased.y;
            const dist = Math.hypot(dx, dy);

            if (dist < RADIUS) {
              // Smooth falloff, strongest at the pointer.
              const t = (1 - dist / RADIUS) ** 2 * eased.strength;
              heat = t;
              if (dist > 0.001) {
                x += (dx / dist) * REPEL * t;
                y += (dy / dist) * REPEL * t;
              }
            }
          }

          const alpha = 0.06 + wave * 0.06 + heat * 0.75;
          const size = 1 + wave * 0.25 + heat * 2.1;

          // Fade from plain white to indigo as a dot heats up.
          const r = Math.round(255 - heat * 126);
          const g = Math.round(255 - heat * 115);
          const b = 255;

          ctx.beginPath();
          ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = (time: number) => {
      if (!running) return;
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      // First contact should not streak in from the corner.
      if (pointer.strength === 0) {
        eased.x = x;
        eased.y = y;
      }
      pointer.x = x;
      pointer.y = y;
      pointer.strength = 1;
    };

    const onPointerLeave = () => {
      pointer.strength = 0;
    };

    resize();

    if (reduced) {
      draw(0);
    } else {
      frame = requestAnimationFrame(loop);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerleave", onPointerLeave);
    }

    const onResize = () => {
      resize();
      if (reduced) draw(0);
    };
    window.addEventListener("resize", onResize);

    // Stop burning frames once the hero is scrolled past.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (reduced) return;
        if (entry.isIntersecting && !running) {
          running = true;
          frame = requestAnimationFrame(loop);
        } else if (!entry.isIntersecting && running) {
          running = false;
          cancelAnimationFrame(frame);
        }
      },
      { threshold: 0 }
    );
    observer.observe(canvas);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
