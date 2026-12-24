import React, { useEffect, useRef } from "react";

/*
  Mint leaves drawn on a canvas.
  mode="fall"  : leaves drift down from the top (intro).
  mode="burst" : leaves rise from the bottom edge and fade out (end of page).
*/
const COLORS = ["#64ffda", "#3ddbb5", "#a7ffee", "#1fbf9a", "#c8fff2"];

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function makeLeaf(w, h, mode) {
  const size = 6 + Math.random() * 12;
  return {
    x: Math.random() * w,
    y: mode === "fall" ? -20 - Math.random() * h * 0.35 : h + 10 + Math.random() * 60,
    vx: (Math.random() - 0.5) * 0.6,
    vy: mode === "fall" ? 1.4 + Math.random() * 1.8 : -(3 + Math.random() * 4.5),
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.05,
    sway: Math.random() * Math.PI * 2,
    size,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    life: 1,
  };
}

function drawLeaf(ctx, l) {
  ctx.save();
  ctx.translate(l.x, l.y);
  ctx.rotate(l.rot);
  ctx.globalAlpha = Math.max(0, l.life) * 0.9;
  ctx.fillStyle = l.color;
  ctx.beginPath();
  // leaf: two arcs meeting at the tips
  ctx.moveTo(0, -l.size);
  ctx.quadraticCurveTo(l.size * 0.75, 0, 0, l.size);
  ctx.quadraticCurveTo(-l.size * 0.75, 0, 0, -l.size);
  ctx.fill();
  ctx.globalAlpha *= 0.5;
  ctx.strokeStyle = "#0a192f";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(0, -l.size * 0.8);
  ctx.lineTo(0, l.size * 0.8);
  ctx.stroke();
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

    const leaves = Array.from({ length: count }, () => makeLeaf(w, h, mode));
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
