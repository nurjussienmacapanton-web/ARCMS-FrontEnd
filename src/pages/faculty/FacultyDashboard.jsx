
import { useState } from "react";
import "../../styles/FacultyDashboard.css";

function FacultyDashboard() {
  const [activePage, setActivePage] = useState("Dashboard");

  const menuItems = [
    "Dashboard",
    "Checklist & Reuse",
    "Upload & Capture",
    "Area Compilation",
    "Revisions",
    "Rating Sheet",
  ];

  return (
    <div className="faculty-dashboard">

      {/* HEADER */}
      <header className="faculty-header">
        <div>
          <h2>ARCMS</h2>
          <span>
            Accreditation Readiness and Compliance Monitoring System
          </span>
        </div>

        <div className="faculty-profile">
          <div className="profile-avatar">F</div>
          <span>CBIT Faculty</span>
        </div>
      </header>

      <div className="faculty-layout">

        {/* SIDEBAR */}
        <aside className="faculty-sidebar">
          <h3>CBIT Faculty</h3>
          <p className="sidebar-label">MAIN MENU</p>

          <nav>
            {menuItems.map((item) => (
              <button
                key={item}
                className={
                  activePage === item ? "active-menu" : ""
                }
                onClick={() => setActivePage(item)}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="sidebar-footer">
            <p>ARCMS</p>
            <span>Faculty Portal</span>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="faculty-main">

          {activePage === "Dashboard" ? (
            <>
              <div className="page-heading">
                <div>
                  <h1>Dashboard</h1>
                  <p>
                    Monitor readiness, prepare evidence, and build
                    your accreditation portfolio.
                  </p>
                </div>

                <span className="status-badge">
                  Faculty Portal
                </span>
              </div>

              {/* PROGRAM INFORMATION */}
              <section className="program-card">
                <div>
                  <span className="section-label">
                    ACADEMIC PROGRAM
                  </span>

                  <h2>
                    Bachelor of Science in Information Technology
                  </h2>

                  <p>Major in Database Systems</p>
                </div>

                <div className="program-status">
                  <span>Accreditation Level</span>
                  <strong>For Assessment</strong>
                </div>
              </section>

              {/* SUMMARY CARDS */}
              <section className="faculty-stats">

                <div className="stat-card">
                  <div className="stat-top">
                    <span>Checklist Readiness</span>
                    <span className="stat-icon">%</span>
                  </div>

                  <h2>78%</h2>
                  <span className="stat-description">
                    Overall completion
                  </span>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>Reusable Evidence</span>
                    <span className="stat-icon">F</span>
                  </div>

                  <h2>64</h2>
                  <span className="stat-description">
                    Available files
                  </span>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>Revisions Required</span>
                    <span className="stat-icon">!</span>
                  </div>

                  <h2>5</h2>
                  <span className="stat-description">
                    Items requiring attention
                  </span>
                </div>

              </section>

              {/* READINESS */}
              <section className="content-card">
                <div className="card-heading">
                  <div>
                    <h2>Accreditation Readiness</h2>
                    <p>Overall checklist completion</p>
                  </div>

                  <strong>78%</strong>
                </div>

                <div className="progress-track">
                  <div className="progress-fill"></div>
                </div>

                <div className="progress-labels">
                  <span>Evidence checklist progress</span>
                  <span>78% completed</span>
                </div>
              </section>

              {/* RECENT ACTIVITY */}
              <section className="content-card">
                <div className="card-heading">
                  <div>
                    <h2>Recent Activity</h2>
                    <p>Sample faculty activity records</p>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-dot"></div>
                  <div>
                    <strong>Evidence submitted</strong>
                    <p>Sample academic evidence submission</p>
                  </div>
                  <span className="activity-status submitted">
                    Submitted
                  </span>
                </div>

                <div className="activity-item">
                  <div className="activity-dot warning-dot"></div>
                  <div>
                    <strong>Revision requested</strong>
                    <p>One evidence item requires correction</p>
                  </div>
                  <span className="activity-status revision">
                    For Revision
                  </span>
                </div>

                <div className="activity-item">
                  <div className="activity-dot"></div>
                  <div>
                    <strong>Evidence checklist updated</strong>
                    <p>Sample checklist progress update</p>
                  </div>
                  <span className="activity-status submitted">
                    Updated
                  </span>
                </div>
              </section>
            </>
          ) : (
            <div className="page-heading">
              <div>
                <h1>{activePage}</h1>
                <p>
                  Manage your accreditation evidence and
                  faculty submissions.
                </p>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

export default FacultyDashboard;
