import Link from "next/link";
import { ArrowUpRight, Instagram, Facebook, Linkedin, MapPin, Mail, Phone } from "lucide-react";
import { Brand } from "@/components/logo";

const explore = [
  ["About", "/#about"],
  ["Problem shelf", "/#problems"],
  ["Services", "/#services"],
  ["Workshop", "/#workshop"],
  ["Team", "/#team"],
  ["Startups", "/#startups"],
  ["Record", "/#record"],
  ["Contact", "/#contact"],
];

const services = [
  ["Big Idea Portal", "/idea-portal"],
  ["3D printing", "/#workshop"],
  ["3D modelling", "/#workshop"],
  ["Events", "/#record"],
];

export function SiteFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="shell">
        <div className="footer__masthead">
          <Brand inverted />
          <p className="footer__motto">
            Innovation ignited,
            <br />
            entrepreneurship empowered.
          </p>
        </div>

        <div className="footer__grid">
          <div className="footer__col footer__col--wide">
            <p className="footer__kicker">The public record</p>
            <p className="footer__statement">
              IEDC@SAINTGITS is the Innovation and Entrepreneurship Development
              Centre at Saintgits College of Engineering — a Kerala Startup
              Mission initiative active on campus since 2011.
            </p>
            <address className="footer__address">
              <span>
                <MapPin aria-hidden="true" size={15} />
                Kottukulam Hills, Pathamuttom, Kottayam, Kerala 686532
              </span>
              <a href="mailto:iedc@saintgits.org">
                <Mail aria-hidden="true" size={15} />
                iedc@saintgits.org
              </a>
              <a href="tel:+914812430349">
                <Phone aria-hidden="true" size={15} />
                +91 481 2430349
              </a>
            </address>
          </div>

          <nav className="footer__col" aria-label="Explore">
            <p className="footer__kicker">Explore</p>
            <ul>
              {explore.map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Services">
            <p className="footer__kicker">Take part</p>
            <ul>
              {services.map(([label, href]) => (
                <li key={label}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
              <li>
                <Link href="/login">Student sign in</Link>
              </li>
              <li>
                <Link href="/login">Staff / admin login</Link>
              </li>
            </ul>
          </nav>

          <div className="footer__col">
            <p className="footer__kicker">Follow</p>
            <ul className="footer__social">
              <li>
                <a href="https://www.instagram.com/iedc.saintgits/" target="_blank" rel="noreferrer">
                  <Instagram aria-hidden="true" size={16} />
                  Instagram
                  <ArrowUpRight aria-hidden="true" size={13} />
                </a>
              </li>
              <li>
                <a href="https://m.facebook.com/saintgitsiedc/" target="_blank" rel="noreferrer">
                  <Facebook aria-hidden="true" size={16} />
                  Facebook
                  <ArrowUpRight aria-hidden="true" size={13} />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/saintgits-iedc/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin aria-hidden="true" size={16} />
                  LinkedIn
                  <ArrowUpRight aria-hidden="true" size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 IEDC@SAINTGITS · Saintgits College of Engineering</p>
          <p className="footer__colophon">
            Set in Archivo and Azeret Mono. Built in Kottayam.
          </p>
        </div>
      </div>
    </footer>
  );
}
