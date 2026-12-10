# Stephanie Eve Regoris — UI/UX Design Portfolio

Personal portfolio for UI/UX designer Stephanie Eve Regoris, based in Quezon City. The site presents selected work focused on designing clear workflows and useful interfaces for complex, everyday systems.

## Featured case studies

- **Clinic Inventory & POS** — connecting clinic inventory tracking and billing.
- **Supplier Management System** — organizing partner evaluations, compliance records, and reporting.
- **QCU Maintenance Reporting System** — helping students and campus staff report and track maintenance concerns.
- **University Student Services System** — bringing essential student services into a more accessible experience.

Each case study explains its context, problem, design approach, key decisions, and interface designs. The portfolio also includes Stephanie’s background, design focus areas, and contact links.

## Run locally

This project uses React, TypeScript, and Vite.

**Prerequisite:** Node.js

```bash
npm install
npm run dev
```

Vite serves the site at `http://localhost:3000`.

## Project commands

```bash
npm run dev      # Start the local development server
npm run lint     # Check TypeScript types
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
```

## Project structure

- `src/data/portfolioData.ts` — portfolio profile and case study content.
- `src/pages/` — home and case study pages.
- `src/components/` — shared layout and interactive case study components.
- `public/` — portfolio imagery and other static assets.

The site is configured for Vercel deployment, including a rewrite so hash-routed case studies load correctly.
