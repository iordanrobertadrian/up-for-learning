"use client";

import { useEffect, useRef } from "react";

import { christmasTheme } from "@/config/christmas";

type Flake = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  phase: number;
  alpha: number;
};

/**
 * Ninsoare discretă, desenată pe un singur canvas. Nu blochează click-urile,
 * se oprește când tabul e ascuns și nu pornește deloc pentru cei care au
 * activat „reducerea mișcării” în sistem.
 */
export function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let flakes: Flake[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;

    const createFlake = (): Flake => {
      const depth = Math.random();
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 1.2 + depth * 2.2,
        speed: 16 + depth * 22,
        drift: 6 + Math.random() * 12,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + depth * 0.35,
      };
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(Math.min(44, Math.max(16, width / 36)));
      flakes = flakes.slice(0, count);
      while (flakes.length < count) flakes.push(createFlake());
    };

    const draw = (time: number) => {
      const delta = Math.min((time - last) / 1000, 0.05);
      last = time;
      context.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        flake.y += flake.speed * delta;
        if (flake.y > height + 6) {
          flake.y = -6;
          flake.x = Math.random() * width;
        }
        const x = flake.x + Math.sin(time / 2400 + flake.phase) * flake.drift;
        // Alb-albăstrui: albul curat nu s-ar vedea pe fundalul crem.
        context.fillStyle = `rgba(172, 194, 208, ${flake.alpha})`;
        context.beginPath();
        context.arc(x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (reduced.matches || document.hidden) {
        context.clearRect(0, 0, width, height);
        return;
      }
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };

    resize();
    sync();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  if (!christmasTheme.enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full print:hidden"
    />
  );
}
