# Graben Highlight Academy website

A frontend-only school website built with React, TypeScript, and Vite. All displayed school content is bundled in `src/data/schools.ts`; the site does not require a database, backend server, or environment variables.

See [DEVELOPER_ONBOARDING.md](./DEVELOPER_ONBOARDING.md) to set up and work on the project, and [DELIVERY_BACKLOG_2026-12-07_to_2026-12-13.md](./DELIVERY_BACKLOG_2026-12-07_to_2026-12-13.md) for the dated one-week delivery plan. The [Project Charter](./PROJECT_DOCUMENTATION.md), [Statement of Work](./STATEMENT_OF_WORK.md), [SRS](./SOFTWARE_REQUIREMENTS_SPECIFICATION.md), [Software Design](./SOFTWARE_DESIGN_DOCUMENT.md), and [UI/UX Design](./UI_UX_DESIGN_DOCUMENT.md) document project scope, requirements, architecture, and user experience.

## Run locally

Requirements: Node.js 20 or newer and npm.

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The development server binds to the local machine only.

## Useful commands

```sh
npm run lint    # TypeScript check
npm run build   # Production build in dist/
npm run preview # Preview the production build locally
npm run clean   # Remove the production build output
```

## Project notes

- Update school details, navigation content, programs, and other bundled content in `src/data/schools.ts`.
- Images in the root `assets/` directory are served by Vite and copied into the production build.
- The admissions form stores inquiry details in browser local storage and prepares a pre-addressed email. It does not upload or store the passport image; visitors must attach the image manually in their email app.
- There is no backend or database integration in this project. A future team can add one when a deployment and data-handling requirement is defined.
