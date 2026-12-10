import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Portal sign in — IEDC@SAINTGITS",
  description:
    "Student and staff sign-in at IEDC@SAINTGITS is part of the portal migration. Start an idea draft or contact the team in the meantime.",
};

export default function LoginPage() {
  return (
    <main id="main">
      <section className="subpage-hero" aria-labelledby="login-title">
        <div className="shell">
          <p className="subpage-hero__slug">
            Portal status / Sign in <span>Preview build</span>
          </p>
          <h1 id="login-title">The room is open. The keys are being cut.</h1>
          <p className="subpage-hero__lede">
            Student sign-in, idea tracking and the 3D printing order queue move
            with the Firebase migration. This preview covers the public homepage
            and the idea draft route; no account data is collected here.
          </p>
          <Link href="/" className="subpage-hero__back">
            <ArrowLeft aria-hidden="true" size={15} />
            Back to the homepage
          </Link>
        </div>
      </section>

      <section className="auth-page" aria-labelledby="auth-status-title">
        <div className="shell auth__grid">
          <div className="auth__panel">
            <h2 id="auth-status-title" className="section__title">
              Use the routes that work today.
            </h2>
            <p>
              You can browse the problem shelf, start an idea draft, email it to
              the team, and request a 3D print. The public record of the centre
              stays open without an account.
            </p>
            <div className="auth__actions">
              <Link href="/idea-portal" className="btn btn--maroon">
                Start an idea
                <ArrowUpRight aria-hidden="true" size={17} />
              </Link>
              <a
                href="mailto:iedc@saintgits.org?subject=IEDC%20portal%20question"
                className="btn btn--outline"
              >
                <Mail aria-hidden="true" size={17} />
                Email the team
              </a>
            </div>
            <div className="auth__links">
              <Link href="/#problems">
                Browse the problem shelf
                <ArrowUpRight aria-hidden="true" size={15} />
              </Link>
              <Link href="/#workshop">
                Request a 3D print
                <ArrowUpRight aria-hidden="true" size={15} />
              </Link>
              <Link href="/gallery">
                See the gallery
                <ArrowUpRight aria-hidden="true" size={15} />
              </Link>
            </div>
          </div>

          <div className="auth__status">
            <h2>Portal migration</h2>
            <p>
              What is in this preview, and what returns with the Firebase and
              admin build.
            </p>
            <ul className="auth__list">
              <li>
                <span className="auth__tag">Live</span>
                <span>Public homepage, problem shelf, idea draft, email route.</span>
              </li>
              <li>
                <span className="auth__tag">Live</span>
                <span>Contact form and 3D printing enquiries by email.</span>
              </li>
              <li>
                <span className="auth__tag auth__tag--next">Next</span>
                <span>Student registration, sign-in and password reset.</span>
              </li>
              <li>
                <span className="auth__tag auth__tag--next">Next</span>
                <span>Idea submission, tracking codes and review status.</span>
              </li>
              <li>
                <span className="auth__tag auth__tag--next">Next</span>
                <span>3D printing order queue and order history.</span>
              </li>
              <li>
                <span className="auth__tag auth__tag--next">Next</span>
                <span>Admin tools for events, gallery and problems.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
