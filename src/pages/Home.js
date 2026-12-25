import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import HandName from "../components/HandName";
import LycorisField from "../components/LycorisField";
import projects from "../data/projects";

const FEATURED = ["miratlas", "agora-web", "omori-weather"];

/* true once the intro is over (right away when there is no intro) */
function useAfterIntro() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    let mo = null;
    let timer = null;
    // wait a frame: the intro marks the page only once it has mounted
    const raf = requestAnimationFrame(() => {
      if (!document.body.classList.contains("intro-playing")) {
        timer = setTimeout(() => setDone(true), 150);
        return;
      }
      mo = new MutationObserver(() => {
        if (!document.body.classList.contains("intro-playing")) {
          mo.disconnect();
          timer = setTimeout(() => setDone(true), 350);
        }
      });
      mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      if (mo) mo.disconnect();
    };
  }, []);
  return done;
}

export default function Home() {
  const featured = FEATURED.map((s) => projects.find((p) => p.slug === s));
  const ready = useAfterIntro();
  return (
    <div className="home">
      <LycorisField />
      <section className="hero">
        <h1 className="name" aria-label="kamdine">
          <HandName start={ready} />
        </h1>
        <p className="tagline">hello</p>
        <p className="bio">
          I'm a computer science student in my third year at{" "}
          <span className="hl">
            <img className="inline-logo" src="/assets/logos/iut.png" alt="" width="16" height="16" />
            IUT Nancy-Charlemagne
          </span>
          , in the web and mobile track. Before that I did a BTS in software development, and I built a customer
          dashboard for a sky observation company at{" "}
          <Link to="/projects/miratlas" className="ul">
            <img className="inline-logo" src="/assets/logos/miratlas.png" alt="" width="16" height="16" />
            Miratlas
          </Link>
          .
        </p>
        <p className="bio">
          I mostly build websites, from the back end to the interface, and I learn the rest one project at a time.
          I'm looking for a 12‑week internship from April 12, 2027, around Nancy.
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
