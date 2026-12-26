import React from "react";
import { Link } from "react-router-dom";

/*
  Minimal project card: the image does the talking, the name sits underneath.
  On hover the image zooms in slightly. If the project has a "preview" (a GIF or short loop),
  it fades in over the cover on hover.
*/
export function Cover({ project, large = false }) {
  if (project.cover) {
    return (
      <div className="cover" style={{ "--accent": project.accent }}>
        <img className="cover-img" src={project.cover} alt="" loading={large ? "eager" : "lazy"} />
        {project.preview && !large && <img className="cover-preview" src={project.preview} alt="" loading="lazy" />}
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
      <span className="card-title">{project.title}</span>
    </Link>
  );
}
