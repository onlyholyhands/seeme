# Portfolio Implementation Plan

## 1. Existing Architecture Summary
- **Framework**: Next.js 16.4.6 (App Router) on Node.js 26.13.0, React 19.3.0, TypeScript 5.
- **Styling**: Pre-compiled custom design system with CSS custom properties (`--bg`, `--fg`, `--panel`, `--line`, `--accent`, `--font-sans`, `--font-serif`, `--font-mono`, `--ease-juicy`) in `src/app/globals.css`.
- **Fonts**: Space Grotesk (Sans), Manrope (Serif/Display), JetBrains Mono (Mono) via `next/font/google`.
- **Interactivity & State**:
  - `AppContext.tsx`: Client-side provider managing theme accent, juicy level, language (`en` / `es`), tweaks panel.
  - Interactive components: 6-phone Hero scene with lightbox and typewriter, interactive 2D canvas wave animations, 3D card tilt, magnetic buttons, notification cards.
- **Content State**: Fully driven by SQLite + Prisma with dynamic queries and resilient baseline fallbacks.

## 2. Existing UI and Functionality to Preserve
- Complete visual layout: Navigation, Hero with phone cards, Tech Stack Marquee, About with avatar card and waving emoji, Experience with notification timeline and collapsible internship, Selected Work project cards with tags, Resume with 3D tilt skill cards and PDF actions, Contact with mega display, magnetic email CTA, social links, and footer.
- Visual token scale and dark aesthetic (`#090909`).
- Canvas wave animations and mouse-repulsion physics.
- Responsive breakpoints across mobile, tablet, and desktop.
- Dual-language support (`en` and `es`).

## 3. Database and Prisma Requirements
- **Database**: SQLite (`file:./dev.db`).
- **ORM**: Prisma (`prisma` + `@prisma/client`).
- **Models**:
  1. `AdminUser`: ID, username, passwordHash, name, createdAt, updatedAt.
  2. `SiteSettings`: Singleton storing ownerName, headline, bioEn, bioEs, location, email, statusEn, statusEs, resumeUrl, copyright, seoTitle, seoDescription.
  3. `Project`: ID, title, slug (unique), tagKey, shortDescEn, shortDescEs, fullDescEn, fullDescEs, category, status (`draft`, `published`, `archived`), isFeatured, coverImage, sortOrder, liveUrl, githubUrl, problem, approach, solution, outcomes, createdAt, updatedAt, publishedAt.
  4. `ProjectImage`: ID, projectId, url, alt, caption, sortOrder.
  5. `Skill`: ID, name, category, icon, proficiency, isFeatured, sortOrder.
  6. `ProjectSkill`: Many-to-many link between `Project` and `Skill`.
  7. `Experience`: ID, roleEn, roleEs, company, location, startDate, endDate, isCurrent, descEn, descEs, pointsEn, pointsEs, tags, sortOrder, isPublished, notifTitle, notifContent, notifApp, notifLink.
  8. `Achievement`: ID, titleEn, titleEs, descriptionEn, descriptionEs, date, category, link, sortOrder, isPublished.
  9. `Service`: ID, titleEn, titleEs, descriptionEn, descriptionEs, icon, sortOrder, isPublished.
  10. `SocialLink`: ID, platform, url, label, sortOrder, isVisible.
  11. `ContactSubmission`: ID, name, email, subject, message, status (`new`, `read`, `replied`, `archived`), createdAt.
  12. `Testimonial`: ID, authorName, roleCompany, quote, avatarUrl, sourceUrl, sortOrder, isPublished.
  13. `MediaAsset`: ID, filename, originalName, mimeType, size, url, altText, createdAt.

## 4. Admin Routes and Content Modules
- `/admin/login`: Secure credential authentication.
- `/admin`: Dashboard overview with counts (published/draft projects, skills, submissions, media), quick actions, and recent activity.
- `/admin/projects`: Project list with status filters, reordering, draft/publish actions, and creation link.
- `/admin/projects/new` & `/admin/projects/[id]`: Full project editor (title, slug, cover image, gallery, skills, content, SEO).
- `/admin/skills`: Skill management by category with sort ordering.
- `/admin/experience`: Work & education timeline management with notification card customization.
- `/admin/social-links`: Manage external profile links.
- `/admin/messages`: Contact form submission inbox with status toggles (`new`, `read`, `replied`, `archived`).
- `/admin/media`: Media library asset browser with upload and deletion safeguards.
- `/admin/settings`: Profile details, biography, contact info, SEO, and CV document management.

## 5. Image & File Storage Approach
- Storage abstraction supporting local disk (`public/uploads`) with interface adaptable to S3/Cloudflare R2.
- Server-side validation of file type, MIME type, and size limit (max 10MB).
- Unique filename generation using UUID/nanoid to prevent collisions and path traversal.
- Tracking in `MediaAsset` table with deletion checks before physical file removal.

## 6. Security Considerations
- Secure password hashing with `bcryptjs`.
- HTTP-only, secure, same-site session cookies with signed payload (`jose` JWT).
- Route protection in Next.js middleware covering `/admin/*` (excluding `/admin/login`).
- CSRF protection for state-mutating actions.
- Strict input validation with `zod`.
- Public APIs read only `published` and `isPublished` records; drafts and internal fields are never exposed.

## 7. Ordered Implementation Checklist (All Completed)
- [x] Phase 1: Repository Audit & Preservation Baseline.
- [x] Phase 2: Install Prisma & SQLite Dependencies, Define Schema, Run Migration.
- [x] Phase 3: Setup Prisma Client Singleton & Seed Script.
- [x] Phase 4: Implement Authentication, Sessions, and Middleware.
- [x] Phase 5: Implement Media Storage & Upload API.
- [x] Phase 6: Build Admin Shell, Layout, and Navigation.
- [x] Phase 7: Build Admin Modules (Dashboard, Projects, Skills, Experience, Media, Settings, Messages, Social Links).
- [x] Phase 8: Wire Public Site to Read from Database with Baseline Fallback.
- [x] Phase 9: Implement Case Study Detail Route (`/projects/[slug]`).
- [x] Phase 10: Verification, Lint, Typecheck, and Documentation (`ADMIN_GUIDE.md`, `.env.example`).
