import React, { useEffect, useRef } from "react";
import HANDWRITING from "./handwriting";

/*
  "kamdine" written by hand: a pen follows the centre line of each letter, stroke after stroke,
  and reveals the letter underneath (each letter is masked by its own pen strokes).
  The red dot lands at the end, then `onDone` is called. `instant` finishes the word at once (Skip);
  so does the reduced motion setting.
*/
const DURATION = 2300; // ms for the whole word
const LIFT = 0.035; // short pause between letters, as a share of the word

export default function HandName({ instant, onDone }) {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;
    const paths = Array.from(svg.querySelectorAll(".pen"));
    const lens = paths.map((p) => (p.getTotalLength ? p.getTotalLength() : 0) || 1);
    paths.forEach((p, i) => {
      p.style.strokeDasharray = `${lens[i]} ${lens[i]}`;
      p.style.strokeDashoffset = `${lens[i]}`;
    });
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const showAll = () => {
      paths.forEach((p) => {
        p.style.strokeDashoffset = "0";
      });
      svg.classList.add("is-done");
    };
    if (reduce || instant) {
      showAll();
      return undefined;
    }
    // timeline: each stroke after the other, with a little lift between letters
    const strokeLen = lens.reduce((a, b) => a + b, 0);
    const lift = strokeLen * LIFT;
    const timeline = [];
    let acc = 0;
    let lastLetter = null;
    paths.forEach((p, i) => {
      const letter = p.dataset.letter;
      if (lastLetter !== null && letter !== lastLetter) acc += lift;
      lastLetter = letter;
      timeline.push([acc, lens[i]]);
      acc += lens[i];
    });
    const total = acc;
    const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2) * 0.35 + x * 0.65;
    let frame = 0;
    const t0 = performance.now() + 350;
    const step = (now) => {
      const k = Math.max(0, Math.min(1, (now - t0) / DURATION));
      const T = ease(k) * total;
      paths.forEach((p, i) => {
        const [from, len] = timeline[i];
        const shown = Math.max(0, Math.min(len, T - from));
        p.style.strokeDashoffset = `${len - shown}`;
      });
      if (k < 1) frame = requestAnimationFrame(step);
      else {
        svg.classList.add("is-done");
        if (onDone) onDone();
      }
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [instant, onDone]);

  const { viewBox, letters, dot } = HANDWRITING;
  return (
    <svg ref={svgRef} className="hand-name" viewBox={viewBox.join(" ")} aria-hidden="true">
      <defs>
        {letters.map((l, i) => (
          <mask key={i} id={`hand-m${i}`} maskUnits="userSpaceOnUse" x="-500" y="-500" width="5000" height="2600">
            {l.strokes.map((s, j) => (
              <path
                key={j}
                className="pen"
                data-letter={i}
                d={`M${s.map(([x, y]) => `${x} ${y}`).join(" L")}`}
                stroke="#fff"
                strokeWidth={l.w}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            ))}
          </mask>
        ))}
      </defs>
      {letters.map((l, i) => (
        <path key={i} d={l.d} fill="currentColor" mask={`url(#hand-m${i})`} />
      ))}
      <path className="hand-dot" d={dot} />
    </svg>
  );
}
