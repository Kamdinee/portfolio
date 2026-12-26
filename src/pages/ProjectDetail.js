import React, { useEffect, useRef, useState } from "react";
import { Link, Redirect, useParams } from "react-router-dom";
import GitHubIcon from "@material-ui/icons/GitHub";
import DescriptionIcon from "@material-ui/icons/Description";
import CallMadeIcon from "@material-ui/icons/CallMade";
import { Cover } from "../components/ProjectCard";
import Mewo from "../components/Mewo";
import projects from "../data/projects";

/* Click an image to see it larger; click again or press Escape to close. */
function Gallery({ items }) {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    if (open === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % items.length);
      if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items.length]);

  return (
    <>
      <div className="gallery">
        {items.map((g, i) => (
          <figure key={g.src}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Enlarge: ${g.caption}`}>
              <img src={g.src} alt={g.caption} loading="lazy" />
            </button>
            <figcaption>{g.caption}</figcaption>
          </figure>
        ))}
      </div>
      {open !== null && (
        <div className="lightbox" role="dialog" aria-label={items[open].caption} onClick={() => setOpen(null)}>
          <img src={items[open].src} alt={items[open].caption} />
          <p>{items[open].caption}</p>
        </div>
      )}
    </>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const articleRef = useRef(null);
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) return <Redirect to="/projects" />;
  const p = projects[i];
  const prev = projects[i - 1];
  const next = projects[i + 1];

  return (
    <article className="detail" style={{ "--accent": p.accent }} ref={articleRef}>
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

      <div data-perch="middle">
        <Cover project={p} large />
      </div>

      <p className="detail-tagline">{p.tagline}</p>
      {p.facts && (
        <dl className="facts" data-perch="right">
          {p.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      )}
      {p.body.map((para, k) => (
        <p key={k} className="detail-text">
          {para}
        </p>
      ))}

      <p className="detail-stack">{p.stack.join(" · ")}</p>

      {p.gallery && p.gallery.length > 0 && <Gallery items={p.gallery} />}
      {p.pet && <Mewo key={p.slug} containerRef={articleRef} />}

      <nav className="prev-next" data-perch="middle">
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
