# IEDC@SAINTGITS Website — Codebase Audit & Migration Plan

**Prepared for:** IEDC@SAINTGITS technical team  
**Source reviewed:** `iedc-technical-team/`  
**Current production domain:** `iedcsaintgits.in` (CNAME present in repo)  
**Document purpose:** analysis of the current static site, a recommended target stack, content/data migration steps, UI consistency fixes, and a phased delivery plan.

---

## 0. Executive Summary

The current website is a **static multi-page site** built with hand-written HTML, CSS and JavaScript, deployed like a GitHub Pages site, with **Firebase** (Auth + Firestore) used directly from the browser. It contains a public marketing site, a 3D gallery, a 3D-printing order flow, an idea-submission portal, and an admin area.

**Recommended target:**

| Area | Recommendation |
|---|---|
| Frontend | **Next.js (current stable, App Router) + React + TypeScript** |
| Styling | **Tailwind CSS + a small design-token/component layer** (shadcn/ui or equivalent) |
| Data/Auth | **Keep Firebase** for v1: Firebase Auth + Firestore + Storage or Cloudinary |
| Forms | React Hook Form + Zod, validated on client and in Firestore rules/server routes |
| 3D / animation | Keep existing Three.js/OGL code initially as lazy client-only components; later port to React Three Fiber if needed |
| Hosting | **Vercel** (recommended) or Firebase Hosting; do not stay on GitHub Pages if SSR/route handlers are needed |
| Go backend | **Do not introduce Go in phase 1.** Firebase plus Next route handlers is enough. Add Go later only if orders, pricing, notifications, or reporting outgrow Firebase. |

**Why Next.js rather than Vite for this site:** the public site is content-heavy and needs good SEO, fast first paint, social previews and maintainable metadata. Next.js gives static/server rendering for those pages while still allowing client-side Firebase features for the portal, dashboard and admin area. Vite + React would be faster to build but is a single-page app and would weaken SEO for the main marketing pages.

**Migration approach:** do not do a risky big-bang rewrite. Build the new site in parallel, point it at the same data, freeze content during cutover, export/validate/import Firestore data, and redirect every legacy URL. Keep the old deployment available for rollback.

**Indicative effort:** roughly **45–70 person-days** of implementation plus QA, or **5–7 calendar weeks with 2 developers** / **9–12 weeks with 1 developer**, assuming content owners are available for sign-off. Add 20–30% contingency.

---

## 1. Current Codebase Snapshot

### 1.1 Stack inventory

| Layer | Current implementation |
|---|---|
| Pages | 16 static HTML files |
| App JavaScript | 29 files in `assets/js/` |
| Vendor JS/CSS | Bootstrap, Bootstrap Icons, Boxicons, Remixicon, AOS, GLightbox, Isotope, Swiper, Waypoints, php-email-form, jQuery |
| CSS | 8 application CSS files, about 5,500 lines total; `style.css` alone is 3,787 lines / ~73 KB |
| Auth | Firebase Authentication, email/password |
| Database | Cloud Firestore accessed directly from browser |
| Uploads | Cloudinary unsigned preset, ImgBB fallback, and a base64 data-URL fallback |
| 3D | Three.js via `esm.sh` (`infinite_gallery.js`) and OGL (`circular_gallery.js`) |
| Animations | AOS, CSS keyframes, GSAP on the idea portal |
| UI helpers | SweetAlert2, Bootstrap modals/collapse/accordions |
| Contact form | Formspree endpoint embedded in `index.html` |
| Maps | Google Maps iframe |
| Fonts | Poppins, Cormorant Garamond, Fraunces, DM Sans, Caveat, Inter, Figtree |
| Deployment | Static hosting pattern with `CNAME`; no `package.json`, build step, tests or lint config |
| Repository size | ~47 MB excluding `.git` (large images and vendor bundles) |

### 1.2 Page / route inventory

| Current path | Purpose | Data / integrations | Migration note |
|---|---|---|---|
| `/index.html` | Home: hero, idea CTA, about slider, team, services, gallery CTA, 3D events calendar, startups, contact, footer | Firestore `Events`, `Gallery`; Formspree; Google Maps | Split into reusable sections; restore the currently empty hero |
| `/pages/idea-portal.html` | Big Idea submission portal: problem shelf, group idea form, tracking code lookup, my ideas | Firestore `problems`, `ideas`; `assets/data/problems.json`; Firebase Auth; GSAP; SweetAlert | High-value feature; rebuild as a typed form flow with privacy-safe tracking |
| `/pages/gallery.html` | Full-screen 3D WebGL gallery | Firestore `Gallery`; Three.js | Keep as lazy client component with static fallback |
| `/pages/3d-printing.html` | Service/marketing page + order CTA | Static content; links to order page | Preserve content and model cards; route to new order flow |
| `/pages/devteam.html` | Interactive developer profiles | Static profiles; jQuery; AOS | Convert to a simple React page/modal, remove jQuery |
| `/pages/login.html` | Login/register popup | Firebase Auth | Rebuild cleanly; preserve `?redirect=idea-portal` behaviour |
| `/pages/forgotpass.html` | Password reset | Firebase Auth | Rebuild with proper validation/error messages |
| `/pages/user/user-dashboard.html` | User’s 3D-printing order list | Firestore `Orders` | Move under `/dashboard` with typed orders |
| `/pages/user/user-orderplace.html` | 3D-printing order form | Firestore `Orders` | Move under `/dashboard/orders/new`; fix validation and pricing flow |
| `/pages/admin/admin.html` | Newer combined admin: gallery + events manager | Firestore `Gallery`, `Events`; Firebase Auth | Make canonical admin shell |
| `/pages/admin/admin_add.html` | Legacy add-event page | Firestore `Events` | Merge into `/admin/events/new`; redirect old URL |
| `/pages/admin/admin_edit.html` | Legacy edit-event page | Firestore `Events` | Merge into `/admin/events`; redirect old URL |
| `/pages/admin/admin_manageev.html` | Legacy activate/deactivate/remove events | Firestore `Events` | Merge; contains a name-vs-ID bug |
| `/pages/admin/manorder-open.html` | Open 3D-printing orders | Firestore `Orders` via **legacy Firebase project config** | Consolidate with new admin orders |
| `/pages/admin/manorder-closed.html` | Closed 3D-printing orders | Firestore `Orders` via **legacy Firebase project config** | Consolidate with new admin orders |
| `/pages/admin/view-ideas.html` | Problem-shelf management + idea review/approval | Firestore `problems`, `ideas`; also loads legacy order script | Rebuild as `/admin/ideas` + `/admin/problems` |

