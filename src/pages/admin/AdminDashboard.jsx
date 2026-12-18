
import {
  Bell,
  LogOut,
  LayoutDashboard,
  Users,
  UserCheck,
  ClipboardList,
  RefreshCw,
  Star,
  FileSearch,
  FileText,
  ChartNoAxesColumn,
  ShieldCheck,
  UserRound,
  Globe,
  Phone,
  Mail,
  X,
  ArrowRight,
  AlertCircle,
  CheckCircle,
  History,
  GraduationCap,
  AlertTriangle,
  FileCheck,
  Clock,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

import "../../styles/admin/AdminDashboard.css";
import { clearAuthSession } from "../../services/api";

import UserManagement from "./UserManagement";
import AccountApproval from "./AccountApproval";
import AccreditationChecklist from "../accreditor/AccreditationChecklist";
import Revisions from "./Revisions";
import Reports from "./Reports";
import ChecklistAdministration from "./ChecklistAdministration";
import UserProfile from "./UserProfile";
import EvidenceReview from "./EvidenceReview";
import InternalRating from "./InternalRating";

function AdminDashboard() {
  const navigate = useNavigate();
  // NOTIFICATION STATES
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAllNotifications, setShowAllNotifications] = useState(false);

  const notificationRef = useRef(null);

  const [notifications, setNotifications] = useState([
  {
    id: 1,
    title: "New evidence submitted",
    message: "A new accreditation evidence document is waiting for review.",
    time: "5 minutes ago",
    icon: FileCheck,
    read: false,
    targetPage: "Evidence Review",
  },
  {
    id: 2,
    title: "Account approval pending",
    message: "A new user registration requires administrator approval.",
    time: "30 minutes ago",
    icon: UserCheck,
    read: false,
    targetPage: "Account Approval",
  },
  {
    id: 3,
    title: "Evidence revision requested",
    message: "A document has been returned for revision.",
    time: "2 hours ago",
    icon: RefreshCw,
    read: false,
    targetPage: "Revisions",
  },
  {
    id: 4,
    title: "Review reminder",
    message: "Some submitted documents are still awaiting review.",
    time: "Yesterday",
    icon: Clock,
    read: true,
    targetPage: "Evidence Review",
  },
  {
    id: 5,
    title: "Accreditation checklist updated",
    message: "The program checklist has been updated.",
    time: "2 days ago",
    icon: ClipboardList,
    read: true,
    targetPage: "Accreditation Monitoring",
  },
]);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  // Close dropdown when clicking outside.
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Mark one notification as read.
  const markNotificationAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };
// Handle notification clicks.
const handleNotificationClick = (notification) => {
  // Mark notification as read.
  markNotificationAsRead(notification.id);

  // Navigate to the related page.
  if (notification.targetPage) {
    if (notification.targetPage === "Password Reset Requests") {
      setAccountApprovalSection("passwordResets");
      setActivePage("Account Approval");
    } else {
      if (notification.targetPage === "Account Approval") {
        setAccountApprovalSection("accounts");
      }
      setActivePage(notification.targetPage);
    }
  }

  // Close notification dropdown.
  setShowNotifications(false);
  setShowAllNotifications(false);

  // Reset selected program and modal.
  setSelectedProgram(null);
  setShowPromotionConfirm(false);
};
  // Mark all notifications as read.
  const markAllNotificationsAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const [activePage, setActivePage] = useState("Dashboard");
  const [accountApprovalSection, setAccountApprovalSection] =
    useState("accounts");
  const [selectedProgram, setSelectedProgram] = useState(null);

  const [checklistProgram, setChecklistProgram] = useState("BSIT");
  const [showIncompleteOnly, setShowIncompleteOnly] = useState(false);

  const [programLevels, setProgramLevels] = useState({
    BSIT: "Candidate Status",
    BSHM: "Candidate Status",
    BSHRM: "Candidate Status",
    BSMM: "Candidate Status",
  });

  const [showPromotionConfirm, setShowPromotionConfirm] = useState(false);
  const [promotionHistory, setPromotionHistory] = useState([]);

  const programs = ["BSIT", "BSHM", "BSHRM", "BSMM"];

  const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "User Management", icon: Users },
  { label: "Account Approval", icon: UserCheck },
  { label: "Accreditation Monitoring", icon: ClipboardList },
  { label: "Evidence Review", icon: FileSearch },
  { label: "Internal Rating", icon: Star },
  { label: "Revisions", icon: RefreshCw },
  { label: "Reports", icon: ChartNoAxesColumn },
  { label: "Checklist Administration", icon: FileText },
];

  const handleLogout = () => {
    clearAuthSession();
    navigate("/admin/login");
  };

  // Open checklist with incomplete evidence only.
  const openMissingEvidence = (program = "BSIT") => {
    setChecklistProgram(program);
    setShowIncompleteOnly(true);
    setSelectedProgram(null);
    setShowPromotionConfirm(false);
    setActivePage("Accreditation Monitoring");
  };

  // Open the complete checklist.
  const openFullChecklist = (program = "BSIT") => {
    setChecklistProgram(program);
    setShowIncompleteOnly(false);
    setSelectedProgram(null);
    setShowPromotionConfirm(false);
    setActivePage("Accreditation Monitoring");
  };

  // Open promotion confirmation.
  const openPromotionConfirmation = () => {
    if (!selectedProgram) return;
    if (programLevels[selectedProgram] === "Level I") return;

    setShowPromotionConfirm(true);
  };

  // Record program promotion.
  const handlePromotion = () => {
    if (!selectedProgram) return;

    const previousLevel = programLevels[selectedProgram];

    if (previousLevel === "Level I") {
      setShowPromotionConfirm(false);
      return;
    }

    const newLevel = "Level I";

    const promotionDate = new Date().toLocaleDateString("en-PH", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    setProgramLevels((previous) => ({
      ...previous,
      [selectedProgram]: newLevel,
    }));

    setPromotionHistory((previous) => [
      {
        id: Date.now(),
        program: selectedProgram,
        previousLevel,
        newLevel,
        date: promotionDate,
      },
      ...previous,
    ]);

    setShowPromotionConfirm(false);
    setSelectedProgram(null);
  };

  const selectedProgramLevel = selectedProgram
    ? programLevels[selectedProgram]
    : "";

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
                Accreditation Readiness Compliance
                Monitoring System
              </strong>
              <span>OQAMS Administrative Workspace</span>
            </div>
          </div>
        </div>

        <div className="admin-header-actions">
          {/* NOTIFICATIONS */}
          <div
            className="admin-notification-wrapper"
            ref={notificationRef}
          >
            <button
              type="button"
              className="admin-notification"
              aria-label={`Notifications, ${unreadCount} unread`}
              aria-expanded={showNotifications}
              onClick={() =>
                setShowNotifications((previous) => !previous)
              }
            >
              <Bell size={20} />

              {unreadCount > 0 && (
                <span className="admin-notification-badge">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div
                className="notification-dropdown"
                role="dialog"
                aria-label="Notifications"
              >
                <div className="notification-dropdown-header">
                  <h3>Notifications ({unreadCount})</h3>

                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllNotificationsAsRead}
                    >
                      Mark all as read
                    </button>
                  )}
                </div>

                <div className="notification-list">
                  {(showAllNotifications
                    ? notifications
                    : notifications.slice(0, 3)
                  ).length > 0 ? (
                    (showAllNotifications
                      ? notifications
                      : notifications.slice(0, 3)
                    ).map((notification) => {
                      const NotificationIcon = notification.icon;

                      return (
                        <button
                          type="button"
                          key={notification.id}
                          className={`notification-item ${
                            !notification.read ? "unread" : ""
                          }`}
                         onClick={() => handleNotificationClick(notification)}
                        >
                          <div className="notification-item-icon">
                            <NotificationIcon size={18} />
                          </div>

                          <div className="notification-item-content">
                            <strong>{notification.title}</strong>
                            <span>{notification.message}</span>
                            <small>{notification.time}</small>
                          </div>

                          {!notification.read && (
                            <span className="notification-unread-dot" />
                          )}
                        </button>
                      );
                    })
                  ) : (
                    <div className="notification-empty">
                      No notifications available.
                    </div>
                  )}
                </div>

                <div className="notification-dropdown-footer">
                  <button
                    type="button"
                    onClick={() =>
                      setShowAllNotifications((previous) => !previous)
                    }
                  >
                    {showAllNotifications
                      ? "Show fewer notifications"
                      : "View all notifications"}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* ADMIN PROFILE */}
          <button
            type="button"
            className="admin-profile"
            onClick={() => {
              setSelectedProgram(null);
              setActivePage("User Profile");
            }}
          >
            <div className="admin-profile-avatar">
              <UserRound size={19} />
            </div>

            <span>
              <strong>OQAMS</strong>
              <small>Administrator</small>
            </span>
          </button>

          {/* LOGOUT */}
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
            <p>Mindanao State University at Naawan</p>
          </div>

          <nav className="admin-navigation">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.label}
                  type="button"
                  className={activePage === item.label ? "active" : ""}
                  onClick={() => {
                    setSelectedProgram(null);
                    setShowPromotionConfirm(false);

                    if (item.label === "Accreditation Monitoring") {
                      setShowIncompleteOnly(false);
                    }

                    setActivePage(item.label);
                  }}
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

            <div className="sidebar-contact">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
              >
                <Globe size={14} />
                <span>MSU–Naawan Official</span>
              </a>

              <a href="tel:+639123456789">
                <Phone size={14} />
                <span>+63 912 345 6789</span>
              </a>

              <a href="mailto:oqams@msunaawan.edu.ph">
                <Mail size={14} />
                <span>oqams@msunaawan.edu.ph</span>
              </a>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="admin-main">
          <section className="admin-content">

            {activePage === "Dashboard" ? (
              <>
                <div className="admin-page-heading">
                  <h2>Accreditation Readiness Overview</h2>
                  <p>
                    Monitor evidence, reviews, and accreditation preparation.
                  </p>
                </div>

                {/* PROGRAM PREPARATION */}
                <section className="admin-section">
                  <div className="admin-section-heading">
                    <h3>Program Preparation</h3>
                    <span>Accreditation readiness monitoring</span>
                  </div>

                  <div className="admin-program-grid">
                    {programs.map((program) => (
                      <button
                        type="button"
                        className="admin-program-card"
                        key={program}
                        onClick={() => setSelectedProgram(program)}
                      >
                        <span
                          className={`program-level ${
                            programLevels[program] === "Level I"
                              ? "program-level-promoted"
                              : ""
                          }`}
                        >
                          {programLevels[program]}
                        </span>

                        <h4>{program}</h4>

                        <p>Program preparation overview</p>

                        <span className="program-card-link">
                          View program overview
                          <ArrowRight size={16} />
                        </span>
                      </button>
                    ))}
                  </div>
                </section>

                {/* PROGRAM PROMOTION HISTORY */}
                <section className="promotion-history-section">
                  <div className="promotion-history-heading">
                    <div className="promotion-history-title">
                      <h3>
                        <History size={19} />
                        Program Promotion History
                      </h3>

                      <p>
                        Record of program accreditation level changes.
                      </p>
                    </div>

                    <span className="promotion-history-count">
                      {promotionHistory.length} record(s)
                    </span>
                  </div>

                  {promotionHistory.length > 0 ? (
                    <div className="promotion-history-list">
                      {promotionHistory.map((record) => (
                        <div
                          className="promotion-history-item"
                          key={record.id}
                        >
                          <div className="promotion-history-icon">
                            <GraduationCap size={20} />
                          </div>

                          <div className="promotion-history-details">
                            <strong>{record.program}</strong>

                            <span>
                              {record.previousLevel} → {record.newLevel}
                            </span>

                            <small>{record.date}</small>
                          </div>

                          <span className="promotion-history-status">
                            <CheckCircle size={14} />
                            Promoted
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="promotion-history-empty">
                      <History size={25} />

                      <div>
                        <strong>No promotion records yet</strong>

                        <span>
                          Program status changes will appear here.
                        </span>
                      </div>
                    </div>
                  )}
                </section>

                {/* REVIEW QUEUE AND RECENT ACTIVITY */}
                <section className="admin-bottom-grid">
                  <div className="admin-panel">
                    <h3>Review Queue</h3>
                    <p>
                      Evidence and account requests requiring attention.
                    </p>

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
                    <p>
                      Latest administrative activities will appear here.
                    </p>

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
              </>
            ) : activePage === "User Management" ? (
              <UserManagement />
            ) : activePage === "Account Approval" ? (
              <AccountApproval
                key={accountApprovalSection}
                initialSection={accountApprovalSection}
              />
            ) : activePage === "Accreditation Monitoring" ? (
              <AccreditationChecklist
                initialProgram={checklistProgram}
                initialIncompleteOnly={showIncompleteOnly}
              />
              ) : activePage === "Evidence Review" ? (
            <EvidenceReview />
            ) : activePage === "Internal Rating" ? (
             <InternalRating />
            ) : activePage === "Revisions" ? (
              <Revisions />
            ) : activePage === "Reports" ? (
              <Reports />
            ) : activePage === "Checklist Administration" ? (
              <ChecklistAdministration />
            ) : activePage === "User Profile" ? (
              <UserProfile />
            ) : (
              <div className="dashboard-content">
                <h2>{activePage}</h2>
                <p>This section is not yet available.</p>
              </div>
            )}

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

      {/* PROGRAM OVERVIEW MODAL */}
      {selectedProgram && (
        <div
          className="program-modal-overlay"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="program-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="program-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="program-modal-header">
              <div>
                <span className="program-modal-label">
                  PROGRAM OVERVIEW
                </span>

                <h2 id="program-modal-title">{selectedProgram}</h2>

                <p>Accreditation preparation and monitoring</p>
              </div>

              <button
                type="button"
                className="program-modal-close"
                aria-label="Close program overview"
                onClick={() => setSelectedProgram(null)}
              >
                <X size={21} />
              </button>
            </div>

            <div className="program-modal-body">

              {/* CURRENT ACCREDITATION LEVEL */}
              <div className="program-current-level">
                <span>Current Accreditation Status</span>
                <strong>{selectedProgramLevel}</strong>

                <small>
                  This is the currently recorded status for this program.
                </small>
              </div>

              {/* EVIDENCE COMPLETION */}
              <div className="program-evidence-overview">
                <div className="program-evidence-heading">
                  <div>
                    <strong>Evidence Completion</strong>
                    <span>
                      Submitted evidence compared with checklist indicators
                    </span>
                  </div>

                  <strong className="program-evidence-percentage">
                    78%
                  </strong>
                </div>

                <div className="program-progress-track">
                  <div
                    className="program-progress-fill"
                    style={{ width: "78%" }}
                  />
                </div>

                <div className="program-progress-labels">
                  <span>7 submitted</span>
                  <span>2 missing</span>
                </div>
              </div>

              {/* EVIDENCE STATISTICS */}
              <div className="program-metrics-grid">
                <div className="program-metric">
                  <strong>7</strong>
                  <span>Submitted evidence</span>
                </div>

                <div className="program-metric">
                  <strong>2</strong>
                  <span>Missing evidence</span>
                </div>

                <div className="program-metric">
                  <strong>4</strong>
                  <span>Accepted</span>
                </div>

                <div className="program-metric">
                  <strong>2</strong>
                  <span>To review</span>
                </div>

                <div className="program-metric">
                  <strong>1</strong>
                  <span>For revision</span>
                </div>

                <div className="program-metric">
                  <strong>9</strong>
                  <span>Total indicators</span>
                </div>
              </div>

              <p className="program-sample-note">
                Sample data: the current checklist contains indicators for
                Area I only. Other areas have not yet been populated.
              </p>

              {/* VIEW MISSING EVIDENCE */}
              <button
                type="button"
                className="program-modal-action"
                onClick={() => openMissingEvidence(selectedProgram)}
              >
                <div className="program-modal-action-icon">
                  <AlertTriangle size={20} />
                </div>

                <div>
                  <strong>View Missing Evidence</strong>
                  <span>
                    Review missing, revision, and pending-review evidence.
                  </span>
                </div>

                <ArrowRight size={19} />
              </button>

              {/* PROGRAM PROMOTION */}
              {selectedProgramLevel !== "Level I" ? (
                <button
                  type="button"
                  className="program-promote-button"
                  onClick={openPromotionConfirmation}
                >
                  <GraduationCap size={19} />
                  Promote to Level I
                  <ArrowRight size={17} />
                </button>
              ) : (
                <div className="program-promoted-label">
                  <CheckCircle size={18} />
                  This program is already recorded as Level I.
                </div>
              )}

              <div className="program-modal-notice">
                <AlertCircle size={19} />

                <p>
                  Review the program's official accreditation result before
                  changing its recorded status. Promotion should only be
                  recorded after formal approval.
                </p>
              </div>

              {/* OPEN COMPLETE CHECKLIST */}
              <button
                type="button"
                className="program-modal-secondary"
                onClick={() => openFullChecklist(selectedProgram)}
              >
                Open complete checklist
                <ArrowRight size={16} />
              </button>

            </div>

            <div className="program-modal-footer">
              <span>MSU–Naawan | ARCMS</span>

              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PROMOTION CONFIRMATION */}
      {showPromotionConfirm && selectedProgram && (
        <div
          className="promotion-confirm-overlay"
          onClick={() => setShowPromotionConfirm(false)}
        >
          <div
            className="promotion-confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="promotion-confirm-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="promotion-confirm-icon">
              <GraduationCap size={27} />
            </div>

            <h3 id="promotion-confirm-title">
              Confirm Program Promotion
            </h3>

            <p>
              Are you sure you want to update{" "}
              <strong>{selectedProgram}</strong> from{" "}
              <strong>{programLevels[selectedProgram]}</strong> to{" "}
              <strong>Level I</strong>?
            </p>

            <small>
              Only continue if the program has received official approval.
              This action will add a record to the promotion history.
            </small>

            <div className="promotion-confirm-actions">
              <button
                type="button"
                className="promotion-cancel-button"
                onClick={() => setShowPromotionConfirm(false)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="promotion-confirm-button"
                onClick={handlePromotion}
              >
                Confirm Promotion
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default AdminDashboard;
