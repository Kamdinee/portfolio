import React from "react";

/*
  Site mark: a minimalist red spider lily (higanbana), drawn for the site.
  Long filaments with anthers, curled-back petals, a straight stem.
  animate: the filaments draw themselves out once (home page).
*/
const FILAMENTS = ["M50 52 C60 40 72 26 76 10", "M50 53 C66 46 82 36 90 22", "M50 54 C68 54 86 50 96 40", "M 50 52 C 40 40 28 26 24 10", "M 50 53 C 34 46 18 36 10 22", "M 50 54 C 32 54 14 50 4 40"];
const PETALS = ["M50 54 C58 44 70 40 74 46 C77 51 72 55 68 51", "M51 56 C61 58 70 64 67 70 C64 75 58 72 60 67", "M 50 54 C 42 44 30 40 26 46 C 23 51 28 55 32 51", "M 49 56 C 39 58 30 64 33 70 C 36 75 42 72 40 67", "M50 54 C47 45 48 37 53 35 C57 34 58 39 55 41"];
const ANTHERS = [[76, 10], [90, 22], [96, 40], [24, 10], [10, 22], [4, 40]];

export default function LilyMark({ size = 24, animate = false, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={`lily-mark ${animate ? "is-blooming" : ""} ${className}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path className="lily-stem" d="M50 96 L50 56" strokeWidth="5" pathLength="1" />
      {FILAMENTS.map((d, i) => (
        <path key={d} className="lily-filament" d={d} strokeWidth="3.2" pathLength="1" style={{ "--i": i % 3 }} />
      ))}
      {PETALS.map((d) => (
        <path key={d} className="lily-petal" d={d} strokeWidth="5.5" pathLength="1" />
      ))}
      {ANTHERS.map(([x, y], i) => (
        <circle key={i} className="lily-anther" cx={x} cy={y} r="3.4" fill="currentColor" stroke="none" style={{ "--i": i % 3 }} />
      ))}
    </svg>
  );
}
