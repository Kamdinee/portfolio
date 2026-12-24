import React, { useEffect, useState } from "react";
import Leaves from "./Leaves";
import { chime } from "../sound";

/*
  Intro shown once per visit: leaves fall over a soft light while the page comes out of a blur.
  "Skip" ends it at once. Skipped entirely when the visitor prefers reduced motion.
*/
const DURATION = 2800;

const shouldPlay = () => {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (sessionStorage.getItem("introSeen")) return false;
  } catch (e) {
    return false;
  }
  return true;
};

export default function Intro() {
  const [playing, setPlaying] = useState(shouldPlay);

  useEffect(() => {
    if (!playing) {
      document.body.classList.remove("intro-playing");
      return undefined;
    }
    document.body.classList.add("intro-playing");
    try {
      sessionStorage.setItem("introSeen", "1");
    } catch (e) {
      /* ignore */
    }
    const t = setTimeout(() => setPlaying(false), DURATION);
    return () => clearTimeout(t);
  }, [playing]);

  return (
    <div className={`intro ${playing ? "is-playing" : "is-done"}`} aria-hidden={!playing}>
      <div className="intro-light" />
      <Leaves mode="fall" active={playing} count={46} duration={DURATION} />
      {playing && (
        <button type="button" className="intro-skip" onClick={() => {
            chime();
            setPlaying(false);
          }}>
          Skip
        </button>
      )}
    </div>
  );
}
