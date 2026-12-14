# Graben Highlight Academy
## Software Design Description (SDD)

| Document control | Value |
|---|---|
| Product | Public website for a nursery and primary school |
| Customer | Graben Highlight Academy |
| Service provider | Sybella Systems |
| Status | Draft design for review |
| Version | 0.1 |
| Prepared | 5 December 2026 |
| Project Lead | BESSORA Neema Hirwa |
| Academy Approver | Rwema Sadiki, Headmaster |
| Developer / Software Engineer (SE) | Prashant Gangwar |
| Related documents | [Project Charter](./PROJECT_DOCUMENTATION.md), [Statement of Work](./STATEMENT_OF_WORK.md), [Software Requirements Specification](./SOFTWARE_REQUIREMENTS_SPECIFICATION.md) |

This design describes the current implementation and a proposed target architecture for the nursery and primary-school website. Proposed design is not implemented unless explicitly noted. Requirements and acceptance criteria are defined in the SRS.

The signed Sybella Systems written resolution and company workbook remain the governing references for company authority, approvals, and internal standards. This technical design does not override them. Design approval must follow the authorized approval path.

## 1. Design goals and principles

1. **Static-first:** serve approved public information without introducing a database or API unless a separately approved need requires one.
2. **Content over effects:** make school information easy to find; do not make animation, carousels, or large imagery prerequisites for understanding.
3. **Caregiver-centered:** design primarily for parents and caregivers on mobile devices. The website is not a student portal.
4. **Child privacy by default:** do not collect, store, or expose children's personal information in the public site.
5. **Accessible by design:** use semantic HTML and accessible interaction patterns; target WCAG 2.2 AA.
6. **Small and maintainable:** preserve useful project structure, minimize dependencies, and avoid abstractions that do not solve an actual need.
7. **Verified content:** data and media must be approved before publication; components must not invent or imply facts.
8. **Operationally simple:** deploy a static build to approved hosting with HTTPS and a documented update/rollback path.

## 2. Current system and design assessment

### 2.1 Current architecture

The current application is a React 19/TypeScript single-page application. `src/main.tsx` mounts the app inside `BrowserRouter`; `src/App.tsx` selects site sections based on the URL path. Page components receive a school configuration object from `src/data/schools.ts`. Vite builds static assets to `dist/`.

```mermaid
flowchart LR
  Visitor[Visitor browser] --> Host[Static web host]
  Host --> App[React application]
  App --> Content[Bundled school data]
  App --> Components[Page and shared components]
  Components --> Assets[Static images and logo]
  App -. user-selected .-> Email[Email application]
  App -. optional third party .-> Map[Map provider]
```

There is no backend, database, authentication, CMS, or server-side form submission. The current contact page displays only contact details marked approved in the typed content.

### 2.2 Current structures

- `src/App.tsx` contains the global layout and manual route-to-section rendering.
- `src/data/schools.ts` contains the school identity, reviewable contact and nursery/primary content, and optional gallery/news data. New school-specific copy and contacts are pending approval.
- `src/types.ts` defines `ReviewableContent<T>` and the nursery/primary `SchoolConfig` shape.
- `src/components/` contains page sections and shared UI such as navigation, top bar, and footer.
- `assets/` contains public images. `vite.config.ts` currently includes a custom plugin to serve these during development and copy them into the production build.
- `index.html` loads Google Fonts from an external service.
- The hero uses an automatically advancing animated slider. The contact view embeds a third-party map.

### 2.3 Adaptation status

The nursery/primary refactor removes secondary tracks, exam and alumni claims, sports-academy content, and associated data fields from the current frontend. Academy-specific stage names, ages, admissions details, contacts, and optional media remain pending approval and are omitted or shown as awaiting confirmation.

Several present design choices should be reviewed against the SRS:

- The current hero is static and can be reviewed against the academy-approved identity and message.
- External fonts add third-party requests; use only where justified.
- The current contact page does not collect learner or family information.
- Existing identity and brand details, photos, and any future school claims must be verified before publication.
- The custom asset-copy plugin duplicates behavior Vite can provide through a conventional public asset directory; consider simplifying after confirming all asset references.
- `activeSection` is derived from the route but also stored separately in state. The route should be the single source of truth to avoid inconsistent navigation state.

