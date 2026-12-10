
import { useMemo, useState } from "react";
import {
  Search,
  FileText,
  Eye,
  CheckCircle,
  AlertCircle,
  MessageSquare,
  RotateCcw,
  ClipboardCheck,
} from "lucide-react";

import "../../styles/EvidenceReview.css";

function EvidenceReview() {
  // Sample records based on the existing Accreditation Checklist.
  const [evidenceItems, setEvidenceItems] = useState([
    {
      id: "1A.1",
      program: "BSIT",
      area: "Area I",
      indicator: "Vision Statement.",
      evidence: "Vision_statement.pdf",
      status: "Accepted",
      viewed: "Yes",
      remarks: "Accepted by OQAMS",
      annotation: "",
    },
    {
      id: "1A.2",
      program: "BSIT",
      area: "Area I",
      indicator: "Mission Statement.",
      evidence: "Mission_statement.pdf",
      status: "Accepted",
      viewed: "Yes",
      remarks: "Matches indicator",
      annotation: "",
    },
    {
      id: "1A.4",
      program: "BSIT",
      area: "Area I",
      indicator: "Statement of the Program Objectives.",
      evidence: "Program_objectives.pdf",
      status: "To review",
      viewed: "No",
      remarks: "Check program alignment",
      annotation: "",
    },
    {
      id: "1A.6",
      program: "BSIT",
      area: "Area I",
      indicator:
        "Minutes of Meetings on the formulation, review and revision of the VMGO.",
      evidence: "VMGO_minutes.pdf",
      status: "Revision",
      viewed: "Yes",
      remarks: "Missing signed page",
      annotation: "",
    },
    {
      id: "1A.7",
      program: "BSIT",
      area: "Area I",
      indicator: "File Copies of Letters of Invitation to Participants.",
      evidence: "",
      status: "Missing",
      viewed: "No",
      remarks: "No evidence submitted",
      annotation: "",
    },
    {
      id: "1A.9",
      program: "BSIT",
      area: "Area I",
      indicator: "Copies of CMOs relevant to VMGO formulation, if any.",
      evidence: "Relevant_CMOs.pdf",
      status: "To review",
      viewed: "No",
      remarks: "Verify applicability",
      annotation: "",
    },
  ]);

  const [selectedProgram, setSelectedProgram] = useState("All Programs");
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);
  const [annotationText, setAnnotationText] = useState("");

  const filteredItems = useMemo(() => {
    return evidenceItems.filter((item) => {
      const matchesProgram =
        selectedProgram === "All Programs" ||
        item.program === selectedProgram;

      const matchesStatus =
        selectedStatus === "All Statuses" ||
        item.status === selectedStatus;

      const search = searchTerm.toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(search) ||
        item.indicator.toLowerCase().includes(search) ||
        item.evidence.toLowerCase().includes(search);

      return matchesProgram && matchesStatus && matchesSearch;
    });
  }, [evidenceItems, selectedProgram, selectedStatus, searchTerm]);

  const pendingCount = evidenceItems.filter(
    (item) => item.status === "To review"
  ).length;

  const acceptedCount = evidenceItems.filter(
    (item) => item.status === "Accepted"
  ).length;

  const revisionCount = evidenceItems.filter(
    (item) => item.status === "Revision"
  ).length;

  const missingCount = evidenceItems.filter(
    (item) => item.status === "Missing"
  ).length;

  const openReview = (item) => {
    setSelectedItem(item);
    setAnnotationText(item.annotation || "");

    setEvidenceItems((previous) =>
      previous.map((record) =>
        record.id === item.id
          ? { ...record, viewed: "Yes" }
          : record
      )
    );
  };

  const saveAnnotation = () => {
    if (!selectedItem) return;

    setEvidenceItems((previous) =>
      previous.map((item) =>
        item.id === selectedItem.id
          ? {
              ...item,
              annotation: annotationText.trim(),
              remarks: annotationText.trim() || item.remarks,
            }
          : item
      )
    );

    setSelectedItem((previous) => ({
      ...previous,
      annotation: annotationText.trim(),
      remarks: annotationText.trim() || previous.remarks,
    }));
  };

  const updateReviewStatus = (newStatus) => {
    if (!selectedItem) return;

    setEvidenceItems((previous) =>
      previous.map((item) =>
        item.id === selectedItem.id
          ? {
              ...item,
              status: newStatus,
              viewed: "Yes",
              remarks:
                annotationText.trim() ||
                item.remarks,
            }
          : item
      )
    );

    setSelectedItem(null);
    setAnnotationText("");
  };

  const getStatusClass = (status) => {
    return status.toLowerCase().replace(/\s+/g, "-");
  };

  return (
    <section className="evidence-review-page">
      <div className="evidence-review-heading">
        <div>
          <h2>Evidence Review</h2>
          <p>
            Review submitted evidence, provide annotations,
            and monitor evidence compliance.
          </p>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="evidence-review-summary">
        <div className="evidence-review-summary-card">
          <span>To Review</span>
          <strong>{pendingCount}</strong>
        </div>

        <div className="evidence-review-summary-card">
          <span>Accepted</span>
          <strong>{acceptedCount}</strong>
        </div>

        <div className="evidence-review-summary-card">
          <span>For Revision</span>
          <strong>{revisionCount}</strong>
        </div>

        <div className="evidence-review-summary-card">
          <span>Missing</span>
          <strong>{missingCount}</strong>
        </div>
      </div>

      {/* FILTERS */}
      <div className="evidence-review-toolbar">
        <div className="evidence-review-search">
          <Search size={17} />

          <input
            type="text"
            placeholder="Search indicator or evidence..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <select
          value={selectedProgram}
          onChange={(event) => setSelectedProgram(event.target.value)}
        >
          <option>All Programs</option>
          <option>BSIT</option>
          <option>BSHM</option>
          <option>BSHRM</option>
          <option>BSMM</option>
        </select>

        <select
          value={selectedStatus}
          onChange={(event) => setSelectedStatus(event.target.value)}
        >
          <option>All Statuses</option>
          <option>To review</option>
          <option>Accepted</option>
          <option>Revision</option>
          <option>Missing</option>
        </select>
      </div>

      {/* EVIDENCE TABLE */}
      <div className="evidence-review-table-card">
        <div className="evidence-review-table-heading">
          <div>
            <h3>Submitted Evidence</h3>
            <p>
              Select a record to inspect and provide an annotation.
            </p>
          </div>

          <span>{filteredItems.length} record(s)</span>
        </div>

        <div className="evidence-review-table-wrapper">
          <table className="evidence-review-table">
            <thead>
              <tr>
                <th>Indicator</th>
                <th>Program</th>
                <th>Evidence File</th>
                <th>Status</th>
                <th>Viewed</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <tr key={item.id}>
                    <td className="evidence-review-indicator">
                      <strong>{item.id}</strong>
                      <span>{item.indicator}</span>
                    </td>

                    <td>{item.program}</td>

                    <td>
                      {item.evidence ? (
                        <span className="evidence-review-filename">
                          <FileText size={15} />
                          {item.evidence}
                        </span>
                      ) : (
                        <span className="evidence-review-no-file">
                          No file submitted
                        </span>
                      )}
                    </td>

                    <td>
                      <span
                        className={`evidence-review-status ${getStatusClass(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td>{item.viewed}</td>

                    <td>
                      <button
                        type="button"
                        className="evidence-review-open-button"
                        onClick={() => openReview(item)}
                      >
                        <Eye size={15} />
                        Review
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="evidence-review-empty-table">
                    No evidence records match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* REVIEW DETAILS MODAL */}
      {selectedItem && (
        <div
          className="evidence-review-overlay"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="evidence-review-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="evidence-review-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="evidence-review-modal-header">
              <div>
                <span> EVIDENCE REVIEW </span>
                <h3 id="evidence-review-modal-title">
                  {selectedItem.id}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close review"
                onClick={() => setSelectedItem(null)}
              >
                ×
              </button>
            </div>

            <div className="evidence-review-modal-body">
              <div className="evidence-review-detail">
                <span>Program</span>
                <strong>{selectedItem.program}</strong>
              </div>

              <div className="evidence-review-detail">
                <span>Area</span>
                <strong>{selectedItem.area}</strong>
              </div>

              <div className="evidence-review-detail">
                <span>Indicator</span>
                <strong>{selectedItem.indicator}</strong>
              </div>

              <div className="evidence-review-detail">
                <span>Submitted Evidence</span>

                <strong>
                  {selectedItem.evidence || "No evidence submitted"}
                </strong>
              </div>

              <div className="evidence-review-file-notice">
                <FileText size={19} />

                <p>
                  {selectedItem.evidence
                    ? "This is a sample filename. Actual document preview will be available when the evidence file is connected."
                    : "There is no submitted file to inspect for this indicator."}
                </p>
              </div>

              <label
                className="evidence-review-annotation-label"
                htmlFor="evidence-annotation"
              >
                Admin Annotation / Review Remarks
              </label>

              <textarea
                id="evidence-annotation"
                value={annotationText}
                onChange={(event) =>
                  setAnnotationText(event.target.value)
                }
                placeholder="Write your observations, comments, or required corrections..."
                rows={5}
              />

              <div className="evidence-review-current-status">
                <span>Current Status</span>

                <strong
                  className={`evidence-review-status ${getStatusClass(
                    selectedItem.status
                  )}`}
                >
                  {selectedItem.status}
                </strong>
              </div>
            </div>

            <div className="evidence-review-modal-actions">
              <button
                type="button"
                className="evidence-review-save-button"
                onClick={saveAnnotation}
              >
                <MessageSquare size={16} />
                Save Annotation
              </button>

              <button
                type="button"
                className="evidence-review-revision-button"
                disabled={!selectedItem.evidence}
                onClick={() => updateReviewStatus("Revision")}
              >
                <RotateCcw size={16} />
                Request Revision
              </button>

              <button
                type="button"
                className="evidence-review-accept-button"
                disabled={!selectedItem.evidence}
                onClick={() => updateReviewStatus("Accepted")}
              >
                <CheckCircle size={16} />
                Mark Accepted
              </button>

              <button
                type="button"
                className="evidence-review-pending-button"
                onClick={() => updateReviewStatus("To review")}
              >
                <ClipboardCheck size={16} />
                Keep for Review
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default EvidenceReview;
