import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { FLOWER_COLORS, paintLycoris, paintPetal, rng } from "./lycorisPaint";

/*
  Living background of the home page (inspired by a field of red spider lilies).
  Discreet, semi-transparent blooms grow along the sides at three depths: big and blurred in front,
  sharp in the middle, small and hazy far away. After the intro they appear one by one: a thin stem
  grows in from the edge of the screen, then the flower opens. They drift, turn slowly and follow
  the scroll at different speeds. Moving the pointer (or a finger) over a flower makes it sway away,
  spin and let go of a few petals; a few loose petals also drift across now and then.
  The red spider lily artwork also grows up in the bottom-right corner after the intro and sways;
  touching one of its flowers makes it shiver and drop petals.
  The canvas never catches clicks: the page stays fully usable.
*/
const SIDE_SRC = "/assets/lycoris/side.webp";
const DEPTHS = [
  // size range (px), opacity, blur (0..1), parallax factor
  { min: 150, max: 220, alpha: 0.2, blur: 1, parallax: 0.35 },
  { min: 80, max: 120, alpha: 0.42, blur: 0, parallax: 0.18 },
  { min: 38, max: 58, alpha: 0.28, blur: 0.4, parallax: 0.08 },
];
const SPRITE = 256;

const theme = () => (document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
const canFilter = () => {
  try {
    const c = document.createElement("canvas").getContext("2d");
    return typeof c.filter === "string" && (c.filter = "blur(2px)") && c.filter === "blur(2px)";
  } catch (e) {
    return false;
  }
};

/* One sprite per (seed, depth): painted once, then only moved around. */
function makeSprite(colors, seed, blur) {
  const c = document.createElement("canvas");
  c.width = c.height = SPRITE;
  const g = c.getContext("2d");
  const paint = (ctx, size) => {
    ctx.save();
    ctx.translate(size / 2, size / 2);
    paintLycoris(ctx, size * 0.44, colors, seed);
    ctx.restore();
  };
  if (!blur) {
    paint(g, SPRITE);
    return c;
  }
  if (canFilter()) {
    const tmp = document.createElement("canvas");
    tmp.width = tmp.height = SPRITE;
    paint(tmp.getContext("2d"), SPRITE);
    g.filter = `blur(${Math.round(3 + blur * 7)}px)`;
    g.drawImage(tmp, 0, 0);
    return c;
  }
  // fallback blur: paint small, then scale up in two steps
  const small = document.createElement("canvas");
  small.width = small.height = 48;
  paint(small.getContext("2d"), 48);
  const mid = document.createElement("canvas");
  mid.width = mid.height = 110;
  const m = mid.getContext("2d");
  m.imageSmoothingQuality = "high";
  m.drawImage(small, 0, 0, 110, 110);
  g.imageSmoothingQuality = "high";
  g.drawImage(mid, 0, 0, SPRITE, SPRITE);
  return c;
}

function layout(w, h, count) {
  // flowers sit on both sides of the reading column, a few faint ones behind it
  const col = Math.min(580, w - 40);
  const left = (w - col) / 2;
  const right = left + col;
  const r = rng(0.4242);
  const flowers = [];
  for (let i = 0; i < count; i += 1) {
    const depth = i % 3;
    const d = DEPTHS[depth];
    const side = i % 2 ? 1 : -1;
    const wide = w > 820;
    let x;
    if (wide) {
      const span = side < 0 ? left : w - right;
      x = side < 0 ? r() * Math.max(span - 30, 40) : right + 30 + r() * Math.max(span - 30, 40);
    } else {
      x = side < 0 ? -10 + r() * 60 : w + 10 - r() * 60; // on the edges, partly outside
    }
    const size = d.min + r() * (d.max - d.min);
    flowers.push({
      depth,
      size: wide ? size : size * 0.75,
      hx: x,
      hy: 80 + r() * (h * 1.6),
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rot: r() * Math.PI * 2,
      spin: (r() - 0.5) * 0.0016,
      kick: 0,
      pulse: 0,
      phase: r() * Math.PI * 2,
      seed: 0.05 + ((i * 0.137) % 0.9),
      side,
      bloomAt: 300 + i * 420 + r() * 300, // ms after the intro: they appear one after the other
      stemDrop: 90 + r() * 140,
      alpha: d.alpha * (wide ? 1 : 0.7),
      touched: 0,
      open: 0,
    });
  }
  // far flowers are drawn first, near ones last
  return flowers.sort((a, b) => b.depth - a.depth);
}

export default function LycorisField() {
  const ref = useRef(null);
  const rootRef = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const root = rootRef.current;
    const side = root ? root.querySelector(".lycoris-side") : null;

    // the artwork's transparency tells whether the pointer is on one of its flowers
    let sideMask = null;
    const sideImg = new Image();
    sideImg.onload = () => {
      const c = document.createElement("canvas");
      c.width = Math.round(sideImg.naturalWidth / 4);
      c.height = Math.round(sideImg.naturalHeight / 4);
      const g = c.getContext("2d");
      g.drawImage(sideImg, 0, 0, c.width, c.height);
      try {
        sideMask = { data: g.getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height };
      } catch (e) {
        sideMask = null;
      }
    };
    sideImg.src = SIDE_SRC;
    const onSideFlower = (x, y) => {
      if (!side || !sideMask || !root.classList.contains("is-grown")) return false;
      const r = side.getBoundingClientRect();
      if (x < r.left || x > r.right || y < r.top || y > r.bottom) return false;
      const px = Math.min(sideMask.w - 1, Math.floor(((x - r.left) / r.width) * sideMask.w));
      const py = Math.min(sideMask.h - 1, Math.floor(((y - r.top) / r.height) * sideMask.h));
      return sideMask.data[(py * sideMask.w + px) * 4 + 3] > 110;
    };
    const rustle = () => {
      side.classList.remove("is-rustling");
      void side.offsetWidth; // eslint-disable-line no-void
      side.classList.add("is-rustling");
    };
    let lastRustle = 0;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let flowers = [];
    let sprites = {};
    let mode = theme();
    const petals = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const buildSprites = () => {
      sprites = {};
      const colors = FLOWER_COLORS[mode];
      flowers.forEach((f) => {
        const key = `${f.seed}-${f.depth}`;
        if (!sprites[key]) sprites[key] = makeSprite(colors, f.seed, DEPTHS[f.depth].blur);
        f.sprite = sprites[key];
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flowers = layout(w, h, w > 820 ? 18 : 8);
      buildSprites();
    };

    const dropPetals = (f, n, px, py) => {
      const colors = FLOWER_COLORS[mode].petals;
      for (let i = 0; i < n; i += 1) {
        petals.push({
          x: px,
          y: py,
          vx: (Math.random() - 0.5) * 2.2,
          vy: -0.6 - Math.random() * 1.4,
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.12,
          len: f.size * (0.16 + Math.random() * 0.08),
          color: colors[i % colors.length],
          life: 1,
          sway: Math.random() * Math.PI * 2,
        });
      }
    };

    const onMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      if (root) {
        root.style.setProperty("--px", ((e.clientX / (w || 1)) * 2 - 1).toFixed(3));
        root.style.setProperty("--py", ((e.clientY / (h || 1)) * 2 - 1).toFixed(3));
      }
      const now = performance.now();
      if (!reduce && now - lastRustle > 450 && onSideFlower(e.clientX, e.clientY)) {
        lastRustle = now;
        rustle();
        dropPetals({ size: 90 }, 3, e.clientX, e.clientY);
      }
    };
    const onLeave = () => {
      pointer.active = false;
      pointer.x = pointer.y = -9999;
    };
    const onDown = (e) => {
      // a tap or click right on a flower shakes it harder
      onMove(e);
      if (!reduce && onSideFlower(e.clientX, e.clientY)) {
        rustle();
        dropPetals({ size: 90 }, 6, e.clientX, e.clientY);
      }
      const scroll = window.scrollY;
      flowers.forEach((f) => {
        const fy = f.hy + f.y - scroll * DEPTHS[f.depth].parallax;
        const fx = f.hx + f.x;
        if (f.open > 0.5 && Math.hypot(e.clientX - fx, e.clientY - fy) < f.size * 0.45) {
          f.kick += 0.09;
          f.pulse = 1;
          dropPetals(f, 6, fx, fy);
        }
      });
    };

    // the theme button changes the colours: repaint the sprites
    const mo = new MutationObserver(() => {
      const next = theme();
      if (next !== mode) {
        mode = next;
        buildSprites();
        if (reduce) draw(0);
      }
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    let ambient = 0;
    let born = null; // time at which the intro ended
    const easeOutBack = (x) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);
    const clamp01 = (x) => Math.max(0, Math.min(1, x));
    const stemColor = () => (mode === "light" ? "rgba(122, 16, 32, 0.35)" : "rgba(170, 40, 50, 0.4)");

    /* stem from the side edge to the flower, drawn up to `g` (0..1) */
    const drawStem = (f, cx, cy, g, alpha) => {
      const ex = f.side < 0 ? -12 : w + 12;
      const ey = cy + f.stemDrop;
      const c1x = ex + (cx - ex) * 0.25;
      const c1y = ey - 10;
      const c2x = cx - (cx - ex) * 0.15;
      const c2y = cy + f.stemDrop * 0.55;
      const n = 22;
      const steps = Math.max(1, Math.round(n * g));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = stemColor();
      ctx.lineWidth = Math.max(1, f.size * 0.022);
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let k = 0; k <= steps; k += 1) {
        const u = k / n;
        const v = 1 - u;
        const x = v * v * v * ex + 3 * v * v * u * c1x + 3 * v * u * u * c2x + u * u * u * cx;
        const y = v * v * v * ey + 3 * v * v * u * c1y + 3 * v * u * u * c2y + u * u * u * cy;
        if (k === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    };

    const draw = (t) => {
      if (born === null) {
        if (document.body.classList.contains("intro-playing")) {
          ctx.clearRect(0, 0, w, h);
          return;
        }
        born = reduce ? -1e9 : t;
        if (root) root.classList.add("is-grown");
      }
      const age = t - born;
      ctx.clearRect(0, 0, w, h);
      const scroll = window.scrollY;
      const fade = mode === "light" ? 0.75 : 1;
      // far flowers first
      for (let k = 0; k < flowers.length; k += 1) {
        const f = flowers[k];
        const d = DEPTHS[f.depth];
        const baseY = f.hy - scroll * d.parallax;
        // gentle float
        const fx0 = f.hx + Math.sin(t * 0.00035 + f.phase) * 10;
        const fy0 = baseY + Math.cos(t * 0.0003 + f.phase) * 12;
        const cx = fx0 + f.x;
        const cy = fy0 + f.y;
        if (pointer.active && !reduce && f.open > 0.3) {
          const dx = cx - pointer.x;
          const dy = cy - pointer.y;
          const dist = Math.hypot(dx, dy);
          const reach = f.size * 0.75 + 40;
          if (dist < reach) {
            const force = (1 - dist / reach) * 0.9;
            f.vx += (dx / (dist || 1)) * force;
            f.vy += (dy / (dist || 1)) * force;
            f.kick += 0.0025 * force * Math.sign(dx || 1);
            if (dist < f.size * 0.4 && t - f.touched > 900) {
              f.touched = t;
              f.pulse = 1;
              dropPetals(f, 3, cx, cy);
            }
          }
        }
        // spring back home
        f.vx += -f.x * 0.012;
        f.vy += -f.y * 0.012;
        f.vx *= 0.9;
        f.vy *= 0.9;
        f.x += f.vx;
        f.y += f.vy;
        f.kick *= 0.96;
        f.rot += f.spin + f.kick;
        f.pulse *= 0.93;
        if (cy < -f.size - f.stemDrop || cy > h + f.size) continue;
        // growth: the stem comes in first, then the flower opens
        const life = age - f.bloomAt;
        if (life <= 0) continue;
        const gStem = clamp01(life / 900);
        const gOpen = clamp01((life - 650) / 1300);
        f.open = gOpen;
        if (f.depth > 0) drawStem(f, cx, cy, gStem, f.alpha * fade * 0.9);
        if (gOpen <= 0) continue;
        const grow = easeOutBack(gOpen);
        const s = f.size * grow * (1 + 0.12 * Math.sin(f.pulse * Math.PI));
        ctx.save();
        ctx.globalAlpha = f.alpha * fade * Math.min(1, gOpen * 1.6);
        ctx.translate(cx, cy);
        ctx.rotate(f.rot - (1 - gOpen) * 1.2); // unfurls as it opens
        ctx.drawImage(f.sprite, -s / 2, -s / 2, s, s);
        ctx.restore();
      }
      // a loose petal drifts across now and then
      if (!reduce && age > 1500 && t - ambient > 1500 && petals.length < 40) {
        ambient = t;
        const colors = FLOWER_COLORS[mode].petals;
        petals.push({
          x: Math.random() < 0.5 ? Math.random() * w * 0.25 : w - Math.random() * w * 0.25,
          y: -20,
          vx: (Math.random() - 0.3) * 0.6,
          vy: 0.5 + Math.random() * 0.5,
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.03,
          len: 11 + Math.random() * 11,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 1,
          sway: Math.random() * Math.PI * 2,
          ambient: true,
        });
      }
      for (let i = petals.length - 1; i >= 0; i -= 1) {
        const p = petals[i];
        p.sway += 0.04;
        p.vy += p.ambient ? 0 : 0.035; // torn-off petals fall
        p.vy = Math.min(p.vy, 1.6);
        p.x += p.vx + Math.sin(p.sway) * 0.5;
        p.y += p.vy;
        p.vx *= 0.99;
        p.rot += p.vr;
        p.life -= p.ambient ? 0.0012 : 0.007;
        if (p.life <= 0 || p.y > h + 30) {
          petals.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life) * 0.7 * fade;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, 0.4 + 0.6 * Math.abs(Math.cos(p.sway * 0.7)));
        paintPetal(ctx, p.len, p.color);
        ctx.restore();
      }
    };

    resize();
    let frame = 0;
    let running = true;
    const loop = (t) => {
      if (!running) return;
      draw(t);
      frame = requestAnimationFrame(loop);
    };
    const onScroll = () => reduce && draw(0);
    const onVisibility = () => {
      running = !document.hidden && !reduce;
      if (running) frame = requestAnimationFrame(loop);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    if (reduce) draw(0);
    else frame = requestAnimationFrame(loop);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      mo.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // rendered straight into <body>, behind the page, so page transitions never move it
  return createPortal(
    <div className="lycoris-bg" ref={rootRef} aria-hidden="true">
      <div className="lycoris-side">
        <div className="lycoris-shiver">
          <img src={SIDE_SRC} alt="" />
        </div>
      </div>
      <canvas ref={ref} className="lycoris-canvas" />
    </div>,
    document.body
  );
}
