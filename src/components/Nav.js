import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Sun, Moon, Volume2, VolumeX } from "lucide-react";
import LeafMark from "./LeafMark";
import { isSoundOn, setSoundOn } from "../sound";

const currentTheme = () =>
  document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";

export default function Nav() {
  const [theme, setTheme] = useState(currentTheme);
  const [sound, setSound] = useState(isSoundOn);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      /* ignore */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f5eee3" : "#1b1612");
  }, [theme]);

  const toggleSound = () => {
    setSoundOn(!sound);
    setSound(!sound);
  };

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="nav-logo" aria-label="Home">
          <LeafMark size={24} />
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
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? "Light theme" : "Dark theme"}
            title={theme === "dark" ? "Light theme" : "Dark theme"}
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={toggleSound}
            aria-label={sound ? "Turn sound off" : "Turn sound on"}
            title={sound ? "Sound on" : "Sound off"}
          >
            {sound ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>
        </nav>
      </div>
    </header>
  );
}