### 1.3 Firebase / data inventory

There are **two Firebase projects referenced in the codebase**:

| Project | Used by | Notes |
|---|---|---|
| `iedc-portal-19ae6` | `assets/js/firebase.js`; nearly all v9 modular code; user order pages; admin portal; ideas; events; gallery; problems | Main project today |
| `iedcsaintgits` | `admin_open.js`, `admin_orderclose.js` (Firebase v8 compat) | Legacy project still used by legacy order-admin pages |

Collections found:

| Collection | Main fields | Issues |
|---|---|---|
| `Events` | `name`, `startdate`, `enddate`, `time`, `timet`, `local`, `link`, `lastedate`, `reqirments`, `desc`, `imageUrl`, `flag` | Uppercase name; typo `reqirments`; mixed date formats; `flag` mixes `"active"` / `"false"`; doc ID is derived from event name, so renames/duplicate names are risky |
| `Gallery` | `title`, `caption`, `imageUrl`, `thumb`, `deleteUrl`, `createdAt` | `deleteUrl` is stored in client data; uploads are unsigned |
| `problems` | `title`, `category`, `description`, `createdAt` | `createdAt` is ISO string in some writes, may be inconsistent with Firestore Timestamp |
| `ideas` | `groupName`, `groupId`, `members[]`, `submittedByUid`, `submittedByEmail`, `ideatitle`, `description`, `insights`, `problemTitle`, `problemCategory`, `timestamp`, `trackingCode`, `status`, `adminMessage`, plus legacy `firstname`, `lname`, `email`, `phno`, `year`, `branch` | Publicly readable today; contains personal data; status strings are free-form; timestamps are strings |
| `Orders` | `firstname`, `lname`, `address`, `phno`, `purposeofproduct`, `productname`, `deliverydate`, `strength`, `addinfo`, `affiliation`, `email`, `discription`, `orderstatus`, `price`, `dateandtime` | Split across projects in practice; `price` is sometimes string; order status is free-form; no `uid`; lookup is by email |
| Firebase Auth users | Email/password | No role/claims model; admin is a hard-coded email |

**Critical data issue:** user order pages write to the **main project** (they import `firebaseConfig` from `firebase.js`), while legacy admin order pages read from the **`iedcsaintgits` project** (their own inline config). The order queue is therefore effectively split-brain depending on which page is used. This must be resolved before migration.

### 1.4 External services / secrets found in source

| Service | Where | Risk |
|---|---|---|
| Firebase web config | `assets/js/firebase.js` and inline legacy configs | Public web keys are normal, but rules and App Check must protect data |
| Cloudinary cloud name + unsigned preset | `config.js`, `admin_portal.js`, `admin_add.js`, `admin_edit.js` | Anyone can upload to the unsigned preset; should rotate/restrict |
| ImgBB API key | `config.js`, admin scripts | Committed key; remove and rotate |
| Formspree endpoint | `index.html` | Public by design; keep or move behind a route handler |
| Google Maps iframe | `index.html` | Fine; check consent/privacy if required |
| SweetAlert2, GSAP, Three.js, OGL, fonts | CDNs | Supply-chain/version drift; pin and bundle dependencies |
| jQuery 2.1.1 / 3.4.1 | Legacy admin/dev pages | Deprecated and unnecessary after rewrite |

> **Immediate security action:** treat the committed ImgBB key and Cloudinary unsigned preset as compromised/abusable. Rotate them independently of the migration.

---

## 2. What Is Broken, Inconsistent, or Risky

### 2.1 P0 — Security and data integrity

1. **Order data split across Firebase projects.**
   - User pages use `iedc-portal-19ae6`.
   - Legacy admin order pages use `iedcsaintgits`.
   - Fix: pick one project, migrate existing order docs, and use a single typed `orders` collection.
2. **Firestore rules are effectively open to any authenticated user.**
   - `firestore.rules` allows `create`, `update`, `delete` for any `request.auth != null` on `ideas`, `problems` and the catch-all. Anyone can self-register and then modify events, gallery, ideas, problems or orders.
   - Fix: role-based custom claims (`admin`, `reviewer`, `student`) and strict per-collection rules.
3. **Idea submissions are publicly readable.**
   - Member names, emails, phone numbers, and admin messages are exposed if a user can query the `ideas` collection.
   - Fix: read own ideas by `submittedByUid`, admin reads all, and a limited server-side tracking-code lookup that returns only safe fields.
