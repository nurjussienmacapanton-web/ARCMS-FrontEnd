
import {
  Bell,
  ChevronDown,
  LogOut,
  LayoutDashboard,
  Users,
  UserCheck,
  ClipboardList,
  RefreshCw,
  FileText,
  ChartNoAxesColumn,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../../styles/AdminDashboard.css";
import { useState } from "react";
import UserManagement from "./UserManagement";

function AdminDashboard() {
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("Dashboard");
  const handleLogout = () => {
    navigate("/login");
  };

  const menuItems = [
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "User Management", icon: Users },
    { label: "Account Approval", icon: UserCheck },
    { label: "Accreditation Monitoring", icon: ClipboardList },
    { label: "Revisions", icon: RefreshCw },
    { label: "Reports", icon: ChartNoAxesColumn },
    { label: "Checklist Administration", icon: FileText },
  ];

  const summaryCards = [
    {
      title: "Overall Evidence Coverage",
      value: "71%",
      description: "Sample checklist coverage",
    },
    {
      title: "Awaiting Review",
      value: "76",
      description: "Submitted evidence",
    },
    {
      title: "Missing Evidence",
      value: "232",
      description: "Checklist items without files",
    },
    {
      title: "Revisions Required",
      value: "40",
      description: "Returned for revision",
    },
  ];

  return (
    <div className="admin-dashboard">

      {/* HEADER */}
      <header className="admin-header">
        <div className="admin-brand">
          <img src="/msu-logo.png" alt="MSU-Naawan Logo" />

          <div className="admin-brand-text">
            <h1>ARCMS</h1>
            <div>
              <strong>
                Accreditation Readiness and Compliance
                Monitoring System
              </strong>
              <span>OQAMS Administrative Workspace</span>
            </div>
          </div>
        </div>

        <div className="admin-header-actions">
          <button type="button" className="admin-notification">
            <Bell size={20} />
          </button>

          <button type="button" className="admin-profile">
            <span>
              <strong>OQAMS</strong>
              <small>Administrator</small>
            </span>
            <ChevronDown size={16} />
          </button>

          <button
            type="button"
            className="admin-logout"
            onClick={handleLogout}
          >
            <LogOut size={17} />
            <span>Log out</span>
          </button>
        </div>
      </header>

      <div className="admin-body">

        {/* SIDEBAR */}
        <aside className="admin-sidebar">
          <div className="admin-institution">
            <small>INSTITUTIONAL WORKSPACE</small>
            <h3>MSU–Naawan</h3>
            <p>College of Business and Information Technology</p>
          </div>

         <nav className="admin-navigation">
  {menuItems.map((item) => {
    const Icon = item.icon;

    return (
      <button
        key={item.label}
        type="button"
        className={activePage === item.label ? "active" : ""}
        onClick={() => setActivePage(item.label)}
      >
        <Icon size={17} />
        <span>{item.label}</span>
      </button>
    );
  })}
</nav>

          <div className="admin-sidebar-footer">
            <ShieldCheck size={20} />
            <strong>Managed by OQAMS</strong>
            <p>
              Office of the Quality Assurance and Management System
            </p>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="admin-main">
          <section className="admin-content">
            {activePage === "User Management" ? (
  <UserManagement />
) : (
  <>
    {/* KEEP ALL YOUR EXISTING DASHBOARD CONTENT HERE */}
  </>
)}

            <div className="admin-page-heading">
              <h2>Accreditation Readiness Overview</h2>
              <p>
                Monitor evidence, reviews, and accreditation preparation.
              </p>
            </div>

            {/* SUMMARY CARDS */}
            <section className="admin-summary-grid">
              {summaryCards.map((card) => (
                <div className="admin-summary-card" key={card.title}>
                  <span>{card.title}</span>
                  <h3>{card.value}</h3>
                  <small>{card.description}</small>
                </div>
              ))}
            </section>

            {/* PROGRAM PREPARATION */}
            <section className="admin-section">
              <div className="admin-section-heading">
                <h3>Program Preparation</h3>
                <span>Accreditation readiness monitoring</span>
              </div>

              <div className="admin-program-grid">
                <div className="admin-program-card">
                  <span className="program-level">Candidate Status</span>
                  <h4>BSIT</h4>
                  <p>Program preparation overview</p>
                  <button type="button">Open program checklist →</button>
                </div>

                <div className="admin-program-card">
                  <span className="program-level">Candidate Status</span>
                  <h4>BSHM</h4>
                  <p>Program preparation overview</p>
                  <button type="button">Open program checklist →</button>
                </div>

                <div className="admin-program-card">
                  <span className="program-level">Candidate Status</span>
                  <h4>BSHRM</h4>
                  <p>Program preparation overview</p>
                  <button type="button">Open program checklist →</button>
                </div>

                <div className="admin-program-card">
                  <span className="program-level">Candidate Status</span>
                  <h4>BSMM</h4>
                  <p>Program preparation overview</p>
                  <button type="button">Open program checklist →</button>
                </div>
              </div>
            </section>

            {/* REVIEW QUEUE AND ACTIVITY */}
            <section className="admin-bottom-grid">
              <div className="admin-panel">
                <h3>Review Queue</h3>
                <p>Evidence and account requests requiring attention.</p>

                <div className="admin-queue-item">
                  <strong>Evidence submissions</strong>
                  <span>Awaiting review</span>
                </div>

                <div className="admin-queue-item">
                  <strong>Returned documents</strong>
                  <span>Revisions required</span>
                </div>

                <div className="admin-queue-item">
                  <strong>New account requests</strong>
                  <span>Pending approval</span>
                </div>
              </div>

              <div className="admin-panel">
                <h3>Recent Activity</h3>
                <p>Latest administrative activities will appear here.</p>

                <div className="admin-activity-item">
                  <strong>Evidence submitted</strong>
                  <small>Recent submission activity</small>
                </div>

                <div className="admin-activity-item">
                  <strong>Account registration</strong>
                  <small>New registration request</small>
                </div>

                <div className="admin-activity-item">
                  <strong>Document revision</strong>
                  <small>Updated evidence submission</small>
                </div>
              </div>
            </section>

          </section>

          {/* FOOTER */}
          <footer className="admin-footer">
            <div>
              <strong>Mindanao State University at Naawan</strong>
              <span>
                Office of the Quality Assurance and Management System
              </span>
            </div>
            <small>© 2026 MSU–Naawan</small>
          </footer>

        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