## 3. Proposed logical architecture

### 3.1 Component and responsibility layers

```mermaid
flowchart TD
  Entry[HTML entry and React bootstrap] --> Router[URL router]
  Router --> Shell[Site shell]
  Shell --> Shared[Header, navigation, footer]
  Shell --> Pages[Page composition]
  Pages --> Sections[Reusable section components]
  Sections --> DomainTypes[Typed public content]
  DomainTypes --> StaticData[Approved bundled content]
  Sections --> Media[Optimized static media]
  Pages --> ContactActions[Email, phone, directions]
```

| Layer | Responsibility | Design rule |
|---|---|---|
| Entry | Mount React, global styles, router | No school-specific business logic |
| Router | Map URL paths to page content | URL is the single source of truth |
| Site shell | Shared header, navigation, footer, page container | Keep navigation consistent and responsive |
| Page composition | Assemble approved sections for a route | Pages should not fetch data or embed content editing rules |
| Section components | Render one content concern, such as stages or admissions | Accept typed data and callbacks; avoid duplicating school facts |
| Content model | Define approved public school information | No learner records, private data, or unsupported claims |
| Static assets | Serve logos, photos, and icons | Optimize and review rights/consent before release |
| Contact actions | Provide explicit email/phone/direction links | No silent submission or implication that data was delivered |

### 3.2 Proposed page map

Final labels and order require academy approval. The following structure is a starting point for the nursery/primary audience:

| Page / section | Purpose | Candidate path |
|---|---|---|
| Home | Short welcome, key choices, primary visitor actions | `/` |
| About | Academy overview, values, approved leadership introduction | `/about` |
| Early Years / Nursery | Approved age bands, approach, routines, facilities | `/early-years` |
| Primary | Confirmed classes, curriculum approach, learning support | `/primary` |
| Admissions | Steps, dates, eligibility, approved documents and contact | `/admissions` |
| School Life & Care | School day, activities, wellbeing and public safety information | `/school-life` |
| News / Calendar | Approved announcements and dates | `/news` |
| Gallery | Approved, consented school images | `/gallery` |
| Contact | Verified public channels, location, directions | `/contact` |

If a section does not have approved content, omit it from navigation rather than publishing placeholder material.

### 3.3 Routing design

- Preserve the current browser-history route model for the static SPA.
- Keep route definitions and visible navigation labels aligned.
- Avoid keeping a second, independent copy of the active route in React state.
- Configure the production host to return the SPA entry point for supported routes.
- Ensure direct route entry, browser back/forward, and page refresh work.
- Add a not-found or safe fallback state for unknown paths.

Do not introduce a more complex routing or state library unless an approved product requirement needs it.

## 4. Content and data design

### 4.1 Current typed static content model

`SchoolConfig` now contains school identity and branding, reviewable contact details, reviewable introduction/admissions text, separate reviewable Nursery and Primary stage lists, and optional gallery/news lists. `ReviewableContent<T>` is a discriminated union: pending values have no public content, while approved values carry the typed content to render.

```text
ReviewableContent<T>
  { status: "pending-approval" }
  | { status: "approved", value: T }

LearningStage
  id, name, ageRange?, description

SchoolConfig
  id, name, location, district, logoUrl, colors
  contact: email, phone, address [each reviewable]
  content: introduction, nursery stages, primary stages, admissions [each reviewable]
  galleryItems[], news[]
```

This matches the current types in `src/types.ts`. Add stage names, age guidance, and descriptions only after academy approval; keep unapproved sections in the pending state.

### 4.2 Content storage and update flow

For the first release:

1. The academy provides content and evidence/approval for public facts.
2. Academy Approver Rwema Sadiki (Headmaster), or an authorized delegate confirmed in writing, signs off the material.
3. A developer edits the typed static content and approved asset references.
4. The development team runs TypeScript validation, builds the site, and reviews the preview.
5. The authorized release owner deploys the approved build.

Content remains in version control. Do not add a CMS or database without a separate scope decision, roles/access design, data-retention requirements, and security/privacy review.

### 4.3 Media design

