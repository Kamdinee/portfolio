import React from "react";
import { LEAF_PATH, STEM_PATH } from "./leafShape";

/* Site logo: an ivy leaf, in the current accent colour. */
export default function LeafMark({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className="leaf-mark">
      <g transform="rotate(-10 50 50)">
        <path d={LEAF_PATH} fill="currentColor" />
        <path d={STEM_PATH} stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}
