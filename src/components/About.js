import React from "react";
import "../styles/About.css";
import FadeInSection from "./FadeInSection";
import SectionHeader from "./SectionHeader";
import { LanguageContext } from "../LanguageContext";

// Uniquement des technologies maîtrisées et défendables en entretien
const TECH_STACK = [
  "HTML, CSS",
  "JavaScript",
  "PHP",
  "Symfony",
  "SQL (MySQL)",
  "Git",
  "Docker",
  "Grafana",
  "Prometheus, Loki",
];

class About extends React.Component {
  static contextType = LanguageContext;

  render() {
    const { t } = this.context;

    return (
      <section id="about" className="section">
        <FadeInSection>
          <SectionHeader title={t("about.title")} />
          <div className="about-description">
            <p>
              {t("about.p1.1")}
              <b>{t("about.p1.bold1")}</b>
              {t("about.p1.2")}
              <b className="accent">{t("about.p1.bold2")}</b>
              {t("about.p1.3")}
              <b className="accent">{t("about.p1.bold3")}</b>
            </p>
            <p>{t("about.tech")}</p>
            <ul className="arrow-list tech-stack">
              {TECH_STACK.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <p>{t("about.p2")}</p>
          </div>
        </FadeInSection>
      </section>
    );
  }
}

export default About;
