import React from "react";
import { Link } from "react-router-dom";
import LilyMark from "../components/LilyMark";
import ProjectCard from "../components/ProjectCard";
import LycorisField from "../components/LycorisField";
import projects from "../data/projects";

const FEATURED = ["omori-weather", "miratlas", "agora-web"];

export default function Home() {
  const featured = FEATURED.map((s) => projects.find((p) => p.slug === s));
  return (
    <div className="home">
      <LycorisField />
      <section className="hero">
        <LilyMark size={76} animate className="hero-lily" />
        <h1 className="name">
          kamdine<span className="dot">.</span>
        </h1>
        <p className="tagline">and i code sometimes.</p>
        <p className="bio">
          Computer Science student at <span className="hl">IUT Nancy-Charlemagne</span>, previously at{" "}
          <Link to="/projects/miratlas" className="ul">Miratlas</Link> and{" "}
          <Link to="/projects/yabonlapub" className="ul">Yabonlapub</Link>.
          <br />
          Looking for an internship from April 12, 2027.
        </p>
      </section>

      <div className="section-head">
        <h2>Projects</h2>
        <Link to="/projects" className="see-all">
          See all
        </Link>
      </div>
      <div className="cards">
        {featured.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}
