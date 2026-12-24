import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Leaves from "./Leaves";

/* Footer: when the visitor reaches the end of a page, a few leaves rise from the bottom. */
export default function Footer() {
  const ref = useRef(null);
  const { pathname } = useLocation();
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    setBurst(0); // new page: the previous page's leaves disappear
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;
    let fired = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        // only when the page is long enough to have been scrolled
        if (entry.isIntersecting && !fired && window.scrollY > 200) {
          fired = true;
          setBurst((b) => b + 1);
        }
      },
      { threshold: 0.5 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [pathname]);

  return (
    <footer className="footer" ref={ref}>
      <div className="footer-inner">
        <span>© {new Date().getFullYear()} Kamdine Hassanzadeh</span>
        <span className="footer-dot">·</span>
        <span>
          Originally based on{" "}
          <a href="https://github.com/gazijarin/Gazi" target="_blank" rel="noopener noreferrer">
            Gazi Jarin
          </a>
          's portfolio
        </span>
      </div>
      {burst > 0 && (
        <div className="burst-layer" key={burst}>
          <Leaves mode="burst" count={46} duration={3200} />
        </div>
      )}
    </footer>
  );
}
