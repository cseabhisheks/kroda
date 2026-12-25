# Kroda Infotech Services Pvt. Ltd. — Full-Stack Website Functionality & Deliverables

**Stack:** MERN (MongoDB, Express.js, React.js + Vite, Tailwind CSS, Node.js — Plain JavaScript)  
**Architecture:** Decoupled Frontend (`client/`) + Serverless-Ready REST API Backend (`server/`) with MongoDB persistence & in-memory fallback.

---

## 1. Public Website Pages & Navigation (13+ Modules)

| # | Route(s) | Page / Module | Key Features Implemented |
|---|---|---|---|
| 01 | `/` | **Home** | Auto-sliding multi-image & text Hero Banner, Company Introduction, Animated Count-Up KPIs (`5,500+`, `2,500+`, `8,000+`, `45+`), Interactive Services Showcase (8 divisions), Network Reach strip, Industries We Serve grid, Technology & Strengths, **Infinite Auto-Scrolling Client Marquee**, Life at Kroda, Contact / Quote CTA |
| 02 | `/about` | **About Us** | Company Overview, Corporate Identity (CIN), Editable Office Photo, Animated KPIs, Quick-navigation cards to sub-pages |
| 03 | `/our-mission`, `/about/mission-vision-values` | **Our Mission & Vision** | Mission & Vision cards + Strategic Pillars Driving Our Mission |
| 04 | `/our-values` | **Our Values** | Numbered Core Values list + How Our Values Operate in Practice |
| 05 | `/our-services`, `/businesses` | **Our Services** | All 8 Service Divisions overview with editable division images, direct links to every sub-service, Integrated Multi-Division Execution workflow, Custom Quote CTA |
| 06 | `/industries` | **Industries We Serve** | Industry Coverage KPI strip, detailed sector cards with editable images, **per-industry dynamic services with optional service icons/images**, Flexible Sector Engagement Models, Quote CTA |
| 07 | `/why-choose-us`, `/about/why-kroda` | **Why Choose Us** | Strength cards + Service Level Commitments (`7–14 Days` Go-Live, `2-Tier QC`, `Single SLA`) |
| 08 | `/our-approach` | **Our Approach** | 4-Step Working Process + Stage-by-Stage Deliverables & Governance |
| 09 | `/clients` | **Our Clients** | Client Delivery Impact KPI strip, dynamic category filter tabs, client cards (50% image row with aspect-ratio fit), Enterprise Governance & Case Outcomes, Proposal CTA |
| 10 | `/careers` | **Careers** | Live Job Openings fetched from MongoDB (`GET /api/careers/jobs`), Why Build Your Career at Kroda, 3-Step Hiring Process, interactive Apply Now form (`POST /api/careers/apply`) |
| 11 | `/contact` | **Contact Us** | Dynamic Registered & Admin Office addresses, official phones/emails, CIN, interactive Location Map, Enquiry form |
| 12 | `/request-a-quote` | **Request a Quote** | Business Enquiry & Quote Request form synced to backend (`POST /api/enquiries`) |
| 13 | `/services/:divisionSlug` & `/services/:divisionSlug/:subServiceSlug` | **Services Dropdown (13.1 – 13.8)** | Full hierarchy across all **8 divisions & 40+ sub-services**: Contact Centre Solutions (13.1), Field Verification & Collection (13.2), Risk & Fraud Control (13.3), HRMS & Payroll Management (13.4), Data Processing & Digitization (13.5), Document & Records Management (13.6), Third Party Logistics 3PL (13.7), IT & Financial Services (13.8) |
| 14 | `/about/leadership` | **Leadership Team** | Leadership roster cards with editable photos, roles, and focus areas |
| 15 | `/about/network` | **Pan-India Network** | National operational coverage stats & regional hub details |
| 16 | `/technology`, `/technology/verification-platform` | **Technology & Verification Platform** | In-house Android verification app showcase, 10-Step Verification Workflow, Built-in Anti-Fraud Controls, Enterprise Security & API Integrations |
| 17 | `/report-fraud`, `/grievances`, `/privacy`, `/terms` | **Trust, Compliance & Legal** | Fraud Reporting form (`POST /api/fraud-reports`), Grievance Redressal form (`POST /api/grievances`), Privacy Policy, Terms of Use |

---

## 2. Admin Panel & Content Management System (CMS)

Protected by **environment-based authentication** (`ADMIN_PASSWORD` + stateless HMAC-SHA256 signed session tokens compatible with Vercel serverless scaling).

### A. Admin Dashboard (`/admin`)
- Sticky Admin Navigation Bar (`Dashboard`, `Manage Content`, `View Live Site`, `Sign Out`) pinned cleanly below the main header.
- Live **Submissions Summary** (Enquiries & Quotes, Career Applications, Fraud Reports, Grievances).
- **Operational Footprint** & **System Health Status** (`mongodb` vs fallback, active jobs, service divisions).
- **Service Divisions Overview**, **Active Career Openings**, and **Leadership Roster** (with uploaded photos).

