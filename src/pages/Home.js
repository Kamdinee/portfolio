import React from "react";
import { Link } from "react-router-dom";
import FractalTree from "../components/FractalTree";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";

const FEATURED = ["yabonlapub", "miratlas", "agora-web"];

export default function Home() {
  const featured = FEATURED.map((s) => projects.find((p) => p.slug === s));
  return (
    <div className="home">
      <div className="home-tree">
        <FractalTree />
      </div>
      <h1 className="name">kamdine.</h1>
      <p className="tagline">and i code sometimes.</p>

      <div className="bio">
        <p>
          I'm a third-year Computer Science student at{" "}
          <span className="hl">IUT Nancy-Charlemagne</span>, in the Web &amp; Mobile Development
          track. I like building clean, minimalist things that feel good to use.
        </p>
        <p>
          I've worked as a front-end developer at{" "}
          <Link to="/projects/miratlas" className="ul">Miratlas</Link>, in the space industry, and as a
          full-stack developer for <Link to="/projects/yabonlapub" className="ul">Yabonlapub</Link>, a
          charity.
        </p>
        <p>
          I'm looking for a <span className="hl">12-week internship from April 12, 2027</span>, around
          Nancy.
        </p>
        <p className="muted">Outside of code: astronomy, video games and films. Here's some of what I've made.</p>
      </div>

      <div className="section-head">
        <h2>Projects</h2>
        <Link to="/projects" className="see-all">
          See all →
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
