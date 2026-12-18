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
- **React 19**
- **Vite 8**
- **React Router 7**
- **Axios** (JWT API client with built-in demo fallback)
- **Lucide React** (UI icons)
- **React Hot Toast** (toast notifications)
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
- **Upload & Capture Evidence** supporting PDF, DOCX, JPG, and PNG uploads (up to 25 MB) with live inline previews and camera capture
- **Area Compilation** digital evidence library with search, filtering, and detail inspection
- **Revisions** tracking with OQAMS reviewer feedback and resubmission
- **Rating Sheet & Internal Rating Outcome** displaying OQAMS internal pre-assessment scores (10-point internal average & 5-point AACCUP equivalent), area-by-area readiness progress bars, indicator evaluation outcomes, and evaluator remarks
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
│   │   ├── Login.jsx
│   │   ├── AdminLogin.jsx
│   │   └── Register.jsx
│   ├── admin/
│   │   ├── AdminDashboard.jsx
│   │   ├── UserManagement.jsx
│   │   ├── AccountApproval.jsx
│   │   ├── EvidenceReview.jsx
│   │   ├── InternalRating.jsx
│   │   ├── Revisions.jsx
│   │   ├── Reports.jsx
│   │   ├── ChecklistAdministration.jsx
│   │   └── UserProfile.jsx
│   ├── faculty/
│   │   ├── FacultyDashboard.jsx
│   │   ├── FacultyChecklist.jsx
│   │   ├── FacultyEvidenceUpload.jsx
│   │   ├── FacultyEvidenceLibrary.jsx
│   │   ├── FacultyRevisions.jsx
│   │   ├── FacultyRatingSheet.jsx
│   │   └── FacultyProfile.jsx
│   └── accreditor/
│       ├── AccreditorDashboard.jsx
│       └── AccreditationChecklist.jsx
├── services/
│   └── api.js
├── styles/
├── App.jsx
└── main.jsx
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

## Recent Updates

- Migrated frontend to **React 19 + React Router 7 + Lucide React + React Hot Toast** to align with the ARCMS SRS while preserving all features
- Standardized the official system title to **ARCMS – An Accreditation Readiness Compliance Monitoring System** across the Login page, browser tab title (`index.html`), and documentation
- Added **Rating Sheet & Internal Rating Outcome** to the Faculty workspace with OQAMS pre-assessment summary cards, area progress bars, indicator outcome table, and evaluator remarks
- Updated the Faculty upload page heading to **Upload & Capture Evidence**
- Added GitHub Actions CI workflow (`.github/workflows/ci.yml`) for automated ESLint and Vite build checks on every push and pull request to `main`
- Deployed live production frontend demo to Vercel (`https://arcms-frontend1.vercel.app`) with SPA routing (`vercel.json`)

---

**Project:** ARCMS – An Accreditation Readiness Compliance Monitoring System  
**Institution:** Mindanao State University at Naawan  
**College:** College of Business and Information Technology (CBIT)  
**Implementing Office:** Office of the Quality Assurance and Management System (OQAMS)
