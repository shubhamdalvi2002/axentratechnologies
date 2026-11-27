# Axentra Technologies

Axentra Technologies helps businesses, startups, and organizations turn ideas into digital products and custom software solutions. The web application combines the primary corporate website with a separate Experiential Learning & Virtual Internship portal.

---

## Core Capabilities & Services

1. **Software Development** — Custom software, business management systems, workflow automation, SaaS platforms
2. **Web Development** — Business websites, web applications, e-commerce, admin dashboards, portals
3. **Mobile App Development** — Android, iOS, and cross-platform apps
4. **AI & Automation** — AI-powered apps, intelligent assistants, workflow automation, data-driven solutions
5. **ERP & CRM Solutions** — CRM pipelines, employee management, inventory, billing, and operations
6. **UI/UX & Product Design** — UI design, UX research, wireframes, interactive prototypes, product design
7. **Cloud & DevOps** — Cloud deployment, infrastructure setup, CI/CD, hosting, scalability
8. **IT Consulting & Maintenance** — System architecture, upgrades, maintenance, bug fixes, performance optimization

---

## Application Routes

### Corporate Website
- `/` — Home (hero, overview, services, tech stack, engineering principles, 7-stage process, portfolio preview, CTA, internship preview)
- `/services` and `/services/:slug` — Detailed view of all 8 service categories
- `/portfolio` — Project showcase (reads from `src/data/projects.ts`)
- `/about` — Vision, mission, engineering philosophy, and quality commitment
- `/contact` — Start a Project inquiry form (supports `?service=<slug>` pre-selection)
- `/privacy` and `/terms` — Legal information pages

### Internship Portal (`/internships`)
- `/internships` — Internship program gateway (overview, durations, roadmap, FAQs, apply CTA)
- `/internships/domains` — Catalog of 30 domain tracks (`src/data/mockData.ts`)
- `/internships/domains/:id` — Interactive domain detail & task workspace
- `/internships/certificates` — Certificate verification lookup
- `/internships/how-it-works` — 4-step experiential learning process

*(Legacy paths `/domains`, `/domains/:id`, `/certificates`, and `/how-it-works` redirect cleanly to `/internships/*`.)*

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Motion, Lucide React, Canvas Confetti
- **Routing**: Zero-dependency History API router (`src/lib/router.tsx`) with SPA rewrites (`vercel.json`)
- **Backend / Serverless**:
  - `api/contact.ts` — Vercel serverless function using the Resend HTTP API
  - `server.ts` — Express server for AI Studio / local Node preview (`/api/health`, `/api/contact`, `/api/ai-review-task`)

---

## Environment Variables

Configure these in `.env` locally (never commit `.env`), in **Vercel Project Settings -> Environment Variables**, or in **AI Studio Secrets**:

| Variable | Required For | Description |
| :--- | :--- | :--- |
| `RESEND_API_KEY` | Contact form email delivery | Resend API key used server-side by `/api/contact` |
| `CONTACT_TO_EMAIL` | Contact form email delivery | Recipient inbox (e.g. `team.axentratechnologies@gmail.com`) |
| `CONTACT_FROM_EMAIL` | Contact form email delivery | Verified sender address in Resend (e.g. `Axentra Website <noreply@yourdomain.com>`) |
| `GEMINI_API_KEY` | `/api/ai-review-task` (Express preview) | Server-side Gemini API key (optional; not run on static Vercel builds) |

*Note: If `RESEND_API_KEY` is not configured, `/contact` gracefully falls back to a prefilled `mailto:` draft.*

---

## Local Development

```bash
npm install
npm run dev
```

The app runs on `http://localhost:3000`.

### Lint & Build Verification

```bash
npm run lint
npm run build
```

---

## Vercel Deployment Steps

1. Push your repository to GitHub and import it in Vercel.
2. **Framework Preset**: Vite
3. **Build Command**: `vite build` (or `npm run build`; Vercel serves static `dist/` + serverless `api/contact.ts`)
4. **Output Directory**: `dist`
5. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in Vercel Environment Variables.
6. `vercel.json` is already included so client-side routes (`/services`, `/internships/domains`, etc.) resolve cleanly on refresh.

---

## Project Structure

```text
├── api/
│   └── contact.ts             # Vercel serverless endpoint (Resend HTTP API)
├── src/
│   ├── components/
│   │   ├── ui/                # Corporate primitives (Button, Container, Section, Reveal, ServiceCard, SectionHeading)
│   │   ├── CorporateHeader.tsx
│   │   ├── CorporateFooter.tsx
│   │   ├── InternshipWorkspaceLayout.tsx
│   │   ├── PageMeta.tsx
│   │   └── ...                # Preserved internship components (DomainGrid, DomainDetailPage, CertificateSection, etc.)
│   ├── data/
│   │   ├── company.ts         # Verified company contact & social constants
│   │   ├── services.ts        # 8 IT service definitions
│   │   ├── projects.ts        # Typed portfolio items (empty placeholder ready for real projects)
│   │   ├── team.ts            # Typed team profiles (hidden while empty)
│   │   └── mockData.ts        # 30 internship domain tracks, tasks & certificates
│   ├── lib/
│   │   ├── router.tsx         # History API router & Link component
│   │   └── storage.ts         # Browser localStorage persistence for internship progress
│   ├── pages/                 # HomePage, ServicesPage, PortfolioPage, AboutPage, ContactPage, InternshipsLandingPage, LegalPage
│   ├── App.tsx
│   └── index.css              # Global Tailwind v4 + isolated .corp-theme tokens
├── server.ts                  # Express dev/preview server
└── vercel.json                # SPA fallback rewrites
```
