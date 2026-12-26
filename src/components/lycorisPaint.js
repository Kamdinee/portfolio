/* Colours and shape of the petals that drift down the home page. */
export const PETAL_COLORS = {
  dark: ["#e5484d", "#d1242b", "#ff5a4f", "#b3121d"],
  light: ["#d1242b", "#b3121d", "#e84a3c", "#93111a"],
};

export function paintPetal(ctx, L, color) {
  const w = L * 0.16;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-L / 2, 0);
  ctx.bezierCurveTo(-L * 0.2, -w * 1.6, L * 0.2, w * 0.6, L / 2, -w * 0.4);
  ctx.bezierCurveTo(L * 0.25, w * 1.4, -L * 0.2, w * 0.2, -L / 2, 0);
  ctx.fill();
}
