# ARCMS – An Accreditation Readiness Compliance Monitoring System

[![Frontend CI](https://github.com/nurjussienmacapanton-web/arcms-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/nurjussienmacapanton-web/arcms-frontend/actions/workflows/ci.yml)

**ARCMS (An Accreditation Readiness Compliance Monitoring System)** is a web-based accreditation management platform developed for the **College of Business and Information Technology (CBIT)** at **Mindanao State University at Naawan (MSU–Naawan)**.

It provides a centralized institutional workspace for the **Office of the Quality Assurance and Management System (OQAMS)**, **CBIT Faculty**, and **AACCUP Accreditors** to organize accreditation instruments, submit and verify supporting evidence, track revisions, record internal and external evaluations, and monitor readiness across **BSIT**, **BSHM**, **BSHRM**, and **BSMM**.

## Live Demo

- **Public Sign-in (Faculty & Accreditor):** https://arcms-frontend1.vercel.app/login
- **Create an Account:** https://arcms-frontend1.vercel.app/register
- **Administrator Console:** https://arcms-frontend1.vercel.app/admin/login

## Tech Stack

### Frontend (`arcms-frontend`)
- **Vue 3** (Composition API / `<script setup>`)
- **Vite 8**
- **Vue Router 5**
- **Axios** (JWT API client with built-in demo fallback)
- **Lucide Vue Next** (UI icons)
- **Vue Sonner** (toast notifications)
- **HTML5 & CSS3** (MSU–Naawan color scheme: Navy `#000080`, Gold `#FFD700`, White `#FFFFFF`)

### Backend (`arcms-backend`)
- **Node.js & Express**
- **Prisma ORM & PostgreSQL 19**
- **JWT Authentication & bcryptjs**
- **Multer** (document and image uploads up to 25 MB)

### CI/CD & Deployment
- **GitHub Actions CI** (`.github/workflows/ci.yml`) — automatically runs `npm ci`, ESLint (`npm run lint`), and Vite production build (`npm run build`) on every push and pull request to `main`
- **Vercel** — production frontend hosting with SPA routing (`vercel.json`)
- **Docker & Nginx** — containerized deployment configuration (`Dockerfile`, `nginx.conf`)

## Key Features by Role

### Authentication & Security
- Public login portal for CBIT Faculty and AACCUP Accreditors
- Separate, hidden Administrator sign-in portal (`/admin/login`) protected by route guards
- Streamlined account registration using Full Name and Institutional Email
- Password visibility (eye) toggles on Login, Registration, Forgot Password, and all Change Password modals

### CBIT Faculty Workspace
- Program accreditation readiness dashboard and progress indicators
- **Checklist & Reuse** for tracking required indicators and reusing existing valid evidence
- **Upload & Capture** supporting PDF, DOCX, JPG, and PNG uploads (up to 25 MB) with live previews and camera capture
- **Area Compilation** digital evidence library with search, filtering, and detail inspection
- **Revisions** tracking with OQAMS reviewer feedback and resubmission
- **My Profile** with personal/academic details, profile editing, and Change Password

### AACCUP Accreditor Portal
- Dashboard overview across all **10 AACCUP Accreditation Areas**
- **Assigned Programs** and area-by-area evaluation workspace
- **Evidence Review** with document previews and **Additional Evidence Requests**
- **Ratings and Feedback** tracking (5.00-point scale)
- Real-time notifications, profile editing, and Change Password

### OQAMS Administrator Console
- **Dashboard** with program readiness cards, Program Overview modal, accreditation level promotion (`Candidate Status` → `Level I` / `Level II`), and Promotion History
- **User Management** for CBIT staff, faculty, and multi-program accreditor assignments
- **Account Approval** uniting **Account Registration Requests** and **Password Reset Requests**
- **Accreditation Monitoring** across the PSV instrument with an **Incomplete Only** filter
- **Evidence Review** with viewed tracking, reviewer annotations, acceptance, and revision requests
- **Internal Rating** (1–10 scale) with live Area and Program Averages
- **Revisions** with chronological audit history and resolution tracking
- **Reports** covering Accreditation Readiness, Evidence Submission, Revision, and Program Progress
- **Checklist Administration** for adding, editing, and removing indicators per program, level, and area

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

**Project:** ARCMS – An Accreditation Readiness Compliance Monitoring System  
**Institution:** Mindanao State University at Naawan  
**College:** College of Business and Information Technology (CBIT)  
**Implementing Office:** Office of the Quality Assurance and Management System (OQAMS)
