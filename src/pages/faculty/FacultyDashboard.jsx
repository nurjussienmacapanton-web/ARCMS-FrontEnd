
import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/faculty/FacultyDashboard.css";
import { clearAuthSession, getStoredUser } from "../../services/api";
import FacultyEvidenceUpload from "./FacultyEvidenceUpload";
import FacultyEvidenceLibrary from "./FacultyEvidenceLibrary";
import FacultyRevisions from "./FacultyRevisions";
import FacultyChecklist from "./FacultyChecklist";
import FacultyProfile from "./FacultyProfile";
import FacultyRatingSheet from "./FacultyRatingSheet";

const menuItems = [
  { name: "Dashboard", icon: "dashboard" },
  { name: "Checklist & Reuse", icon: "checklist" },
  { name: "Upload & Capture", icon: "upload" },
  { name: "Area Compilation", icon: "folder" },
  { name: "Revisions", icon: "refresh" },
  { name: "Rating Sheet", icon: "star" },
];

function Icon({ name, size = 18 }) {
  const icons = {
    dashboard: <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>,
    checklist: <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4V2h6v2M9 10h6M9 14h6M9 18h4" />
    </>,
    upload: <>
      <path d="M12 16V4m-5 5 5-5 5 5" />
      <path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
    </>,
    folder: <>
      <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M3 10h18" />
    </>,
    refresh: <>
      <path d="M20 7v5h-5" />
      <path d="M4 17v-5h5" />
      <path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2" />
    </>,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z" />,
    bell: <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </>,
    user: <>
      <path d="M20 21a8 8 0 0 0-16 0" />
      <circle cx="12" cy="8" r="4" />
    </>,
    shield: <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />,
    clock: <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>,
    file: <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M8 13h8M8 17h8" />
    </>,
    check: <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-6" />
    </>,
    alert: <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5m0 3h.01" />
    </>,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

export default function FacultyDashboard() {
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("Dashboard");
  const [showProfile, setShowProfile] = useState(false);

  const storedUser = getStoredUser();
  const [facultyUser, setFacultyUser] = useState({
    fullName: storedUser?.fullName || "Juan Dela Cruz",
    employeeId: storedUser?.employeeId || "CBIT-2026-001",
    department: storedUser?.department || "Information Technology",
    program: storedUser?.program || "BSIT",
    institution: storedUser?.institution || "MSU–Naawan",
    role: "Faculty",
  });

  const facultyInitials = useMemo(
    () =>
      facultyUser.fullName
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p.charAt(0).toUpperCase())
        .join("") || "JD",
    [facultyUser.fullName]
  );

  const handleProfileUpdated = useCallback((updatedUser) => {
    setFacultyUser((prev) => ({
      ...prev,
      fullName: updatedUser.fullName || prev.fullName,
      department: updatedUser.department || prev.department,
      program: updatedUser.program || prev.program,
    }));
  }, []);

  const handleLogout = () => {
    clearAuthSession();
    navigate("/login");
  };

  return (
    <div className="faculty-dashboard">
      <header className="faculty-header">
        <div className="faculty-brand">
          <img
            src="/msu-logo.png"
            alt="MSU-Naawan Logo"
            className="faculty-logo"
          />
          <h1>ARCMS</h1>
          <div className="faculty-brand-description">
            <span>
              Accreditation Readiness Compliance Monitoring System
            </span>
            <small>CBIT Faculty Workspace</small>
          </div>
        </div>

        <div className="faculty-header-actions">
          <button
            type="button"
            className="faculty-notification"
            title="Notifications"
            aria-label="Notifications"
            onClick={() => setActivePage("Notifications")}
          >
            <Icon name="bell" size={20} />
            <span>3</span>
          </button>

          
<div className="faculty-profile-container">
  <button
    type="button"
    className="faculty-account"
    onClick={() => setShowProfile(!showProfile)}
    aria-expanded={showProfile}
  >
    <Icon name="user" size={24} />
    <div>
      <strong>{facultyUser.fullName}</strong>
      <small>Faculty Member</small>
    </div>
  </button>

  {showProfile && (
    <div className="faculty-profile-dropdown">
      <div className="faculty-profile-heading">
        <div className="faculty-profile-avatar">{facultyInitials}</div>
        <div>
          <strong>{facultyUser.fullName}</strong>
          <span>CBIT Faculty Member</span>
        </div>
      </div>

      <div className="faculty-profile-details">
        <div>
          <span>Employee ID</span>
          <strong>{facultyUser.employeeId}</strong>
        </div>
        <div>
          <span>Department</span>
          <strong>{facultyUser.department}</strong>
        </div>
        <div>
          <span>Program</span>
          <strong>{facultyUser.program}</strong>
        </div>
        <div>
          <span>Institution</span>
          <strong>{facultyUser.institution}</strong>
        </div>
        <div>
          <span>Account Role</span>
          <strong>{facultyUser.role}</strong>
        </div>
      </div>

      <button
        type="button"
        className="faculty-profile-view"
        onClick={() => {
          setShowProfile(false);
          setActivePage("My Profile");
        }}
      >
        <Icon name="user" size={16} />
        View Profile
      </button>
    </div>
  )}
</div>
            <button
            type="button"
            className="faculty-logout"
            onClick={handleLogout}
            title="Log out"
            aria-label="Log out"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5" />
              <path d="M10 17l5-5-5-5" />
              <path d="M15 12H3" />
            </svg>
            <span>Log out</span>
          </button>
        </div>
      </header>

      <div className="faculty-layout">
        <aside className="faculty-sidebar">
          <div className="faculty-sidebar-heading">
            <span>INSTITUTIONAL WORKSPACE</span>
            <h2>MSU–Naawan</h2>
            <p>Mindanao State University at Naawan</p>
          </div>

          <nav className="faculty-navigation">
            {menuItems.map((item) => (
              <button
                key={item.name}
                type="button"
                className={activePage === item.name ? "active-menu" : ""}
                onClick={() => setActivePage(item.name)}
              >
                <Icon name={item.icon} size={17} />
                <span>{item.name}</span>
              </button>
            ))}
          </nav>

          <div className="faculty-sidebar-footer">
            <Icon name="shield" size={20} />
            <strong>Managed by OQAMS</strong>
            <p>
              Office of the Quality Assurance and Management System
            </p>
            <span>MSU–Naawan Official Workspace</span>
          </div>
        </aside>

        <main className="faculty-main">
          {activePage === "Dashboard" ? (
            <>
              <div className="faculty-page-heading">
                <div>
                  <h2>Dashboard</h2>
                  <p>
                    Monitor readiness, prepare evidence, and build your
                    accreditation portfolio.
                  </p>
                </div>

              </div>

              <section className="faculty-program-card">
                <div>
                  <span className="faculty-section-label">
                    ACADEMIC PROGRAM
                  </span>
                  <h3>
                    Bachelor of Science in Information Technology
                  </h3>
                  <p>Major in Database Systems</p>
                </div>
                <div className="faculty-program-status">
                  <span>Accreditation Level</span>
                  <strong>For Assessment</strong>
                </div>
              </section>

              <section className="faculty-stats">
                <div className="faculty-stat-card">
                  <div className="faculty-stat-top">
                    <span>Checklist Readiness</span>
                    <span className="faculty-stat-icon">%</span>
                  </div>
                  <h3>78%</h3>
                  <p>Overall completion</p>
                </div>

                <div className="faculty-stat-card">
                  <div className="faculty-stat-top">
                    <span>Reusable Evidence</span>
                    <span className="faculty-stat-icon">
                      <Icon name="file" size={17} />
                    </span>
                  </div>
                  <h3>64</h3>
                  <p>Available files</p>
                </div>

                <div className="faculty-stat-card">
                  <div className="faculty-stat-top">
                    <span>Revisions Required</span>
                    <span className="faculty-stat-icon">
                      <Icon name="alert" size={17} />
                    </span>
                  </div>
                  <h3>5</h3>
                  <p>Items requiring attention</p>
                </div>
              </section>

              <section className="faculty-content-card">
                <div className="faculty-card-heading">
                  <div>
                    <h3>
                      <Icon name="checklist" size={18} />
                      Accreditation Readiness
                    </h3>
                    <p>Overall checklist completion</p>
                  </div>
                  <strong>78%</strong>
                </div>
                <div className="faculty-progress-track">
                  <div className="faculty-progress-fill" />
                </div>
                <div className="faculty-progress-labels">
                  <span>Evidence checklist progress</span>
                  <span>78% completed</span>
                </div>
              </section>

              <section className="faculty-content-card">
                <div className="faculty-card-heading">
                  <div>
                    <h3>
                      <Icon name="clock" size={18} />
                      Recent Activity
                    </h3>
                    <p>Sample faculty activity records</p>
                  </div>
                </div>

                <div className="faculty-activity-item">
                  <Icon name="check" size={19} />
                  <div>
                    <strong>Evidence submitted</strong>
                    <p>Sample academic evidence submission</p>
                  </div>
                  <span className="faculty-activity-status">
                    Submitted
                  </span>
                </div>

                <div className="faculty-activity-item">
                  <Icon name="alert" size={19} />
                  <div>
                    <strong>Revision requested</strong>
                    <p>One evidence item requires correction</p>
                  </div>
                  <span className="faculty-activity-status revision">
                    For Revision
                  </span>
                </div>

                <div className="faculty-activity-item">
                  <Icon name="file" size={19} />
                  <div>
                    <strong>Evidence checklist updated</strong>
                    <p>Sample checklist progress update</p>
                  </div>
                  <span className="faculty-activity-status">
                    Updated
                  </span>
                </div>
              </section>

              <p className="faculty-demo-note">
                Note: Dashboard figures and activity records are
                demonstration data and are not actual accreditation results.
              </p>
            </>
          ) : activePage === "Checklist & Reuse" ? (
            <FacultyChecklist /> 
          ) : activePage === "Upload & Capture" ? (
            <FacultyEvidenceUpload />
          ) : activePage === "Area Compilation" ? (
            <FacultyEvidenceLibrary />
          ) : activePage === "Revisions" ? (
            <FacultyRevisions />
          ) : activePage === "Rating Sheet" ? (
            <FacultyRatingSheet />
          ) : activePage === "My Profile" ? (
            <FacultyProfile onProfileUpdated={handleProfileUpdated} />
          ) : ( 
            <div className="faculty-page-heading">
              <div>
                <h2>{activePage}</h2>
                <p>
                  Manage your accreditation evidence and faculty submissions.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>

      <footer className="faculty-footer">
        <div>
          <strong>Mindanao State University at Naawan</strong>
          <span>
            Office of the Quality Assurance and Management System
          </span>
        </div>
        <span>© 2026 MSU–Naawan</span>
      </footer>
    </div>
  );
}
