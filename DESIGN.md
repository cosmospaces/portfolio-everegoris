# Portfolio design notes

## Existing identity

- Dark portfolio surfaces: `#0a0a0a` page background, `#121212` panels, and `#222222` borders.
- Plus Jakarta Sans for interface and portfolio copy; Anonymous Pro for compact metadata.
- Neutral text hierarchy, compact uppercase metadata, and rounded 16–24px containers.
- Case studies use a centered `max-w-6xl` column, a bordered project image, and the existing responsive spacing and gallery lightbox.
- Case study navigation uses a compact, flat previous/next split row with full project titles and directional arrows, not separate cards.
- Works projects stay in one horizontal scroll rail; a right-edge fade and next arrow signal more cards, with the arrow always visible on smaller screens and revealed on desktop hover or focus.
- Supplier Management is pinned first as requested; remaining projects are ordered newest year first.
- Keep new case studies inside the shared `ProjectData` and `CaseStudyPage` patterns. Do not add a second visual system.

## Supplier Management System

- Surface: portfolio case study (Experience).
- Primary action: browse the two role-specific workspaces and how their evaluation records connect.
- Reuse: current project card, hash routing, case study layout, footer, typography, colors, and gallery behavior.
- Content source: the supplied Supplier Management System brief; no metrics or outcomes added.
- Required assets: a cover photo and ten interface screens, ordered as seven management/admin views followed by three employee views. The admin dashboard module contains three ordered screens; its first screen is the gallery preview.

## Replaceable image slots

- Cover and Works thumbnail: `public/supplier-management/cover.png`
- Management dashboard temporary text placeholders: `public/supplier-management/dashboard-admin-01-placeholder.svg`, `dashboard-admin-02-placeholder.svg`, and `dashboard-admin-03-placeholder.svg`
- Partner directory: `public/supplier-management/partner-directory-placeholder.svg`
- Evaluations: `public/supplier-management/evaluations-placeholder.svg`
- Analytics and rankings: `public/supplier-management/analytics-placeholder.svg`
- Document tracker: `public/supplier-management/document-tracker-placeholder.svg`
- Reports and presentations: `public/supplier-management/reports-placeholder.svg`
- Account and access management: `public/supplier-management/account-access-placeholder.svg`
- Employee dashboard: `public/supplier-management/employee-dashboard-placeholder.svg`
- Assigned evaluations: `public/supplier-management/assigned-evaluations-placeholder.svg`
- Evaluation form and submission: `public/supplier-management/evaluation-form-placeholder.svg`

When replacing a screenshot, change the matching `thumbnail`, `heroImage`, or `finalDesigns[].image` path in `src/data/portfolioData.ts` to the new filename.
The supplied chat images are visible references, but their original image data is unavailable to this workspace. The admin dashboard gallery therefore uses clearly labeled temporary placeholders in the supplied order.
The reference screen greeting belongs to the employee workspace. Keep it distinct from the administrator dashboard and refer to it generically in portfolio copy.
