/*
  A red spider lily (lycoris) seen from above, painted on a canvas.
  Six wavy petals that curl back at the tip, long filaments with small anthers.
  Pure drawing code, used to make the sprites of the home page background.
*/
export const FLOWER_COLORS = {
  dark: { petals: ["#e5484d", "#d1242b", "#ff5a4f"], deep: "#4a0d14", fil: "#ff7b72", anther: "#ffc2b8" },
  light: { petals: ["#d1242b", "#b3121d", "#e84a3c"], deep: "#5c1018", fil: "#e0525a", anther: "#a4161a" },
};

export function rng(seed) {
  let s = Math.floor(seed * 2147483646) + 1;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

export function paintLycoris(ctx, R, colors, seed) {
  const r = rng(seed);
  const rot0 = r() * Math.PI * 2;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // filaments, behind the petals, sweeping out with a slight curve
  const nf = 7;
  for (let i = 0; i < nf; i += 1) {
    const a = rot0 + 0.3 + i * ((Math.PI * 2) / nf) + (r() - 0.5) * 0.35;
    const len = R * (0.84 + r() * 0.16);
    const bend = (r() - 0.5) * 0.7;
    const x1 = Math.cos(a) * len;
    const y1 = Math.sin(a) * len;
    const cx = Math.cos(a + bend) * len * 0.55;
    const cy = Math.sin(a + bend) * len * 0.55;
    ctx.strokeStyle = colors.fil;
    ctx.lineWidth = Math.max(1, R * 0.016);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(cx, cy, x1, y1);
    ctx.stroke();
    ctx.fillStyle = colors.anther;
    ctx.beginPath();
    ctx.ellipse(x1, y1, R * 0.034, R * 0.02, a + Math.PI / 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // petals: narrow wavy ribbons, each curling back into a small hook
  const np = 6;
  for (let i = 0; i < np; i += 1) {
    const a = rot0 + i * ((Math.PI * 2) / np) + (r() - 0.5) * 0.3;
    const len = R * (0.56 + r() * 0.14);
    const w = R * (0.052 + r() * 0.016);
    const flip = r() > 0.5 ? 1 : -1;
    ctx.save();
    ctx.rotate(a);
    ctx.scale(1, flip);
    const g = ctx.createLinearGradient(0, 0, len, 0);
    g.addColorStop(0, colors.deep);
    g.addColorStop(0.3, colors.petals[i % colors.petals.length]);
    g.addColorStop(1, colors.petals[(i + 1) % colors.petals.length]);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * 0.3, -w * 1.5, len * 0.62, w * 0.5, len * 0.86, -w * 0.9);
    ctx.bezierCurveTo(len * 0.98, -w * 1.5, len * 1.12, -w * 0.2, len * 1.0, w * 0.55);
    ctx.bezierCurveTo(len * 0.93, w * 1.25, len * 0.8, w * 0.9, len * 0.84, w * 0.35);
    ctx.bezierCurveTo(len * 0.62, w * 1.7, len * 0.3, -w * 0.1, 0, 0);
    ctx.fill();
    // a lighter vein along the petal
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = Math.max(0.6, R * 0.008);
    ctx.beginPath();
    ctx.moveTo(len * 0.12, -w * 0.1);
    ctx.bezierCurveTo(len * 0.35, -w * 0.6, len * 0.62, w * 0.3, len * 0.86, -w * 0.35);
    ctx.stroke();
    ctx.restore();
  }

  ctx.fillStyle = colors.deep;
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.055, 0, Math.PI * 2);
  ctx.fill();
}

/* A single slender petal, used for the petals that drift away. */
export function paintPetal(ctx, L, color) {
  const w = L * 0.16;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-L / 2, 0);
  ctx.bezierCurveTo(-L * 0.2, -w * 1.6, L * 0.2, w * 0.6, L / 2, -w * 0.4);
  ctx.bezierCurveTo(L * 0.25, w * 1.4, -L * 0.2, w * 0.2, -L / 2, 0);
  ctx.fill();
}