4. **Unsanitised Firestore strings are injected via `innerHTML`.**
   - Event, gallery, idea, and order values are interpolated into HTML templates in multiple scripts. This is a stored-XSS path.
   - Fix: React rendering/escaping, plus sanitisation if rich text is ever allowed.
5. **Client-side admin checks only.**
   - `ADMIN_EMAIL` is hard-coded in `admin_portal.js`; `restrict.js` is an obfuscated client check. Neither protects the database.
   - Fix: Firebase custom claims, protected route handlers where possible, and rules that enforce the claim.
6. **Secrets in source:** ImgBB key and Cloudinary unsigned preset are committed.

### 2.2 P1 — Functional bugs and technical debt

1. **`admin_manage_event.js` compares event name to document ID**, so activate/deactivate/remove logic is unreliable.
2. **Legacy event admin pages are duplicated and inconsistent** with `admin.html`; some use Bootstrap 4 CDN while the site uses Bootstrap 5 locally, causing style conflicts.
3. **`view-ideas.html` loads both `admin_open.js` (legacy orders project) and `admin_ideas_view.js`**, creating a dual-app/dual-project initialization risk.
4. **`index.html` loads `admin_portal.js`** on the public home page, pulling admin logic and extra Firebase/gallery work into the public page.
5. **Mixed Firebase SDK versions and styles:** v8.3.3 compat scripts on some pages, v9.17 modular imports on others, duplicate `initializeApp` paths and duplicated auth listeners.
6. **Obfuscated scripts** (`login_main.js`, `restrict.js`) are effectively unmaintainable and hide a simple client-side admin gate.
7. **Date handling is heuristic and inconsistent:** `YYYY-MM-DD`, human text, and `to HH:MM` prefixes coexist; `formatDisplayDate` and `toISODate` duplicate parsing logic.
8. **Field typos become permanent schema:** `reqirments`, `discription`, `timet`, `local`, `pastedate`-style naming.
9. **Order validation is weak:** a chained `&&` comparison rather than field-by-field validation; phone check is string-based; no schema, no server enforcement.
10. **Pricing logic is fragile:** admin price update reads a global `#price` element, which can belong to the first order rather than the selected one.
11. **Public site copies the header/footer into every HTML file**; links, auth state and mobile nav drift between pages.
12. **Legacy/unused scripts and assets** exist (`user-view.js`, `admin.js`, unused images, duplicate mobile-view files).

### 2.3 P2 — UI/UX inconsistencies

- **The home hero is empty:** `<section id="hero" ...></section>` has no content, leaving a blank top area.
- **Navigation is inconsistent:** some pages have the full nav (11 items), others have 5–6 links, the gallery has its own custom nav, and the idea portal has no site nav/footer.
- **Multiple design languages:** light maroon/cream public pages, dark navy/red admin portal, dark purple 3D gallery, dark idea portal. These are not tied to a shared token system.
- **Too many fonts and icon families:** Poppins, Cormorant, Fraunces, DM Sans, Caveat, Inter, Figtree; Bootstrap Icons, Boxicons, Remixicon, Ionicons.
- **Mixed Bootstrap versions:** local Bootstrap 5 plus Bootstrap 4 CDN on legacy admin pages.
- **Duplicate/placeholder content:** AT BOTS and TESSAT SPACE appear twice in the startup list; legacy admin scripts contain dummy “Arduino Workshop” event data.
- **Nested interactive elements:** service cards are clickable `<div>`s containing `<button>`s and links; footer links such as “Web Design” have no destination.
- **Inconsistent page titles:** “Admin page”, “User page”, “Developers”, “IEDC LOGIN” instead of descriptive page titles.
- **Missing metadata:** login/forgot-password pages have no meta description; no Open Graph/Twitter cards or canonical URLs were found.
- **Accessibility gaps:** empty `alt` text, missing focus-visible styles, clickable non-semantic elements, low-contrast text in dark sections, no keyboard fallback for the 3D gallery.
- **Heavy inline styling** in `admin.html` and legacy pages, with many one-off colors and `!important` rules.
- **`style.css` has 114 `!important` occurrences** and dozens of media queries; later overrides are hard to reason about.

### 2.4 P3 — Performance and SEO

- Repo is ~47 MB; `gallery-hero.png` is ~2.3 MB, `hero.png` ~1.8 MB, and two duplicate mobile-view images are ~1.9 MB each.
- 8.4 MB of Bootstrap vendor files and 8.1 MB of Remixicon are shipped from the repo.
- Many render-blocking CDN/stylesheet/script requests; AOS is loaded twice on `devteam.html`.
- No build step, bundling, tree-shaking, image optimisation or code splitting.
- Third-party scripts load on pages that do not need them.
- No sitemap, robots file, structured data, or 404 page found in the repo.
- Static hosting is fine for the current site, but does not support server rendering, redirects, image optimisation or protected APIs.

---

## 3. Recommended Target Architecture

### 3.1 Architecture diagram

```text
┌─────────────────────────────────────────────────────────────┐
│                     Next.js App Router                      │
│                                                             │
│  Public (SSG/ISR)              App (client/server)          │
│  /  /gallery  /events          /login  /dashboard           │
│  /team  /services  /contact    /idea-portal  /admin          │
│                                                             │
│  Server Components + Server Actions / Route Handlers        │
└───────────────┬───────────────────────────┬─────────────────┘
                │                           │
                │ Firebase Web SDK          │ Firebase Admin SDK
                │ (browser, modular)        │ (server-only routes)
                ▼                           ▼
       ┌──────────────────────────────────────────────┐
       │              Firebase project                │
       │  Auth  •  Firestore  •  Storage/Cloudinary   │
       │  Custom claims: admin / reviewer / student   │
       │  App Check + strict security rules           │
       └──────────────────────────────────────────────┘
```

