# Graben Highlight Academy
## Software Requirements Specification (SRS)

| Document control | Value |
|---|---|
| Product | Public website for a nursery and primary school |
| Customer | Graben Highlight Academy |
| Service provider | Sybella Systems |
| Status | Draft for requirements review |
| Version | 0.1 |
| Prepared | 5 December 2026 |
| Project Lead | BESSORA Neema Hirwa |
| Academy Approver | Rwema Sadiki, Headmaster |
| Developer | Prashant Gangwar, Software Engineer (SE) |
| Intended readers | Academy representatives, project manager, designers, developers, testers, and operations/support |
| Related documents | [Project Charter](./PROJECT_DOCUMENTATION.md), [Statement of Work](./STATEMENT_OF_WORK.md) |

This SRS describes the current platform, the proposed nursery and primary-school direction, and requirements for a future approved release. It is not evidence that the site already meets these requirements.

The signed Sybella Systems written resolution and company workbook are governance references. They remain authoritative for company authority, approval, and internal operating standards. This technical SRS does not change or override them. Project sign-off and any governance-specific requirements must be confirmed by representatives authorized under those documents.

## 1. Introduction

### 1.1 Purpose

The purpose of this specification is to give the academy and delivery team a shared, testable description of what the website should do and the quality standards it should meet. It supports design, implementation, review, acceptance, and future maintenance.

### 1.2 Scope

The product is a public-facing, responsive information website for Graben Highlight Academy as a nursery and primary school. It should help families understand the school, its early-years and primary offerings, admissions, child wellbeing, school life, announcements, and how to contact the school.

The current application is a React/TypeScript frontend that serves bundled data, with no database or backend. This SRS specifies a static-first baseline. Online application submission, student accounts, fee payment, an admin portal, and storage of student or family records are not included unless separately approved.

### 1.3 References

- Graben Highlight Academy Website Project Charter: `PROJECT_DOCUMENTATION.md`.
- Graben Highlight Academy Website Statement of Work: `STATEMENT_OF_WORK.md`.
- Sybella Systems company workbook supplied for this project: `20260312_COMPANY_WORKBOOK_SYBELLA.odt`.
- ISO/IEC/IEEE 29148 requirements-engineering framework, as a structural reference. This document does not claim certification or formal compliance.

Where project requirements conflict with the signed service agreement or authorized company governance, work must pause for clarification and written direction from the appropriate representatives.

### 1.4 Definitions and abbreviations

| Term | Meaning |
|---|---|
| SRS | Software Requirements Specification |
| ECD | Early Childhood Development; confirm the academy's preferred public wording |
| WCAG | Web Content Accessibility Guidelines |
| PII | Personally identifiable information |
| Static-first | Public content is included in the website build and does not require a live content database |
| MVP | Minimum viable product: the smallest approved launch scope that meets the essential requirements |

## 2. Overall description

### 2.1 Product perspective

The existing site was adapted from a secondary-school template. It uses React 19, TypeScript, Vite, Tailwind CSS, React Router, Motion, and Lucide icons. Its school profile is currently in `src/data/schools.ts`, and page sections are in `src/components/`.

The original template contained secondary-school-specific concepts, including O'Level/A'Level, MPC/HGL combinations, national exam claims, older-student athletics copy, and outcomes/testimonials. The current implementation removes those concepts. Nursery/primary stages, admissions information, and contact details remain pending academy approval and are not presented as confirmed facts.

The current application has Home, About, Nursery & Primary, Gallery, News, and Admissions & Contact sections. The site currently has no backend, database, CMS, or server-side form submission.

### 2.2 Product goals and major capabilities

The website shall:

- Introduce the academy and provide clear ways to navigate its public information.
- Explain the approved nursery/early-years and primary classes or stages.
- Provide approved admissions steps, requirements, dates, and contact options.
- Present child wellbeing, safeguarding, health, and school-life information approved for public release.
- Publish current notices and school updates when provided and approved.
- Work across mobile, tablet, and desktop devices and support accessible interaction.
- Remain simple to maintain and fast to load.

### 2.3 User classes

| User class | Primary needs |
|---|---|
| Parents and caregivers | Understand classes, admissions, school day, safety, facilities, fees/contact channels, and how to visit or ask a question |
| Prospective learners | Find age-appropriate, welcoming information with adult guidance |
| Current families | Check approved announcements, calendar information, and contact details |
| Academy staff/content approvers | Provide and approve accurate public content without accidentally exposing private records |
| Development and support team | Update the site safely, test it, deploy it, and respond to support requests |

The website is not a child-facing account system. Children must not be asked to create accounts or provide personal information through the public site.

### 2.4 Operating environment

