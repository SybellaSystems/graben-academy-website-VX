# Graben Highlight Academy Website
## Developer Onboarding Guide

| Guide detail | Information |
|---|---|
| Project | Graben Highlight Academy public website |
| Application | React and TypeScript single-page frontend |
| Status | Current-repository guide |
| Related documents | [Project Charter](./PROJECT_DOCUMENTATION.md), [Statement of Work](./STATEMENT_OF_WORK.md), [SRS](./SOFTWARE_REQUIREMENTS_SPECIFICATION.md), [Software Design](./SOFTWARE_DESIGN_DOCUMENT.md), [UI/UX Design](./UI_UX_DESIGN_DOCUMENT.md) |

This guide helps a developer get the existing project running and make changes safely. The current code has a nursery/primary-focused shell and typed content model, but academy-specific nursery, primary, admissions, and contact details remain pending approval.

## Project roles

| Role | Assigned person |
|---|---|
| Project Lead | BESSORA Neema Hirwa |
| Academy Approver | Rwema Sadiki, Headmaster |
| Developer / Software Engineer (SE) | Prashant Gangwar |

Coordinate requirements, scope, and delivery with the Project Lead. Get academy content and launch approval from the Academy Approver or a delegate whose authority is confirmed in writing.

## 1. Before you start

- Use Node.js 20 or newer and npm.
- Get the latest approved project source and check the branch and worktree before editing.
- Read the Project Charter, Statement of Work, SRS, Software Design Description, and UI/UX Design Document.
- Confirm school facts and media with the academy's authorized approver. Do not publish content while its review status is pending.
- Follow the signed service agreement and applicable company governance for approval, delivery, and support decisions. Technical documentation does not override them.

## 2. Set up the project

From the repository root:

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Vite binds to `127.0.0.1` and uses port 3000. If another process already owns that port, stop the correct process or use a separately approved local port change; do not kill an unidentified process.

There is no backend, database, authentication service, CMS, or `.env` configuration required to run the current frontend.

## 3. Commands

```sh
npm run dev     # Start the local Vite development server
npm run lint    # Run TypeScript checking (tsc --noEmit)
npm run build   # Create the production build in dist/
npm run preview # Preview the built site locally
npm run clean   # Remove dist/
```

There is no test-runner script configured in `package.json`. `npm run lint` is a TypeScript check, not a component or end-to-end test suite.

## 4. Repository map

| Location | What belongs here |
|---|---|
| `src/main.tsx` | React bootstrap, `BrowserRouter`, global stylesheet |
| `src/App.tsx` | Shared page shell, route/section selection, and page composition |
| `src/components/` | Header, navigation, footer, and page sections |
| `src/data/schools.ts` | Current bundled academy profile and page data |
| `src/types.ts` | TypeScript interfaces for the current content model |
| `src/index.css` | Global styles and shared CSS |
| `assets/` | Public assets served from `/assets/` and copied into the production output |
| `src/assets/images/` | Image files held with source assets; check imports/references before adding or removing files |
| `vite.config.ts` | React/Tailwind plugins and custom public asset serving/copying |
| `index.html` | Document title, viewport, font requests, and app entry |
| `PROJECT_DOCUMENTATION.md` | Project charter and handoff context |
| `STATEMENT_OF_WORK.md` | Parties, goals, responsibilities, and service boundaries |
| `SOFTWARE_REQUIREMENTS_SPECIFICATION.md` | Product and quality requirements |
| `SOFTWARE_DESIGN_DOCUMENT.md` | Current architecture and proposed migration |
| `UI_UX_DESIGN_DOCUMENT.md` | User journeys, navigation, visual, and usability guidance |

## 5. How the current application works

1. `src/main.tsx` mounts React and wraps the app in `BrowserRouter`.
2. `src/App.tsx` reads the browser path, selects a section, and passes the bundled school config to components.
3. Page components render the content and interactions.
4. Vite produces a static build. The current custom asset plugin serves root `assets/` files in development and copies them into `dist/assets/`.

The current interface includes Home, About, Nursery & Primary, Gallery, News, and Admissions & Contact sections. The exact routes and labels are defined by the current application code and should be updated consistently when the approved site map changes.

## 6. Making common changes

### Update approved school content

1. Confirm the content with the academy approver.
2. Edit the appropriate field in `src/data/schools.ts`.
3. Keep the corresponding type consistent with `src/types.ts`.
4. Search the components for hard-coded duplicate copy; not all text is driven from the data object.
5. Verify the page in the browser at mobile and desktop widths.
6. Run `npm run lint` and `npm run build`.