### 3.2 Technology choices

| Concern | Choice | Reason |
|---|---|---|
| Framework | Next.js App Router + React + TypeScript strict | SEO for public pages, server rendering, routing, API routes, good ecosystem |
| Styling | Tailwind CSS + CSS variables/design tokens | Fast consistent UI, no Bootstrap/jQuery conflict, easy responsive work |
| Components | shadcn/ui + Radix primitives, or a small in-house component set | Accessible dialogs, menus, accordions, forms without a heavy CSS framework |
| Icons | One icon library (recommended: Lucide; keep brand icons as SVGs) | Removes four icon-font payloads and inconsistent sizing |
| Forms | React Hook Form + Zod | Typed validation, good error handling, reusable schemas |
| Data access | Repository layer around Firebase SDK | Keeps UI independent of Firestore details and makes migration to another backend easier later |
| Dates | `date-fns` + `date-fns-tz` (Asia/Kolkata) | Removes custom date parsing and inconsistent formats |
| Server mutations | Next Route Handlers/Actions with Firebase Admin SDK | Admin actions, tracking lookup, validation, secrets, rate limiting |
| Realtime | `onSnapshot` only where needed (admin queue); otherwise fetch + revalidate | Avoids opening listeners on every public page |
| 3D | Keep Three.js/OGL modules as lazy client components initially | Preserves current visual work; port to R3F only if maintainability justifies it |
| Animation | CSS transitions + Motion (Framer Motion) for React | Remove AOS and duplicated animation code; respect `prefers-reduced-motion` |
| Testing | Playwright, Vitest, Testing Library, axe, Firebase rules unit tests | Content, auth, forms, rules and accessibility coverage |
| Deployment | Vercel (recommended) or Firebase App Hosting/Hosting | Preview deployments, HTTPS, redirects, server routes, analytics |

### 3.3 Keep Firebase or introduce Go?

**Recommendation: keep Firebase for the migration.**

The current product is a good fit for Firebase: email/password auth, small content collections, image uploads, an idea submission form, and a small order queue. A Go backend would duplicate auth, hosting, validation and deployment work before there is a clear scaling need.

Introduce Go only if one or more of these becomes true:

- Orders need complex pricing, invoicing, payment gateways, or inventory.
- You need scheduled emails, PDF generation, or background jobs.
- You want to move off Firestore to Postgres/MySQL for reporting or joins.
- You need an internal API shared by other systems.
- Firebase costs or security constraints become a problem.

If that happens, a Go service can run alongside Firebase Auth or replace it, but it should be a deliberate Phase 4+ decision, not part of the initial UI migration.

### 3.4 Vite alternative

| Option | Pros | Cons | When to choose |
|---|---|---|---|
| **Next.js + Firebase** (recommended) | SEO, SSG/SSR, routing, server routes, good migration path | Slightly more structure and hosting requirements | Public content site + authenticated app |
| **Vite + React + Firebase** | Fast to build, simple SPA, cheap static hosting | Weaker SEO, no server-rendered metadata, needs client-side routing | If search/social previews are not important |
| **Next.js + Go + Postgres** | Maximum control | Highest effort/ops; migration of auth and data; unnecessary for current size | Only for a funded platform with backend-specific requirements |
| **Keep static HTML, fix in place** | Lowest short-term effort | Debt, duplicated markup, security issues remain | Only as a temporary hotfix branch |

---

## 4. Proposed Route Map and Redirects

| Legacy URL | New route | Notes |
|---|---|---|
| `/index.html` | `/` | Preserve `/#active-events`, `/#contact` anchors |
| `/pages/idea-portal.html` | `/idea-portal` | Public form + auth-gated submission |
| `/pages/gallery.html` | `/gallery` | Lazy 3D client component |
| `/pages/3d-printing.html` | `/3d-printing` | Static content + order CTA |
| `/pages/devteam.html` | `/developers` | Five profiles |
| `/pages/login.html` | `/login` | Preserve `?redirect=idea-portal` |
| `/pages/forgotpass.html` | `/forgot-password` | Firebase reset |
| `/pages/user/user-dashboard.html` | `/dashboard` | Protected |
| `/pages/user/user-orderplace.html` | `/dashboard/orders/new` | Protected |
| `/pages/admin/admin.html` | `/admin` | Admin shell |
| `/pages/admin/admin_add.html` | `/admin/events/new` | Redirect |
| `/pages/admin/admin_edit.html` | `/admin/events` | Redirect |
| `/pages/admin/admin_manageev.html` | `/admin/events` | Redirect |
| `/pages/admin/manorder-open.html` | `/admin/orders?status=open` | Redirect |
| `/pages/admin/manorder-closed.html` | `/admin/orders?status=closed` | Redirect |
| `/pages/admin/view-ideas.html` | `/admin/ideas` | Redirect; problems at `/admin/problems` |

Add permanent 301 redirects in `next.config.ts` (or hosting config). Keep old URLs alive indefinitely for bookmarks, QR codes and external links.

Suggested new information architecture:

```text
/                       Home
/idea-portal            Big Idea portal
/idea-portal/status     Tracking-code status lookup
/gallery                3D gallery
/3d-printing            3D printing services
/3d-printing/order      Order form (protected)
/developers             Development team
/login                  Sign in / register
/forgot-password        Password reset
/dashboard              User dashboard
/dashboard/orders       My 3D-printing orders
/admin                  Admin overview
/admin/events           Event manager
/admin/gallery          Gallery manager
/admin/ideas            Idea review
/admin/problems         Problem shelf
/admin/orders           Order queue
```

