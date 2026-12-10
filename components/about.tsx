import Image from "next/image";
import { Section } from "@/components/section";

const timeline = [
  {
    year: "2006",
    title: "Kerala Startup Mission",
    note: "KSUM is founded to build the infrastructure and ecosystem for technology entrepreneurship in Kerala.",
  },
  {
    year: "2011",
    title: "IEDC@SAINTGITS opens",
    note: "Inaugurated on 18 March by Mr. K.C. Chandrasekharan Nair, Secretary and Registrar, Technopark TBI.",
  },
  {
    year: "2010–21",
    title: "The Decade of Innovation",
    note: "Kerala builds a model that connects academics, industry, R&D institutions and startups.",
  },
  {
    year: "Today",
    title: "A working record",
    note: "Ideas, prototypes, ventures and a student team continue to run from the campus in Kottayam.",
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
          IEDC@SAINTGITS is one of the oldest Innovation and Entrepreneurship
          Development Centres in Kerala. This is the institution behind the
          ideas, the prototypes and the ventures that begin on campus.
        </p>
      }
    >
      <div className="about__lede">
        <p className="about__dropcap">
          IEDC is one of the key initiatives of the Kerala Startup Mission
          (KSUM). Through IEDCs in colleges across Kerala, KSUM promotes student
          entrepreneurs and startups on campus. The IEDC unit at Saintgits
          College of Engineering has been an active force in incubating startups
          since its inception.
        </p>
        <div className="about__facts" role="list">
          <div role="listitem">
            <span className="fact__label">Standing</span>
            <p>
              One of the oldest IEDCs in the state, selected among Kerala&apos;s{" "}
              <mark>Top 10 IEDCs</mark> several years in a row.
            </p>
          </div>
          <div role="listitem">
            <span className="fact__label">Network</span>
            <p>
              Part of a statewide and nationwide interdisciplinary team of
              innovators, entrepreneurs and student leaders.
            </p>
          </div>
          <div role="listitem">
            <span className="fact__label">Base</span>
            <p>
              Saintgits College of Engineering (Autonomous), Kottukulam Hills,
              Pathamuttom, Kottayam.
            </p>
          </div>
        </div>
      </div>

      <div className="about__split">
        <div className="about__copy">
          <p>
            The years from 2010 to 2021 were declared India&apos;s &ldquo;Decade
            of Innovation&rdquo;. Towards the end of that decade, Kerala
            witnessed a wave of innovative and entrepreneurial effort from
            several sectors. The result is a model that connects academics,
            industry, R&amp;D institutions and startups — unlike other startup
            ecosystems in the country.
          </p>
          <p>
            The Government of Kerala initiated the movement through the creation
            of KSUM, formerly Technopark TBI. KSUM was founded in 2006 with the
            goal of promoting technology-based entrepreneurship and building the
            infrastructure needed to support startup businesses.
          </p>
          <p>
            One of KSUM&apos;s main objectives is the formation of Innovation and
            Entrepreneurship Development Cells in academic institutions.
            IEDC@SAINTGITS was inaugurated by Mr. K.C. Chandrasekharan Nair,
            Secretary and Registrar, Technopark TBI, on 18 March 2011, with the
            support of TTBI.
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
            To create an innovation culture among innovators by introducing them
            to state-of-the-art technologies and positioning the institution as
            a learning and innovation platform that delivers technically
            competent and skilled entrepreneurs.
          </p>
        </article>
        <article className="clause">
          <div className="clause__head">
            <span className="clause__tag">Clause 02</span>
            <h3>Mission</h3>
          </div>
          <p>
            To create IEDC as an innovation platform and to create future
            founders by promoting innovation, technology and business learning
            among the student community.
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
