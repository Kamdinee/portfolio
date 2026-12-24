import React from "react";
import { Link } from "react-router-dom";
import LilyMark from "../components/LilyMark";
import journey from "../data/journey";

function Entry({ item }) {
  return (
    <li className="entry">
      <div className="entry-head">
        <span className="entry-title">{item.title}</span>
        {item.date && <span className="entry-date">{item.date}</span>}
      </div>
      <div className="entry-org">
        {item.logo ? (
          <img className="org-logo" src={item.logo} alt="" width="16" height="16" />
        ) : (
          <span className="org-logo org-logo-letter" aria-hidden="true">
            {item.org.charAt(0)}
          </span>
        )}
        {item.org}
      </div>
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
        <LilyMark size={22} /> Journey
      </h1>
      <Group title="Experience" items={journey.experience} />
      <Group title="Education" items={journey.education} />
      <Group title="Certifications" items={journey.certifications} />
    </div>
  );
}