---

## 5. Design System and UI Consistency Plan

### 5.1 Design tokens

Create one token layer (CSS variables, consumed by Tailwind) covering:

- **Brand colours:** maroon/primary `#A81B29`, strong `#590900`, accent `#FE4C4C`, cream surface `#FAF5F3`, ink text `#553232`.
- **Dark portal/admin surface:** a single intentional dark palette (e.g. deep navy/charcoal + red accent), not a separate ad-hoc theme.
- **Semantic colours:** success, warning, error, info, border, muted, focus ring.
- **Typography:** exactly **two font families** (proposal: Fraunces for display/hero, Poppins or DM Sans for body/UI). Remove Cormorant, Caveat, Inter and Figtree or justify each one explicitly.
- **Spacing:** 4/8 px scale, section padding tokens, container max-width.
- **Radii:** 6/12/16/pill.
- **Shadows:** one soft, one elevated, one focus ring.
- **Responsive breakpoints:** mobile, tablet, desktop; test at 360, 390, 768, 1024 and 1440 px.

### 5.2 Component inventory to build

**Layout:** Header, MobileNav, AuthMenu, Footer, PageShell, AdminShell, Container, SectionHeading.

**UI primitives:** Button, IconButton, Link, Card, Badge, Input, Textarea, Select, Checkbox/Radio, FieldError, Accordion, Tabs, Dialog, Toast, Tooltip, Skeleton, EmptyState, ErrorState, Pagination.

**Public sections:** Hero, IdeaPortalBanner, AboutCarousel, FacultyCards, ExecomGrid, ServicesGrid, GalleryHero, EventsCalendar, EventCard, StartupAccordion, ContactPanel, Footer.

**Feature components:** LoginForm, RegisterForm, ForgotPasswordForm, IdeaForm, MemberFields, ProblemShelf, ProblemCard, TrackingLookup, MyIdeasList, OrderForm, OrderCard, PriceEditor, EventEditor, GalleryUploader, ImagePreview, IdeaReviewCard, AdminStatCard.

### 5.3 UI consistency rules

1. **One header and one footer** used everywhere; no copied markup.
2. **One button system**; remove `.getstarted`, `.cta-btn`, `.buy-btn`, `.learn-more` and Bootstrap button styles in favour of variants.
3. **No nested interactive elements.** A card should be one link or contain distinct buttons, never both.
4. **One icon family**; remove leftover icon fonts after migration.
5. **Every page gets a unique title, description, canonical and Open Graph image.**
6. **Use semantic headings** and one `h1` per page.
7. **All forms have visible labels, inline errors, and a clear success state.**
8. **All images have meaningful alt text; decorative images use empty alt + `aria-hidden`.**
9. **All dark sections meet WCAG AA contrast.**
10. **Respect `prefers-reduced-motion`** for AOS replacements, 3D and carousels.
11. **Admin uses the same tokens as the public site**, just a denser layout and dark surface if desired.
12. **Remove placeholder content** (dummy “Arduino Workshop” data, duplicate startups) after content sign-off.

### 5.4 Page-specific UI fixes

- **Home:** add a real hero with headline, subheadline, primary CTA and an optimised image; remove the empty `#hero`.
- **Team:** move faculty/execom data to typed content files; remove inline cards; make cards keyboard-accessible.
- **Services:** 6 cards with a single link target; no nested buttons.
- **Gallery:** add a static fallback grid for no-WebGL/reduced-motion users and a visible “back to site” action.
- **Events:** initial events rendered server-side; calendar client-side; show empty/loading/error states.
- **Startups:** de-duplicate entries, use one accordion component, preserve founder/contact/website content.
- **Contact:** keep Formspree or move to a route handler; add validation and spam protection.
- **Idea portal:** convert to a step-based form (group → members → idea → review), preserve tracking-code download, show clear login prompt.
- **Admin:** consolidate legacy pages into one sidebar shell; replace inline red styling with reusable admin cards/forms.
- **Login:** clean login/register tabs, good error states, redirect preservation, no obfuscation.
- **404:** add a branded not-found page.

---

## 6. Data Migration Plan

### 6.1 Pre-migration export

1. Export both Firestore projects and Auth users:
   - `gcloud firestore export` or Admin SDK JSON export for `Events`, `Gallery`, `ideas`, `problems`, `Orders`.
   - `firebase auth:export users.json --format=json` for both projects.
2. Export all Cloudinary/ImgBB asset URLs and download any data-URL images stored inside Firestore documents.
3. Store exports in a protected backup location and record document counts/checksums.
4. Freeze writes during final cutover.

### 6.2 Schema normalisation

| Source | Target | Transform |
|---|---|---|
| `Events` | `events` | `reqirments` → `requirements`; `local` → `location`; `desc` → `description`; `flag` → `status: "active" \| "inactive"`; parse dates/times into Firestore Timestamps/timezone-aware values; generate stable slug IDs |
| `Gallery` | `gallery` | Keep `title`, `caption`, `imageUrl`, `thumb`; convert `createdAt` to Timestamp; drop client `deleteUrl` |
| `problems` | `problems` | Convert `createdAt` to Timestamp; preserve category/title/description; keep `source` if importing from `problems.json` |
| `ideas` | `ideas` | Convert `timestamp` to `createdAt`; normalise `status` to enum; keep `trackingCode`; preserve members but restrict reads; add `schemaVersion` |
| `Orders` (main) | `orders` | Standardise field names (`discription` → `description`, `dateandtime` → `createdAt`); make `price` numeric/null; normalise `orderstatus` to enum; add `userId` where possible |
| `Orders` (legacy project) | `orders` | Merge by document ID/email; flag duplicates for manual review |
| Auth users | target project Auth | Use Firebase Auth export/import with password hashes where supported; otherwise require password reset. De-duplicate by email; create admin custom claims |