- Supported interface: current and previous major versions of Chrome, Edge, Firefox, and Safari, subject to acceptance testing.
- Viewports: mobile phones, tablets, laptops, and desktop displays.
- Runtime: modern browser loading a static web build.
- Development: Node.js 20+ and npm; Vite development server at `http://localhost:3000`.
- Production: approved static hosting with HTTPS and single-page application route fallback.
- Network: public website should remain usable on typical mobile connections; external services must not be required for core school information.

### 2.5 Constraints

- The current deployment model has no server, database, authentication, or CMS.
- The signed service agreement and authorized company governance control commercial scope, service obligations, and approvals.
- School-specific facts, policies, ages, grade names, fees, contacts, and claims are unknown until approved by the academy.
- Publishing identifiable children's images or personal information requires appropriate authorization and consent.
- Any newly requested backend, database, or personal-data workflow requires separate scope and privacy/security approval.

### 2.6 Assumptions and dependencies

- The academy will confirm the exact ages, class names, curriculum, language(s), admissions process, school calendar, and operating arrangements.
- BESSORA Neema Hirwa is the Project Lead, and Rwema Sadiki (Headmaster) is the Academy Approver; any additional sponsor or delegated approval authority must be confirmed under applicable governance.
- The academy will supply approved branding, images, contact information, policies, and copy.
- The domain and hosting owner will provide required access before deployment.
- The service provider and customer will confirm dates, delivery milestones, and review windows against the signed agreement.
- Local legal, child-protection, education, and data-protection obligations will be reviewed by the responsible parties; this SRS is not legal advice.

## 3. System features and functional requirements

Priority meanings: **M** = required for initial public launch; **S** = include if approved and within scope; **TBD** = decision required before implementation.

### 3.1 Identity and navigation

| ID | Priority | Requirement | Acceptance check |
|---|---|---|---|
| FR-001 | M | The site shall display the academy's approved name, logo, and visual identity consistently. | Approved name/logo appear in page title, header, and footer; no retired school/template identity remains. |
| FR-002 | M | The site shall provide clear navigation to the approved primary sections. | Every primary section can be reached from desktop and mobile navigation; current section is communicated accessibly. |
| FR-003 | M | The site shall provide a meaningful page title and page-level heading for each route. | Direct navigation and refresh show the correct title and heading. |

### 3.2 School profile and learning stages

| ID | Priority | Requirement | Acceptance check |
|---|---|---|---|
| FR-004 | M | The site shall introduce the academy, its location, mission, and approved school type. | Content matches written approval from the academy. |
| FR-005 | M | The site shall describe nursery/early-years and primary learning stages using the names and ages approved by the academy. | No secondary-school track, exam, or grade information appears unless explicitly approved for this institution. |
| FR-006 | M | Each stage or program shall present a concise description, intended age/class range, and relevant learning approach where confirmed. | Each published detail has an academy content owner and approval. |
| FR-007 | S | The site may describe facilities, staff roles, meals, transport, school hours, uniforms, or extracurricular activities. | Only details confirmed by the academy are published; personal staff data is not exposed without approval. |

### 3.3 Admissions and family information

| ID | Priority | Requirement | Acceptance check |
|---|---|---|---|
| FR-008 | M | The site shall explain how families can enquire and the approved admissions steps. | Visitors can identify the next action and a working official contact channel. |
| FR-009 | S | The site may display application dates, required documents, fees, and eligibility rules. | Every time-sensitive or financial detail has an owner and review date; stale details are removed or updated. |
| FR-010 | M | The current inquiry feature shall clearly state that it prepares a message locally and does not submit or store it. | User sees an accurate explanation before providing details and confirmation does not claim data was received. |
| FR-011 | TBD | Any future online form that transmits family or child data shall require separate approval, a data-flow and privacy review, security controls, retention rules, and an appropriate privacy notice. | Feature is not released until the responsible approvers sign off and end-to-end tests pass. |

### 3.4 Child wellbeing, safeguarding, and school life

| ID | Priority | Requirement | Acceptance check |
|---|---|---|---|
| FR-012 | M | The site shall provide approved public information about child wellbeing and safeguarding, or clearly identify the approved contact for questions. | Content and escalation contact are approved by academy leadership; no confidential procedures are disclosed. |
| FR-013 | S | The site may describe the school day, pastoral care, health support, and activities. | Descriptions are accurate, age-appropriate, and approved. |
| FR-014 | M | The site shall not publish student names, individual records, schedules tied to named children, or sensitive case details. | Content review and release checklist find no unapproved child PII or sensitive information. |

### 3.5 News, calendar, and media

