
import { useState } from "react";
import {
  LayoutDashboard,
  ClipboardList,
  FileSearch,
  Star,
  UserRound,
  Bell,
  Menu,
  X,
  ArrowRight,
  ArrowLeft,
  FileText,
  Eye,
  CheckCircle,
  Clock,
  Send,
  LogOut,
  Edit,
  Save,
  User,
  Mail,
  Phone,
  Lock,
  Calendar,
  Building2,
  Check,
  XCircle,
} from "lucide-react";

import "../../styles/AccreditorDashboard.css";

const initialAreas = [
  { id: 1, name: "Area I", title: "Vision, Mission, Goals and Objectives" },
  { id: 2, name: "Area II", title: "Faculty" },
  { id: 3, name: "Area III", title: "Curriculum and Instruction" },
  { id: 4, name: "Area IV", title: "Support to Students" },
  { id: 5, name: "Area V", title: "Research" },
  { id: 6, name: "Area VI", title: "Extension and Community Involvement" },
  { id: 7, name: "Area VII", title: "Library" },
  { id: 8, name: "Area VIII", title: "Physical Plant and Facilities" },
  { id: 9, name: "Area IX", title: "Laboratories" },
  { id: 10, name: "Area X", title: "Administration" },
];

const sampleEvidence = {
  1: [
    {
      id: 1,
      name: "Vision and Mission Statement.pdf",
      type: "PDF",
      submittedBy: "CBIT Faculty",
      date: "December 10, 2026",
      status: "Submitted",
    },
    {
      id: 2,
      name: "Program Objectives.pdf",
      type: "PDF",
      submittedBy: "CBIT Faculty",
      date: "December 10, 2026",
      status: "Submitted",
    },
  ],
  2: [
    {
      id: 3,
      name: "Faculty Profile.pdf",
      type: "PDF",
      submittedBy: "CBIT Faculty",
      date: "December 11, 2026",
      status: "Submitted",
    },
  ],
  3: [
    {
      id: 4,
      name: "Curriculum Documents.pdf",
      type: "PDF",
      submittedBy: "CBIT Faculty",
      date: "December 11, 2026",
      status: "Submitted",
    },
  ],
};

const initialProfile = {
  name: "Angela Ramos",
  email: "angela.ramos@example.com",
  phone: "Not provided",
  position: "AACCUP Accreditor",
  assignedProgram: "BSIT",
  institution: "Mindanao State University at Naawan",
};

