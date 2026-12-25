import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { FLOWER_COLORS, paintPetal } from "./lycorisPaint";

/*
  Living background of the home page.
  The red spider lilies grow up along the sides once the intro is over (revealed from the bottom),
  then sway slowly. The pointer moves them a little (parallax). Touching a flower makes it shiver
  and drop a few petals; other petals drift down now and then.
  Everything sits behind the page and never catches clicks.
*/
const SRC = "/assets/lycoris/side.webp";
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
    const sides = Array.from(root.querySelectorAll(".lycoris-side"));
    let w = 0;
    let h = 0;
    const petals = [];

    // grow once the intro is over
    const grow = () => root.classList.add("is-grown");
    let mo = null;
    const raf0 = requestAnimationFrame(() => {
      // wait a frame: the intro marks the page only once it has mounted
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

    // the picture's transparency tells whether the pointer is on a flower
    let mask = null;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = Math.round(img.naturalWidth / 4);
      c.height = Math.round(img.naturalHeight / 4);
      const g = c.getContext("2d");
      g.drawImage(img, 0, 0, c.width, c.height);
      try {
        mask = { data: g.getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height };
      } catch (e) {
        mask = null;
      }
    };
    img.src = SRC;

    const onFlower = (x, y) => {
      if (!mask) return null;
      for (const side of sides) {
        const r = side.getBoundingClientRect();
        if (x < r.left || x > r.right || y < r.top || y > r.bottom) continue;
        let u = (x - r.left) / r.width;
        if (side.classList.contains("is-left")) u = 1 - u; // mirrored
        const v = (y - r.top) / r.height;
        const px = Math.min(mask.w - 1, Math.floor(u * mask.w));
        const py = Math.min(mask.h - 1, Math.floor(v * mask.h));
        if (mask.data[(py * mask.w + px) * 4 + 3] > 110) return side;
      }
      return null;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const addPetal = (x, y, fromTouch) => {
      const colors = FLOWER_COLORS[theme()].petals;
      petals.push({
        x,
        y,
        vx: fromTouch ? (Math.random() - 0.5) * 1.6 : (Math.random() - 0.5) * 0.5,
        vy: fromTouch ? -0.4 - Math.random() * 0.8 : 0.45 + Math.random() * 0.5,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.05,
        len: 10 + Math.random() * 11,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        sway: Math.random() * Math.PI * 2,
        touch: fromTouch,
      });
    };

    let lastTouch = 0;
    const rustle = (side) => {
      side.classList.remove("is-rustling");
      // restart the little shiver
      void side.offsetWidth; // eslint-disable-line no-void
      side.classList.add("is-rustling");
    };
    const onMove = (e) => {
      // parallax: the flowers lean a little away from the pointer
      root.style.setProperty("--px", ((e.clientX / w) * 2 - 1).toFixed(3));
      root.style.setProperty("--py", ((e.clientY / h) * 2 - 1).toFixed(3));
      if (reduce || !root.classList.contains("is-grown")) return;
      const now = performance.now();
      if (now - lastTouch < 450) return;
      const side = onFlower(e.clientX, e.clientY);
      if (side) {
        lastTouch = now;
        rustle(side);
        for (let i = 0; i < 3; i += 1) addPetal(e.clientX, e.clientY, true);
      }
    };
    const onDown = (e) => {
      const side = onFlower(e.clientX, e.clientY);
      if (side && !reduce) {
        rustle(side);
        for (let i = 0; i < 6; i += 1) addPetal(e.clientX, e.clientY, true);
      }
    };

    let ambient = 0;
    let frame = 0;
    let running = !reduce;
    const loop = (t) => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      // a petal comes loose from the sides now and then
      if (root.classList.contains("is-grown") && t - ambient > 1100 && petals.length < 44) {
        ambient = t;
        const right = Math.random() < 0.65 || w < 820;
        const x = right ? w - Math.random() * Math.min(320, w * 0.3) : Math.random() * Math.min(300, w * 0.25);
        addPetal(x, -20 + Math.random() * h * 0.5, false);
      }
      const fade = theme() === "light" ? 0.75 : 1;
      for (let i = petals.length - 1; i >= 0; i -= 1) {
        const p = petals[i];
        p.sway += 0.035;
        if (p.touch) p.vy = Math.min(p.vy + 0.03, 1.5);
        p.x += p.vx + Math.sin(p.sway) * 0.45;
        p.y += p.vy;
        p.vx *= 0.99;
        p.rot += p.vr;
        p.life -= p.touch ? 0.006 : 0.0016;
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
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    if (running) frame = requestAnimationFrame(loop);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(raf0);
      if (mo) mo.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // rendered straight into <body>, behind the page, so page transitions never move it
  return createPortal(
    <div className="lycoris-bg" ref={rootRef} aria-hidden="true">
      <div className="lycoris-side is-right">
        <div className="lycoris-shiver">
          <img src={SRC} alt="" />
        </div>
      </div>
      <div className="lycoris-side is-left">
        <div className="lycoris-shiver">
          <img src={SRC} alt="" />
        </div>
      </div>
      <canvas ref={canvasRef} className="lycoris-canvas" />
    </div>,
    document.body
  );
}
