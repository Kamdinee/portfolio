import React, { useEffect, useRef } from "react";
import { LEAF_PATH, VEIN_PATH } from "./leafShape";

/*
  Long, slender leaves drawn on a canvas, in the reds of the current theme.
  They tumble as they fall (the width follows a cosine, like a leaf turning in the air).
  mode="fall"  : leaves drift down from the top (intro).
  mode="burst" : leaves rise from the bottom edge and fade out (end of page).
*/
const PALETTES = {
  // same harmony as before: one bright red, darker wines, a soft pink, a pale ember
  dark: ["#e5484d", "#c81e25", "#8e1b2c", "#f28482", "#ff6b5b", "#5c1018"],
  light: ["#d1242b", "#a4161a", "#7a1020", "#e5737a", "#e84a3c", "#4a0d14"],
};
const theme = () => (document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
let leafPath = null;
let veinPath = null;

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function makeLeaf(w, h, mode, colors) {
  const size = 9 + Math.random() * 12;
  return {
    x: Math.random() * w,
    y: mode === "fall" ? -20 - Math.random() * h * 0.35 : h + 10 + Math.random() * 60,
    vx: (Math.random() - 0.5) * 0.6,
    vy: mode === "fall" ? 1.4 + Math.random() * 1.8 : -(3 + Math.random() * 4.5),
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.04,
    flip: Math.random() * Math.PI * 2,
    vf: 0.03 + Math.random() * 0.05,
    sway: Math.random() * Math.PI * 2,
    size,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 1,
  };
}

function drawLeaf(ctx, l) {
  if (!leafPath) {
    leafPath = new Path2D(LEAF_PATH);
    veinPath = new Path2D(VEIN_PATH);
  }
  ctx.save();
  ctx.translate(l.x, l.y);
  ctx.rotate(l.rot);
  const k = (l.size * 2) / 100; // the path lives in a 100 × 100 grid
  const turn = Math.cos(l.flip);
  ctx.scale(k * (0.4 + 0.6 * Math.abs(turn)), k);
  ctx.translate(-50, -50);
  // the back of the leaf is a little darker
  ctx.globalAlpha = Math.max(0, l.life) * (turn > 0 ? 0.92 : 0.7);
  ctx.fillStyle = l.color;
  ctx.fill(leafPath);
  if (l.size > 11) {
    ctx.globalAlpha *= 0.4;
    ctx.strokeStyle = "#111";
    ctx.lineWidth = 2.5;
    ctx.stroke(veinPath);
  }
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
        l.flip += l.vf;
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