- Store only approved media in the project.
- Prefer responsive image variants and modern formats where supported.
- Set intrinsic dimensions or aspect ratios to reduce layout shift.
- Use meaningful alternative text for informative images and empty alternative text for decorative images.
- Avoid public naming/captioning that identifies children unless expressly approved.
- Maintain a record of media consent/approval outside the public page data where appropriate; do not expose consent records publicly.
- Remove obsolete secondary-school assets and duplicates after confirming there are no references.

## 5. Interaction and visual design

- Use the approved academy brand assets, colors, and typography; do not assume the existing brown/orange palette is final.
- Establish reusable spacing, color, type, border, and focus styles through a small design-token set.
- Use semantic headings, landmarks, lists, and buttons/links according to their purpose.
- Use descriptive CTA labels such as “View nursery information” or “Contact the school.”
- Prefer a static hero with one clear image and message. If a carousel remains, provide pause/previous/next controls, keyboard support, reduced-motion handling, and announcements that do not overwhelm assistive technology.
- Use modals only when needed; implement focus containment, close behavior, and focus restoration.
- Avoid decorative effects that reduce text contrast or obscure controls.
- Use age-appropriate photography and calm, welcoming language while keeping the main interface oriented toward caregivers.

## 6. Contact and privacy design

### 6.1 Initial release

- Provide verified `mailto:`, `tel:`, and directions links as appropriate.
- Explain that selecting an email link opens the visitor's email application; it does not mean the school received a message.
- Prefer not to ask for a child's name, date of birth, class, health details, or other child-specific data in a static form.
- If an adult inquiry preparation form is retained, collect only fields the academy approves, keep data in browser memory only, and state clearly that no data is stored or submitted by the site.
- Do not place inquiry data in analytics, URLs, browser storage, logs, or third-party services.

### 6.2 Future form or backend

If the academy requests online form delivery, create a separate approved design covering:

- Data controller/owner and purpose for each field.
- Adult/guardian contact and age-appropriate handling; no direct child account flow.
- Data minimization, privacy notice, consent where required, retention/deletion, and access roles.
- Server-side validation, abuse/spam controls, secure transport, rate limits, and error handling.
- Data processor/vendor review, incident response, and operational ownership.

No such backend is part of the current design.

## 7. External interfaces and deployment

### 7.1 External services

| Service | Current/proposed use | Design decision |
|---|---|---|
| Google Fonts | Current external font stylesheet | Review need; prefer a system stack or self-hosted subset if licensing and performance permit |
| Map provider | Current embedded map on contact page | Optional; lazy-load or use a direct directions link; confirm location and privacy impact |
| Email application | Visitor-selected `mailto:` action | User-controlled handoff; do not claim delivery |
| Hosting/domain/SSL | Required for production per service agreement | Confirm provider, account owner, DNS access, HTTPS, and fallback rules before launch |

Core school details must remain accessible if an external provider is unavailable or blocked.

### 7.2 Build and deployment

```mermaid
flowchart LR
  Source[Reviewed source and approved content] --> Checks[Type check and production build]
  Checks --> Preview[Preview and acceptance review]
  Preview --> Approval[Authorized release approval]
  Approval --> Host[Static hosting over HTTPS]
  Host --> Visitor[Public visitors]
```

- Build with the project scripts: `npm run lint` and `npm run build`.
- Preview the production output before acceptance.
- Deploy only through access controlled by the approved operations owner.
- Verify domain, TLS certificate, route fallback, response headers, links, images, and mobile layouts.
- Keep a previous approved build or documented rollback procedure.
- Do not store deployment secrets in source control or client-side variables.

## 8. Quality, accessibility, and performance design

### 8.1 Accessibility

- Target WCAG 2.2 AA as specified in the SRS.
- Include semantic landmarks and one clear `h1` per route.
- Make navigation, gallery controls, dialogs, and contact actions keyboard-operable.
- Provide visible focus states, non-color state cues, adequate contrast, and touch targets.
- Associate labels and help/error text with form inputs.
- Respect `prefers-reduced-motion`.
- Validate representative pages with automated checks plus keyboard and screen-reader review; automated scans alone are insufficient.

### 8.2 Performance

- Bundle only code needed for the current page and interaction.
- Compress and size images for their layout; lazy-load non-critical media.
- Avoid autoplay and heavy visual transitions.
- Remove unnecessary package dependencies after confirming no feature uses them.
- Avoid loading external fonts/maps until justified; defer optional embeds.
- Track initial JavaScript, image transfer size, layout shift, and Core Web Vitals against the SRS targets on a production-like build.
- Prefer measured improvements over optimizing a single proxy metric.