Suggested canonical models:

```ts
type EventStatus = "active" | "inactive";

interface EventRecord {
  id: string;
  name: string;
  description: string;
  startAt: Timestamp;
  endAt: Timestamp | null;
  registrationDeadline: Timestamp | null;
  location: string;
  registrationUrl: string;
  requirements: string;
  imageUrl: string;
  status: EventStatus;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

interface IdeaRecord {
  id: string;
  groupName: string;
  groupId: string;
  members: {
    name: string;
    branch: string;
    year: string;
    semester: string;
    email: string;
    phone: string;
  }[];
  submittedByUid: string;
  submittedByEmail: string;
  title: string;
  description: string;
  insights: string;
  problemTitle: string | null;
  problemCategory: string | null;
  trackingCode: string;
  status: "pending" | "approved" | "disapproved";
  adminMessage: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### 6.3 Firestore rules target

Principles:

- Public **read** for `events`, `gallery`, `problems`.
- Public **create** for `ideas` only with validated fields, authenticated user and rate limiting/App Check.
- `ideas` read only for the owner (`submittedByUid`) or admin/reviewer.
- `orders` read/write only for the owning user; admin can read/update.
- All admin writes require `request.auth.token.role == "admin"` (or `reviewer` for idea review).
- Add field validation and immutable fields (`submittedByUid`, `createdAt`, `trackingCode` only server-set).
- Add App Check and use the Admin SDK for tracking-code lookup so anonymous users never query the `ideas` collection directly.
- Add rules unit tests before deployment.

Example direction (not final):

```js
match /events/{id} {
  allow read: if true;
  allow write: if request.auth.token.role == "admin";
}

match /ideas/{id} {
  allow create: if request.auth != null
    && request.resource.data.submittedByUid == request.auth.uid;
  allow read, update: if request.auth != null
    && (resource.data.submittedByUid == request.auth.uid
        || request.auth.token.role in ["admin", "reviewer"]);
}

