import Image from "next/image";
import { Section } from "@/components/section";

const timeline = [
  {
    year: "2006",
    title: "Kerala Startup Mission",
    note: "KSUM founded to build Kerala's tech-startup ecosystem.",
  },
  {
    year: "2011",
    title: "IEDC@SAINTGITS opens",
    note: "Inaugurated 18 March by Mr. K.C. Chandrasekharan Nair (Technopark TBI).",
  },
  {
    year: "2010–21",
    title: "Decade of Innovation",
    note: "Kerala connects academics, industry, R&D, and student startups.",
  },
  {
    year: "Today",
    title: "A working record",
    note: "Ideas, prototypes, and student ventures active on campus.",
  },
];

export function About() {
  return (
    <Section
      id="about"
      number="01"
      name="Mandate"
      title={
        <>
          A public record of student invention,
          <br />
          kept since 2011.
        </>
      }
      intro={
        <p>
          One of Kerala&apos;s oldest campus innovation cells—backing student
          ideas, prototypes, and startups since 2011.
        </p>
      }
    >
      <div className="about__lede">
        <p className="about__dropcap">
          A Kerala Startup Mission (KSUM) initiative at Saintgits College of
          Engineering, nurturing student founders from first sketch to
          registered venture.
        </p>
        <div className="about__facts" role="list">
          <div role="listitem">
            <span className="fact__label">Standing</span>
            <p>
              Among Kerala&apos;s <mark>Top 10 IEDCs</mark> for multiple
              consecutive years.
            </p>
          </div>
          <div role="listitem">
            <span className="fact__label">Network</span>
            <p>Statewide KSUM &amp; national student-innovator network.</p>
          </div>
          <div role="listitem">
            <span className="fact__label">Base</span>
            <p>Saintgits College of Engineering (Autonomous), Kottayam.</p>
          </div>
        </div>
      </div>

      <div className="about__split">
        <div className="about__copy">
          <p>
            Inaugurated on 18 March 2011 with Technopark TBI, IEDC@SAINTGITS
            bridges academics, industry, R&amp;D, and student entrepreneurship
            under Kerala Startup Mission&apos;s statewide model.
          </p>
        </div>
        <figure className="about__plate">
          <div className="about__plate-image">
            <Image
              src="/images/record/im6.webp"
              alt="An IEDC planning meeting around a long table in the TBI boardroom."
              fill
              loading="lazy"
              sizes="(max-width: 900px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
          <figcaption>
            <span>Plate 02</span>
            <span>A planning meeting in the TBI boardroom.</span>
          </figcaption>
        </figure>
      </div>

      <div className="about__clauses">
        <article className="clause">
          <div className="clause__head">
            <span className="clause__tag">Clause 01</span>
            <h3>Vision</h3>
          </div>
          <p>
            Build an innovation culture with modern technology, developing
            technically skilled student entrepreneurs.
          </p>
        </article>
        <article className="clause">
          <div className="clause__head">
            <span className="clause__tag">Clause 02</span>
            <h3>Mission</h3>
          </div>
          <p>
            Empower future founders by uniting innovation, technology, and
            business learning on campus.
          </p>
        </article>
      </div>

      <ol className="timeline" aria-label="IEDC timeline">
        {timeline.map((item) => (
          <li className="timeline__item" key={item.year}>
            <span className="timeline__year">{item.year}</span>
            <div className="timeline__body">
              <h3>{item.title}</h3>
              <p>{item.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
