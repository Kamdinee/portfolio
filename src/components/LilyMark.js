import React, { useCallback, useEffect, useRef } from "react";

/*
  Site mark: a minimalist red spider lily (higanbana), drawn for the site.
  Long filaments with anthers, curled-back petals, a straight stem.
  animate: the flower draws itself (stem, petals, filaments, then anthers) once the intro is over,
  and again when it is clicked. Path lengths are measured in JS, so it works the same in every browser.
*/
const FILAMENTS = ["M50 52 C60 40 72 26 76 10", "M50 53 C66 46 82 36 90 22", "M50 54 C68 54 86 50 96 40", "M 50 52 C 40 40 28 26 24 10", "M 50 53 C 34 46 18 36 10 22", "M 50 54 C 32 54 14 50 4 40"];
const PETALS = ["M50 54 C58 44 70 40 74 46 C77 51 72 55 68 51", "M51 56 C61 58 70 64 67 70 C64 75 58 72 60 67", "M 50 54 C 42 44 30 40 26 46 C 23 51 28 55 32 51", "M 49 56 C 39 58 30 64 33 70 C 36 75 42 72 40 67", "M50 54 C47 45 48 37 53 35 C57 34 58 39 55 41"];
const ANTHERS = [[76, 10], [90, 22], [96, 40], [24, 10], [10, 22], [4, 40]];

function bloom(svg) {
  if (!svg) return;
  svg.classList.remove("is-waiting");
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !svg.animate) return;
  const ease = "cubic-bezier(0.5, 0, 0.2, 1)";
  svg.querySelectorAll("path").forEach((path) => {
    const len = path.getTotalLength ? path.getTotalLength() : 100;
    const kind = path.dataset.part;
    const i = Number(path.dataset.i || 0);
    const delay = kind === "stem" ? 0 : kind === "petal" ? 380 : 760 + i * 120;
    path.style.strokeDasharray = `${len} ${len}`;
    path.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], {
      duration: kind === "filament" ? 1000 : 800,
      delay,
      easing: ease,
      fill: "backwards",
    });
  });
  svg.querySelectorAll("circle").forEach((c) => {
    const i = Number(c.dataset.i || 0);
    c.animate(
      [
        { opacity: 0, transform: "scale(0.2)" },
        { opacity: 1, transform: "scale(1)" },
      ],
      { duration: 380, delay: 1600 + i * 120, easing: "ease-out", fill: "backwards" }
    );
  });
}

export default function LilyMark({ size = 24, animate = false, className = "" }) {
  const ref = useRef(null);
  const replay = useCallback(() => bloom(ref.current), []);

  useEffect(() => {
    if (!animate) return undefined;
    // wait for the intro to finish, so the bloom is actually seen
    if (!document.body.classList.contains("intro-playing")) {
      replay();
      return undefined;
    }
    const mo = new MutationObserver(() => {
      if (!document.body.classList.contains("intro-playing")) {
        mo.disconnect();
        setTimeout(replay, 250);
      }
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, [animate, replay]);

  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={`lily-mark ${animate ? "is-interactive is-waiting" : ""} ${className}`}
      onClick={animate ? replay : undefined}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path data-part="stem" d="M50 96 L50 56" strokeWidth="5" />
      {FILAMENTS.map((d, i) => (
        <path key={d} data-part="filament" data-i={i % 3} d={d} strokeWidth="3.2" />
      ))}
      {PETALS.map((d) => (
        <path key={d} data-part="petal" d={d} strokeWidth="5.5" />
      ))}
      {ANTHERS.map(([x, y], i) => (
        <circle key={i} data-i={i % 3} cx={x} cy={y} r="3.4" fill="currentColor" stroke="none" />
      ))}
    </svg>
  );
}
