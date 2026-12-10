import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main">
      <section className="subpage-hero" aria-labelledby="not-found-title">
        <div className="shell">
          <p className="subpage-hero__slug">
            Record check <span>404</span>
          </p>
          <h1 id="not-found-title">This page is not in the record.</h1>
          <p className="subpage-hero__lede">
            The address may have moved with the portal migration. The homepage,
            the problem shelf and the idea draft are still open.
          </p>
          <Link href="/" className="subpage-hero__back">
            <ArrowLeft aria-hidden="true" size={15} />
            Back to the homepage
          </Link>
        </div>
      </section>

      <section className="auth-page">
        <div className="shell">
          <div className="auth__actions">
            <Link href="/idea-portal" className="btn btn--maroon">
              Start an idea
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
            <Link href="/#problems" className="btn btn--outline">
              Browse the problem shelf
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
