import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Sun, Moon } from "lucide-react";
import LilyMark from "./LilyMark";
import { themeSwitch } from "../sound";

const currentTheme = () =>
  document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";

/* Fixed navigation: follows the scroll; the current page sits in a small pill. */
export default function Nav() {
  const [theme, setTheme] = useState(currentTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      /* ignore */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f4f4f5" : "#191919");
  }, [theme]);

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="nav-logo" aria-label="Home">
          <LilyMark size={28} />
        </Link>
        <nav className="nav-links">
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/journey">Journey</NavLink>
          <a href="https://github.com/Kamdinee" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <button
            type="button"
            className="icon-btn"
            data-own-sound
            onClick={() => {
              const next = theme === "dark" ? "light" : "dark";
              themeSwitch(next === "light");
              setTheme(next);
            }}
            aria-label={theme === "dark" ? "Light theme" : "Dark theme"}
            title={theme === "dark" ? "Light theme" : "Dark theme"}
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </nav>
      </div>
    </header>
  );
}
