import React from "react";
import { Link, Redirect, useParams } from "react-router-dom";
import GitHubIcon from "@material-ui/icons/GitHub";
import DescriptionIcon from "@material-ui/icons/Description";
import CallMadeIcon from "@material-ui/icons/CallMade";
import { Cover } from "../components/ProjectCard";
import projects from "../data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) return <Redirect to="/projects" />;
  const p = projects[i];
  const prev = projects[i - 1];
  const next = projects[i + 1];

  return (
    <article className="detail" style={{ "--accent": p.accent }}>
      <div className="detail-glow" aria-hidden="true" />
      <header className="detail-head">
        <div>
          <h1>{p.title}</h1>
          <p className="detail-sub">
            {p.context} · {p.year}
          </p>
        </div>
        <div className="detail-links">
          {p.links.visit && (
            <a className="pill" href={p.links.visit} target="_blank" rel="noopener noreferrer">
              Visit <CallMadeIcon style={{ fontSize: 14 }} />
            </a>
          )}
          {p.links.github && (
            <a className="pill" href={p.links.github} target="_blank" rel="noopener noreferrer" aria-label="Source code">
              <GitHubIcon style={{ fontSize: 15 }} /> Code
            </a>
          )}
          {p.links.doc && (
            <a className="pill" href={p.links.doc} target="_blank" rel="noopener noreferrer" aria-label="Documentation">
              <DescriptionIcon style={{ fontSize: 15 }} /> Docs
            </a>
          )}
        </div>
      </header>

      <Cover project={p} large />

      <p className="detail-tagline">{p.tagline}</p>
      {p.body.map((para, k) => (
        <p key={k} className="detail-text">
          {para}
        </p>
      ))}

      <p className="detail-stack">{p.stack.join(" · ")}</p>

      <nav className="prev-next">
        {prev ? (
          <Link to={`/projects/${prev.slug}`}>
            <span>Previous</span>
            {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/projects/${next.slug}`} className="next">
            <span>Next</span>
            {next.title}
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