### 8.3 Reliability

- Keep the informational site usable without external maps, social networks, or fonts.
- Provide useful empty states when news or gallery items have no approved content.
- Ensure navigation and direct routes survive page refresh on the production host.
- Treat deployment failure and broken asset paths as release blockers.

## 9. Design decisions and alternatives

| Decision | Selected direction | Reason / alternative |
|---|---|---|
| Content source | Typed static files for initial release | Simplest fit for current platform; a CMS/database adds cost, access control, and operational responsibilities |
| Backend | None in initial release | Current public-site scope does not require persistent workflows |
| Contact | Explicit phone/email/directions; no server submission | Minimizes child/family data handling; server form requires a separate privacy/security design |
| UI framework | Retain React/TypeScript/Vite for this adaptation | Existing team/project baseline; replacing the stack adds migration risk without demonstrated benefit |
| Route state | URL is canonical | Avoids duplicated navigation state and supports shareable/direct routes |
| Motion | Reduce or make optional | Supports accessibility, clarity, and performance |
| Content approval | Academy approval before deployment | Prevents unsupported school claims and protects children and institutional trust |

## 10. Verification and traceability

| Design area | SRS requirements addressed | Verification |
|---|---|---|
| Identity and routes | FR-001–FR-003 | Inspect titles, headings, navigation, direct route and refresh behavior |
| Learning stages | FR-004–FR-007 | Academy content approval and rendered content review |
| Admissions/contact | FR-008–FR-011, FR-018–FR-019 | Click-through tests; verify accurate client-only messaging and external destinations |
| Child wellbeing and media | FR-012–FR-017 | Content/media approval checklist and privacy review |
| Static update/deployment | FR-020, NFR-REL-001–002, NFR-MNT-001–002 | Run checks/build, preview, route/asset checks on deployment host |
| Accessibility | NFR-ACC-001–006 | Automated scan plus keyboard and assistive-technology review |
| Performance | NFR-PERF-001–005 | Production-like measurements and network inspection |
| Privacy/security | NFR-SEC-001–005 | Confirm no data persistence/transmission; inspect shipped assets/configuration |

## 11. Migration sequence

1. **Confirm design inputs:** academy identity, learning stages, languages, contact details, safeguarding summaries, admissions process, media permissions, hosting, and any authorized approval delegates.
2. **Clean content/data types:** completed; the current model uses reviewable Nursery and Primary content and has no secondary-specific program fields.
3. **Simplify page map:** prioritize Home, About, Early Years, Primary, Admissions, School Life/Care, News, Gallery, and Contact; omit empty or unapproved sections.
4. **Adapt shared navigation and shell:** labels, page titles, mobile navigation, footer, and contact actions.
5. **Implement content sections:** use typed props and semantic reusable components with accessible empty states.
6. **Optimize media and external requests:** update asset pipeline, remove unused assets, reduce animation, defer optional maps, and review fonts.
7. **Verify:** content approval, functionality, routes, accessibility, privacy, responsive layouts, and performance.
8. **Deploy and hand off:** only after authorized acceptance and confirmed hosting/domain/SSL access.

## 12. Open design decisions

- Final academy identity, colors, logo, and language(s).
- Names/ages of nursery and primary stages; curriculum and learning approach.
- Whether admissions, fees, calendar, transport, meals, uniforms, or staff profiles are public.
- Which public child-safeguarding and wellbeing information can be shared.
- Photo/video consent policy and ownership/withdrawal process.
- Whether to remove the current gallery, outcomes, and news pages until approved content exists.
- Whether the hero should be entirely static and whether any motion remains.
- Whether to migrate images into Vite's `public/` directory and retire the custom asset-copy plugin.
- Hosting provider, domain owner, release owner, backups/rollback, and maintenance process.
- Any resolution/workbook-specific technical, approval, records, or support requirements that the authorized project representatives require to be reflected here.

## 13. Revision history

| Version | Date | Change |
|---|---|---|
| 0.1 | 5 December 2026 | Initial design description based on the current React/Vite platform and nursery/primary SRS draft |
