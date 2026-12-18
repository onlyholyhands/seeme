# Personal Portfolio --- Implementation Master Specification

> **Execution target:** Antigravity\
> **Working mode:** Modify the existing repository in place\
> **Primary outcome:** A personalized, database-driven portfolio with a
> secure admin CMS\
> **Core rule:** Preserve the existing Next.js portfolio design and
> interactions. Do not redesign or rebuild the public UI unless a
> specific change is required to support the requested functionality.

------------------------------------------------------------------------

## 1. Mission and success criteria

Turn the existing Next.js portfolio into a complete, maintainable
personal portfolio platform.

The repository already contains the desired public-facing design, based
on the visual direction of [Francisco
Pacheco](https://francisco-pacheco.com/), with a dark aesthetic,
animations and an established layout. The design has already been
implemented in Next.js.

This task is **not** a request to create a new portfolio design. It is a
request to:

1.  Personalize the existing portfolio with accurate information about
    its owner.
2.  Replace hardcoded portfolio content with content managed through a
    database.
3.  Build a protected admin dashboard for managing that content.
4.  Use SQLite as the primary database through the existing Prisma
    setup, adapting it only where necessary.
5.  Ensure admin changes are reflected on the public portfolio without
    editing source code.

### Definition of done

-   Existing public UI remains visually consistent with the current
    implementation.
-   Existing animations, transitions, responsive behaviour and
    interactions continue to work.
-   Public portfolio content is loaded from the database rather than
    duplicated in hardcoded component data.
-   An authenticated administrator can create, edit, publish, unpublish,
    reorder and delete portfolio content.
-   Project images and galleries can be uploaded, replaced, reordered
    and removed.
-   Admin-only operations are protected on the server, not merely hidden
    in the UI.
-   The project can be installed, migrated, seeded, run and built using
    documented commands.
-   No fabricated biography, employment history, client, testimonial,
    project result, metric, award or achievement is published.

------------------------------------------------------------------------

## 2. Mandatory first step: audit the existing repository

Before changing files, inspect the complete project and report a concise
implementation assessment.

Inspect at least:

-   `package.json` and package manager lockfile.
-   Next.js version, router structure and TypeScript configuration.
-   Existing Prisma schema, Prisma version, generated client and
    database configuration.
-   Existing database or seed scripts.
-   Public page routes and shared components.
-   Current content sources and hardcoded arrays/objects.
-   Styling system, fonts, animation libraries and interaction code.
-   Existing image assets and how they are referenced.
-   Existing authentication, middleware and API/server-action patterns.
-   Environment variable conventions and deployment assumptions.

Then produce or update `docs/IMPLEMENTATION_PLAN.md` with:

1.  Existing architecture summary.
2.  Existing UI and functionality that must be preserved.
3.  Database and Prisma changes required.
4.  Admin routes and content modules to implement.
5.  Image-storage approach.
6.  Security considerations.
7.  Ordered implementation checklist.

**Do not stop after the audit.** Once the plan is established, proceed
with implementation unless a genuinely blocking ambiguity or destructive
operation requires approval.

### Repository preservation rules

-   Work inside the existing repository.
-   Do not scaffold a second Next.js application.
-   Do not replace the current design with a template.
-   Do not rewrite working components just to impose a preferred
    architecture.
-   Do not replace the styling system or animation library without a
    demonstrated technical need.
-   Reuse existing dependencies and conventions where practical.
-   Avoid unnecessary packages, abstractions and folder restructuring.
-   Preserve current routes and public URLs where possible.
-   If an existing Prisma setup is present, extend it rather than
    creating a parallel ORM/database layer.
-   Do not delete existing assets or content until their replacements
    have been verified.

------------------------------------------------------------------------

## 3. Professional identity and portfolio positioning

Position the owner as:

**Full-Stack Software Engineer · Product Builder · Systems-Oriented
Engineer**

The portfolio should communicate that the owner can take software
products from an idea through architecture, implementation and
deployment. It should not read like a generic list of technologies.

### Verified areas of experience to represent

Use these as the initial content foundation, subject to checking the
repository and any supplied profile material:

-   Full-stack application development.
-   Backend engineering and API design with Laravel.
-   Frontend development with React, Next.js and TypeScript.
-   Relational database design and work with PostgreSQL, MySQL and
    SQLite.
-   Multi-tenant application architecture.
-   Authentication, authorization, roles and tenant-aware access
    control.
-   Realtime application architecture using Redis and
    Socket.IO/WebSockets.
-   Deployment and self-hosted infrastructure using VPS environments and
    Coolify.
-   Object storage work involving MinIO and Cloudflare R2.
-   Product engineering: translating product requirements into working
    software.

### Technology list

Treat the following as known technologies or areas the owner has worked
with or explored. Do not imply equal mastery in every item. The admin
should allow the owner to edit skill names, categories, descriptions,
display order and optional proficiency labels.

**Languages and application development** - PHP - TypeScript -
JavaScript - SQL - HTML - CSS

**Frameworks and libraries** - Laravel - Next.js - React - Tailwind CSS

**Data and infrastructure** - PostgreSQL - MySQL - SQLite - Redis -
Prisma - Docker - Coolify - Cloudflare R2 - MinIO

**Realtime and architecture** - Socket.IO - WebSockets - REST APIs -
Multi-tenant architecture - Role-based access control - Row-level
security concepts

Do not invent certifications, years of experience, proficiency scores,
employment positions or formal qualifications. Do not assign numerical
skill ratings unless the owner provides them.

### Voice and writing style

Portfolio copy should be:

-   Clear, confident and professional.
-   Technically credible without unnecessary jargon.
-   Focused on engineering decisions, problem-solving and outcomes.
-   Written in first person where appropriate.
-   Concise enough for an elegant portfolio layout.
-   Specific rather than filled with generic claims such as "passionate
    developer" or "ninja coder".

Do not claim that the owner is an expert in every listed technology. Use
wording such as "worked with", "built with", "currently exploring" or
"areas of focus" where that is more accurate.

------------------------------------------------------------------------

## 4. Project storytelling and initial project content

### QORA --- flagship case study

QORA is a multi-tenant hotel, restaurant and eatery operations platform.
It is a strong candidate for the featured-project section.

The project can be described using verified product scope such as:

-   QR-based table access and customer ordering.
-   Tenant-scoped customer experiences and operational dashboards.
-   Menu/catalogue and image management.
-   Staff accounts and operational workflows.
-   Order routing across meal preparation, kitchen and bar workflows.
-   Customer requests and staff notifications.
-   Payment workflow and registered payment-terminal concepts.
-   Tenant-aware administration and platform-level oversight.
-   Realtime event delivery architecture being developed around Laravel,
    Redis and a Node.js Socket.IO gateway.
-   Infrastructure and deployment planning involving PostgreSQL, Coolify
    and object storage.

**Accuracy requirement:** Some of these capabilities have been designed,
some implemented and some remain planned or in progress. Inspect the
available code and ask the owner only if the implementation status
cannot be established. Label each feature accurately. Do not present
proposed architecture as shipped functionality.

Suggested case-study structure:

1.  Overview --- what QORA is and who it serves.
2.  Problem --- the operational challenges it aims to address.
3.  Approach --- product and engineering decisions.
4.  Architecture --- only components verified as implemented.
5.  Key workflows --- QR ordering, tenant isolation, staff operations
    and order handling, with implementation status made clear.
6.  Engineering challenges --- multi-tenancy, realtime communication,
    database design and deployment.
7.  Current status --- accurately labelled.
8.  Screenshots and gallery --- use existing supplied assets; do not
    fabricate screenshots.
9.  Links --- only add live links when supplied or verified.

### Other projects

Do not invent additional projects to make the portfolio look fuller.
Discover existing projects from the repository or supplied content. If
details are unavailable, create draft entries or leave the project
section ready for the owner to populate through the admin.

The project model must support multiple projects, not just QORA.

------------------------------------------------------------------------

## 5. Public portfolio content model

All content that a portfolio owner would reasonably expect to update
without a code change should be database-managed.

At minimum, support these modules:

### A. Site settings and identity

-   Site/portfolio title.
-   Owner display name.
-   Professional headline.
-   Short introduction and longer biography.
-   Location or location label (optional).
-   Availability/status message (optional).
-   Profile image/avatar.
-   Resume/CV file and download label.
-   Email/contact address.
-   Copyright text.
-   SEO title, description and social preview image.
-   Optional favicon or brand assets if the current implementation
    supports them.

### B. Homepage content

-   Hero eyebrow/label.
-   Hero heading and supporting text.
-   Primary and secondary call-to-action labels and destinations.
-   Introductory/about summary.
-   Featured-project selection and ordering.
-   Section visibility controls.
-   Optional availability or currently-working-on message.

Preserve the existing design's content structure. Only add fields that
map to real sections or useful content needs.

### C. Projects

Each project should support:

-   Title.
-   Slug, generated from title but editable.
-   Short summary.
-   Full description or case-study content.
-   Project category/type.
-   Project status: `draft`, `published` or `archived`.
-   Featured flag.
-   Cover image.
-   Multiple gallery images.
-   Technologies/skills used, linked to skill records where appropriate.
-   Role/contribution.
-   Problem, approach, solution and outcomes.
-   Live URL.
-   Source-code URL.
-   Optional case-study URL.
-   Start date and completion date (optional).
-   Sort order.
-   SEO title and description.
-   Created and updated timestamps.
-   Published timestamp.

Allow projects to be saved as drafts and previewed before publication.

### D. Skills and technologies

Each skill should support:

-   Name.
-   Category.
-   Short description (optional).
-   Optional icon identifier or image.
-   Optional proficiency label, entered by the owner rather than
    inferred.
-   Featured/visibility flag.
-   Sort order.

Allow skills to be associated with projects. Avoid storing duplicate
skill names in project text fields when a relational association is more
useful.

### E. Experience and career timeline

Support entries with:

-   Role/title.
-   Organization/client (optional).
-   Employment or engagement type (optional).
-   Location (optional).
-   Start and end dates.
-   Current-position flag.
-   Description and responsibilities.
-   Key contributions or achievements.
-   Sort order.
-   Visibility and publication status.

Do not create fictional employers or employment history. If the owner
has no formal employment entries to publish yet, the section can be
hidden or used for verified independent product-building experience.

### F. Achievements and milestones

Support manually entered achievements with:

-   Title.
-   Description.
-   Date (optional).
-   Category.
-   Related project (optional).
-   Evidence/link (optional).
-   Visibility and sort order.

Never auto-generate metrics or achievements.

### G. Services / capabilities

Allow the owner to manage service or capability entries, such as:

-   Full-stack application development.
-   Backend/API engineering.
-   Product prototyping and implementation.
-   Database and application architecture.
-   Realtime application development.
-   Deployment and infrastructure setup.

These are suggested editable entries, not claims of a formal agency. The
owner must be able to change or hide them.

### H. Social links

Support:

-   Platform/name.
-   URL.
-   Optional icon identifier.
-   Display label.
-   Sort order.
-   Visibility.

Do not invent usernames or URLs. Seed only links already present in the
repository or supplied by the owner.

### I. Contact information and enquiries

Support:

-   Public contact email.
-   Optional phone number.
-   Optional location.
-   Contact form enabled/disabled setting.
-   Contact form submissions stored in the database.
-   Submission status such as `new`, `read`, `replied` or `archived`.
-   Admin view of submissions, with safe handling of user-provided
    content.

Do not expose private admin contact details in public responses.
Validate and rate-limit public submissions. Do not promise email
delivery unless a mail provider is configured and tested.

### J. Testimonials

Create an optional testimonials module, but do not seed fake
testimonials.

Fields can include author name, role/company, quote, optional image,
source URL, visibility and sort order. Keep the section hidden when
there are no approved testimonials.

### K. Resume / downloadable documents

Allow an administrator to upload and replace a CV/resume file, set its
public label and control whether it is available publicly. Validate file
types and size.

### L. SEO and social sharing

Support per-page and per-project:

-   SEO title.
-   Meta description.
-   Canonical URL where appropriate.
-   Open Graph/social preview image.
-   Indexing visibility where appropriate.

Generate metadata from database values with sensible fallbacks. Do not
expose drafts in public metadata or sitemap.

------------------------------------------------------------------------

## 6. Admin dashboard

Create a private admin area consistent with the existing visual
language, but optimized for clarity and efficient content management.

Suggested route structure (adapt to the current App Router conventions):

``` text
/admin/login
/admin
/admin/projects
/admin/projects/new
/admin/projects/[id]
/admin/skills
/admin/experience
/admin/achievements
/admin/services
/admin/social-links
/admin/testimonials
/admin/messages
/admin/settings
/admin/media
```

### Dashboard overview

Show useful, database-derived summaries:

-   Total published projects.
-   Draft projects.
-   Total skills.
-   New contact submissions.
-   Recently updated content.
-   Quick actions to create a project or update site settings.

Do not add meaningless analytics or fabricated visitor counts. Traffic
analytics can be a future integration.

### Admin UX requirements

-   Consistent navigation and clear page titles.
-   Search, filters and pagination where lists can grow.
-   Clear empty states.
-   Loading, success and error feedback.
-   Confirmation before destructive actions.
-   Form validation with useful messages.
-   Unsaved-change protection where practical.
-   Image previews and upload progress where supported.
-   Accessible labels, keyboard navigation and focus states.
-   Responsive layout for desktop, tablet and mobile.
-   Reusable form fields, buttons, dialogs and table/list patterns.
-   Do not create a visually unrelated admin template.

### Project editor

The project editor is a core workflow and should include:

-   Basic details.
-   Rich project description/case-study fields.
-   Cover image upload.
-   Multi-image gallery management.
-   Technology selection from saved skills.
-   Project links.
-   Featured toggle.
-   Draft/published/archived status.
-   Sort order.
-   SEO fields.
-   Save draft and publish actions.
-   Preview of the public project page where practical.

Use a safe, maintained rich-text or structured-content approach only if
the existing stack needs it. Sanitize rendered content and do not trust
arbitrary HTML from the database.

### Media library

Provide a central media view to:

-   Browse uploaded images and documents.
-   Preview assets.
-   See file names and types.
-   Reuse an existing asset where practical.
-   Delete unused assets safely.
-   Prevent deleting an asset still referenced by published content, or
    clearly warn and require reassignment.

------------------------------------------------------------------------

## 7. Database and Prisma requirements

Use **SQLite with Prisma** as the primary persistence layer.

### Implementation rules

-   Inspect the current Prisma version and schema before making changes.
-   Use a SQLite datasource and a compatible Prisma provider/driver
    configuration for the installed Prisma version.
-   Do not blindly copy configuration for a different Prisma major
    version.
-   Keep the database URL configurable through environment variables.
-   Use migrations; do not rely on `db push` as the production migration
    strategy.
-   Add indexes for slugs, publication status, sort order, timestamps
    and frequently queried relations.
-   Enforce unique slugs where appropriate.
-   Use relational models for project-skill associations and
    project-gallery ordering.
-   Use transactions for multi-record operations that must succeed or
    fail together.
-   Add created/updated timestamps consistently.
-   Avoid unnecessary denormalized copies of data.
-   Ensure deleting a project does not accidentally delete shared skills
    or media used elsewhere.
-   Use explicit cascade/restrict behaviour for relations.

### Suggested logical entities

Adapt names and fields to the existing schema rather than duplicating
models:

-   `AdminUser`
-   `SiteSettings`
-   `Project`
-   `ProjectImage`
-   `Skill`
-   `ProjectSkill`
-   `Experience`
-   `Achievement`
-   `Service`
-   `SocialLink`
-   `ContactSubmission`
-   `Testimonial`
-   `MediaAsset`

Add a separate page/content model only if the existing portfolio has
editable pages that genuinely need it. Avoid building an unnecessarily
generic page builder.

### SQLite deployment note

SQLite is appropriate for this portfolio's expected content-management
workload, provided the deployment environment offers persistent storage
and the application is configured correctly.

-   Ensure the SQLite database file is stored on a persistent volume,
    not an ephemeral deployment filesystem.
-   Document backup and restore procedures.
-   Do not place the database file in a publicly served directory.
-   Consider SQLite's single-writer characteristics when choosing
    deployment topology.
-   Do not run multiple independent application instances against
    separate local SQLite files and assume they share data.
-   If deployment constraints later require multiple concurrent writers
    or horizontally scaled application instances, document a migration
    path to PostgreSQL rather than silently changing the requested
    database now.

------------------------------------------------------------------------

## 8. Image and file storage

SQLite should store metadata and file references, **not image binary
data**.

Create or preserve a small storage abstraction so the application can
use local storage during development and move to S3-compatible object
storage later without rewriting project-management logic.

### Requirements

-   Store uploaded files outside the public source-code tree where
    practical.
-   Serve public assets through controlled public URLs or a safe asset
    route.
-   Keep private admin-only files, if any, protected.
-   Validate MIME type, extension and file size on the server.
-   Generate safe unique filenames; never trust user-supplied paths.
-   Prevent path traversal and executable file uploads.
-   Support image formats appropriate for portfolio media, such as JPEG,
    PNG, WebP and AVIF where supported.
-   Support a suitable document format for CV uploads, such as PDF.
-   Store file metadata in `MediaAsset`.
-   Persist gallery ordering.
-   Delete the physical file only after confirming it is no longer
    referenced.
-   Provide image dimensions/alt text fields where useful.
-   Use Next.js image optimization appropriately, without breaking
    existing visual output.

For production, document the need for a persistent disk or S3-compatible
storage such as Cloudflare R2. Do not assume local filesystem uploads
survive redeployments on an ephemeral hosting platform.

------------------------------------------------------------------------

## 9. Authentication and security

The admin area must be genuinely protected.

### Authentication

-   Implement secure admin login using a maintained authentication
    approach compatible with the existing Next.js version.
-   Do not build a custom password system if a suitable maintained
    library is already present.
-   Hash passwords using a secure password-hashing algorithm.
-   Use secure, HTTP-only, same-site cookies for sessions where
    applicable.
-   Set `Secure` in production.
-   Expire and invalidate sessions appropriately.
-   Provide logout.
-   Do not expose password hashes, session secrets or sensitive
    configuration to client components.
-   Do not allow public self-registration.
-   Provide a safe initial-admin creation or seed workflow.
-   Never hardcode production credentials in source code or commit a
    real `.env` file.

### Authorization and request protection

-   Enforce authentication and authorization in server-side route
    handlers, server actions or the chosen server boundary.
-   Protect every create, update, delete, upload and admin-read
    operation.
-   Hiding an admin link or checking auth only in client components is
    insufficient.
-   Validate all input on the server using the project's validation
    conventions (Zod is acceptable if already used or appropriate).
-   Protect state-changing requests against CSRF according to the chosen
    authentication architecture.
-   Rate-limit login attempts and public contact submissions.
-   Use generic login failure messages to reduce account enumeration.
-   Sanitize user-generated rich text before rendering.
-   Avoid leaking stack traces or internal errors to public users.
-   Log security-relevant admin actions where proportionate.
-   Add secure headers and safe cache behaviour for admin responses.

### Secrets and setup

Provide an `.env.example` containing variable names and safe
placeholders only. Document how to generate secrets and create the first
admin account.

------------------------------------------------------------------------

## 10. Public data access and rendering

The public website should read only published and visible content.

-   Draft and archived projects must not appear in public project lists,
    featured sections, project detail routes, sitemap or metadata.
-   Hidden skills, experience, testimonials and services must remain
    hidden.
-   Public project detail pages should use stable slugs.
-   Return a proper not-found response for missing or unpublished
    project slugs.
-   Keep server-only database access out of client bundles.
-   Fetch only the fields required by each public component.
-   Avoid exposing internal database IDs or admin-only fields
    unnecessarily.
-   Use server components and server-side data access where they fit the
    existing architecture.
-   Use client components only for genuine interactive behaviour.
-   Preserve the existing animation and client-interaction boundaries.

### Cache and freshness

Admin updates should become visible on the public site promptly.

-   Use Next.js revalidation or cache invalidation appropriate to the
    installed Next.js version.
-   Invalidate relevant home, project-list and project-detail paths
    after edits.
-   Do not serve stale project data indefinitely.
-   Avoid globally disabling caching if targeted revalidation can solve
    the problem.
-   Ensure draft previews are private and never accidentally cached
    publicly.

------------------------------------------------------------------------

## 11. UI preservation and integration

This is a critical requirement.

The existing public Next.js UI is already the approved design. Treat it
as the source of truth.

Before modifying a public component:

1.  Identify where its current content comes from.
2.  Identify its props and visual states.
3.  Identify its animation and interaction dependencies.
4.  Map the content to the database model.
5.  Replace static content with typed data without changing the visual
    structure unnecessarily.

### Preserve

-   Existing layout and section order.
-   Typography, font loading and hierarchy.
-   Colours, gradients, borders and shadows.
-   Spacing and sizing.
-   Animation timing, easing and transitions.
-   Hover and scroll interactions.
-   Responsive breakpoints.
-   Existing project-card and image presentation.
-   Navigation and mobile menu behaviour.

### Permitted changes

-   Replace hardcoded content with database-backed data.
-   Add fields or content required by the owner's actual profile.
-   Add project detail/case-study pages if the current UI has a
    project-detail pattern or a natural extension of it.
-   Add admin routes and components.
-   Add loading, empty and error states that fit the design.
-   Add accessibility improvements without changing the visual identity.

If a database-driven section has no content, preserve the visual design
using a graceful empty state or hide the section according to its
visibility setting. Do not fill gaps with fake content.

------------------------------------------------------------------------

## 12. Type safety and code quality

-   Use TypeScript throughout new application code.
-   Avoid `any`; use explicit types and inferred Prisma types
    appropriately.
-   Keep database access in server-only modules.
-   Separate validation, data access and UI responsibilities without
    excessive abstraction.
-   Reuse existing component patterns.
-   Keep server/client boundaries explicit.
-   Handle expected errors gracefully.
-   Avoid duplicating query logic across pages.
-   Do not place secrets in `NEXT_PUBLIC_` variables.
-   Ensure linting, type checking and production build succeed.
-   Remove dead code only when it is clearly unused and safe to remove.

Suggested separation, adapted to the existing repository:

``` text
src/
  app/
    (public)/
    admin/
    api/                 # only if route handlers are needed
  components/
    public/
    admin/
    shared/
  lib/
    auth/
    db/
    validation/
    storage/
    queries/
    actions/
  types/
prisma/
  schema.prisma
  migrations/
  seed.ts
docs/
  IMPLEMENTATION_PLAN.md
  ADMIN_GUIDE.md
```

This is a conceptual guide, not a requirement to restructure an
already-organized repository.

------------------------------------------------------------------------

## 13. Seed data and first-run experience

Provide a safe seed process for initial portfolio settings and the first
administrator.

### Seed content

-   Seed the owner's professional positioning and technology categories
    using only the verified information in this specification.
-   Add QORA as a project entry, but mark uncertain or unfinished
    details as draft or clearly in progress.
-   Do not publish invented project metrics, testimonials, employers,
    education, certifications, dates or social URLs.
-   Use existing repository assets where their ownership and relevance
    are clear.
-   If a required profile detail is unknown, leave it blank or use a
    clearly editable placeholder that is not presented as a factual
    claim.

### Admin creation

-   Provide a documented command or setup flow to create the initial
    admin.
-   Read credentials from environment variables or prompt securely
    through a setup command.
-   Never seed a publicly known default password.
-   Make seed operations safe to rerun without creating duplicate
    records.
-   Do not overwrite admin-edited content every time the seed command
    runs.

------------------------------------------------------------------------

## 14. Testing and verification

Implement and run appropriate tests for the existing stack.

At minimum, verify:

### Authentication and authorization

-   Unauthenticated users cannot access admin pages or admin data.
-   Unauthenticated requests cannot create, update or delete content.
-   Invalid credentials are rejected.
-   Logout invalidates the session.
-   Public endpoints never return drafts or private admin data.

### Content management

-   Create, edit, publish, unpublish and delete a project.
-   Slug uniqueness and slug changes behave correctly.
-   Featured-project selection works.
-   Project ordering works.
-   Skill CRUD and project-skill associations work.
-   Experience, achievements, services and social-link management work.
-   Contact submissions are stored and manageable.
-   Testimonials remain hidden until explicitly published.

### Media

-   Valid image upload works.
-   Invalid file type and oversized file are rejected.
-   Cover image and gallery ordering persist.
-   Replacing an image updates the correct reference.
-   Referenced media cannot be accidentally deleted.
-   File URLs work after a production build.

### Public experience

-   Published content appears on the public site.
-   Admin edits are reflected after the correct cache invalidation.
-   Draft and archived content is inaccessible publicly.
-   Missing/unpublished project routes return not found.
-   Existing animations, interactions and responsive layouts still work.

### Quality gates

Run the scripts supported by the repository, such as:

``` bash
npm run lint
npx tsc --noEmit
npx prisma validate
npx prisma migrate dev
npm run build
```

Use the repository's actual package manager and scripts. Do not assume
every command exists. Fix errors introduced by the implementation and
report any pre-existing failures separately.

------------------------------------------------------------------------

## 15. Documentation and handover

Create or update:

### `docs/IMPLEMENTATION_PLAN.md`

Record the audit, architecture decisions, implementation checklist and
completion status.

### `docs/ADMIN_GUIDE.md`

Explain:

-   How to start the application.
-   How to run database migrations.
-   How to create the first administrator.
-   How to sign in.
-   How to create and publish a project.
-   How to manage project galleries.
-   How to manage skills and experience.
-   How to update biography, contact information and social links.
-   How to upload or replace a resume.
-   How to manage contact submissions.
-   How to back up and restore SQLite.
-   How to configure persistent media storage.
-   How to deploy safely.

### `.env.example`

Document required environment variables with safe placeholders.

### Final implementation report

At completion, report:

1.  What was implemented.
2.  Which existing UI components were modified and why.
3.  Database models and migrations added or changed.
4.  Admin routes and features delivered.
5.  Storage implementation and production requirements.
6.  Commands executed and their results.
7.  Any remaining limitations or owner-supplied information needed.
8.  How to run the application and access the admin.

Do not claim a test passed unless it was actually run.

------------------------------------------------------------------------

## 16. Implementation order

Follow this order to reduce risk:

1.  Audit the repository and record the current architecture.
2.  Identify the current public UI content and preserve a baseline.
3.  Confirm the installed Prisma version and SQLite compatibility.
4.  Design and implement the database schema and migrations.
5.  Implement secure admin authentication and initial-admin setup.
6.  Implement shared server-side validation and data-access patterns.
7.  Implement media storage and upload handling.
8.  Build the admin dashboard shell and navigation.
9.  Implement project and gallery management first.
10. Implement skills and project-skill relationships.
11. Implement site settings, biography, contact and social links.
12. Implement experience, achievements, services and optional
    testimonials.
13. Connect the existing public UI to published database content.
14. Implement project detail/case-study pages where needed.
15. Add cache invalidation, SEO and sitemap behaviour.
16. Test security, CRUD, uploads, public rendering and responsive
    behaviour.
17. Run lint, type checks, Prisma validation and production build.
18. Write the admin guide and final implementation report.

Do not skip the security, migration or verification steps to make the
implementation appear complete sooner.

------------------------------------------------------------------------

## 17. Explicit non-goals

Do not turn this into an unnecessarily large CMS or SaaS platform.

Unless a clear requirement emerges from the existing codebase, do not
add:

-   Multi-user admin teams or complex role hierarchies.
-   Public user accounts or registration.
-   A general-purpose drag-and-drop website builder.
-   E-commerce or payment processing.
-   Complex analytics dashboards.
-   Newsletter automation.
-   CRM functionality.
-   Microservices or a separate backend application.
-   Redis or realtime infrastructure for ordinary portfolio content
    management.
-   A second database alongside SQLite.
-   Unnecessary AI features.
-   Fake testimonials, fake traffic, fake metrics or fabricated
    achievements.

A single owner-operated admin account is sufficient for the initial
release. Keep the architecture maintainable and extensible without
implementing speculative features.

------------------------------------------------------------------------

## 18. Final instruction to Antigravity

Work as a senior full-stack engineer taking ownership of an existing
production-minded Next.js codebase.

The existing portfolio UI is already approved. Your job is to preserve
it, personalize its content accurately, and turn it into a
database-driven portfolio with a secure and practical admin CMS.

**Prioritize correctness, preservation, security, maintainability and a
complete working implementation over unnecessary novelty.**

Do not merely describe what should be done or produce pseudocode.
Inspect the repository, make the changes, run the available checks, fix
implementation errors and document the result.

When a detail is unknown, do not fabricate it. Use a safe editable
field, leave it unpublished, or ask one focused question if the missing
information blocks implementation.

The finished product should let the owner manage the portfolio's
projects, skills, biography, experience, achievements, services, images,
resume, social links, contact information and other agreed content
entirely through the admin dashboard---without editing application
source code for routine content updates.
