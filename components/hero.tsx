import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { IdeaIntake } from "@/components/idea-intake";
import { counts } from "@/data/site";

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="shell hero__cover">
        <span className="crop crop--tl" aria-hidden="true" />
        <span className="crop crop--tr" aria-hidden="true" />
        <span className="crop crop--bl" aria-hidden="true" />
        <span className="crop crop--br" aria-hidden="true" />

        <div className="hero__meta">
          <p className="hero__slug">
            IEDC @ SAINTGITS <span>/</span> KOTTAYAM <span>/</span> EST. 2011
          </p>
          <div className="stamp" aria-label="The Big Idea Portal, open for ideas">
            <span className="stamp__line">Open for ideas</span>
            <span className="stamp__big">Big Idea Portal</span>
            <span className="stamp__line">2026 intake</span>
          </div>
        </div>

        <div className="hero__grid">
          <div className="hero__copy">
            <h1 className="hero__title" id="hero-title">
              <span className="hero__line">Ideate</span>
              <span className="hero__line">Inspire</span>
              <span className="hero__line hero__line--accent">Innovate</span>
            </h1>
            <p className="hero__lede">
              The Innovation and Entrepreneurship Development Centre at
              Saintgits College of Engineering. A Kerala Startup Mission
              initiative, on campus since 2011.
            </p>
            <a className="hero__scroll" href="#problems">
              <span>Browse the problem shelf</span>
              <ArrowDown aria-hidden="true" size={16} />
            </a>
          </div>

          <figure className="hero__plate">
            <div className="hero__plate-image">
              <Image
                src="/images/record/1.webp"
                alt="IEDC students and staff gathered in front of the Saintgits campus building."
                fill
                priority
                sizes="(max-width: 900px) 100vw, 42vw"
                className="object-cover"
              />
              <span className="hero__plate-index">Plate 01</span>
            </div>
            <figcaption>
              <span>The IEDC community at Saintgits.</span>
              <span>Kottayam, Kerala</span>
            </figcaption>
          </figure>
        </div>

        <div className="hero__foot">
          <IdeaIntake />
          <dl className="hero__counts" aria-label="IEDC at a glance">
            <div>
              <dt>Problems on the shelf</dt>
              <dd>{counts.problems}</dd>
            </div>
            <div>
              <dt>Incubated ventures</dt>
              <dd>{counts.ventures}</dd>
            </div>
            <div>
              <dt>Student leads</dt>
              <dd>{counts.leads}</dd>
            </div>
            <div>
              <dt>Services</dt>
              <dd>{counts.services}</dd>
            </div>
          </dl>
        </div>

        <a className="hero__portal" href="/idea-portal">
          <span>Enter the portal</span>
          <ArrowUpRight aria-hidden="true" size={14} />
        </a>
      </div>
    </section>
  );
}
