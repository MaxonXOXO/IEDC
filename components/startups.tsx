import { ArrowUpRight, Plus } from "lucide-react";
import { Section } from "@/components/section";
import { startups } from "@/data/site";

export function Startups() {
  return (
    <Section
      id="startups"
      number="06"
      name="Register"
      title={
        <>
          The register of
          <br />
          incubated ventures.
        </>
      }
      intro={
        <p>
          Eleven ventures incubated at Saintgits College of Engineering. Open a
          row for the founders, the department and the public link.
        </p>
      }
      className="startups"
    >
      <div className="venture-register">
        <div className="venture-register__head" aria-hidden="true">
          <span>No.</span>
          <span>Venture</span>
          <span>Founders</span>
        </div>
        {startups.map((startup, index) => (
          <details className="venture" key={startup.name}>
            <summary>
              <span className="venture__index">{String(index + 1).padStart(2, "0")}</span>
              <span className="venture__name">
                <span className="venture__title">{startup.name}</span>
                <span className="venture__tags">
                  {startup.category ? <span>{startup.category}</span> : null}
                  {startup.department ? <span>{startup.department}</span> : null}
                </span>
              </span>
              <span className="venture__founders">
                {startup.founders.map((founder) => founder.name).join(" · ")}
              </span>
              <span className="venture__toggle" aria-hidden="true">
                <Plus size={18} />
              </span>
            </summary>
            <div className="venture__detail">
              <div>
                <p className="venture__label">Founders</p>
                <ul className="venture__people">
                  {startup.founders.map((founder) => (
                    <li key={founder.name}>
                      <span>{founder.name}</span>
                      {founder.note ? <small>{founder.note}</small> : null}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="venture__copy">
                {startup.description ? <p>{startup.description}</p> : null}
                {startup.website ? (
                  <a
                    href={startup.website}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link"
                  >
                    Visit {startup.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    <ArrowUpRight aria-hidden="true" size={14} />
                  </a>
                ) : (
                  <p className="venture__no-link">
                    No public website is recorded for this venture.
                  </p>
                )}
              </div>
            </div>
          </details>
        ))}
      </div>
      <p className="startups__fineprint">
        Register consolidated from the public legacy list. Duplicate rows for AT
        Bots and Tessat Space have been merged.
      </p>
    </Section>
  );
}
