import React, { useState } from "react";
import { Link } from "react-router-dom";
import LeafMark from "../components/LeafMark";
import journey from "../data/journey";

/* Each entry is one line; clicking it reveals the details. */
function Entry({ item }) {
  const [open, setOpen] = useState(false);
  const hasMore = item.details.length > 0 || item.project;
  return (
    <li className={`entry ${open ? "is-open" : ""}`}>
      <button
        type="button"
        className="entry-head"
        onClick={() => hasMore && setOpen(!open)}
        aria-expanded={hasMore ? open : undefined}
        disabled={!hasMore}
      >
        <span className="entry-main">
          {item.logo ? (
            <img className="entry-logo" src={item.logo} alt="" />
          ) : (
            <span className="entry-logo entry-logo-letter" aria-hidden="true">
              {item.org.charAt(0)}
            </span>
          )}
          <span className="entry-title">
            {item.title} <span className="entry-org">· {item.org}</span>
          </span>
        </span>
        <span className="entry-date">{item.date}</span>
      </button>
      <p className="entry-summary">{item.summary}</p>
      {open && (
        <div className="entry-more">
          <ul>
            {item.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          {item.project && (
            <Link to={`/projects/${item.project}`} className="ul">
              See the project →
            </Link>
          )}
        </div>
      )}
    </li>
  );
}

export default function Journey() {
  return (
    <div>
      <h1 className="page-title">
        <LeafMark size={20} /> Journey
      </h1>
      <h2 className="list-head">Experience</h2>
      <ul className="entries">
        {journey.experience.map((e) => (
          <Entry key={e.title + e.org} item={e} />
        ))}
      </ul>
      <h2 className="list-head">Education</h2>
      <ul className="entries">
        {journey.education.map((e) => (
          <Entry key={e.title + e.org} item={e} />
        ))}
      </ul>
    </div>
  );
}
