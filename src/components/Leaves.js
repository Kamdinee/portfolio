import React, { useEffect, useRef } from "react";
import { LEAF_PATH, STEM_PATH } from "./leafShape";

/*
  Autumn ivy leaves drawn on a canvas, in the colours of the current theme.
  mode="fall"  : leaves drift down from the top (intro).
  mode="burst" : leaves rise from the bottom edge and fade out (end of page).
*/
const PALETTES = {
  dark: ["#d9a066", "#c27a45", "#e8c08a", "#a9683f", "#8f9a5b"],
  light: ["#b5703f", "#8c5a3c", "#d29a5c", "#6f7a42", "#c98b52"],
};
const theme = () => (document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
let leafPath = null;
let stemPath = null;

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function makeLeaf(w, h, mode, colors) {
  const size = 8 + Math.random() * 12;
  return {
    x: Math.random() * w,
    y: mode === "fall" ? -20 - Math.random() * h * 0.35 : h + 10 + Math.random() * 60,
    vx: (Math.random() - 0.5) * 0.6,
    vy: mode === "fall" ? 1.4 + Math.random() * 1.8 : -(3 + Math.random() * 4.5),
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.05,
    sway: Math.random() * Math.PI * 2,
    size,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 1,
  };
}

function drawLeaf(ctx, l) {
  if (!leafPath) {
    leafPath = new Path2D(LEAF_PATH);
    stemPath = new Path2D(STEM_PATH);
  }
  ctx.save();
  ctx.translate(l.x, l.y);
  ctx.rotate(l.rot);
  const k = (l.size * 2) / 100; // the path lives in a 100 × 100 grid
  ctx.scale(k, k);
  ctx.translate(-50, -47);
  ctx.globalAlpha = Math.max(0, l.life) * 0.92;
  ctx.fillStyle = l.color;
  ctx.fill(leafPath);
  ctx.strokeStyle = l.color;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.stroke(stemPath);
  ctx.restore();
}

export default function Leaves({ mode = "fall", active = true, count = 40, duration = 4000 }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!active || reducedMotion()) return undefined;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = PALETTES[theme()];
    const leaves = Array.from({ length: count }, () => makeLeaf(w, h, mode, colors));
    const start = performance.now();
    let frame;

    const tick = (now) => {
      const t = now - start;
      ctx.clearRect(0, 0, w, h);
      let alive = 0;
      for (const l of leaves) {
        l.sway += 0.03;
        l.x += l.vx + Math.sin(l.sway) * 0.6;
        l.y += l.vy;
        l.rot += l.vr;
        if (mode === "burst") {
          l.vy *= 0.985; // slows down as it rises
          if (t > duration * 0.45) l.life -= 0.012;
        } else if (t > duration) {
          l.life -= 0.02;
        }
        if (l.life > 0 && l.y < h + 40 && l.y > -h) {
          alive += 1;
          drawLeaf(ctx, l);
        }
      }
      if (alive > 0) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [active, mode, count, duration]);

  return <canvas ref={ref} className={`leaves leaves-${mode}`} aria-hidden="true" />;
}
