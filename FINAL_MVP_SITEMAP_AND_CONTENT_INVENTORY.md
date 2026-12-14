# Final MVP Sitemap and Content Inventory

## Document Status

| Field | Value |
|---|---|
| Task | DEV-02 - Translate approved scope into final sitemap and content inventory |
| Document status | **Pending final stakeholder approval** |
| Source scope | [MVP_SCOPE.md](./MVP_SCOPE.md) |
| Prepared for | Project Lead and authorized Academy Approver |
| School identity | **To confirm** |
| Prepared date | 8 December 2026 |
| Final approval date | To be completed |

This document records the proposed MVP structure. It becomes final only after the school identity, authorized approvers, public content, and required media are confirmed in writing.

## 1. Approval Decision

| Decision | Selection |
|---|---|
| Document result | [ ] Approved  [ ] Approved with changes  [ ] Not approved |
| School identity confirmed | [ ] Yes  [ ] No |
| Nursery 1-3 names and details confirmed | [ ] Yes  [ ] No |
| Admissions process and contact channels confirmed | [ ] Yes  [ ] No |
| Gallery media and permissions confirmed | [ ] Yes  [ ] No |
| Authorized launch approver identified | [ ] Yes  [ ] No |

| Approver | Name / title | Decision | Signature or written reference | Date |
|---|---|---|---|---|
| Project Lead | BESSORA Neema Hirwa | Pending confirmation | | |
| Academy Approver | Rwema Sadiki, Headmaster | Pending confirmation of authority | | |

## 2. Final MVP Sitemap

```text
/
├── /about
├── /nursery
│   ├── Nursery 1
│   ├── Nursery 2
│   └── Nursery 3
├── /gallery
└── /admissions
```

### Navigation Labels

- Home
- About
- Nursery
- Gallery
- Admissions

Nursery 1, Nursery 2, and Nursery 3 should be presented as clearly labelled sections on `/nursery`. Separate routes are not required for each nursery level.

## 3. Page and Content Inventory

| Route | Page label | Required content | Content status | Included |
|---|---|---|---|---:|
| `/` | Home | Approved school name and identity; calm welcome heading; short approved introduction; static approved hero or simple background; links to About, Nursery, Gallery, and Admissions; Nursery 1-3 overview; admissions inquiry action; footer with approved essentials | School identity, media, and introduction pending approval | Yes |
| `/about` | About | Approved school overview and location; approved mission, values, or learning approach; family expectations; routes to Nursery and Admissions | School facts and approved overview pending | Yes |
| `/nursery` | Nursery | Three short sections for Nursery 1, Nursery 2, and Nursery 3; only approved eligibility, age, learning focus, and family information; route to Admissions | Names, ages, descriptions, and progression details pending | Yes |
| `/gallery` | Gallery | Basic responsive approved-image grid; useful captions and alternative text; no identifiable child information unless approved consent is confirmed | Approved media and permissions pending | Conditional |
| `/admissions` | Admissions | Approved admission steps and requirements; verified official contact options; frontend-only form behavior statement; approved caregiver fields and class of interest | Process, contacts, and form behavior pending | Yes |

## 4. Page-Level Inventory

### 4.1 Home - `/`

**Purpose**

Welcome families and make the next useful action clear.

**Approved content fields**

| Field | Approved value or treatment |
|---|---|
| School name | Pending confirmation |
| Logo or text identity | Pending approval |
| Welcome heading | Pending approval |
| Introduction | Pending approval |
| Hero visual | One approved image or a simple color background |
| Primary action | Ask About Admission |
| Secondary links | About, Nursery, Gallery, and Admissions |
| Nursery overview | Nursery 1, Nursery 2, and Nursery 3 |
| Footer | Approved contact details and essential navigation, if confirmed |

**Omit**

- Rotating or auto-advancing hero
- Large dashboard/card grid
- Secondary-school claims
- Sports or athletics claims
- Unverified statistics or outcomes

### 4.2 About - `/about`

**Purpose**

Introduce the school and explain its approved early-learning approach.

**Approved content fields**

| Field | Approved value or treatment |
|---|---|
| School overview | Pending approval |
| Location | Pending official confirmation |
| Mission or learning approach | Include only if supplied and approved |
| Family expectations | Include only approved public information |
| Nursery link | `/nursery` |
| Admissions link | `/admissions` |

**Omit**

- Founding dates
- Leadership biographies
- Accreditation
- Statistics
- Testimonials
- Unverified facilities
- Outcome claims

### 4.3 Nursery - `/nursery`

**Purpose**

Help families identify Nursery 1, Nursery 2, or Nursery 3 and move to admissions.

| Section | Approved content fields | Status |
|---|---|---|
| Nursery 1 | Official class name, age or eligibility, learning focus, practical family information | Pending |
| Nursery 2 | Official class name, age or eligibility, learning focus, practical family information | Pending |
| Nursery 3 | Official class name, age or eligibility, learning focus, practical family information | Pending |

Do not invent age ranges, curriculum descriptions, progression promises, or practical policies.

### 4.4 Gallery - `/gallery`

**Purpose**

Show approved photographs that help families understand the school environment.

**Approved content fields**

