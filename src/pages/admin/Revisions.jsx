
import { useState } from "react";
import { Eye, MessageSquare, Clock, CheckCircle, AlertCircle, Search, X } from "lucide-react";
import "../../styles/admin/Revisions.css";

const sampleRevisions = [
  {
    id: 1,
    program: "BSIT",
    area: "Area I - Vision, Mission, Goals, and Objectives",
    indicator: "1A.6",
    evidence: "VMGO Meeting Minutes",
    submittedBy: "Juan Dela Cruz",
    dateRequested: "November 28, 2026",
    status: "Revision Required",
    comment:
      "Please upload the complete meeting minutes. The submitted document is missing a signed page.",
    history: [
      "Evidence submitted by faculty.",
      "OQAMS requested a revision.",
    ],
  },
  {
    id: 2,
    program: "BSHM",
    area: "Area II - Faculty",
    indicator: "2A.3",
    evidence: "Faculty Records",
    submittedBy: "Maria Santos",
    dateRequested: "November 29, 2026",
    status: "Resubmitted",
    comment:
      "Please ensure that the faculty records are complete and include the required supporting documents.",
    history: [
      "Evidence submitted by faculty.",
      "OQAMS requested a revision.",
      "Faculty resubmitted the evidence.",
    ],
  },
  {
    id: 3,
    program: "BSHRM",
    area: "Area III - Curriculum and Instruction",
    indicator: "3A.2",
    evidence: "Course Syllabi",
    submittedBy: "Pedro Garcia",
    dateRequested: "November 25, 2026",
    status: "Resolved",
    comment: "The updated document has been reviewed and accepted.",
    history: [
      "Evidence submitted by faculty.",
      "OQAMS requested a revision.",
      "Faculty resubmitted the evidence.",
      "OQAMS accepted the revised evidence.",
    ],
  },
];

function Revisions() {
  const [revisions, setRevisions] = useState(sampleRevisions);
  const [activeTab, setActiveTab] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRevision, setSelectedRevision] = useState(null);

  const pendingCount = revisions.filter(
    (item) => item.status === "Revision Required"
  ).length;

  const resubmittedCount = revisions.filter(
    (item) => item.status === "Resubmitted"
  ).length;

  const resolvedCount = revisions.filter(
    (item) => item.status === "Resolved"
  ).length;

  const filteredRevisions = revisions.filter((item) => {
    const matchesTab =
      activeTab === "All" || item.status === activeTab;

    const matchesSearch = [
      item.program,
      item.area,
      item.indicator,
      item.evidence,
      item.submittedBy,
    ]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const markAsResolved = (id) => {
    setRevisions((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "Resolved",
              comment: "The revised evidence has been reviewed and accepted.",
              history: [
                ...item.history,
                "OQAMS accepted the revised evidence.",
              ],
            }
          : item
      )
    );

    setSelectedRevision(null);
  };

  return (
    <div className="revisions-page">
      <div className="revisions-heading">
        <div>
          <h1>Revisions</h1>
          <p>Monitor evidence that requires correction and resubmission.</p>
        </div>
      </div>

      <div className="revision-summary">
        <div className="revision-summary-card">
          <div className="revision-summary-icon pending">
            <AlertCircle size={22} />
          </div>
          <div>
            <h3>{pendingCount}</h3>
            <p>Pending Revisions</p>
          </div>
        </div>

        <div className="revision-summary-card">
          <div className="revision-summary-icon resubmitted">
            <Clock size={22} />
          </div>
          <div>
            <h3>{resubmittedCount}</h3>
            <p>Resubmitted</p>
          </div>
        </div>

        <div className="revision-summary-card">
          <div className="revision-summary-icon resolved">
            <CheckCircle size={22} />
          </div>
          <div>
            <h3>{resolvedCount}</h3>
            <p>Resolved</p>
          </div>
        </div>
      </div>

      <div className="revisions-content">
        <div className="revisions-toolbar">
          <div className="revision-tabs">
            {["All", "Revision Required", "Resubmitted", "Resolved"].map(
              (tab) => (
                <button
                  key={tab}
                  className={activeTab === tab ? "active" : ""}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              )
            )}
          </div>

          <div className="revision-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search revisions..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
        </div>

        <div className="revisions-table-wrapper">
          <table className="revisions-table">
            <thead>
              <tr>
                <th>Program</th>
                <th>Area / Indicator</th>
                <th>Evidence</th>
                <th>Submitted By</th>
                <th>Date Requested</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRevisions.length > 0 ? (
                filteredRevisions.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.program}</strong>
                    </td>
                    <td>
                      <strong>{item.indicator}</strong>
                      <span className="revision-area">{item.area}</span>
                    </td>
                    <td>{item.evidence}</td>
                    <td>{item.submittedBy}</td>
                    <td>{item.dateRequested}</td>
                    <td>
                      <span
                        className={`revision-status ${item.status
                          .toLowerCase()
                          .replaceAll(" ", "-")}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="revision-view-button"
                        onClick={() => setSelectedRevision(item)}
                      >
                        <Eye size={16} />
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="revision-empty">
                    No revision records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedRevision && (
        <div
          className="revision-modal-overlay"
          onClick={() => setSelectedRevision(null)}
        >
          <div
            className="revision-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="revision-modal-header">
              <div>
                <h2>Revision Details</h2>
                <p>
                  {selectedRevision.program} • {selectedRevision.indicator}
                </p>
              </div>
              <button
                className="revision-close-button"
                onClick={() => setSelectedRevision(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="revision-modal-body">
              <div className="revision-detail-grid">
                <div>
                  <label>Evidence</label>
                  <p>{selectedRevision.evidence}</p>
                </div>
                <div>
                  <label>Submitted By</label>
                  <p>{selectedRevision.submittedBy}</p>
                </div>
                <div>
                  <label>Area</label>
                  <p>{selectedRevision.area}</p>
                </div>
                <div>
                  <label>Date Requested</label>
                  <p>{selectedRevision.dateRequested}</p>
                </div>
              </div>

              <div className="revision-comment-box">
                <h3>
                  <MessageSquare size={17} />
                  Review Comments
                </h3>
                <p>{selectedRevision.comment}</p>
              </div>

              <div className="revision-history">
                <h3>Revision History</h3>
                <ol>
                  {selectedRevision.history.map((entry, index) => (
                    <li key={index}>{entry}</li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="revision-modal-footer">
              <button
                className="revision-cancel-button"
                onClick={() => setSelectedRevision(null)}
              >
                Close
              </button>

              {selectedRevision.status === "Resubmitted" && (
                <button
                  className="revision-resolve-button"
                  onClick={() => markAsResolved(selectedRevision.id)}
                >
                  <CheckCircle size={16} />
                  Mark as Resolved
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Revisions;
