# ARCMS – Accreditation Readiness and Compliance Monitoring System

[![Frontend CI](https://github.com/nurjussienmacapanton-web/arcms-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/nurjussienmacapanton-web/arcms-frontend/actions/workflows/ci.yml)

A web-based Accreditation Readiness and Compliance Monitoring System for the **College of Business and Information Technology (CBIT)** at **Mindanao State University at Naawan (MSU–Naawan)**.

The system helps the **Office of the Quality Assurance and Management System (OQAMS)**, **CBIT Faculty**, and **AACCUP Accreditors** manage accreditation instruments, evidence submissions, revisions, evaluations, and readiness monitoring across `BSIT`, `BSHM`, `BSHRM`, and `BSMM`.

## Live Demo

- **Public Portal (Faculty & Accreditor):** https://arcms-frontend1.vercel.app/login
- **Create an Account:** https://arcms-frontend1.vercel.app/register
- **Administrator Console:** https://arcms-frontend1.vercel.app/admin/login

## Tech Stack

### Frontend (`arcms-frontend`)
- **Vue 3** (Composition API / `<script setup>`)
- **Vite 8**
- **Vue Router 5**
- **Axios** (JWT API client with demo fallback)
- **Lucide Vue Next** (icons)
- **Vue Sonner** (toast notifications)
- **HTML5 & CSS3** (MSU–Naawan Navy `#000080`, Gold `#FFD700`, White `#FFFFFF`)

### Backend (`arcms-backend`)
- **Node.js & Express**
- **Prisma ORM & PostgreSQL 19**
- **JWT Authentication & bcryptjs**
- **Multer** (document/image evidence uploads up to 25 MB)

### CI/CD & Deployment
- **GitHub Actions CI** (`.github/workflows/ci.yml`) — automatically runs `npm ci`, ESLint (`npm run lint`), and Vite production build (`npm run build`) on every push and pull request to `main`
- **Vercel** — production frontend hosting with SPA routing (`vercel.json`)
- **Docker & Nginx** — containerized deployment configuration (`Dockerfile`, `nginx.conf`)

## Key Features by Role

- **Authentication & Security**
  - Public login for CBIT Faculty and AACCUP Accreditors
  - Separate, hidden Administrator sign-in portal (`/admin/login`) with route protection
  - Streamlined registration (Full Name + Institutional Email, no username required)
  - Password visibility (eye) toggles on Login, Registration, Forgot Password, and all Change Password modals
- **CBIT Faculty Workspace**
  - Program readiness dashboard, Checklist & Reuse tracking, Upload & Capture (PDF/DOCX/JPG/PNG + camera), Area Compilation (evidence library), Revisions, and My Profile + Change Password
- **AACCUP Accreditor Portal**
  - Assigned programs & all 10 AACCUP Areas, Evidence Review & Additional Evidence Requests, Ratings & Feedback, Notifications, and Profile + Change Password
- **OQAMS Administrator Console**
  - Program overview & accreditation level promotions (with Promotion History), User Management (including Accreditor multi-program assignments), unified Account Approval & Password Reset Requests, Accreditation Monitoring, Evidence Review & annotations, Internal Rating (1–10 scale with live averages), Revisions, Reports, Checklist Administration, and Profile + Change Password

## Project Structure

```text
src/
├── pages/
│   ├── auth/
│   │   ├── Login.vue
│   │   ├── AdminLogin.vue
│   │   └── Register.vue
│   ├── admin/
│   │   ├── AdminDashboard.vue
│   │   ├── UserManagement.vue
│   │   ├── AccountApproval.vue
│   │   ├── EvidenceReview.vue
│   │   ├── InternalRating.vue
│   │   ├── Revisions.vue
│   │   ├── Reports.vue
│   │   ├── ChecklistAdministration.vue
│   │   └── UserProfile.vue
│   ├── faculty/
│   │   ├── FacultyDashboard.vue
│   │   ├── FacultyChecklist.vue
│   │   ├── FacultyEvidenceUpload.vue
│   │   ├── FacultyEvidenceLibrary.vue
│   │   ├── FacultyRevisions.vue
│   │   ├── FacultyRatingSheet.vue
│   │   └── FacultyProfile.vue
│   └── accreditor/
│       ├── AccreditorDashboard.vue
│       └── AccreditationChecklist.vue
├── router/
│   └── index.js
├── services/
│   └── api.js
├── styles/
├── App.vue
└── main.js
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/nurjussienmacapanton-web/arcms-frontend.git
   cd arcms-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables (copy `.env.example` to `.env`):
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

---

**Project:** ARCMS  
**Institution:** Mindanao State University at Naawan  
**College:** College of Business and Information Technology (CBIT)  
**Implementing Office:** Office of the Quality Assurance and Management System (OQAMS)