| ID | Priority | Requirement | Acceptance check |
|---|---|---|---|
| FR-015 | S | The site may display approved news, notices, term dates, or event information. | Each item has a title, date, approval, and expiry/review rule where applicable. |
| FR-016 | S | The site may display a photo gallery of school life. | Images are approved for publication, have appropriate alternative text, and do not reveal sensitive information. |
| FR-017 | M | Placeholder metrics, fabricated testimonials, unverified rankings, and unsupported performance claims shall not be presented as fact. | Each factual claim has an identified source/approver or is removed. |

### 3.6 Contact, location, and updates

| ID | Priority | Requirement | Acceptance check |
|---|---|---|---|
| FR-018 | M | The site shall display academy-approved public contact channels and location details. | Email, phone, address, map, and social links are verified; each working link opens the intended destination. |
| FR-019 | S | The site may embed an external map if the academy approves its location and the privacy/performance impact. | Map is labeled, keyboard accessible, and nonessential content remains usable if the embed fails or is blocked. |
| FR-020 | M | In the static-first release, content updates shall be made through the version-controlled project and deployed through the agreed workflow. | A developer can update approved data, run checks, build, and verify the published result. |

## 4. External interface requirements

### 4.1 User interface

- Use responsive layouts, consistent navigation, readable typography, and clear content hierarchy.
- Keep the number of primary navigation items manageable and use language familiar to families.
- Support keyboard operation, visible focus, screen-reader labels, and reduced-motion preferences.
- Do not use a rotating hero, animation, or autoplaying media as the only way to access important content.
- Give errors and instructions in plain language and next-step guidance.

### 4.2 Hardware interface

No specialized hardware interface is required. The site shall work using standard touchscreens, keyboards, pointing devices, and assistive technologies supported by the browser.

### 4.3 Software and API interfaces

- The current release uses browser-delivered static assets and bundled content.
- No application API, database, identity provider, or CMS is required for the initial release.
- Email links may invoke the visitor's configured email application; they do not prove that a message was sent.
- Third-party maps, analytics, fonts, video, or embedded content are optional and require review for privacy, reliability, accessibility, and performance.

### 4.4 Communications interface

- Production traffic shall use HTTPS.
- No private application protocol or custom network service is required by the current static release.
- Any future transmission of personal information must use an approved secure service and be specified in a revision to this SRS.

## 5. Non-functional requirements

### 5.1 Accessibility and usability

- **NFR-ACC-001:** Target WCAG 2.2 AA for new and materially revised interfaces.
- **NFR-ACC-002:** All core journeys shall be operable using keyboard alone with visible focus.
- **NFR-ACC-003:** Text and controls shall meet applicable contrast requirements; meaning shall not rely on color alone.
- **NFR-ACC-004:** Images shall have appropriate alternative text; decorative images shall not create unnecessary announcements.
- **NFR-ACC-005:** Forms shall have programmatic labels, clear instructions, accessible errors, and status messages.
- **NFR-ACC-006:** Motion shall respect `prefers-reduced-motion` and shall not prevent access to content.
- **NFR-USE-001:** A first-time visitor should be able to locate the admissions contact and the relevant learning stage using the primary navigation and links.
- **NFR-USE-002:** Content shall be plain-language, concise, and suitable for parents/caregivers; translations or language variants require academy approval.

### 5.2 Performance

Proposed acceptance targets, to be measured on the production build and agreed before final acceptance:

- **NFR-PERF-001:** At the 75th percentile of field measurements, Core Web Vitals target LCP ≤ 2.5 seconds, INP ≤ 200 milliseconds, and CLS ≤ 0.1.
- **NFR-PERF-002:** The initial page shall avoid loading below-the-fold images, optional maps, and other nonessential third-party resources before needed.
- **NFR-PERF-003:** Images shall be appropriately sized/compressed; no full-resolution source image shall be downloaded for a small thumbnail.
- **NFR-PERF-004:** Added dependencies and client-side effects shall have a documented user benefit; production bundle changes shall be checked during review.
- **NFR-PERF-005:** Core school information shall remain readable when optional third-party services are unavailable.

### 5.3 Security and child privacy

- **NFR-SEC-001:** The static release shall not collect or store student or family personal data.
- **NFR-SEC-002:** No child account, student profile, health record, payment data, or academic record shall be introduced without an approved security/privacy design and separate scope.
- **NFR-SEC-003:** No credentials, service tokens, or private configuration shall be committed to the repository or shipped to the browser.
- **NFR-SEC-004:** Public content and media shall be reviewed for child safety, consent, and minimization before publication.
- **NFR-SEC-005:** External dependencies and embeds shall be limited to necessary, reviewed services.

### 5.4 Reliability and maintainability

