import React, { useContext } from "react";
import FadeInSection from "./FadeInSection";
import SectionHeader from "./SectionHeader";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { LanguageContext } from "../LanguageContext";
import "../styles/Degrees.css";

const DEGREES = [
  { id: "iut", logo: "/assets/logoiut.png", contain: true, place: "IUT Nancy-Charlemagne — Nancy, France" },
  { id: "chopin", logo: "/assets/logochopin.jpeg", place: "Frédéric Chopin High School — Nancy, France" },
  { id: "idmc", logo: "/assets/logoidmc.jpg", place: "Institute of Digital Sciences (IDMC) — Nancy, France" },
  { id: "bac", place: "Jacques Callot High School — Nancy, France" },
];

export default function Degrees() {
  const { t } = useContext(LanguageContext);

  return (
    <section id="degrees" className="section">
      <FadeInSection>
        <SectionHeader title={t("degrees.title")} />

        {DEGREES.map((d) => (
          <div className="degree-row" key={d.id}>
            <div className={`degree-icon-box ${d.contain ? "is-contain" : ""}`}>
              {d.logo ? (
                <img src={d.logo} alt="" className="degree-img" />
              ) : (
                <GraduationCap className="degree-bac-icon" />
              )}
            </div>

            <div className="degree-content">
              <h3 className="degree-name">
                <GraduationCap className="degree-title-icon" />
                {t(`deg.${d.id}.title`)} – {t(`deg.${d.id}.status`)}
              </h3>
              <p className="degree-field">{t(`deg.${d.id}.desc`)}</p>
              <div className="degree-sub">
                <MapPin className="sub-icon" />
                {d.place}
              </div>
              <div className="degree-sub">
                <Calendar className="sub-icon" />
                {t(`deg.${d.id}.date`)}
              </div>
            </div>
          </div>
        ))}
      </FadeInSection>
    </section>
  );
}
