# Pach CMS & Portfolio Administrator Guide

Welcome to the **Francisco Pacheco Portfolio & Pach CMS** administrator guide. This guide explains how to start, manage, customize, back up, and deploy your full-stack portfolio platform.

---

## 1. Quick Start & Prerequisites

### Prerequisites
- **Node.js**: v20+ (tested on Node.js v26)
- **Package Manager**: npm

### Installation & Development Startup
From the project root:
```bash
cd frontend
npm install
npm run dev
```
The portfolio runs locally at:
- **Public Portfolio**: `http://localhost:3001`
- **Admin CMS**: `http://localhost:3001/admin`
- **Admin Login**: `http://localhost:3001/admin/login`

---

## 2. Default Admin Credentials

- **Username**: `admin`
- **Default Password**: `ChangeMe123!`

> [!IMPORTANT]
> Change your password immediately upon first production deployment or update `SESSION_SECRET` in `.env`.

---

## 3. Environment Variables Configuration

The `.env` file in `frontend/` contains:

```env
DATABASE_URL="file:./dev.db"
SESSION_SECRET="e9a8f2378c854125b29d4791e843a7bc305e7a9b1c2d3e4f5061728394a5b6c7"
NODE_ENV="development"
PORT=3001
```

A template is also committed at `frontend/.env.example`.

---

## 4. Database Management (Prisma & SQLite)

The platform is driven by SQLite (`frontend/prisma/dev.db`) managed via Prisma ORM.

### Seed Database
Populate default admin, verified skills, site settings, experiences, and flagship project case studies:
```bash
npm run db:seed
```

### Apply Schema Changes / Run Migrations
When adding new fields to `prisma/schema.prisma`:
```bash
npm run db:migrate
```

### Prisma Studio (Visual DB Browser)
To view and edit the raw database directly in a browser GUI:
```bash
npx prisma studio
```

---

## 5. Admin CMS Modules & Workflows

### 5.1 Dashboard Overview (`/admin`)
- Real-time counts of published projects, active skills, timeline entries, contact inquiries, and media files.
- Quick navigation shortcuts and recent submission preview.

### 5.2 Projects Management (`/admin/projects`)
- **Add / Edit Project**:
  - Title and auto-generated slug (e.g. `/projects/minerva`, `/projects/qora`).
  - Category, sort order, and featured toggle.
  - Cover image selector (from local uploads).
  - Short descriptions in English and Spanish.
  - Full Case Study Sections: **Problem & Challenge**, **Architectural Approach**, **Solution & Implementation**, and **Key Results & Outcomes**.
  - Associated skill tags from the Skills database.
  - External links: GitHub Repository and Live Demo.

### 5.3 Skills Matrix (`/admin/skills`)
- Grouped by categories: *Languages & Frameworks*, *Architecture & Paradigms*, *Tools & DevOps*, *Testing & CI/CD*.
- Set custom sort ordering and toggle whether each skill appears on the public site.

### 5.4 Experience & Timeline (`/admin/experience`)
- Add and order work experience, DevOps projects, and tech education.
- Customize the interactive mobile push notification popovers that trigger upon scrolling into view.

### 5.5 Media Library (`/admin/media`)
- Direct drag-and-drop / file upload for project mockups, cover screenshots, and PDF documents.
- Automatic storage in `frontend/public/uploads` with MIME-type and size validation (max 10MB).
- Deletion safeguards prevent deleting media that is currently linked as a project cover.

### 5.6 Contact Messages Inbox (`/admin/messages`)
- Inquiries submitted via the public contact API (`/api/contact`).
- Status workflows: mark as **Read**, **Replied**, or **Archived**.
- Direct mailto links for immediate reply from your mail client.

### 5.7 Site & Profile Settings (`/admin/settings`)
- Owner name, professional headline, location, contact email.
- English and Spanish availability status badges (e.g., *Open to work* / *Disponible*).
- Resume PDF download path.
- SEO meta title and description.
- Footer copyright statement.

### 5.8 Social Links (`/admin/social-links`)
- Add, sort, and toggle visibility for GitHub, LinkedIn, Twitter/X, and custom portfolio links.

---

## 6. Public Features & Data Flow

- **Dual-Language Switcher**: Instant EN/ES toggle preserved via client-side state in `AppContext`.
- **Canvas Wave Animation**: 2D interactive canvas physics preserved in `src/canvas/CanvasWave.ts`.
- **Hero Device Mockups**: 6-phone scene with FLIP zoom lightbox and dynamic typewriter effect.
- **Dynamic Case Studies**: Dedicated case study routes at `/projects/[slug]` populated from SQLite.
- **Fallback Architecture**: If the database is freshly initialized, public sections automatically render high-fidelity baseline data.

---

## 7. Production Deployment & Backups

### Production Build
```bash
npm run build
npm start
```

### Database Backup
Because SQLite is a single self-contained file, backups are instant and trivial:
```bash
# Backup the database file
cp frontend/prisma/dev.db frontend/prisma/dev.db.bak-$(date +%Y%m%d%H%M%S)
```

### Uploads Backup
Preserve uploaded media files:
```bash
tar -czf uploads-backup.tar.gz frontend/public/uploads/
```

### Hosting Options
- **Vercel / Cloudflare Pages**: Deploy frontend with SQLite hosted via Turso / LibSQL or migrate Prisma datasource to PostgreSQL/MySQL.
- **VPS / Docker / Fly.io / Railway**: Mount a persistent volume to `frontend/prisma` and `frontend/public/uploads` to preserve database and uploaded assets across deploys.
