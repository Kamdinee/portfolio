import React, { useCallback, useEffect, useRef, useState } from "react";
import { mew } from "../sound";

/*
  A little black cat asleep in the page (Omori project).
  It sits on top of an element marked with data-perch. Click it: it mews, jumps to the next perch,
  and goes back to sleep. Keyboard works too (it is a button).
*/
export default function Mewo({ containerRef }) {
  const [spot, setSpot] = useState(0);
  const [pos, setPos] = useState(null);
  const [hops, setHops] = useState(0);
  const [facing, setFacing] = useState(1);
  const posRef = useRef(null);

  const perches = useCallback(
    () => (containerRef.current ? Array.from(containerRef.current.querySelectorAll("[data-perch]")) : []),
    [containerRef]
  );

  const where = useCallback(
    (index) => {
      const box = containerRef.current;
      const list = perches();
      if (!box || !list.length) return null;
      const el = list[index % list.length];
      const c = box.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      const side = el.dataset.perch;
      const x = side === "left" ? r.left - c.left + 6 : side === "middle" ? r.left - c.left + r.width / 2 - 24 : r.right - c.left - 54;
      return { left: x, top: r.top - c.top - 34 };
    },
    [containerRef, perches]
  );

  // place the cat, and keep it in place when images load or the window is resized
  useEffect(() => {
    const update = () => {
      const p = where(spot);
      if (p) {
        posRef.current = p;
        setPos(p);
      }
    };
    update();
    const box = containerRef.current;
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    if (ro && box) ro.observe(box);
    window.addEventListener("resize", update);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [spot, where, containerRef]);

  const wake = () => {
    mew();
    const count = perches().length || 1;
    const next = (spot + 1) % count;
    const target = where(next);
    if (target && posRef.current) setFacing(target.left < posRef.current.left ? -1 : 1);
    setHops((h) => h + 1);
    setSpot(next);
  };

  if (!pos) return null;
  return (
    <button
      type="button"
      className="mewo"
      style={{ left: pos.left, top: pos.top }}
      onClick={wake}
      data-own-sound
      aria-label="A sleeping cat. Click to wake it up."
      title="psst…"
    >
      <span className={`mewo-body ${hops ? "is-hopping" : ""}`} key={hops} style={{ "--face": facing }}>
        <img src="/assets/omori/mewo-sleep.webp" alt="" width="48" height="48" />
      </span>
      <span className="mewo-z" key={`z${hops}`} aria-hidden="true">
        z
      </span>
    </button>
  );
}
