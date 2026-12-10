"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { Section } from "@/components/section";
import { problems, problemThemes } from "@/data/site";

const PREVIEW = 6;

export function ProblemShelf() {
  const [theme, setTheme] = useState<(typeof problemThemes)[number]>("All");
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(
    () => (theme === "All" ? problems : problems.filter((problem) => problem.theme === theme)),
    [theme],
  );

  const visible = expanded || theme !== "All" ? filtered : filtered.slice(0, PREVIEW);
  const hidden = filtered.length - visible.length;

  return (
    <Section
      id="problems"
      number="02"
      name="Problem shelf"
      title={
        <>
          Start with a real problem,
          <br />
          not a blank page.
        </>
      }
      intro={
        <p>
          Twenty-five problems drawn from YIP Kerala, the Kerala Hackathon and
          Smart India Hackathon briefs. Pick one, form a group of two or three,
          and take it into the Big Idea Portal.
        </p>
      }
      className="problems"
    >
      <div className="problems__layout">
        <div className="problems__main">
          <div className="filters">
            <div className="filters__row" role="group" aria-label="Filter problems by theme">
              {problemThemes.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`filter${theme === item ? " is-active" : ""}`}
                  aria-pressed={theme === item}
                  onClick={() => {
                    setTheme(item);
                    setExpanded(false);
                  }}
                >
                  {item}
                  <span className="filter__count">
                    {item === "All"
                      ? problems.length
                      : problems.filter((problem) => problem.theme === item).length}
                  </span>
                </button>
              ))}
            </div>
            <p className="filters__result" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? "problem" : "problems"}
              {theme !== "All" ? ` in ${theme}` : " on the shelf"}
            </p>
          </div>

          <ol className="shelf">
            {visible.map((problem, index) => (
              <li className="shelf__item" key={problem.id}>
                <div className="shelf__index" aria-hidden="true">
                  {String(problems.indexOf(problem) + 1).padStart(2, "0")}
                </div>
                <div className="shelf__body">
                  <div className="shelf__meta">
                    <span className="shelf__theme">{problem.theme}</span>
                    <span className="shelf__challenge">{problem.category}</span>
                  </div>
                  <h3>{problem.title}</h3>
                  <p>{problem.description}</p>
                  <Link
                    href={`/idea-portal?problem=${problem.id}`}
                    className="shelf__action"
                    aria-label={`Start an idea from: ${problem.title}`}
                  >
                    Start an idea from this
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </Link>
                </div>
              </li>
            ))}
          </ol>

          {hidden > 0 ? (
            <button
              type="button"
              className="shelf__more"
              onClick={() => setExpanded(true)}
            >
              <Plus aria-hidden="true" size={17} />
              Show the other {hidden} problems
            </button>
          ) : null}
          {expanded && theme === "All" ? (
            <button
              type="button"
              className="shelf__more"
              onClick={() => setExpanded(false)}
            >
              <Minus aria-hidden="true" size={17} />
              Show the short list
            </button>
          ) : null}
        </div>

        <aside className="problems__aside">
          <div className="process">
            <p className="process__tag">How the portal works</p>
            <ol className="process__list">
              <li>
                <span>01</span>
                <p>Browse the shelf or bring your own problem.</p>
              </li>
              <li>
                <span>02</span>
                <p>Form a group of two or three students.</p>
              </li>
              <li>
                <span>03</span>
                <p>Submit the idea and keep the tracking code.</p>
              </li>
              <li>
                <span>04</span>
                <p>The IEDC team reviews it and responds with next steps.</p>
              </li>
            </ol>
          </div>
          <div className="aside-cta">
            <p>Already have a problem worth solving?</p>
            <Link href="/idea-portal" className="btn btn--ink btn--full">
              Start your own idea
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </aside>
      </div>
    </Section>
  );
}
