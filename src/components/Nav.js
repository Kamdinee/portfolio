import React from "react";
import { Link, NavLink } from "react-router-dom";
import GitHubIcon from "@material-ui/icons/GitHub";
import LinkedInIcon from "@material-ui/icons/LinkedIn";
import EmailRoundedIcon from "@material-ui/icons/EmailRounded";
import TreeMark from "./TreeMark";

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="nav-logo" aria-label="Home">
          <TreeMark size={24} />
        </Link>
        <nav className="nav-links">
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/journey">Journey</NavLink>
          <a href="https://github.com/Kamdinee" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
            <GitHubIcon style={{ fontSize: 17 }} />
          </a>
          <a href="https://www.linkedin.com/in/kamdine/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
            <LinkedInIcon style={{ fontSize: 19 }} />
          </a>
          <a href="mailto:kamdine.hzd@outlook.com" aria-label="E-mail" title="E-mail">
            <EmailRoundedIcon style={{ fontSize: 18 }} />
          </a>
        </nav>
      </div>
    </header>
  );
}
