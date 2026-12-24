import React from "react";
import { Link } from "react-router-dom";
import LeafMark from "../components/LeafMark";
import journey from "../data/journey";

function Entry({ item }) {
  return (
    <li className="entry">
      <div className="entry-head">
        <span className="entry-title">{item.title}</span>
        {item.date && <span className="entry-date">{item.date}</span>}
      </div>
      <div className="entry-org">{item.org}</div>
      {item.text && (
        <p className="entry-text">
          {item.text}
          {item.project && (
            <>
              {" "}
              <Link to={`/projects/${item.project}`} className="ul">
                See the project
              </Link>
            </>
          )}
        </p>
      )}
    </li>
  );
}

function Group({ title, items }) {
  return (
    <section className="journey-group">
      <h2 className="list-head">{title}</h2>
      <ul className="entries">
        {items.map((e) => (
          <Entry key={e.title + e.org} item={e} />
        ))}
      </ul>
    </section>
  );
}

export default function Journey() {
  return (
    <div>
      <h1 className="page-title">
        <LeafMark size={20} /> Journey
      </h1>
      <Group title="Experience" items={journey.experience} />
      <Group title="Education" items={journey.education} />
      <Group title="Certifications" items={journey.certifications} />
    </div>
  );
}