| Field | Approved value or treatment |
|---|---|
| Image | Approved and correctly licensed or permitted for publication |
| Caption | Useful, concise, and approved |
| Alternative text | Descriptive and non-sensitive |
| Child identifiable information | Do not publish without confirmed consent and approval |
| Empty state | A simple message or omission of the Gallery link |

Gallery is included only when approved media is available.

### 4.5 Admissions - `/admissions`

**Purpose**

Explain how a parent or caregiver can make an admission inquiry.

**Approved content fields**

| Field | Approved value or treatment |
|---|---|
| Admission steps | Pending approval |
| Requirements or dates | Include only approved information |
| Official phone | Include only if verified |
| Official email | Include only if verified |
| Other official contact | Include only if verified and approved |
| Form explanation | State clearly that the website does not send or store information |

**Form fields**

| Field | Allowed |
|---|---:|
| Adult/caregiver name | If approved |
| Caregiver email or phone | If approved |
| Class of interest: Nursery 1, Nursery 2, or Nursery 3 | Yes |
| Optional general message | Yes |
| Child name | No |
| Child date of birth | No |
| Child health information | No |
| Other child-specific personal data | No |

The form may prepare a message for an email app or copy action only. It must not claim that the inquiry was received or stored.

## 5. Explicitly Omitted Sections

The following routes, labels, and features are outside the approved MVP and must not be presented as public navigation:

| Item | Treatment |
|---|---|
| Primary-school grades | Omit |
| Separate Contact page | Omit |
| News and announcements | Omit unless separately approved |
| Calendar and dates | Omit unless separately approved |
| School Life and care | Omit |
| Sports and athletics | Omit |
| Campus | Omit |
| Outcomes and exam claims | Omit |
| Academics/O'Level/A'Level/MPC/HGL | Omit |
| Student or parent accounts | Omit |
| CMS and admin portal | Omit |
| Database or backend | Omit |
| Online data submission | Omit |
| Payments or fee management | Omit |
| Student records | Omit |
| Analytics and tracking | Omit |
| Unapproved translations | Omit |
| Maps and social integrations | Omit |
| Advanced galleries/lightbox | Omit |
| Testimonial, statistics, and accreditation claims | Omit unless approved |

## 6. Existing Routes to Remove or Hide

Implementation must remove or hide the following existing routes and navigation labels if they remain in the application:

- `academics`
- `sports-academy`
- `campus`
- `outcomes`
- `news`
- `contact`

`contact` must not be treated as a separate page. Admissions is the only approved inquiry destination.

## 7. Visual and Interaction Requirements

- Retain the existing warm brown/orange identity only in an approved, nursery-appropriate presentation.
- Use a simple, static hero.
- Use short, readable text and generous spacing.
- Keep layouts usable on phone, tablet, and desktop.
- Avoid horizontal scrolling.
- Keep navigation concise and indicate the current page.
- Use semantic headings and landmarks.
- Provide keyboard-operable navigation and visible focus.
- Provide labelled controls and appropriate image alternatives.
- Respect reduced-motion settings.
- Support direct route entry, refresh, and browser Back/Forward navigation.
- Avoid third-party requests that are not approved or necessary.

## 8. Content Approval Record

The following content must be supplied or confirmed before implementation or publication:

| Required item | Owner | Status |
|---|---|---|
| Correct school name | Project Lead / Academy Approver | Pending |
| Authorized approvers and sign-off authority | Project Lead / Academy Approver | Pending |
| Approved logo and brand restrictions | Academy Approver | Pending |
| Official location | Academy Approver | Pending |
| Approved overview and learning approach | Academy Approver | Pending |
| Nursery 1 name, eligibility, and approved description | Academy Approver | Pending |
| Nursery 2 name, eligibility, and approved description | Academy Approver | Pending |
| Nursery 3 name, eligibility, and approved description | Academy Approver | Pending |
| Admissions steps and requirements | Academy Approver | Pending |
| Verified official phone/email | Project Lead / Academy Approver | Pending |
| Approved gallery images and permissions | Project Lead / Academy Approver | Pending |
| Admissions form behavior | Project Lead / Academy Approver | Pending |
| Hosting, domain, HTTPS, and route fallback | Hosting/domain owner | Pending |

When information or permission is missing, the affected field or image must be omitted rather than guessed or replaced with invented content.

## 9. Change Control

Adding a page, creating a separate route, collecting or transmitting personal data, introducing a CMS/backend, changing the visual identity, or publishing a new school claim requires a written scope change that documents the cost, schedule, privacy, security, and operational impact.

No material change is included until authorized approvers record written approval.

## 10. Final Acceptance Checklist

- [ ] School identity confirmed
- [ ] Sitemap approved
- [ ] Page and content inventory approved
- [ ] Omitted sections confirmed
- [ ] Nursery 1-3 names and details approved
- [ ] Admissions process and contact channels verified
- [ ] Gallery media approved and permissions confirmed
- [ ] Admissions form behavior clearly documented
- [ ] No secondary-school or unsupported claims remain
- [ ] Mobile, accessibility, direct-route, and build checks passed
- [ ] Written launch authorization received

**Final decision:** Pending
