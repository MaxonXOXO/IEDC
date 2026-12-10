import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/section";
import { services } from "@/data/site";

export function Services() {
  return (
    <Section
      id="services"
      number="03"
      name="Capabilities"
      title={
        <>
          From a first sketch
          <br />
          to a first customer.
        </>
      }
      intro={
        <p>
          Six services run through the centre. Each one has a route into the
          team, the workshop or the portal.
        </p>
      }
      className="services"
    >
      <div className="register" role="list">
        <div className="register__head" aria-hidden="true">
          <span>No.</span>
          <span>Capability</span>
          <span>Route</span>
        </div>
        {services.map((service) => (
          <Link
            href={service.href}
            className="service-row"
            key={service.index}
            role="listitem"
          >
            <span className="service-row__index">{service.index}</span>
            <div className="service-row__body">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="service-row__meta">{service.meta}</span>
            </div>
            <span className="service-row__cta">
              {service.cta}
              <ArrowUpRight aria-hidden="true" size={16} />
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
