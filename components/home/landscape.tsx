"use client";

import { useEffect, useRef } from "react";

// Art-directed ridge heights. The two cuts through each column echo the Bera symbol.
const ridge = [
  0.36, 0.44, 0.4, 0.54, 0.67, 0.83, 0.76, 0.9, 0.73, 0.68, 0.59, 0.56, 0.48, 0.41, 0.35, 0.32, 0.28,
  0.31, 0.39, 0.37, 0.49, 0.59, 0.72, 0.68, 0.56, 0.65, 0.76, 0.87, 0.79, 0.64, 0.75, 0.66, 0.48, 0.54,
  0.46, 0.33,
];
function profile(position: number) {
  const x = position * (ridge.length - 1);
  const i = Math.floor(x);
  const t = x - i;
  return ridge[i] + (ridge[i + 1] - ridge[i]) * t * t * (3 - 2 * t);
}

function columns(width: number, inverse: boolean) {
  // A fixed seed keeps the cuts stable as motion stops and resumes.
  let seed = 4141;
  function sample() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const count = Math.floor(width / (width < 640 ? 3.15 : 4.15));
  return Array.from({ length: count }, (_, i) => {
    const u = (i + 0.5) / count;
    const h = profile(u);
    const tips = (0.55 + 0.47 * sample()) * (0.85 + 0.17 * sample());
    const height = h * tips + 0.038 * sample();
    const tone = sample();
    const cut1 = 0.24 + 0.09 * Math.sin(u * 19 + 0.3) + 0.09 * (1 - u);
    const cut2 = 0.63 + 0.1 * Math.sin(u * 11 + 1);
    const breaks = [0, cut1, cut2, 0.9, 1];
    const strokes = breaks.slice(1).map((end, j) => {
      const gap = j === 0 ? 0 : sample() > 0.44 ? 0.015 + sample() * 0.046 : 0;
      // Keep orange in the negative space of the inverted wordmark.
      const flare = (u > 0.09 && u < 0.21) || (u > 0.73 && u < 0.85) || u > 0.96;
      const chance = inverse
        ? u < 0.045 || u > 0.965 || (u > 0.47 && u < 0.51)
          ? 0.08
          : 0
        : flare
          ? 0.047
          : 0.011;
      return {
        from: breaks[j] + gap,
        to: end,
        orange: sample() < chance,
        opacity: 0.58 + 0.42 * sample(),
      };
    });
    return {
      u,
      height,
      tone,
      strokes,
      weight: 0.95 + sample() * 1.04,
      phase: sample() * 6.28,
      tip: sample() > 0.49,
    };
  });
}

export default function Landscape({ inverse = false }: { inverse?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current;
    const ctx = el?.getContext("2d");
    if (!ctx || !el) return;
    let width = 0,
      height = 0,
      frame = 0,
      last = 0,
      time = 0;
    let lines: ReturnType<typeof columns> = [];
    let visible = false;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const neutral = inverse ? ["#f0ece4", "#bbb8b1", "#95958d"] : ["#171716", "#41413e", "#7c7b76"];
    function paint() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      for (const line of lines) {
        const { u, phase, tone, strokes } = line;
        const ripple = motion.matches
          ? 0
          : 0.026 * Math.sin(1.25 * time + u * 24 + phase * 0.6) +
            0.016 * Math.sin(0.82 * time - u * 18);
        const h = line.height * height * (1 + ripple);
        const w = line.weight * (width < 640 ? 0.82 : 1);
        const x = width * u - w / 2;
        const ink = neutral[tone > 0.89 ? 2 : tone > 0.61 ? 1 : 0];
        for (const stroke of strokes) {
          ctx.fillStyle = stroke.orange ? "#f56120" : ink;
          ctx.globalAlpha = stroke.orange ? 1 : stroke.opacity;
          ctx.fillRect(x, height - stroke.to * h, w, (stroke.to - stroke.from) * h + 0.25);
        }
        if (line.tip) {
          ctx.globalAlpha = 0.72;
          ctx.fillStyle = ink;
          ctx.fillRect(x, height - h - 5 - phase, w, 2 + phase * 0.6);
        }
      }
    }
    function tick(now: number) {
      if (now - last > 50) {
        time += Math.min(now - last, 80) * 0.001;
        last = now;
        paint();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      paint();
      if (visible && !motion.matches && !document.hidden) frame = requestAnimationFrame(tick);
    }
    const size = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = el.clientWidth;
      height = el.clientHeight;
      el.width = Math.round(width * dpr);
      el.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lines = columns(width, inverse);
      paint();
    });
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    size.observe(el);
    view.observe(el);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [inverse]);
  return <canvas aria-hidden="true" ref={ref} className="landscape" />;
}
