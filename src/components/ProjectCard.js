import React from "react";
import { Link } from "react-router-dom";

/* Minimal project card: the image does the talking; title and context sit underneath. */
export function Cover({ project, large = false }) {
  if (project.cover) {
    return (
      <div className="cover" style={{ "--accent": project.accent }}>
        <img src={project.cover} alt="" loading={large ? "eager" : "lazy"} />
      </div>
    );
  }
  // generated cover for projects without a screenshot yet
  return (
    <div className="cover cover-generated" style={{ "--accent": project.accent }}>
      <span className="cover-title">{project.title}</span>
    </div>
  );
}

export default function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.slug}`} className="card">
      <Cover project={project} />
      <div className="card-meta">
        <span className="card-title">{project.title}</span>
        <span className="card-context">{project.context}</span>
      </div>
    </Link>
  );
}
