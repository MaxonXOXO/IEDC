# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Migration target confirmed by the team: Next.js App Router + React + TypeScript + Tailwind CSS + Firebase (Auth, Firestore, Storage or Cloudinary). A Go backend is deferred until a concrete requirement outgrows Firebase. This is a complete recreation; legacy routes and files do not need to be preserved.

## Users

Primary: Saintgits students and student innovators who want to discover IEDC, follow events, submit project or startup ideas, and use 3D printing services.

Operational: the IEDC team and administrators who manage the gallery, events, problem shelf, idea reviews, and 3D printing orders.

Other audiences were not confirmed as primary. Do not invent additional personas or audiences.

## Product Purpose

The site is the official public presence and working portal for IEDC@SAINTGITS. It should explain the innovation ecosystem, show the team, services, startups, gallery and events, and route students into the Big Idea Portal and 3D printing services.

Success means students can find what IEDC offers, participate in events, submit and track ideas, and place 3D printing orders; the IEDC team can operate the same portal without missing functionality.

The team has asked for a 1:1 faithful modernisation of the entire portal: keep the working features and real content, but modernise the whole stack from backend services to frontend with a modern design approach. Features will be added on top later.

## Positioning

A complete modern recreation of the existing IEDC@SAINTGITS portal, not a light repaint and not a feature expansion. The same working features and real content are rebuilt with modern frontend and backend practice, so the portal becomes coherent, usable, accessible and maintainable. New features come after parity.

## Operating Context

- Public visitors browse the home page, team, services, startups, gallery, events and contact information.
- Students sign in, submit group ideas, track an idea by tracking code, and view their own submissions.
- Students place 3D printing orders and view their own order history.
- Administrators sign in to manage the gallery, events, problem statements, idea reviews and 3D printing orders.
- The site includes an active-events 3D calendar and a separate immersive 3D gallery.
- The current site is a static multi-page site with Firebase; the migration target is a modern React application with Firebase.
- The production domain currently recorded in the repository is `iedcsaintgits.in`.

## Capabilities and Constraints

Confirmed capabilities to preserve:

- Public marketing pages: home, about, team, services, gallery entry point, active events, startups, contact.
- Big Idea Portal: problem shelf, group idea submission with two or three members, tracking-code lookup, logged-in user's submissions.
- Idea review and status messaging for administrators.
- Event management: create, edit, activate/deactivate, delete, image upload.
- Gallery management: upload, edit, delete, public gallery rendering.
- Problem-shelf management.
- 3D printing page, order form, user order history, open/closed order queues, price update and status update.
- Authentication: email/password login, registration and password reset.
- 3D calendar and 3D gallery experiences.

Confirmed constraints:

- Recreate every working feature for parity before adding anything new.
- Preserve real content, images and data; do not fabricate startup, team, testimonial, metric or partner content.
- The visual result should be a modern design approach, not a copy of the old look.
- Legacy routes and files do not need to survive as implementation structure.
- Keep Firebase as the first-release data layer; defer a Go backend.
- Treat student and order data as private. Fix public exposure of idea PII and permissive write access.
- The current repository references two Firebase projects; the canonical project for 3D printing orders is unresolved and must be confirmed before migration.

Open decisions:

- Which Firebase project is the source of truth for orders.
- Which admin workflow is canonical: the newer combined admin or the older separate event/order pages.
- Who signs off final team, startup, faculty and developer content.
- Whether a CMS is needed later for non-technical content editing.

## Brand Commitments

- Name: **IEDC@SAINTGITS** / **IEDC SAINTGITS**.
- Existing logo, favicon, team photography and the institutional maroon/red identity are real brand assets.
- The visual world is intentionally open for a modern redesign; init does not lock it.
- Voice should remain institutional, student-facing and credible. Do not invent claims, statistics, testimonials or partnerships.

## Evidence on Hand

- Existing implementation: `iedc-technical-team/` with 16 HTML pages, application JavaScript, CSS, vendor libraries and real content.
- Real team and faculty photography: `iedc-technical-team/assets/img/execom/2526/`, `iedc-technical-team/assets/img/Icons/resize/`, and `iedc-technical-team/images/`.
- Real gallery and portfolio images: `iedc-technical-team/assets/img/gallery/` and `iedc-technical-team/assets/img/portfolio/`.
- 3D printing model images: `iedc-technical-team/assets/img/3d-print/`.
- Problem statements: `iedc-technical-team/assets/data/problems.json`.
- Live data sources include Firestore collections for events, gallery, problems, ideas and orders.
- Existing integrations include Firebase, Cloudinary, ImgBB (to be removed), Formspree, Google Maps and several CDNs.
- No user research, testimonials, analytics reports or validated performance claims were supplied. Do not invent them.

## Product Principles

1. **Parity before novelty.** A working feature is not done until its old behaviour, data and edge cases are accounted for.
2. **Student-first clarity.** The main journey — discover IEDC, find an event, submit an idea, place an order — should be obvious without explanation.
3. **Modern means clearer, not louder.** Use modern structure, interaction and visual craft to improve comprehension and trust.
4. **Real evidence only.** Preserve genuine names, photos, links, events and submissions; never fill gaps with plausible fiction.
5. **One coherent system.** Header, footer, forms, feedback, admin and public surfaces should feel like one product.
6. **Operable by the team.** Administrators must be able to run events, gallery, ideas and orders confidently after launch.
7. **Privacy by default.** Student submissions and order details are not public content.

## Accessibility & Inclusion

No explicit accessibility standard was confirmed during init. Baseline assumption for implementation: mobile-first responsive layout, keyboard-operable controls, WCAG AA contrast, reduced-motion support, and fallbacks for devices that cannot run WebGL. Treat this as an assumption until the team confirms a formal standard.
