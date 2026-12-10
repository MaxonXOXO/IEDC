import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import { PortalForm } from "@/components/portal-form";
import { problems } from "@/data/site";

export const metadata: Metadata = {
  title: "Big Idea Portal — IEDC@SAINTGITS",
  description:
    "Start a group idea at IEDC@SAINTGITS. Build a draft, tag a problem from the shelf, and send it to the IEDC team while the live portal is in migration.",
};

type SearchParams = Promise<{
  idea?: string | string[];
  problem?: string | string[];
}>;

export default async function IdeaPortalPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const ideaParam = Array.isArray(params.idea) ? params.idea[0] : params.idea;
  const problemParam = Array.isArray(params.problem) ? params.problem[0] : params.problem;
  const idea = ideaParam?.slice(0, 160);
  const problem = problems.find((item) => item.id === problemParam) ?? null;

  return (
    <main id="main">
      <section className="subpage-hero" aria-labelledby="portal-title">
        <div className="shell">
          <p className="subpage-hero__slug">
            File 01 / Big Idea Portal <span>Preview build</span>
          </p>
          <h1 id="portal-title">A big idea, on the record.</h1>
          <p className="subpage-hero__lede">
            The Big Idea Portal is where groups of two or three Saintgits
            students bring a problem, a prototype or a half-formed thought. This
            page is the first working piece of the new portal: build a draft,
            tag a problem from the shelf, and send it to the team.
          </p>
          <Link href="/" className="subpage-hero__back">
            <ArrowLeft aria-hidden="true" size={15} />
            Back to the homepage
          </Link>

          <div className="portal-notice">
            <span className="portal-notice__tag">Preview build</span>
            <p>
              The live Firebase submission and tracking feed are not connected
              in this build. A saved draft stays in this browser. To submit
              today, use <strong>Email this draft</strong> or write directly to{" "}
              <a href="mailto:iedc@saintgits.org">iedc@saintgits.org</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="portal" aria-label="Idea submission form and guidance">
        <div className="shell portal__grid">
          <aside className="portal__aside">
            <div className="portal__block">
              <p className="portal__label">Before you start</p>
              <ul className="portal__list">
                <li>Gather two or three Saintgits students.</li>
                <li>Bring one idea, not a wishlist.</li>
                <li>Real research or a rough prototype helps.</li>
              </ul>
            </div>

            <div className="portal__block">
              <p className="portal__label">How the review works</p>
              <p>
                <strong>Stage 1 — initial review.</strong> The IEDC team checks
                whether the idea is a viable product, project or socially
                relevant concept.
              </p>
              <p>
                <strong>Stage 2 — problem validation.</strong> Cleared teams
                speak to at least three people facing the problem, study
                existing solutions and present a proposed route.
              </p>
            </div>

            <div className="portal__block">
              <p className="portal__label">This draft</p>
              <p>
                Saving writes to this browser only. The code you receive is a
                local draft code, not a review status. Email the draft to put it
                in front of the team.
              </p>
              <a
                className="text-link"
                href="mailto:iedc@saintgits.org?subject=Big%20Idea%20Portal%20question"
              >
                <Mail aria-hidden="true" size={14} />
                Ask the team first
              </a>
            </div>

            <div className="portal__block">
              <p className="portal__label">Already submitted?</p>
              <p>
                Idea tracking is part of the portal migration. Until it returns,
                quote your earlier tracking code in an email to the team and
                they can look it up.
              </p>
              <a
                className="text-link"
                href="mailto:iedc@saintgits.org?subject=Idea%20tracking%20request"
              >
                Request a status
                <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            </div>
          </aside>

          <PortalForm idea={idea} problem={problem} />
        </div>
      </section>
    </main>
  );
}
