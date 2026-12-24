import React from "react";

/* Small static fractal tree used as the site logo (same shape as the animated tree). */
function branches(x, y, len, angle, depth, out) {
  if (depth === 0) return;
  const x2 = x + len * Math.sin(angle);
  const y2 = y - len * Math.cos(angle);
  out.push([x, y, x2, y2, depth]);
  branches(x2, y2, len * 0.67, angle + 0.55, depth - 1, out);
  branches(x2, y2, len * 0.67, angle - 0.55, depth - 1, out);
}

const LINES = (() => {
  const out = [];
  branches(16, 30, 9, 0, 7, out);
  return out;
})();

export default function TreeMark({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="tree-mark">
      {LINES.map(([x1, y1, x2, y2, d], i) => (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="currentColor"
          strokeWidth={0.4 + d * 0.22}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
