
import { useState } from "react";
import "../../styles/faculty/FacultyRevisions.css";

const sampleRevisions = [
  {
    id: 1,
    title: "Faculty Development Plan",
    area: "Area III",
    indicator: "3.A.2",
    date: "2026-12-10",
    feedback:
      "Please update the development plan and include the activities conducted for the current academic year.",
    status: "For Revision",
  },
  {
    id: 2,
    title: "Faculty Profile",
    area: "Area I",
    indicator: "1.A.6",
    date: "2026-12-08",
    feedback:
      "Please provide a clearer and more recent copy of the faculty profile.",
    status: "For Revision",
  },
];

export default function FacultyRevisions() {
  const [revisions, setRevisions] = useState(sampleRevisions);
  const [selectedRevision, setSelectedRevision] = useState(null);

  const handleMarkCompleted = (id) => {
    const updated = revisions.map((item) =>
      item.id === id
        ? { ...item, status: "Resubmitted" }
        : item
    );

    setRevisions(updated);
    setSelectedRevision(null);
  };

  return (
    <div className="revisions-page">
      <div className="revisions-header">
        <div>
          <h1>Revisions</h1>
          <p>
            Review evaluator feedback and manage evidence that needs correction.
          </p>
        </div>
      </div>

      <div className="revisions-summary">
        <div className="revision-summary-card">
          <span>Total Revisions</span>
          <h2>{revisions.length}</h2>
        </div>

        <div className="revision-summary-card">
          <span>For Revision</span>
          <h2>
            {revisions.filter(
              (item) => item.status === "For Revision"
            ).length}
          </h2>
        </div>

        <div className="revision-summary-card">
          <span>Resubmitted</span>
          <h2>
            {revisions.filter(
              (item) => item.status === "Resubmitted"
            ).length}
          </h2>
        </div>
      </div>

      <div className="revisions-content">
        <h2>Evidence Requiring Attention</h2>

        {revisions.length === 0 ? (
          <p className="revisions-empty">
            No revision requests available.
          </p>
        ) : (
          <div className="revisions-list">
            {revisions.map((item) => (
              <div className="revision-card" key={item.id}>
                <div className="revision-card-top">
                  <div>
                    <h3>{item.title}</h3>
                    <p>
                      {item.area} · Indicator {item.indicator}
                    </p>
                  </div>

                  <span
                    className={`revision-status ${
                      item.status === "Resubmitted"
                        ? "status-resubmitted"
                        : "status-revision"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="revision-feedback">
                  <strong>Evaluator Feedback</strong>
                  <p>{item.feedback}</p>
                </div>

                <div className="revision-card-bottom">
                  <span>Requested: {item.date}</span>

                  <button
                    onClick={() => setSelectedRevision(item)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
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
            <h2>Revision Details</h2>

            <div className="revision-detail-row">
              <strong>Evidence:</strong>
              <span>{selectedRevision.title}</span>
            </div>

            <div className="revision-detail-row">
              <strong>Area:</strong>
              <span>{selectedRevision.area}</span>
            </div>

            <div className="revision-detail-row">
              <strong>Indicator:</strong>
              <span>{selectedRevision.indicator}</span>
            </div>

            <div className="revision-detail-row">
              <strong>Requested Date:</strong>
              <span>{selectedRevision.date}</span>
            </div>

            <div className="revision-detail-feedback">
              <strong>Evaluator Feedback</strong>
              <p>{selectedRevision.feedback}</p>
            </div>

            {selectedRevision.status === "For Revision" && (
              <button
                className="revision-complete-button"
                onClick={() =>
                  handleMarkCompleted(selectedRevision.id)
                }
              >
                Mark as Resubmitted
              </button>
            )}

            <button
              className="revision-close-button"
              onClick={() => setSelectedRevision(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
