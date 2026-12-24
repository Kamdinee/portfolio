import React, { useState } from "react";
import SearchIcon from "@material-ui/icons/Search";
import ProjectCard from "../components/ProjectCard";
import LilyMark from "../components/LilyMark";
import projects from "../data/projects";

export default function ProjectsPage() {
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const shown = projects.filter(
    (p) =>
      !needle ||
      p.title.toLowerCase().includes(needle) ||
      p.context.toLowerCase().includes(needle) ||
      p.stack.some((s) => s.toLowerCase().includes(needle))
  );
  return (
    <div>
      <h1 className="page-title">
        <LilyMark size={22} /> Projects
      </h1>
      <label className="search">
        <SearchIcon style={{ fontSize: 18 }} />
        <input
          type="search"
          placeholder="Search projects or technologies…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </label>
      <div className="cards">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
        {shown.length === 0 && <p className="muted">Nothing matches "{q}".</p>}
      </div>
    </div>
  );
}
