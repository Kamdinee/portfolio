import React, { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import HandName from "../components/HandName";
import LycorisField from "../components/LycorisField";
import LinkPreview from "../components/LinkPreview";
import projects from "../data/projects";
import { chime } from "../sound";

const FEATURED = ["miratlas", "agora-web", "omori-weather"];
const WORD = 42; // ms between two words of the presentation

/*
  Opening, once per visit. The rest of the page stays blurred while the presentation is written:
    0 the name is written by hand
    1 "hello" appears and the flowers are thrown in
    2 the text is written, word after word
    3 everything is revealed
  "Skip" goes straight to 3. Later visits, and visitors who prefer reduced motion, start at 3.
*/
const DONE = 3;
const firstStep = () => {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return DONE;
    return sessionStorage.getItem("introSeen") ? DONE : 0;
  } catch (e) {
    return DONE;
  }
};

const BIO = [
  [
    "I'm a computer science student in my third year at",
    <>
      <span className="hl">
        <img className="inline-logo" src="/assets/logos/iut.png" alt="" width="16" height="16" />
        IUT Nancy-Charlemagne
      </span>
      ,
    </>,
    "in the web and mobile track. Before that I did a BTS in software development, and I built a customer dashboard for a sky observation company at",
    <>
      <LinkPreview
        href="https://miratlas.com/"
        image="/assets/previews/miratlas.webp"
        title="Miratlas · Unveil the sky"
      >
        <img className="inline-logo" src="/assets/logos/miratlas.png" alt="" width="16" height="16" />
        Miratlas
      </LinkPreview>
      .
    </>,
  ],
  [
    "I mostly build websites, from the back end to the interface, and I learn the rest one project at a time. I'm looking for a 12\u2011week internship from April 12, 2027, around Nancy.",
  ],
];

// one entry per word, numbered across the paragraphs
let count = 0;
const PARAGRAPHS = BIO.map((parts) =>
  parts
    .reduce((all, part) => all.concat(typeof part === "string" ? part.split(" ") : [part]), [])
    .map((node) => {
      count += 1;
      return { node, i: count - 1 };
    })
);
const WORDS = count;

export default function Home() {
  const featured = FEATURED.map((s) => projects.find((p) => p.slug === s));
  const [step, setStep] = useState(firstStep);
  const [animated] = useState(step !== DONE);

  const nameDone = useCallback(() => setStep((s) => (s === 0 ? 1 : s)), []);

  useEffect(() => {
    if (step === DONE) {
      document.body.classList.remove("intro-playing");
      return undefined;
    }
    document.body.classList.add("intro-playing");
    try {
      sessionStorage.setItem("introSeen", "1");
    } catch (e) {
      /* ignore */
    }
    let t = null;
    if (step === 1) t = setTimeout(() => setStep(2), 1100);
    if (step === 2) t = setTimeout(() => setStep(DONE), WORDS * WORD + 450);
    return () => clearTimeout(t);
  }, [step]);
  useEffect(() => () => document.body.classList.remove("intro-playing"), []);

  return (
    <div className="home">
      <LycorisField thrown={step >= 1} grown={step === DONE} />
      <section className={`hero step-${step} ${animated ? "is-animated" : ""}`}>
        <h1 className="name" aria-label="kamdine">
          <HandName instant={animated && step === DONE} onDone={nameDone} />
        </h1>
        <p className="tagline">hello</p>
        {PARAGRAPHS.map((words, k) => (
          <p className="bio" key={k}>
            {words.map(({ node, i }, j) => (
              <React.Fragment key={i}>
                {j > 0 && " "}
                <span className="word" style={{ "--d": `${i * WORD}ms` }}>
                  {node}
                </span>
              </React.Fragment>
            ))}
          </p>
        ))}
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

      {step !== DONE && createPortal(
        <button
          type="button"
          className="intro-skip"
          onClick={() => {
            chime();
            setStep(DONE);
          }}
        >
          Skip
        </button>,
        document.body
      )}
    </div>
  );
}
