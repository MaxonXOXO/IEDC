"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Mail, Plus } from "lucide-react";
import { Section } from "@/components/section";

const prints = [
  {
    name: "Robotic hand",
    src: "/images/prints/Robotic-Handi.webp",
    material: "PLA",
    note: "The body structure is 3D printed for better performance, with a lightweight frame.",
    alt: "A 3D-printed robotic hand in white PLA.",
  },
  {
    name: "Flower pot",
    src: "/images/prints/Flower-pot.webp",
    material: "PLA",
    note: "An attractive and more sustainable version of a flower pot.",
    alt: "A white 3D-printed flower pot on the printer bed.",
  },
  {
    name: "Robotic arm — part",
    src: "/images/prints/Robotic-Arm-part.webp",
    material: "PLA",
    note: "A printed part from the robotic arm build.",
    alt: "A single 3D-printed robotic arm component.",
  },
  {
    name: "Robotic arm — parts",
    src: "/images/prints/Robotic-Arm-parts.webp",
    material: "PLA",
    note: "The printed parts set out together before assembly.",
    alt: "Several 3D-printed robotic arm parts arranged on a surface.",
  },
];

export function Workshop() {
  const [active, setActive] = useState(0);
  const print = prints[active];

  return (
    <Section
      id="workshop"
      number="04"
      name="Workshop"
      title={
        <>
          The workshop
          <br />
          is open.
        </>
      }
      intro={
        <p>
          A 3D printer, two materials, a student team and a shelf of finished
          parts. Bring a model, or bring a problem worth prototyping.
        </p>
      }
      className="workshop"
      tone="deep"
    >
      <div className="workshop__layout">
        <div className="specimen">
          <div className="specimen__frame">
            <Image
              src={print.src}
              alt={print.alt}
              fill
              loading="lazy"
              sizes="(max-width: 900px) 100vw, 52vw"
              className="object-cover"
            />
            <span className="specimen__index">
              Specimen {String(active + 1).padStart(2, "0")} / {prints.length}
            </span>
          </div>
          <div className="specimen__caption">
            <div>
              <h3>{print.name}</h3>
              <p>{print.note}</p>
            </div>
            <dl>
              <div>
                <dt>Material</dt>
                <dd>{print.material}</dd>
              </div>
              <div>
                <dt>Project date</dt>
                <dd>2020</dd>
              </div>
            </dl>
          </div>
          <div className="specimen__thumbs" role="group" aria-label="Choose a finished model">
            {prints.map((item, index) => (
              <button
                key={item.src}
                type="button"
                className={`specimen__thumb${index === active ? " is-active" : ""}`}
                aria-pressed={index === active}
                aria-label={`View ${item.name}`}
                onClick={() => setActive(index)}
              >
                <Image
                  src={item.src}
                  alt=""
                  loading="lazy"
                  width={160}
                  height={110}
                  className="object-cover"
                  sizes="120px"
                />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="workshop__info">
          <div className="workshop__photo">
            <Image
              src="/images/record/im5.webp"
              alt="Students gathered around a 3D printer during a session."
              fill
              loading="lazy"
              sizes="(max-width: 900px) 100vw, 32vw"
              className="object-cover"
            />
            <span>Plate 04 / The printer, mid-session.</span>
          </div>

          <dl className="specs">
            <div>
              <dt>Printer</dt>
              <dd>Ender S1 Pro</dd>
            </div>
            <div>
              <dt>Materials</dt>
              <dd>PLA · ABS</dd>
            </div>
            <div>
              <dt>Method</dt>
              <dd>FDM / fused deposition</dd>
            </div>
            <div>
              <dt>Route</dt>
              <dd>Model → slice → print → finish</dd>
            </div>
          </dl>

          <details className="workshop__process">
            <summary>
              <span>How the process works</span>
              <Plus aria-hidden="true" size={17} />
            </summary>
            <p>
              The process starts with a digital 3D model made in CAD software.
              The model is sliced into layers, and each layer&apos;s information
              is sent to the printer. The material — commonly PLA — fuses to the
              layer beneath it, gradually building the object. After printing and
              any post-processing, the finished part matches the digital design.
            </p>
          </details>

          <div className="workshop__actions">
            <a
              className="btn btn--signal"
              href="mailto:iedc@saintgits.org?subject=3D%20printing%20request"
            >
              <Mail aria-hidden="true" size={17} />
              Request a print
            </a>
            <a
              className="btn btn--ghost-light"
              href="mailto:iedc@saintgits.org?subject=3D%20printing%20order%20enquiry"
            >
              Email an order
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
          <p className="workshop__fineprint">
            Orders are reviewed by the IEDC team before printing. The order
            queue returns with the portal migration; until then, the team
            handles requests by email. Student projects and outside prototypes
            are both welcome.
          </p>
        </div>
      </div>
    </Section>
  );
}
