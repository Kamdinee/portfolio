import React from "react";
import { Link } from "react-router-dom";
import LilyMark from "../components/LilyMark";
import journey from "../data/journey";

function Box({ item }) {
  const inner = (
    <>
      {item.logo ? (
        <img className="box-logo" src={item.logo} alt="" width="40" height="40" />
      ) : (
        <span className="box-logo box-logo-letter" aria-hidden="true">
          {item.org.charAt(0)}
        </span>
      )}
      <span className="box-name">
        {item.org}
        {item.project && (
          <svg className="box-stroke" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">
            <path pathLength="1" d="M2 5.2 C 18 2.6, 34 3.2, 52 4.4 S 84 5.6, 98 2.8" />
          </svg>
        )}
      </span>
      <span className="box-title">{item.title}</span>
    </>
  );
  return item.project ? (
    <Link to={`/projects/${item.project}`} className="box is-link">
      {inner}
    </Link>
  ) : (
    <div className="box">{inner}</div>
  );
}

function Group({ title, items }) {
  return (
    <section className="journey-group">
      <h2 className="list-head">{title}</h2>
      <div className={`boxes boxes-${items.length}`}>
        {items.map((e) => (
          <Box key={e.org + e.title} item={e} />
        ))}
      </div>
    </section>
  );
}

export default function Journey() {
  return (
    <div>
      <h1 className="page-title">
        <LilyMark size={22} /> Journey
      </h1>
      <Group title="Internships" items={journey.internships} />
      <Group title="Education" items={journey.education} />
    </div>
  );
}