The current `SchoolConfig` excludes secondary-school-only programs, outcomes, and sports fields. Nursery/primary stages, introduction, admissions, and contact details use `ReviewableContent<T>` in `src/types.ts`; keep values marked `pending-approval` until the academy approves them. Only `approved` values are rendered as school facts.

### Add or replace an image

- Obtain academy approval and permissions before adding school or student photography.
- Optimize image size and dimensions for how it appears on the page.
- Use a descriptive filename that does not contain student personal information.
- Put public `/assets/...` files in the root `assets/` directory and reference them with the matching URL.
- Add meaningful alternative text for informative images. Use empty alternative text when an image is purely decorative.
- Check that the asset is included in both development and production builds.

### Change navigation or a page

- Update the route/section selection and navigation labels together.
- Keep accessible names and current-page state meaningful.
- Test direct URL navigation, browser Back/Forward, and page refresh.
- Ensure the production host will provide the SPA entry point for supported routes.
- Keep the primary navigation concise and oriented toward parent/caregiver tasks.

### Change styling or interactions

- Reuse existing component patterns and shared styles where suitable.
- Follow the UI/UX document for responsive layout, focus, contrast, content hierarchy, and motion.
- Avoid adding dependencies, large animation effects, external requests, or abstraction layers without a clear user benefit.
- Check keyboard interaction, reduced-motion behavior, narrow viewport layout, and zoom for changed interactions.

## 7. Data, contact, and child privacy

- The site has no backend or database. Do not add a persistence or API assumption to the UI.
- The admissions form currently prepares an email/copy action in the browser; it does not transmit or store a submission. Do not change confirmation copy to suggest otherwise.
- For the nursery/primary direction, avoid collecting child names, birth dates, health information, class details, or other child data in the public frontend.
- Any online submission feature needs a separately approved privacy, security, data-retention, and operational design before implementation.
- Do not add student records, family records, analytics containing personal data, or sensitive school information to bundled content.
- Do not commit secrets, credentials, or private access URLs.
- Confirm contact details, maps, social accounts, fees, dates, claims, and policies before public release.

## 8. Required local review before requesting approval

Run:

```sh
npm run lint
npm run build
```

Then manually review:

- The changed page at mobile and desktop sizes.
- Keyboard operation, visible focus, meaningful labels, contrast, and content order.
- Direct route entry and refresh when routing is affected.
- Images, alternative text, and asset loading.
- Copy accuracy and approval status.
- Any third-party request or personal-data behavior introduced by the change.

Record known gaps honestly. A successful build alone does not demonstrate accessibility, usability, content accuracy, or production performance.

## 9. Troubleshooting

### Port 3000 is already in use

The application may already be running. Confirm the process and its working directory before stopping anything. Do not terminate an unknown process. If needed, use a temporary alternate port for local work and record the choice for the team.

### A public image is missing

Confirm the file exists under root `assets/`, the URL starts with `/assets/`, spelling and case match, and the built output contains the file. The custom plugin handles the root `assets/` directory.

### A route works through navigation but not on refresh

The production host may not be configured for SPA route fallback. Confirm the approved hosting configuration serves `index.html` for supported application paths.

### TypeScript or build fails

Read the first relevant diagnostic, check the edited type and imports, and fix the source issue. Do not hide diagnostics with broad casts or silently remove content to get a green build.

## 10. Suggested change workflow

1. Confirm the request, approver, and affected requirements.
2. Review current code and existing patterns before editing.
3. Make the smallest complete change.
4. Run TypeScript checking and a production build.
5. Perform the manual responsive/accessibility/privacy review above.
6. Request academy review for public-facing copy, imagery, policies, and brand changes.
7. Deploy only through the authorized release process and confirmed hosting access.
8. Document material design decisions and update the SRS or design documents when the intended behavior changes.

## 11. Known onboarding caveats

- Secondary-school-specific data and interface copy have been removed from the current source.
- Nursery/primary content is typed but remains pending academy approval; the data model and section labels may still change after requirements review.
- Contact and social details, location, logo, images, policies, testimonials, and statistics require academy verification before launch.
- Hosting, domain, SSL, deployment ownership, and production route fallback must be confirmed.
- Accessibility and performance targets are requirements to evaluate, not claims of achieved compliance.