- **NFR-REL-001:** The production build shall complete without errors, and every required route and asset shall load from the approved host.
- **NFR-REL-002:** Core information shall not depend on third-party embeds or external content APIs.
- **NFR-MNT-001:** School content should remain separated from presentation components and have clear TypeScript contracts.
- **NFR-MNT-002:** Routine content edits shall be documented and validated by type-check and production build before deployment.
- **NFR-MNT-003:** Hosting availability and service response targets shall follow the signed agreement/provider terms; no independent SLA is established by this SRS.

### 5.5 Compatibility and localization

- **NFR-COMP-001:** The site shall be tested on current mobile and desktop browsers identified in the operating environment.
- **NFR-COMP-002:** Core content and contact actions shall remain usable at narrow viewport widths and browser zoom.
- **NFR-LOC-001:** The academy shall confirm the primary language and whether additional language versions are required before content production.

## 6. Proposed content/data model

The static-first content model should support:

- Academy identity and public contact details.
- Learning stages/classes, age ranges, and descriptions.
- Admissions process and approved family guidance.
- School-day, facilities, and approved wellbeing information.
- Public announcements and dates.
- Approved media assets with captions, alternatives, consent status, and review dates.

Do not include student records or sensitive family information in this model. If the academy later requests a content management system, design a separate data model and access-control specification.

## 7. Existing-platform adaptation plan

| Existing area | Nursery/primary adaptation |
|---|---|
| Home and hero | Replace secondary-school and sports-heavy messaging with a welcoming overview of early learning and primary education; consider a static hero to reduce motion and load |
| Welcome/about | Replace unverified leadership, history, and school type statements with approved academy profile content |
| Academics | Replace O'Level/A'Level, MPC/HGL, and other secondary tracks with confirmed nursery and primary stages/classes |
| Stats/outcomes | Remove unsupported pass rates, alumni claims, and placeholder testimonials; use only verified, approved information |
| Sports academy | Rename/reposition as age-appropriate play, physical activity, clubs, or enrichment only if offered and approved |
| Campus experience | Describe confirmed early-years and primary facilities, accessibility, hygiene, play, and child-safety information |
| Gallery | Use consented, approved images; avoid identifiable children without documented permission |
| News | Provide an approval and review/expiry process for public announcements |
| Contact/admissions | Replace the secondary-school application copy; explain admissions steps and current local-only form behavior accurately |
| Header/footer/navigation | Use family-friendly labels and make the key tasks obvious on mobile |

## 8. Appendices

### 8.1 Decisions required before detailed design or release

1. What are the academy's exact age bands, class names, and education stages?
2. Which curriculum, languages, calendar, operating hours, and school type should be described?
3. What is the approved location, phone, email, web domain, and set of social accounts?
4. What admissions process, eligibility rules, deadlines, required documents, and fee information may be published?
5. Which policies on safeguarding, health, visitor access, collection of children, transport, meals, and inclusion are approved for public summary?
6. May the site publish staff names/photos or student photos? What consent process and withdrawal process apply?
7. Does the academy want any data-submitting form? If so, who receives data, what is collected, how long is it retained, and what privacy notice/consent is required?
8. Which languages are required for launch, and who will approve translations?
9. Which representative is authorized to approve content, scope, deployment, and acceptance under the company resolution and project agreement?
10. Which host/domain account will be used, and who will own ongoing access and renewals?

### 8.2 Acceptance test summary

- Confirm the product displays approved nursery/primary content and no unapproved secondary-school template content.
- Visit each required route directly and refresh it on the production host.
- Complete mobile and desktop navigation and contact journeys.
- Check keyboard flow, focus, headings, labels, contrast, image alternatives, and reduced-motion behavior.
- Confirm no personal information is transmitted or stored by the static release.
- Measure production performance and record results against the agreed targets.
- Verify external links, map behavior (if approved), assets, HTTPS, and fallback when optional embeds are unavailable.
- Run `npm run lint` and `npm run build` before release.

### 8.3 Traceability

| Source | Requirements informed |
|---|---|
| Existing application and bundled data | Platform baseline, route map, content fields, static-only behavior, migration plan |
| Project Charter | Business goals, scope boundaries, stakeholder responsibilities, acceptance approach |
| Statement of Work and signed website service agreement | Service areas, deployment/hosting/SSL, maintenance, support, and scope-change process |
| Signed company resolution and company workbook | Governance authority and internal standards; authorized representatives must confirm applicable clauses |
| Academy-approved content and policy material | School profile, learning stages, admissions, safeguarding, contact details, media, and public claims |

### 8.4 Revision history

| Version | Date | Change |
|---|---|---|
| 0.1 | 5 December 2026 | Initial draft based on the existing frontend and proposed nursery/primary direction; awaiting academy and governance review |