function AccreditorDashboard() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [selectedProgram, setSelectedProgram] = useState("");
  const [selectedArea, setSelectedArea] = useState(null);

  const [showNotifications, setShowNotifications] = useState(false);

  const [profile, setProfile] = useState(initialProfile);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState(initialProfile);

  const [selectedDocument, setSelectedDocument] = useState(null);

  const [requestDocument, setRequestDocument] = useState("");
  const [requestReason, setRequestReason] = useState("");
  const [evidenceRequests, setEvidenceRequests] = useState([]);

  const [areaRatings, setAreaRatings] = useState({});
  const [evaluationRating, setEvaluationRating] = useState("");
  const [evaluationFeedback, setEvaluationFeedback] = useState("");

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New Evidence Submitted",
      message:
        "New supporting evidence has been submitted for BSIT Area I.",
      time: "5 minutes ago",
      read: false,
    },
    {
      id: 2,
      title: "Evidence Request Update",
      message: "OQAMS has received your request for additional evidence.",
      time: "30 minutes ago",
      read: false,
    },
    {
      id: 3,
      title: "Review Reminder",
      message: "You have pending evidence to review under BSIT.",
      time: "1 hour ago",
      read: false,
    },
  ]);

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Assigned Programs", icon: ClipboardList },
    { name: "Evidence Review", icon: FileSearch },
    { name: "Ratings and Feedback", icon: Star },
    { name: "Profile", icon: UserRound },
  ];

  const areas = initialAreas;

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const completedReviewsCount = Object.keys(areaRatings).length;
  const pendingReviewsCount = areas.length - completedReviewsCount;

  const handleNavigation = (page) => {
    setActivePage(page);
    setSelectedArea(null);
    setSidebarOpen(false);
    setShowNotifications(false);

    if (page !== "Assigned Programs" && page !== "Dashboard") {
      setSelectedProgram("BSIT");
    }
  };

  const openProgram = () => {
    setSelectedProgram("BSIT");
    setSelectedArea(null);
    setActivePage("Assigned Programs");
  };

  const openArea = (area) => {
    setSelectedArea(area);

    const existingEvaluation = areaRatings[area.id];

    setEvaluationRating(
      existingEvaluation ? String(existingEvaluation.rating) : ""
    );

    setEvaluationFeedback(
      existingEvaluation ? existingEvaluation.feedback : ""
    );

    setActivePage("Evidence Review");
  };

  const goBackToAreas = () => {
    setSelectedArea(null);
    setActivePage("Assigned Programs");
  };

  const markNotificationRead = (id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );

    setShowNotifications(false);
    setActivePage("Assigned Programs");
    setSelectedProgram("BSIT");
    setSelectedArea(null);
  };

  const markAllNotificationsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const dismissNotification = (id) => {
    setNotifications((previous) =>
      previous.filter((notification) => notification.id !== id)
    );
  };

  const handleEvidenceRequest = (event) => {
    event.preventDefault();

    if (!requestDocument.trim() || !requestReason.trim()) {
      alert("Please complete all evidence request fields.");
      return;
    }

    if (!selectedArea) return;

    const newRequest = {
      id: Date.now(),
      area: selectedArea.id,
      areaName: selectedArea.name,
      document: requestDocument.trim(),
      reason: requestReason.trim(),
      status: "Pending",
      date: new Date().toLocaleDateString(),
    };

    setEvidenceRequests((previous) => [...previous, newRequest]);

    setRequestDocument("");
    setRequestReason("");

    alert("Evidence request submitted successfully!");
  };

  const handleSubmitEvaluation = (event) => {
    event.preventDefault();

    if (!selectedArea) return;

    if (!evaluationRating || !evaluationFeedback.trim()) {
      alert("Please provide a rating and feedback.");
      return;
    }

    const rating = Number(evaluationRating);

    if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
      alert("Please enter a rating between 1.00 and 5.00.");
      return;
    }

    const evaluation = {
      areaId: selectedArea.id,
      areaName: selectedArea.name,
      rating,
      feedback: evaluationFeedback.trim(),
      evaluatorName: profile.name,
      status: "Completed",
      submittedAt: new Date().toLocaleString(),
    };

    setAreaRatings((previous) => ({
      ...previous,
      [selectedArea.id]: evaluation,
    }));

    alert(`Evaluation for ${selectedArea.name} submitted successfully!`);
  };

  const handleProfileChange = (event) => {
    const { name, value } = event.target;

    setProfileForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleProfileSave = (event) => {
    event.preventDefault();

    if (!profileForm.name.trim() || !profileForm.email.trim()) {
      alert("Name and email are required.");
      return;
    }

    setProfile(profileForm);
    setEditingProfile(false);

    alert("Profile updated successfully!");
  };

  const currentEvidence = selectedArea
    ? sampleEvidence[selectedArea.id] || []
    : [];

  return (
    <div className="accreditor-dashboard">

      {/* SIDEBAR */}
      <aside
        className={`accreditor-sidebar ${
          sidebarOpen ? "active" : ""
        }`}
      >
        <div className="accreditor-sidebar-header">
          <div className="accreditor-logo">
            <img src="/msu-logo.png" alt="MSU–Naawan Logo" />
          </div>

          <div>
            <h2>ARCMS</h2>
            <p>Accreditor Portal</p>
          </div>

          <button
            className="accreditor-close-sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="accreditor-sidebar-label">
          MAIN MENU
        </div>

        <nav className="accreditor-navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`accreditor-nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => handleNavigation(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="accreditor-sidebar-bottom">
          <div className="accreditor-user-mini">
            <div className="accreditor-user-avatar">
              {profile.name.charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{profile.name}</strong>
              <span>{profile.position}</span>
            </div>
          </div>

          <button
            className="accreditor-logout-button"
            onClick={() => alert("Logout functionality will be connected later.")}
          >
            <LogOut size={18} />
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="accreditor-main">

        {/* HEADER */}
        <header className="accreditor-header">
          <div className="accreditor-header-left">
            <button
              className="accreditor-menu-button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <Menu size={22} />
            </button>

            <div>
              <h2>Accreditor Dashboard</h2>
              <p>Accreditation Readiness Compliance Monitoring System</p>
            </div>
          </div>

          <div className="accreditor-header-right">
            <div className="accreditor-notification-wrapper">
              <button
                className="accreditor-notification-button"
                onClick={() =>
                  setShowNotifications(!showNotifications)
                }
              >
                <Bell size={21} />

                {unreadCount > 0 && (
                  <span className="accreditor-notification-badge">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="accreditor-notification-dropdown">
                  <div className="accreditor-notification-heading">
                    <div>
                      <h3>Notifications</h3>
                      <span>{unreadCount} unread</span>
                    </div>

                    <button onClick={markAllNotificationsRead}>
                      Mark all as read
                    </button>
                  </div>

                  {notifications.length > 0 ? (
                    <div className="accreditor-notification-list">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`accreditor-notification-item ${
                            notification.read ? "read" : "unread"
                          }`}
                        >
                          <button
                            className="accreditor-notification-content"
                            onClick={() =>
                              markNotificationRead(notification.id)
                            }
                          >
                            <strong>{notification.title}</strong>
                            <p>{notification.message}</p>
                            <span>{notification.time}</span>
                          </button>

                          <button
                            className="accreditor-dismiss-notification"
                            onClick={() =>
                              dismissNotification(notification.id)
                            }
                            aria-label="Dismiss notification"
                          >
                            <X size={15} />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="accreditor-empty-notifications">
                      <Bell size={25} />
                      <p>No notifications available.</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              className="accreditor-header-profile"
              onClick={() => handleNavigation("Profile")}
            >
              <div className="accreditor-user-avatar">
                {profile.name.charAt(0).toUpperCase()}
              </div>

              <span>{profile.name}</span>
            </button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="accreditor-content">

          {/* DASHBOARD PAGE */}
          {activePage === "Dashboard" && (
            <>
              <div className="accreditor-welcome">
                <div>
                  <h1>Welcome, {profile.name}!</h1>
                  <p>
                    Review your assigned accreditation program and monitor
                    your evaluation progress.
                  </p>
                </div>
              </div>

              <div className="accreditor-section-heading">
                <div>
                  <h2>Overview</h2>
                  <p>Your current accreditation assignment.</p>
                </div>
              </div>

              <div className="accreditor-stats-grid">
                <div className="accreditor-stat-card">
                  <div className="accreditor-stat-icon">
                    <ClipboardList size={23} />
                  </div>
                  <div>
                    <span>Assigned Programs</span>
                    <h3>1</h3>
                  </div>
                </div>

                <div className="accreditor-stat-card">
                  <div className="accreditor-stat-icon">
                    <FileSearch size={23} />
                  </div>
                  <div>
                    <span>Total Areas</span>
                    <h3>10</h3>
                  </div>
                </div>

                <div className="accreditor-stat-card">
                  <div className="accreditor-stat-icon">
                    <CheckCircle size={23} />
                  </div>
                  <div>
                    <span>Completed Reviews</span>
                    <h3>{completedReviewsCount}</h3>
                  </div>
                </div>

                <div className="accreditor-stat-card">
                  <div className="accreditor-stat-icon">
                    <Clock size={23} />
                  </div>
                  <div>
                    <span>Pending Reviews</span>
                    <h3>{pendingReviewsCount}</h3>
                  </div>
                </div>
              </div>

              <div className="accreditor-section-heading">
                <div>
                  <h2>My Assigned Program</h2>
                  <p>Program assigned to your accreditor account.</p>
                </div>
              </div>

              <div className="accreditor-program-card">
                <div>
                  <span className="accreditor-program-tag">
                    ASSIGNED PROGRAM
                  </span>
                  <h3>BSIT</h3>
                  <p>
                    Bachelor of Science in Information Technology
                  </p>
                  <span className="accreditor-program-subtext">
                    10 accreditation areas assigned
                  </span>
                </div>

                <button
                  className="accreditor-primary-button"
                  onClick={openProgram}
                >
                  Open Assigned Program
                  <ArrowRight size={16} />
                </button>
              </div>
            </>
          )}

          {/* ASSIGNED PROGRAMS PAGE */}
          {activePage === "Assigned Programs" && !selectedArea && (
            <>
              <div className="accreditor-page-heading">
                <h1>Assigned Programs</h1>
                <p>
                  View the program and accreditation areas assigned to you.
                </p>
              </div>

              {selectedProgram !== "BSIT" && (
                <div className="accreditor-program-card">
                  <div>
                    <span className="accreditor-program-tag">
                      ASSIGNED PROGRAM
                    </span>
                    <h3>BSIT</h3>
                    <p>
                      Bachelor of Science in Information Technology
                    </p>
                    <span className="accreditor-program-subtext">
                      10 accreditation areas assigned
                    </span>
                  </div>

                  <button
                    className="accreditor-primary-button"
                    onClick={() => setSelectedProgram("BSIT")}
                  >
                    View Areas
                    <ArrowRight size={16} />
                  </button>
                </div>
              )}

              {selectedProgram === "BSIT" && (
                <>
                  <div className="accreditor-section-heading">
                    <div>
                      <h2>BSIT Accreditation Areas</h2>
                      <p>
                        Select an area to review its submitted evidence.
                      </p>
                    </div>

                    <button
                      className="accreditor-back-button"
                      onClick={() => setSelectedProgram("")}
                    >
                      <ArrowLeft size={16} />
                      Back to Programs
                    </button>
                  </div>

                  <div className="accreditor-area-grid">
                    {areas.map((area) => (
                      <button
                        key={area.id}
                        className="accreditor-area-card"
                        onClick={() => openArea(area)}
                      >
                        <div className="accreditor-area-card-top">
                          <span>{area.name}</span>

                          {areaRatings[area.id] ? (
                            <CheckCircle size={19} />
                          ) : (
                            <Clock size={19} />
                          )}
                        </div>

                        <h3>{area.title}</h3>

                        <span className="accreditor-area-status">
                          {areaRatings[area.id]
                            ? "Evaluation Completed"
                            : "Pending Review"}
                        </span>

                        <span className="accreditor-area-card-link">
                          Evaluate Area
                          <ArrowRight size={15} />
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </>
          )}

          {/* EVIDENCE REVIEW PAGE */}
          {activePage === "Evidence Review" && (
            <>
              {selectedArea ? (
                <>
                  <button
                    className="accreditor-back-button"
                    onClick={goBackToAreas}
                  >
                    <ArrowLeft size={16} />
                    Back to Areas
                  </button>

                  <div className="accreditor-page-heading">
                    <h1>{selectedArea.name}</h1>
                    <p>{selectedArea.title}</p>
                  </div>

                  <div className="accreditor-review-panel">
                    <div className="accreditor-section-heading">
                      <div>
                        <h2>Submitted Evidence</h2>
                        <p>
                          Review the supporting documents submitted for
                          this area.
                        </p>
                      </div>
                    </div>

                    {currentEvidence.length > 0 ? (
                      <div className="accreditor-evidence-list">
                        {currentEvidence.map((document) => (
                          <div
                            key={document.id}
                            className="accreditor-evidence-row"
                          >
                            <div className="accreditor-evidence-icon">
                              <FileText size={22} />
                            </div>

                            <div className="accreditor-evidence-details">
                              <strong>{document.name}</strong>
                              <span>
                                {document.submittedBy} · {document.date}
                              </span>
                            </div>

                            <span className="accreditor-evidence-status">
                              {document.status}
                            </span>

                            <button
                              className="accreditor-view-button"
                              onClick={() =>
                                setSelectedDocument(document)
                              }
                            >
                              <Eye size={16} />
                              View
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="accreditor-empty-state">
                        <FileSearch size={35} />
                        <h3>No Evidence Submitted</h3>
                        <p>
                          There are currently no documents available for
                          this area.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* REQUEST ADDITIONAL EVIDENCE */}
                  <div className="accreditor-review-panel">
                    <div className="accreditor-section-heading">
                      <div>
                        <h2>Request Additional Evidence</h2>
                        <p>
                          Specify the document needed and explain why it
                          is required.
                        </p>
                      </div>
                    </div>

                    <form
                      className="accreditor-request-form"
                      onSubmit={handleEvidenceRequest}
                    >
                      <div className="accreditor-form-group">
                        <label>Requested Document</label>
                        <input
                          type="text"
                          value={requestDocument}
                          onChange={(event) =>
                            setRequestDocument(event.target.value)
                          }
                          placeholder="Enter the name of the required document"
                          required
                        />
                      </div>

                      <div className="accreditor-form-group">
                        <label>Reason for Request</label>
                        <textarea
                          value={requestReason}
                          onChange={(event) =>
                            setRequestReason(event.target.value)
                          }
                          placeholder="Explain why this evidence is needed..."
                          rows="4"
                          required
                        />
                      </div>

                      <button
                        type="submit"
                        className="accreditor-primary-button"
                      >
                        <Send size={16} />
                        Submit Evidence Request
                      </button>
                    </form>

                    {evidenceRequests.filter(
                      (request) => request.area === selectedArea.id
                    ).length > 0 && (
                      <div className="accreditor-request-history">
                        <h3>Request History</h3>

                        {evidenceRequests
                          .filter(
                            (request) =>
                              request.area === selectedArea.id
                          )
                          .map((request) => (
                            <div
                              key={request.id}
                              className="accreditor-request-item"
                            >
                              <div>
                                <strong>{request.document}</strong>
                                <p>{request.reason}</p>
                                <span>{request.date}</span>
                              </div>

                              <span className="accreditor-request-status">
                                {request.status}
                              </span>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="accreditor-empty-state">
                  <FileSearch size={35} />
                  <h3>Select an Accreditation Area</h3>
                  <p>
                    Open your assigned program and select an area to
                    review its evidence.
                  </p>
                  <button
                    className="accreditor-primary-button"
                    onClick={openProgram}
                  >
                    Go to Assigned Program
                    <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </>
          )}

          {/* RATINGS AND FEEDBACK PAGE */}
          {activePage === "Ratings and Feedback" && (
            <>
              <div className="accreditor-page-heading">
                <h1>Ratings and Feedback</h1>
                <p>
                  View the ratings and feedback submitted for each
                  accreditation area.
                </p>
              </div>

              <div className="accreditor-review-summary">
                <div>
                  <span>Total Areas</span>
                  <h3>10</h3>
                </div>

                <div>
                  <span>Completed Evaluations</span>
                  <h3>{completedReviewsCount}</h3>
                </div>

                <div>
                  <span>Pending Evaluations</span>
                  <h3>{pendingReviewsCount}</h3>
                </div>
              </div>

              <div className="accreditor-ratings-list">
                {areas.map((area) => {
                  const evaluation = areaRatings[area.id];

                  return (
                    <div
                      key={area.id}
                      className="accreditor-rating-card"
                    >
                      <div className="accreditor-rating-card-heading">
                        <div>
                          <span>{area.name}</span>
                          <h3>{area.title}</h3>
                        </div>

                        <span
                          className={`accreditor-rating-status ${
                            evaluation ? "completed" : "pending"
                          }`}
                        >
                          {evaluation
                            ? "Completed"
                            : "Pending"}
                        </span>
                      </div>

                      {evaluation ? (
                        <div className="accreditor-rating-details">
                          <div className="accreditor-rating-score">
                            <Star size={18} />
                            <strong>
                              {evaluation.rating.toFixed(2)} / 5.00
                            </strong>
                          </div>

                          <p>{evaluation.feedback}</p>

                          <div className="accreditor-rating-meta">
                            <span>
                              Evaluator: {evaluation.evaluatorName}
                            </span>
                            <span>
                              Submitted: {evaluation.submittedAt}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <p className="accreditor-pending-text">
                          No evaluation has been submitted for this area.
                        </p>
                      )}

                      <button
                        className="accreditor-view-button"
                        onClick={() => {
                          setSelectedProgram("BSIT");
                          openArea(area);
                        }}
                      >
                        {evaluation ? "View Evaluation" : "Evaluate Area"}
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* PROFILE PAGE */}
          {activePage === "Profile" && (
            <>
              <div className="accreditor-page-heading">
                <h1>My Profile</h1>
                <p>
                  View and manage your accreditor account information.
                </p>
              </div>

              <div className="accreditor-profile-card">
                <div className="accreditor-profile-header">
                  <div className="accreditor-profile-avatar">
                    {profile.name.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <h2>{profile.name}</h2>
                    <p>{profile.position}</p>
                    <span className="accreditor-profile-role">
                      Authorized AACCUP Accreditor
                    </span>
                  </div>

                  {!editingProfile && (
                    <button
                      className="accreditor-primary-button"
                      onClick={() => {
                        setProfileForm(profile);
                        setEditingProfile(true);
                      }}
                    >
                      <Edit size={16} />
                      Edit Profile
                    </button>
                  )}
                </div>

                <div className="accreditor-profile-divider" />

                {editingProfile ? (
                  <form
                    className="accreditor-profile-form"
                    onSubmit={handleProfileSave}
                  >
                    <div className="accreditor-section-heading">
                      <div>
                        <h2>Edit Profile Information</h2>
                        <p>Update your personal account details.</p>
                      </div>
                    </div>

                    <div className="accreditor-profile-fields">
                      <div className="accreditor-form-group">
                        <label>Full Name</label>
                        <input
                          type="text"
                          name="name"
                          value={profileForm.name}
                          onChange={handleProfileChange}
                          required
                        />
                      </div>

                      <div className="accreditor-form-group">
                        <label>Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={profileForm.email}
                          onChange={handleProfileChange}
                          required
                        />
                      </div>

                      <div className="accreditor-form-group">
                        <label>Phone Number</label>
                        <input
                          type="text"
                          name="phone"
                          value={profileForm.phone}
                          onChange={handleProfileChange}
                        />
                      </div>

                      <div className="accreditor-form-group">
                        <label>Position</label>
                        <input
                          type="text"
                          value={profileForm.position}
                          disabled
                        />
                      </div>

                      <div className="accreditor-form-group">
                        <label>Assigned Program</label>
                        <input
                          type="text"
                          value={profileForm.assignedProgram}
                          disabled
                        />
                      </div>

                      <div className="accreditor-form-group">
                        <label>Institution</label>
                        <input
                          type="text"
                          value={profileForm.institution}
                          disabled
                        />
                      </div>
                    </div>

                    <div className="accreditor-profile-actions">
                      <button
                        type="button"
                        className="accreditor-back-button"
                        onClick={() => {
                          setProfileForm(profile);
                          setEditingProfile(false);
                        }}
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        className="accreditor-primary-button"
                      >
                        <Save size={16} />
                        Save Changes
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="accreditor-section-heading">
                      <div>
                        <h2>Personal Information</h2>
                        <p>Your registered account details.</p>
                      </div>
                    </div>

                    <div className="accreditor-profile-information">
                      <div className="accreditor-profile-info-item">
                        <User size={19} />
                        <div>
                          <span>Full Name</span>
                          <strong>{profile.name}</strong>
                        </div>
                      </div>

                      <div className="accreditor-profile-info-item">
                        <Mail size={19} />
                        <div>
                          <span>Email Address</span>
                          <strong>{profile.email}</strong>
                        </div>
                      </div>

                      <div className="accreditor-profile-info-item">
                        <Phone size={19} />
                        <div>
                          <span>Phone Number</span>
                          <strong>{profile.phone}</strong>
                        </div>
                      </div>

                      <div className="accreditor-profile-info-item">
                        <UserRound size={19} />
                        <div>
                          <span>Position</span>
                          <strong>{profile.position}</strong>
                        </div>
                      </div>

                      <div className="accreditor-profile-info-item">
                        <ClipboardList size={19} />
                        <div>
                          <span>Assigned Program</span>
                          <strong>{profile.assignedProgram}</strong>
                        </div>
                      </div>

                      <div className="accreditor-profile-info-item">
                        <Building2 size={19} />
                        <div>
                          <span>Institution</span>
                          <strong>{profile.institution}</strong>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </div>

        {/* FOOTER */}
        <footer className="accreditor-footer">
          <p>
            © 2026 ARCMS – Accreditation Readiness Compliance Monitoring
            System
          </p>
          <span>Mindanao State University at Naawan</span>
        </footer>
      </main>

      {/* DOCUMENT PREVIEW MODAL */}
      {selectedDocument && (
        <div
          className="accreditor-modal-overlay"
          onClick={() => setSelectedDocument(null)}
        >
          <div
            className="accreditor-document-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="accreditor-modal-header">
              <div>
                <h2>Document Preview</h2>
                <p>{selectedDocument.name}</p>
              </div>

              <button
                onClick={() => setSelectedDocument(null)}
                aria-label="Close document preview"
              >
                <X size={21} />
              </button>
            </div>

            <div className="accreditor-document-placeholder">
              <FileText size={55} />
              <h3>{selectedDocument.name}</h3>
              <p>
                Document preview will be available when the evidence
                file storage is connected.
              </p>
            </div>

            <div className="accreditor-modal-footer">
              <button
                className="accreditor-back-button"
                onClick={() => setSelectedDocument(null)}
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AccreditorDashboard;
