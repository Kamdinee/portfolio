import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { FLOWER_COLORS, paintPetal } from "./lycorisPaint";

/*
  Living background of the home page.
  Red spider lilies grow up in the bottom-right corner once the intro is over, then sway slowly,
  and a few petals drift down across the page. Nothing reacts to the pointer:
  it all sits behind the page and never catches clicks.
*/
const SIDE_SRC = "/assets/lycoris/side.webp";
const theme = () => (document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");

export default function LycorisField() {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    const petals = [];

    // the flowers grow once the intro is over (checked a frame later, once the intro has marked the page)
    let mo = null;
    const grow = () => root.classList.add("is-grown");
    const raf0 = requestAnimationFrame(() => {
      if (!document.body.classList.contains("intro-playing")) {
        grow();
        return;
      }
      mo = new MutationObserver(() => {
        if (!document.body.classList.contains("intro-playing")) {
          mo.disconnect();
          setTimeout(grow, 200);
        }
      });
      mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const addPetal = () => {
      const colors = FLOWER_COLORS[theme()].petals;
      const nearFlowers = Math.random() < 0.55;
      petals.push({
        x: nearFlowers ? w - Math.random() * Math.min(300, w * 0.3) : Math.random() * w,
        y: -20 - Math.random() * 60,
        vx: (Math.random() - 0.6) * 0.5,
        vy: 0.45 + Math.random() * 0.5,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.04,
        len: 10 + Math.random() * 11,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        sway: Math.random() * Math.PI * 2,
      });
    };

    let ambient = 0;
    let frame = 0;
    let running = !reduce;
    const loop = (t) => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      if (root.classList.contains("is-grown") && t - ambient > 1200 && petals.length < 40) {
        ambient = t;
        addPetal();
      }
      const fade = theme() === "light" ? 0.75 : 1;
      for (let i = petals.length - 1; i >= 0; i -= 1) {
        const p = petals[i];
        p.sway += 0.035;
        p.x += p.vx + Math.sin(p.sway) * 0.45;
        p.y += p.vy;
        p.rot += p.vr;
        p.life -= 0.0012;
        if (p.life <= 0 || p.y > h + 30) {
          petals.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.min(1, p.life * 2) * 0.7 * fade;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, 0.4 + 0.6 * Math.abs(Math.cos(p.sway * 0.7)));
        paintPetal(ctx, p.len, p.color);
        ctx.restore();
      }
      frame = requestAnimationFrame(loop);
    };
    const onVisibility = () => {
      running = !document.hidden && !reduce;
      if (running) frame = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    if (running) frame = requestAnimationFrame(loop);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(raf0);
      if (mo) mo.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // rendered straight into <body>, behind the page, so page transitions never move it
  return createPortal(
    <div className="lycoris-bg" ref={rootRef} aria-hidden="true">
      <div className="lycoris-side">
        <img src={SIDE_SRC} alt="" />
      </div>
      <canvas ref={canvasRef} className="lycoris-canvas" />
    </div>,
    document.body
  );
}