### B. Admin Content & Submissions Manager (`/admin/manage` & `/manage`)
1. **Submissions Inbox (`?tab=submissions`)**
   - View, filter by category/status, search, and refresh all **Enquiries & Quotes**, **Career Applications**, **Fraud Reports**, and **Grievances**.
   - Update submission workflow status (`new`, `pending`, `working`, `solved`) in real time (`PATCH /api/admin/submissions/:type/:id/status`).
2. **Contact & Offices (`?tab=contact`)**
   - Live-edit phone numbers, official emails (General, Careers, Grievance), Registered Office, Admin Office, and CIN—synced across Header, Footer, Contact, and Careers pages.
3. **Images & Hero Slides (`?tab=images`)**
   - **Hero Banner Slides**: Upload multiple images, add by URL, or remove slides for the auto-sliding Home Hero Banner.
   - **Brand & Core Pages**: Upload/remove Website Logo, About Office image, Life at Kroda image, and Technology image.
   - **Service Divisions (13.1 – 13.8)**: Upload/remove banner images for all 8 divisions.
   - Serverless-safe image storage in MongoDB (`UploadedImage` collection served via `/api/media/:id`) with no reliance on ephemeral local disk folders.
4. **Dynamic Cards, Services & Jobs (`?tab=cards`)**
   - **Industries We Serve**: Add/delete industry cards, upload/remove card images, restore hidden defaults, and **add/remove services inside each industry with per-service image upload**.
   - **Technology & Platforms**: Add/delete technology cards, upload/remove card images, restore defaults.
   - **Our Clients**: Add/delete client cards, upload/remove client logos/images, restore defaults.
   - **Careers & Jobs**: Create and delete job openings (`POST /api/admin/jobs`, `DELETE /api/admin/jobs/:id`).
   - **Leadership Team**: Add/delete leadership cards, upload/remove leader photos, restore defaults.

### C. Admin Theme & Dark Mode Customizer
- **Popup Theme Customizer** (visible only when signed in as Admin):
  - Predefined palettes + **custom 3-color picker** (`Navy`, `Blue`, `Orange` + derived Mist surface).
  - Automatic Light / Dark / Auto theme mode synced to MongoDB.
- **Public Dark Mode Toggle**: Users can toggle Dark/Light mode; dark theme automatically adapts backgrounds, borders, inputs, status badges, and high-contrast light typography.

---

## 3. UI/UX, Animations & Performance

- **Animations**: Scroll-triggered `<Reveal>` transitions, `<AnimatedCounter>` count-up KPIs, `.kroda-card-lift` hover elevations, `.animate-page-enter` route/tab transitions, and infinite client marquee (`requestAnimationFrame` with hover/touch pause and `prefers-reduced-motion` support).
- **Responsive Design**: Mobile-first drawer navigation, multi-column desktop mega-menu for Services (13.1–13.8) & About Us, responsive grids across mobile, tablet, and desktop.
- **Backend Health Monitoring**: Automatic `GET /api/health` check on initial website load via `SiteContext`, supporting separate frontend/backend deployments (`VITE_API_URL` + CORS allowlist).

---

## 4. Backend REST API Endpoints (`server/src/routes/api.js`)

- **Health & Auth:** `GET /api/health`, `POST /api/admin/login`, `POST /api/admin/logout`, `GET /api/admin/verify`
- **Site Settings & Media:** `GET /api/site-settings`, `PUT /api/site-settings` (admin), `POST /api/admin/upload-image` (admin), `GET /api/media/:id`
- **Careers & Jobs:** `GET /api/careers/jobs`, `POST /api/admin/jobs` (admin), `DELETE /api/admin/jobs/:id` (admin), `POST /api/careers/apply`
- **Lead & Compliance Submissions:** `POST /api/enquiries`, `POST /api/fraud-reports`, `POST /api/grievances`, `GET /api/admin/submissions` (admin), `PATCH /api/admin/submissions/:type/:id/status` (admin)

---

## 5. Suggested Billing Breakdown (For Client Invoicing)

You can use the module breakdown below to itemize your invoice or proposal:

1. **Core Corporate Website & Design System** — Multi-page React + Tailwind UI, Figma alignment, mega-menu navigation, responsive layout, custom animations & dark mode.
2. **8 Service Divisions & 40+ Sub-Service Pages** — Full structured hierarchy (13.1–13.8) with dynamic routing.
3. **Interactive Forms & Lead/Compliance Workflows** — Request a Quote, Contact Us, Careers Application, Fraud Reporting, and Grievance Redressal backed by MongoDB.
4. **Custom Admin Panel & Full CMS** — Serverless HMAC authentication, Submissions Inbox with status tracking, Contact/Office editor, Multi-slide Hero & Media uploader (MongoDB binary storage), Dynamic Card/Job/Industry-Service CRUD, and Live Theme Customizer.
5. **Deployment & Environment Configuration** — Decoupled Vercel/cloud deployment setup (`VITE_API_URL`, CORS, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `MONGODB_URI`).
