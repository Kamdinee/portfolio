import React from "react";
import EmailRoundedIcon from "@material-ui/icons/EmailRounded";
import LinkedInIcon from "@material-ui/icons/LinkedIn";
import GitHubIcon from "@material-ui/icons/GitHub";
import { LanguageContext } from "../LanguageContext";
import "../styles/NavBar.css";

const SECTIONS = [
  { id: "about", key: "nav.about" },
  { id: "degrees", key: "nav.degrees" },
  { id: "experience", key: "nav.experience" },
  { id: "projects", key: "nav.projects" },
];

/* Barre fixe et sobre : elle ne change pas au défilement. */
class NavBar extends React.Component {
  static contextType = LanguageContext;

  state = { open: false };

  close = () => this.setState({ open: false });

  componentDidMount() {
    document.addEventListener("keydown", this.onKey);
    document.addEventListener("click", this.onOutside);
  }

  componentWillUnmount() {
    document.removeEventListener("keydown", this.onKey);
    document.removeEventListener("click", this.onOutside);
  }

  // Ferme le menu mobile avec Échap ou en cliquant en dehors
  onKey = (e) => {
    if (e.key === "Escape") this.close();
  };

  onOutside = (e) => {
    if (this.state.open && !e.target.closest(".navbar-top")) this.close();
  };

  render() {
    const { open } = this.state;
    const { t } = this.context;

    return (
      <header className={`navbar-top ${open ? "menu-open" : ""}`}>
        <div className="navbar-inner">
          <a href="#intro" className="navbar-brand-kam" onClick={this.close}>
            Kam
          </a>

          <nav id="nav-links" className={`navbar-links ${open ? "is-open" : ""}`}>
            {SECTIONS.map(({ id, key }) => (
              <a key={id} href={`#${id}`} onClick={this.close}>
                {t(key)}
              </a>
            ))}
          </nav>

          <div className="navbar-right">
            <a href="mailto:kamdine.hzd@outlook.com" aria-label="E-mail" title="E-mail">
              <EmailRoundedIcon style={{ fontSize: 20 }} />
            </a>
            <a
              href="https://github.com/Kamdinee"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <GitHubIcon style={{ fontSize: 19 }} />
            </a>
            <a
              href="https://www.linkedin.com/in/kamdine/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <LinkedInIcon style={{ fontSize: 21 }} />
            </a>
            <button
              type="button"
              className={`burger ${open ? "is-open" : ""}`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="nav-links"
              onClick={() => this.setState({ open: !open })}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
    );
  }
}

export default NavBar;
