import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Leaves from "./Leaves";

/*
  No footer: an invisible marker sits at the very end of each page.
  When the visitor scrolls down to it, a few leaves rise from the bottom of the screen.
*/
export default function EndOfPage() {
  const ref = useRef(null);
  const { pathname } = useLocation();
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    setBurst(0); // new page: the previous page's leaves disappear
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;
    let fired = false;
    let scrolled = false; // set by the visitor's own scrolling on this page
    const onUser = () => {
      scrolled = true;
    };
    const events = ["wheel", "touchmove", "keydown"];
    events.forEach((e) => window.addEventListener(e, onUser, { passive: true }));
    const io = new IntersectionObserver(
      ([entry]) => {
        // only on pages long enough to be scrolled, once the visitor has scrolled down
        if (entry.isIntersecting && !fired && scrolled && window.scrollY > 200) {
          fired = true;
          setBurst((b) => b + 1);
        }
      },
      { threshold: 0 }
    );
    io.observe(node);
    return () => {
      io.disconnect();
      events.forEach((e) => window.removeEventListener(e, onUser));
    };
  }, [pathname]);

  return (
    <>
      <div className="end-marker" ref={ref} aria-hidden="true" />
      {burst > 0 && (
        <div className="burst-layer" key={burst}>
          <Leaves mode="burst" count={46} duration={3200} />
        </div>
      )}
    </>
  );
}
