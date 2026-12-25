import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { FLOWER_COLORS, paintLycoris, paintPetal } from "./lycorisPaint";

/*
  Living background of the home page.
  - thrown : a handful of red spider lilies is tossed in from the bottom corners. They tumble in the
             air (seen edge-on, then flat) and settle in the margins, where they float.
             The pointer pushes them; touching one makes it spin and lose a few petals.
  - grown  : the artwork grows up in the bottom-right corner (it does not react to the pointer).
  Petals drift down the whole time. Everything sits behind the page and never catches clicks.
*/
const SIDE_SRC = "/assets/lycoris/side.webp";
const SPRITE = 320;

// Placed by hand: side (-1 left, 1 right), position in that margin (0 = near the text, 1 = screen edge),
// height on screen, size in px, depth (0 near and blurred, 1 sharp, 2 far), order of arrival.
const FLOWERS = [
  { side: -1, u: 0.98, v: 0.5, size: 230, depth: 0 },
  { side: -1, u: 0.42, v: 0.24, size: 104, depth: 1 },
  { side: 1, u: 0.36, v: 0.2, size: 118, depth: 1 },
  { side: -1, u: 0.24, v: 0.68, size: 82, depth: 1 },
  { side: 1, u: 0.8, v: 0.11, size: 60, depth: 2 },
  { side: -1, u: 0.72, v: 0.86, size: 112, depth: 1 },
  { side: 1, u: 0.22, v: 0.53, size: 74, depth: 1 },
  { side: -1, u: 0.8, v: 0.13, size: 54, depth: 2 },
  { side: 1, u: 0.3, v: 0.87, size: 52, depth: 2 },
];
const DEPTH = [
  { alpha: 0.3, blur: 9, parallax: 0.22 },
  { alpha: 0.78, blur: 0, parallax: 0.1 },
  { alpha: 0.45, blur: 1.5, parallax: 0.05 },
];

