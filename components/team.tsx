import Image from "next/image";
import { Linkedin } from "lucide-react";
import { Section } from "@/components/section";
import { execom, faculty } from "@/data/site";

export function Team() {
  return (
    <Section
      id="team"
      number="05"
      name="Cohort"
      title={
        <>
          The people who
          <br />
          keep it running.
        </>
      }
      intro={
        <p>
          Two faculty coordinators and ten student leads make up the 2025–26
          executive committee. They run the reviews, the workshops, the workshop
          floor and the portal.
        </p>
      }
      className="team"
    >
      <div className="faculty">
        {faculty.map((person) => (
          <article className="faculty__item" key={person.name}>
            <div className="faculty__portrait">
              <Image
                src={person.image}
                alt={`Portrait of ${person.name}`}
                fill
                loading="lazy"
                sizes="(max-width: 900px) 40vw, 18vw"
                className="object-cover"
              />
            </div>
            <div className="faculty__body">
              <p className="faculty__role">{person.role}</p>
              <h3>{person.name}</h3>
              <p>{person.bio}</p>
              {person.linkedin ? (
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  <Linkedin aria-hidden="true" size={14} />
                  LinkedIn
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      <div className="execom">
        <div className="execom__head">
          <h3>EXECOM 2025–2026</h3>
          <p>Student leadership · Ten roles</p>
        </div>
        <ul className="execom__grid">
          {execom.map((person, index) => (
            <li className="execom__item" key={person.name}>
              <div className="execom__portrait">
                <Image
                  src={person.image}
                  alt={`Portrait of ${person.name}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 20vw"
                  className="object-cover"
                />
                <span className="execom__number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h4>{person.name}</h4>
              <p className="execom__role">{person.role}</p>
              <p className="execom__bio">{person.bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
