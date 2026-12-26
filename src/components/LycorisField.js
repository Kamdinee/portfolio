import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { PETAL_COLORS, paintPetal } from "./lycorisPaint";

/*
  Living background of the home page.
  - falling : slender red petals drift down. A click (or a tap) near them blows them away from that
              point: they spin, fly off, then keep falling along their new path.
  - grown   : the spider lily artwork grows up in the bottom-right corner.
  Everything sits behind the page and never catches clicks.
*/
const SIDE_SRC = "/assets/lycoris/side.webp";
const REACH = 130; // px around the click

const theme = () => (document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
const clamp01 = (x) => Math.max(0, Math.min(1, x));

export default function LycorisField({ falling, grown }) {
  const canvasRef = useRef(null);
  const fallingRef = useRef(falling);
  fallingRef.current = falling;

  useEffect(() => {
    const canvas = canvasRef.current;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canvas || reduce) return undefined;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let nextPetal = 0;
    let last = 0;
    let frame = 0;
    const petals = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const addPetal = () =>
      petals.push({
        x: Math.random() * (w + 80),
        y: -20,
        drift: (Math.random() - 0.6) * 0.5, // steady sideways drift, changed by a click
        fall: 0.55 + Math.random() * 0.6,
        kx: 0, // push left by a click, fading out
        ky: 0,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.045,
        spin: 0,
        len: 12 + Math.random() * 12,
        tone: Math.floor(Math.random() * 4),
        sway: Math.random() * Math.PI * 2,
      });

    const onDown = (e) => {
      petals.forEach((p) => {
        const dx = p.x - e.clientX;
        const dy = p.y - e.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist > REACH) return;
        const force = 2.5 + 5 * (1 - dist / REACH);
        // right under the pointer there is no direction to flee to: pick one, mostly upwards
        const angle = dist < 6 ? -Math.PI * Math.random() : Math.atan2(dy, dx);
        p.kx += Math.cos(angle) * force;
        p.ky += Math.sin(angle) * force - 1.5;
        p.drift = Math.cos(angle) * (0.5 + Math.random() * 0.6);
        p.spin += (Math.cos(angle) < 0 ? -1 : 1) * (0.12 + Math.random() * 0.14);
      });
    };

    const draw = (t) => {
      const dt = Math.min(3, last ? (t - last) / 16.7 : 1);
      last = t;
      frame = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, w, h);
      if (!fallingRef.current) return;
      if (t > nextPetal) {
        nextPetal = t + (w > 820 ? 400 : 800) * (0.6 + Math.random() * 0.8);
        if (petals.length < 60) addPetal();
      }
      const mode = theme();
      for (let i = petals.length - 1; i >= 0; i -= 1) {
        const p = petals[i];
        const drag = Math.pow(0.955, dt);
        p.kx *= drag;
        p.ky *= drag;
        p.spin *= Math.pow(0.97, dt);
        p.sway += 0.035 * dt;
        p.x += (p.drift + p.kx + Math.sin(p.sway) * 0.45) * dt;
        p.y += (p.fall + p.ky) * dt;
        p.rot += (p.vr + p.spin) * dt;
        if (p.y > h + 30 || p.x < -120 || p.x > w + 120) {
          petals.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = (mode === "light" ? 0.65 : 0.78) * clamp01((h - p.y) / (h * 0.25)); // fades near the bottom
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, 0.4 + 0.6 * Math.abs(Math.cos(p.sway * 0.7)));
        paintPetal(ctx, p.len, PETAL_COLORS[mode][p.tone]);
        ctx.restore();
      }
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onDown);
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