const theme = () => (document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
const clamp01 = (x) => Math.max(0, Math.min(1, x));

function makeSprite(colors, seed, blur) {
  const c = document.createElement("canvas");
  c.width = c.height = SPRITE;
  const g = c.getContext("2d");
  if (blur && typeof g.filter === "string") g.filter = `blur(${blur}px)`;
  const tmp = document.createElement("canvas");
  tmp.width = tmp.height = SPRITE;
  const t = tmp.getContext("2d");
  t.translate(SPRITE / 2, SPRITE / 2);
  paintLycoris(t, SPRITE * 0.43, colors, seed);
  g.drawImage(tmp, 0, 0);
  return c;
}

export default function LycorisField({ thrown, grown }) {
  const canvasRef = useRef(null);
  const thrownRef = useRef(thrown);
  thrownRef.current = thrown;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let mode = theme();
    let thrownAt = null;
    let nextPetal = 0;
    const petals = [];
    const pointer = { x: -9999, y: -9999 };
    const flowers = FLOWERS.map((f, i) => ({
      ...f,
      i,
      px: 0,
      py: 0,
      vx: 0,
      vy: 0,
      rot: i * 1.7,
      kick: 0,
      phase: i * 2.1,
      touched: -9999,
      landed: false,
    }));

    const paint = () => {
      flowers.forEach((f) => {
        f.sprite = makeSprite(FLOWER_COLORS[mode], 0.07 + f.i * 0.097, DEPTH[f.depth].blur);
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const margin = (w - Math.min(580, w)) / 2;
      const wide = margin > 150;
      flowers.forEach((f) => {
        // in narrow windows only a few stay, half outside the screen
        f.shown = wide || f.i < 5;
        f.s = f.size * (wide ? 1 : 0.7);
        const inset = wide ? 40 + f.u * (margin - 40) : margin + 6 - f.u * 14;
        f.hx = f.side < 0 ? margin - inset : w - margin + inset;
        f.fade = wide ? 1 : 0.55;
      });
    };

    const addPetal = (x, y, torn) => {
      const colors = FLOWER_COLORS[mode].petals;
      petals.push({
        x,
        y,
        vx: torn ? (Math.random() - 0.5) * 2 : (Math.random() - 0.6) * 0.5,
        vy: torn ? -0.6 - Math.random() : 0.55 + Math.random() * 0.6,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.045,
        len: 11 + Math.random() * 12,
        color: colors[Math.floor(Math.random() * colors.length)],
        sway: Math.random() * Math.PI * 2,
        torn,
      });
    };
    const tear = (f, n) => {
      for (let i = 0; i < n; i += 1) addPetal(f.cx, f.cy, true);
    };

    const drawFlower = (f, t, dt) => {
      const d = DEPTH[f.depth];
      // home position: floats a little, follows the scroll slowly and wraps around
      const span = h + f.s * 2;
      const raw = f.v * h - window.scrollY * d.parallax + f.s;
      const hy = (((raw % span) + span) % span) - f.s + Math.cos(t * 0.0005 + f.phase) * 9;
      const hx = f.hx + Math.sin(t * 0.0004 + f.phase) * 8;

      const k = reduce ? 1 : clamp01((t - thrownAt - f.i * 95) / (1500 + f.depth * 180));
      if (k <= 0) return;
      const out = 1 - Math.pow(1 - k, 3); // fast throw, soft landing
      const air = 1 - out;
      let x = hx;
      let y = hy;
      let flip = 1;
      let scale = 1;
      let spin = 0;
      if (k < 1) {
        const sx = f.side < 0 ? -f.s : w + f.s;
        const sy = h + f.s;
        x = sx + (hx - sx) * out;
        // the toss goes higher than the landing point, then comes back down on it
        y = sy + (hy - sy) * out - Math.sin(Math.PI * out) * h * 0.16;
        flip = Math.cos(air * Math.PI * (2.5 + (f.i % 3)));
        if (Math.abs(flip) < 0.07) flip = 0.07;
        scale = 1 + air * 0.7;
        spin = air * f.side * -4;
      } else if (!f.landed) {
        f.landed = true;
        if (!reduce && f.depth === 1) {
          f.cx = x;
          f.cy = y;
          tear(f, 1);
        }
      }

      if (f.landed && !reduce) {
        const dx = x + f.px - pointer.x;
        const dy = y + f.py - pointer.y;
        const dist = Math.hypot(dx, dy) || 1;
        const reach = f.s * 0.6 + 40;
        if (dist < reach) {
          const force = (1 - dist / reach) * 1.1 * dt;
          f.vx += (dx / dist) * force;
          f.vy += (dy / dist) * force;
          f.kick += 0.003 * force * Math.sign(dx || 1);
          if (dist < f.s * 0.4 && t - f.touched > 900) {
            f.touched = t;
            tear(f, 3);
          }
        }
        f.vx = (f.vx - f.px * 0.012 * dt) * Math.pow(0.9, dt);
        f.vy = (f.vy - f.py * 0.012 * dt) * Math.pow(0.9, dt);
        f.px += f.vx * dt;
        f.py += f.vy * dt;
        f.kick *= Math.pow(0.96, dt);
        f.rot += (0.0007 * f.side + f.kick) * dt;
      }
      f.cx = x + f.px;
      f.cy = y + f.py;

      ctx.save();
      ctx.globalAlpha = d.alpha * f.fade * Math.min(1, k * 5) * (mode === "light" ? 0.85 : 1);
      ctx.translate(f.cx, f.cy);
      ctx.rotate(f.side * 0.5);
      ctx.scale(flip * scale, scale);
      ctx.rotate(f.rot + spin);
      ctx.drawImage(f.sprite, -f.s / 2, -f.s / 2, f.s, f.s);
      ctx.restore();
    };

    let last = 0;
    const draw = (t) => {
      const dt = Math.min(3, last ? (t - last) / 16.7 : 1);
      last = t;
      ctx.clearRect(0, 0, w, h);
      if (!thrownRef.current) return;
      if (thrownAt === null) {
        thrownAt = t;
        nextPetal = t + 900;
      }
      // far flowers first, near ones last
      for (let depth = 2; depth >= 0; depth -= 1) {
        flowers.forEach((f) => f.depth === depth && f.shown && drawFlower(f, t, dt));
      }
      if (!reduce && t > nextPetal) {
        nextPetal = t + (w > 820 ? 420 : 800) * (0.6 + Math.random() * 0.8);
        if (petals.length < 60) addPetal(Math.random() * (w + 80), -20, false);
      }
      for (let i = petals.length - 1; i >= 0; i -= 1) {
        const p = petals[i];
        p.sway += 0.035 * dt;
        if (p.torn) p.vy = Math.min(p.vy + 0.035 * dt, 1.2);
        p.x += (p.vx + Math.sin(p.sway) * 0.45) * dt;
        p.y += p.vy * dt;
        if (p.torn) p.vx *= Math.pow(0.985, dt);
        p.rot += p.vr * dt;
        if (p.y > h + 30) {
          petals.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = 0.72 * (mode === "light" ? 0.8 : 1) * clamp01((h - p.y) / (h * 0.25)); // fades near the bottom
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, 0.4 + 0.6 * Math.abs(Math.cos(p.sway * 0.7)));
        paintPetal(ctx, p.len, p.color);
        ctx.restore();
      }
    };

    // the theme button changes the colours: repaint the flowers
    const mo = new MutationObserver(() => {
      if (theme() === mode) return;
      mode = theme();
      paint();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const onMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };
    const onDown = (e) => {
      onMove(e);
      flowers.forEach((f) => {
        if (!f.landed || !f.shown || reduce) return;
        if (Math.hypot(e.clientX - f.cx, e.clientY - f.cy) < f.s * 0.45) {
          f.kick += 0.09;
          tear(f, 6);
        }
      });
    };
    const onUp = (e) => e.pointerType !== "mouse" && onLeave();

    paint();
    resize();
    let frame = 0;
    const loop = (t) => {
      draw(t);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onLeave);
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      mo.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onLeave);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // rendered straight into <body>, behind the page, so page transitions never move it
  return createPortal(
    <div className={`lycoris-bg ${grown ? "is-grown" : ""}`} aria-hidden="true">
      <div className="lycoris-side">
        <img src={SIDE_SRC} alt="" />
      </div>
      <canvas ref={canvasRef} className="lycoris-canvas" />
    </div>,
    document.body
  );
}
