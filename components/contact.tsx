import { MapPin, Mail, Phone, ArrowUpRight } from "lucide-react";
import { Section } from "@/components/section";
import { ContactForm } from "@/components/contact-form";

export function Contact() {
  return (
    <Section
      id="contact"
      number="08"
      name="Invitation"
      title={
        <>
          Bring the next idea
          <br />
          to the room.
        </>
      }
      intro={
        <p>
          Visit the campus centre, email the team, or start in the portal.
        </p>
      }
      className="contact"
    >
      <div className="contact__layout">
        <div className="contact__info">
          <address className="contact__address">
            <div>
              <span className="contact__label">Visit</span>
              <a
                href="https://maps.app.goo.gl/2da8oW512hKBK9FQ6"
                target="_blank"
                rel="noreferrer"
              >
                <MapPin aria-hidden="true" size={17} />
                Saintgits College of Engineering
                <br />
                Kottukulam Hills, Pathamuttom
                <br />
                Kottayam, Kerala 686532
                <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            </div>
            <div>
              <span className="contact__label">Write</span>
              <a href="mailto:iedc@saintgits.org">
                <Mail aria-hidden="true" size={17} />
                iedc@saintgits.org
              </a>
            </div>
            <div>
              <span className="contact__label">Call</span>
              <a href="tel:+914812430349">
                <Phone aria-hidden="true" size={17} />
                +91 481 2430349
              </a>
            </div>
          </address>

          <div className="contact__map">
            <iframe
              title="Map showing Saintgits College of Engineering, Kottayam"
              src="https://www.openstreetmap.org/export/embed.html?bbox=76.5392%2C9.5000%2C76.5592%2C9.5200&layer=mapnik&marker=9.5100%2C76.5492"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="contact__map-foot">
              <span>9.5100° N · 76.5492° E</span>
              <a
                href="https://maps.app.goo.gl/2da8oW512hKBK9FQ6"
                target="_blank"
                rel="noreferrer"
              >
                Open in Maps
                <ArrowUpRight aria-hidden="true" size={13} />
              </a>
            </div>
          </div>
        </div>

        <div className="contact__form-wrap">
          <div className="contact__form-head">
            <p className="contact__tag">Form 02 / Contact</p>
            <p>Questions, prints, or collaborations.</p>
          </div>
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
