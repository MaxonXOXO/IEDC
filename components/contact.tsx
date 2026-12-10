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
          The centre is on the Saintgits campus in Kottayam. Write to the team,
          visit the workshop, or start in the portal.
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
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3934.985260128457!2d76.54917071399433!3d9.510009593188125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b062ed484f475a7%3A0xea66b5d0e55062ca!2sSaintgits%20College%20of%20Engineering%20(Autonomous)%2C%20Kottayam%2C%20Kerala!5e0!3m2!1sen!2sin!4v1676740179090!5m2!1sen!2sin"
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
            <p>
              For a project, a print, a collaboration or a question about the
              portal.
            </p>
          </div>
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
