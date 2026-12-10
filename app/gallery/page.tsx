import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { GalleryGrid } from "@/components/gallery-grid";
import { gallery } from "@/data/site";

export const metadata: Metadata = {
  title: "Gallery — IEDC@SAINTGITS",
  description:
    "Photographs from IEDC@SAINTGITS sessions, reviews and workshops on the Saintgits College of Engineering campus.",
};

export default function GalleryPage() {
  return (
    <main id="main">
      <section className="subpage-hero" aria-labelledby="gallery-title">
        <div className="shell">
          <p className="subpage-hero__slug">
            The record / Gallery <span>09 frames</span>
          </p>
          <h1 id="gallery-title">The room, in frames.</h1>
          <p className="subpage-hero__lede">
            Sessions, reviews, a bootcamp and the printer mid-job. These are real
            photographs from IEDC@SAINTGITS on the Saintgits campus.
          </p>
          <Link href="/#record" className="subpage-hero__back">
            <ArrowLeft aria-hidden="true" size={15} />
            Back to the record
          </Link>
        </div>
      </section>

      <section className="gallery-page" aria-label="Photograph gallery">
        <div className="shell">
          <GalleryGrid photos={gallery} />
          <div className="gallery-note">
            <p>
              The immersive 3D gallery is part of the portal migration. This
              contact sheet is the real archive until then.
            </p>
            <a href="https://www.instagram.com/iedc.saintgits/" target="_blank" rel="noreferrer">
              More on Instagram
              <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