match /orders/{id} {
  allow create: if request.auth != null
    && request.resource.data.userId == request.auth.uid;
  allow read, update: if request.auth != null
    && (resource.data.userId == request.auth.uid
        || request.auth.token.role == "admin");
}
```

> Because current ideas contain PII, fix the rules **before** launching the new site, even if the UI migration is delayed.

### 6.4 Uploads

- Prefer **Firebase Storage** with App Check + rules, or **Cloudinary signed uploads** through a route handler.
- Remove the ImgBB fallback and the base64-in-Firestore fallback for production.
- Store only the asset URL + metadata in Firestore, never the binary.
- Validate file type/size server-side and client-side.
- Add image transformation/resizing; serve AVIF/WebP with responsive `srcset`.
- Move the existing static gallery/portfolio images into the new public asset pipeline and compress them.

---

## 7. Content Preservation Plan

The migration must be judged on **content parity**, not only on screenshots looking nice.

### 7.1 Content freeze and inventory

1. Create a content inventory spreadsheet with every page and section.
2. For each item record: heading, body text, images, links, CTA, owner, status.
3. Include dynamic content: every Firestore event, gallery item, idea, problem and order.
4. Include page metadata: title, description, canonical, social image.
5. Get sign-off from the IEDC team on canonical content, especially:
   - faculty coordinators and EXECOM names/roles/photos;
   - startup list (deduplicate AT BOTS/TESSAT SPACE);
   - services copy;
   - 3D printing model descriptions;
   - developer profiles;
   - startup/contact links.
6. Freeze edits during the final cutover window.

### 7.2 Mapping rules

- Every old section must map to a new component or be explicitly marked “remove”.
- Every old URL must redirect or return the new equivalent.
- Every form must preserve its fields and purpose.
- Every email/phone/social link must be checked.
- Every uploaded image must be accounted for.

### 7.3 Parity checks

- Automated text diff/snapshot of rendered pages against the old site.
- Manual side-by-side review on desktop and mobile.
- Link checker for internal and external links.
- Image inventory report (used vs unused).
- Firestore document counts before/after migration.
- Spot-check 100% of orders and a sample of ideas/gallery/events.

---

## 8. Phased Delivery Roadmap

Estimates are indicative and assume one senior full-stack developer plus design/content support. Parallelisation can compress the calendar time.

### Phase 0 — Discovery, decisions and safety (3–5 days)

- Confirm canonical admin flow and canonical Firebase project for orders.
- Confirm whether old admin pages should be retired or kept as redirects.
- Freeze and inventory content.
- Export both Firestore projects and Auth users.
- Rotate exposed Cloudinary/ImgBB credentials.
- Write the target Firestore rules and test them in the emulator.
- Create a migration branch and a staging/beta deployment.

**Exit:** decisions signed off, backups taken, rules tested, staging URL live.

### Phase 1 — Foundation and design system (5–7 days)

- Scaffold Next.js + TypeScript + Tailwind.
- Set up ESLint/Prettier, folder structure, environment variables.
- Build tokens, typography, layout shell, header/footer/mobile nav.
- Build UI primitives (Button, Card, Input, Select, Accordion, Dialog, Toast, etc.).
- Set up Firebase client/admin modules.
- Add route redirects.
- Add CI checks (typecheck, lint, build).

**Exit:** deployable skeleton with a consistent shell and a component gallery/preview page.

### Phase 2 — Public marketing pages (10–15 days)

- Home (hero, about, team/execom, services, gallery CTA, events section, startups, contact).
- 3D printing page.
- Developers page.
- Gallery page shell with lazy 3D component and fallback.
- Contact form.
- SEO metadata, sitemap, robots, 404.
- Image optimisation and content parity review.

**Exit:** public site feature-complete on beta with content sign-off.

### Phase 3 — Auth, user dashboard and orders (4–6 days)

- Login/register/forgot-password.
- Preserve `?redirect=idea-portal`.
- User dashboard and order form.
- Typed order validation and file upload.
- User order history.
- Admin order queue consolidation (if not deferred to Phase 5).
- Fix pricing-per-order flow.

**Exit:** users can authenticate and place/track orders against one project.

### Phase 4 — Idea portal (5–7 days)

- Problem shelf (Firestore + imported `problems.json`).
- Step-based group idea form (2–3 members).
- Validation and file/field constraints.
- Tracking-code generation and secure status lookup.
- “My ideas” view.
- Admin idea review/status/message.
- Privacy-safe read model.

**Exit:** end-to-end idea submission, tracking, review and status update.

### Phase 5 — Admin consolidation (8–12 days)

- One admin shell with role guard.
- Event manager: create/edit/activate/deactivate/delete, stable IDs, image upload.
- Gallery manager: create/edit/delete, uploads, public gallery refresh.
- Problem shelf manager.
- Idea review queue.
- Order queue: open/closed, price updates, status updates.
- Audit/validation messages and loading/error states.
- Redirect all legacy admin URLs.

**Exit:** all old admin workflows replaced by one protected, tested admin area.

### Phase 6 — 3D gallery, calendar and polish (5–8 days)

- Port/customise 3D gallery as a lazy client component.
- Port 3D calendar to React state/date-fns.
- Add static/no-WebGL fallbacks.
- Replace AOS with CSS/Motion and check reduced motion.
- Responsive polish across 360–1440 px.
- Accessibility pass (axe, keyboard, contrast).
- Performance pass (bundle analysis, image budgets, font subsetting).

**Exit:** visual parity or approved improvement, accessibility/performance targets met.

### Phase 7 — Data migration, QA and cutover (5–9 days)

- Run migration scripts in staging.
- Validate document counts and field transforms.
- End-to-end tests on staging.
- Content/redirect/link checks.
- Load/test on mobile and low-end devices.
- Final content freeze and production migration.
- Switch DNS/hosting.
- Monitor errors, auth failures and Firestore usage.
- Keep the old site available for rollback for an agreed period.

**Exit:** production launch with monitoring and rollback plan.

---

## 9. QA and Acceptance Criteria

### 9.1 Functional

- All 16 legacy pages map to a new route or a deliberate redirect.
- Home, team, services, startups, contact and 3D-printing content matches sign-off.
- Login, register, logout, forgot-password, and redirect-after-login work.
- Users can submit ideas and look up status with a tracking code.
- Users can place orders and see only their own orders.
- Admin can create/edit/delete events, manage gallery, manage problems, review ideas and manage orders.
- No user can read another user’s ideas or orders.
- No non-admin can write content.

### 9.2 Security

- Firestore rules tested with `@firebase/rules-unit-testing`.
- XSS test: malicious strings in event/gallery/idea/order fields render as text.
- App Check enabled for production.
- Secrets removed from the client bundle; uploads signed/restricted.
- Admin access enforced by custom claims, not email strings or obfuscated JS.
- Rate limiting/abuse controls on public form submissions.

### 9.3 Accessibility

- Axe/Lighthouse accessibility score target: 95+ for key pages, with manual keyboard checks.
- Visible focus states.
- Form labels and errors associated with inputs.
- Colour contrast AA in light and dark sections.
- Reduced-motion and no-WebGL fallbacks.

### 9.4 Performance budgets (suggested)

| Metric | Target |
|---|---|
| LCP (mobile, key pages) | < 2.5 s on a reasonable 4G profile |
| CLS | < 0.1 |
| Initial route JS (excluding lazy 3D) | < 250 KB gzipped |
| Hero image | < 300 KB, responsive `srcset` |
| Fonts | Max 2 families, subset, `display: swap` |
| Third-party scripts | Only where needed; defer/lazy-load |

### 9.5 Browser/device matrix

- Chrome, Firefox, Safari, Edge latest.
- iOS Safari and Android Chrome.
- 360, 390, 768, 1024, 1440 px.
- Reduced motion on/off.
- Slow network / offline error states.
- 3D unsupported / GPU-blocked fallback.

---

## 10. Deployment, Cutover and Rollback

1. **Build in a new repository or branch** while the old site remains live.
2. **Deploy to a beta subdomain** (e.g. `beta.iedcsaintgits.in`) connected to the same Firebase project in read-only/testing mode, or to a staging Firebase project with a data copy.
3. **Content freeze** and final Firestore/Auth export.
4. **Run migration scripts** and verify counts/checksums.
5. **Run the full test suite** against staging.
6. **Switch DNS** to the new host. Lower DNS TTL in advance.
7. **Keep old hosting** and the last export available for rollback.
8. **Monitor** errors, auth failures, Firestore reads/writes, 404s, and form submissions for at least two weeks.
9. **Post-launch cleanup:** remove unused assets, old scripts, legacy project access, and orphaned branches.

Recommended production setup:

- Vercel project connected to `main`; preview deployments for every PR.
- Firebase project with App Check, budget alerts, and production rules deployed via CI.
- Environment variables stored in the hosting provider, not in source.
- `firebase.json`/hosting config if using Firebase Hosting instead.

---

## 11. Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Order data is in two projects / inconsistent | Lost or invisible orders | Decide canonical project first; export both; migrate and reconcile before cutover |
| Idea PII exposure | Privacy/trust incident | Fix rules immediately; limit reads; server-side tracking lookup |
| Auth users cannot be migrated cleanly | Users locked out | Use Auth export/import with hashes; otherwise staged password resets and support plan |
| Content drift during migration | Missing text/photos | Content freeze, inventory, sign-off, automated text checks |
| 3D gallery breaks on some devices | Bad first impression | Lazy load, static fallback, test low-end/no-WebGL |
| Admin workflow regression | Team cannot manage events/orders | Port all workflows, test with real admin tasks, keep old site available |
| SEO traffic loss | Lower visibility | 301 redirects, metadata parity, sitemap, Search Console monitoring |
| Scope creep (Go backend, CMS, redesign) | Delays | Keep v1 scope to parity + UI fixes; put extras in Phase 4+ backlog |
| Exposed credentials/upload abuse | Cost/security | Rotate keys, signed uploads, App Check, quotas, budget alerts |
| No automated tests | Regressions | Add Playwright/rules tests in Phase 1 and gate deploys |

---

## 12. Recommended Immediate Actions (Next 48–72 Hours)

1. **Decide the canonical order project.** Confirm whether production orders live in `iedc-portal-19ae6` or `iedcsaintgits`, and stop using the other for admin reads.
2. **Export both Firestore projects and Auth users** before any code changes.
3. **Rotate the ImgBB key and Cloudinary unsigned preset**, or restrict the preset.
4. **Patch the Firestore rules** (or prepare a tested rules patch) so idea PII is not publicly readable and admin writes require a role.
5. **Freeze content** and appoint one content owner for sign-off.
6. **Confirm which admin pages are still used**; mark `admin_add`, `admin_edit`, `admin_manageev`, `manorder-*` and `view-ideas` as legacy/merge candidates.
7. **Create the migration branch/repo** and deploy a blank Next.js shell to a beta URL.
8. **Start the content inventory** in parallel with Phase 1.

---

## 13. Open Questions for the Team

1. Which admin experience is canonical: the newer `admin.html` portal or the older separate event/order pages?
2. Are the 3D-printing orders still active in production? Which Firebase project contains the real data?
3. Do we keep GitHub Pages, or move to Vercel/Firebase Hosting?
4. Is SEO and social preview quality important enough to justify Next.js over Vite? (Recommendation: yes.)
5. Is there a hard deadline or budget constraint?
6. Should the idea portal remain public-submit + login-required, or require login before viewing the problem shelf?
7. Who owns final approval of team/startup/developer content?
8. Are there privacy/consent requirements for student member data and order data?
9. Is a Go backend already planned for another project, or is this exploratory?
10. Do we need a CMS for non-technical content editing, or are typed content files acceptable for v1?

---

## 14. Suggested Repository Structure

```text
src/
  app/
    (site)/
      layout.tsx
      page.tsx                    # Home
      gallery/page.tsx
      events/page.tsx
      team/page.tsx
      services/page.tsx
      startups/page.tsx
      contact/page.tsx
      idea-portal/page.tsx
      idea-portal/status/page.tsx
      three-d-printing/page.tsx
      three-d-printing/order/page.tsx
      developers/page.tsx
    (auth)/
      login/page.tsx
      forgot-password/page.tsx
    dashboard/
      layout.tsx
      page.tsx
      orders/page.tsx
      orders/new/page.tsx
    admin/
      layout.tsx
      page.tsx
      events/page.tsx
      gallery/page.tsx
      ideas/page.tsx
      problems/page.tsx
      orders/page.tsx
    api/
      contact/route.ts
      idea-status/route.ts
      uploads/sign/route.ts
    not-found.tsx
  components/
    layout/    Header, Footer, MobileNav, AuthMenu, AdminShell
    sections/  Hero, About, Team, Services, GalleryHero, Events, Startups, Contact
    ui/        Button, Card, Input, Select, Accordion, Dialog, Toast, Badge, ...
    features/  gallery, calendar, idea-portal, orders
  lib/
    firebase/  client.ts, admin.ts, auth.ts, repositories/
    schemas/   event.ts, idea.ts, order.ts, ...
    utils/     dates.ts, validation.ts, cn.ts
  content/     team.ts, startups.ts, services.ts, navigation.ts
  styles/      globals.css, tokens.css
public/
  assets/      optimised images, icons, 3D models
scripts/
  migrate-firestore.ts
  verify-migration.ts
firestore.rules
firebase.json
```

---

## 15. Bottom Line

The current site is a well-intentioned static site that has accumulated multiple generations of tooling: two Firebase projects, two Firebase SDK styles, Bootstrap 4 and 5, jQuery, four icon families, seven font families, duplicated headers, legacy admin pages and several P0 security issues.

That makes a **partial repaint** the wrong move. Migrate to **Next.js + React + TypeScript + Firebase**, keep the Firebase investment, consolidate the data model, and rebuild the UI around one design system. Do it in parallel with a content freeze, exported backups, strict rules and URL redirects so no page, image, event, idea or order is lost.

The first decisions to make are not about React or Tailwind; they are:

1. Which Firebase project is the source of truth for orders?
2. Which admin pages are still used?
3. Who signs off content?

Answer those three, and the technical migration can proceed with low data risk.
