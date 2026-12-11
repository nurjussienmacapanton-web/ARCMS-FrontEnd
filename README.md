# ARCMS – Accreditation Readiness and Compliance Monitoring System

A web-based Accreditation Readiness and Compliance Monitoring System for the College of Business and Information Technology (CBIT) at Mindanao State University at Naawan (MSU–Naawan).

The system aims to help the Office of the Quality Assurance and Management System (OQAMS), CBIT faculty, and AACCUP accreditors manage accreditation-related documents, evidence, and preparation activities.

## Project Development Progress

### Day 1 – November 29, 2026
**Project Setup and Environment Configuration**

Activities completed:
- Created the GitHub repository for the ARCMS frontend.
- Set up the local project environment.
- Installed and configured the necessary development tools and VS Code extensions.
- Prepared the project for frontend development.
- Organized the initial project workspace.

### Day 2 – December 1, 2026
**Login Page and Administrator Dashboard Development**

Activities completed:
- Developed the ARCMS Login Page.
- Added a separate Administrator Sign-in mode.
- Created the Administrator Dashboard layout.
- Added the dashboard header, sidebar navigation, and footer.
- Added sample accreditation readiness summary cards.
- Added program preparation sections for BSIT, BSHM, BSHRM, and BSMM.
- Created the User Management interface.
- Added registered user and account request tabs.
- Added search and filtering functions for user records.
- Applied the ARCMS color scheme:
  - Navy Blue – `#000080`
  - Gold Yellow – `#FFD700`
  - White – `#FFFFFF`
- Added the MSU–Naawan logo.
- Configured application routing using React Router.
- Committed and pushed the completed changes to the GitHub `main` branch.

## Technologies and Tools

- React
- Vite
- JavaScript
- HTML
- CSS
- React Router
- Lucide React
- React Hot Toast
- Axios
- Git and GitHub
- Visual Studio Code

## Current Development Status

The project currently contains a frontend prototype with a Login Page, Administrator Dashboard, and User Management interface.

**Note:** Authentication and account management are currently frontend prototypes. Backend integration and database implementation will be handled in a future development phase.

## Project Structure

```text
src/
├── pages/
│   ├── admin/
│   │   ├── AdminDashboard.jsx
│   │   └── UserManagement.jsx
│   └── auth/
│       └── Login.jsx
│
├── styles/
│   ├── AdminDashboard.css
│   ├── Login.css
│   └── UserManagement.css
│
├── App.jsx
└── main.jsx

public/
└── msu-logo.png
```

## Getting Started

1. Clone the repository.
2. Open the project folder in Visual Studio Code.
3. Install the project dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

---

**Project:** ARCMS  
**Institution:** Mindanao State University at Naawan  
**College:** College of Business and Information Technology  
**Implementing Office:** Office of the Quality Assurance and Management System (OQAMS)