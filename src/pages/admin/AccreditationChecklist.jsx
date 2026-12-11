
import { useEffect, useState } from "react";
import {
  Upload,
  FileText,
  ExternalLink,
  X,
  AlertTriangle,
  Filter,
} from "lucide-react";
import { toast } from "react-hot-toast";
import "../../styles/AccreditationChecklist.css";

const initialIndicators = [
  {
    id: "1A.1",
    indicator: "Vision Statement.",
    att: "1",
    exh: "—",
    rating: "—",
    evidence: "Vision_statement.pdf",
    status: "Accepted",
    viewed: "Yes",
    remarks: "Accepted by OQAMS",
    area: "Area I",
  },
  {
    id: "1A.2",
    indicator: "Mission Statement.",
    att: "1",
    exh: "—",
    rating: "—",
    evidence: "Mission_statement.pdf",
    status: "Accepted",
    viewed: "Yes",
    remarks: "Matches indicator",
    area: "Area I",
  },
  {
    id: "1A.3",
    indicator: "Statement of the Goals of the Academic Unit.",
    att: "1",
    exh: "—",
    rating: "—",
    evidence: "College_goals.pdf",
    status: "Accepted",
    viewed: "Yes",
    remarks: "Approved copy verified",
    area: "Area I",
  },
  {
    id: "1A.4",
    indicator: "Statement of the Program Objectives.",
    att: "1",
    exh: "—",
    rating: "—",
    evidence: "Program_objectives.pdf",
    status: "To review",
    viewed: "No",
    remarks: "Check program alignment",
    area: "Area I",
  },
  {
    id: "1A.5",
    indicator: "Copy of the Charter of the Institution.",
    att: "1",
    exh: "—",
    rating: "—",
    evidence: "Institution_charter.pdf",
    status: "Accepted",
    viewed: "Yes",
    remarks: "Certified copy",
    area: "Area I",
  },
  {
    id: "1A.6",
    indicator:
      "Minutes of Meetings on the formulation, review and revision of the VMGO.",
    att: "1",
    exh: "—",
    rating: "—",
    evidence: "VMGO_minutes.pdf",
    status: "Revision",
    viewed: "Yes",
    remarks: "Missing signed page",
    area: "Area I",
  },
  {
    id: "1A.7",
    indicator:
      "File Copies of Letters of Invitation to Participants.",
    att: "—",
    exh: "—",
    rating: "—",
    evidence: "",
    status: "Missing",
    viewed: "No",
    remarks: "Assigned staff notified",
    area: "Area I",
  },
  {
    id: "1A.8",
    indicator: "Attendance Record of Stakeholder-Participants.",
    att: "1",
    exh: "—",
    rating: "—",
    evidence: "",
    status: "Missing",
    viewed: "No",
    remarks: "Assigned staff notified",
    area: "Area I",
  },
  {
    id: "1A.9",
    indicator:
      "Copies of CMOs relevant to VMGO formulation, if any.",
    att: "1",
    exh: "—",
    rating: "—",
    evidence: "Relevant_CMOs.pdf",
    status: "To review",
    viewed: "No",
    remarks: "Verify applicability",
    area: "Area I",
  },
];

function AccreditationChecklist({
  initialProgram = "BSIT",
  initialIncompleteOnly = false,
}) {
  const [selectedProgram, setSelectedProgram] = useState(initialProgram);
  const [selectedArea, setSelectedArea] = useState("All 10 areas");
  const [selectedLevel, setSelectedLevel] = useState("Level I");

  const [showIncompleteOnly, setShowIncompleteOnly] =
    useState(initialIncompleteOnly);

  const [showUploadPanel, setShowUploadPanel] = useState(false);
  const [uploadTarget, setUploadTarget] = useState("1A.4");
  const [selectedFile, setSelectedFile] = useState(null);

  const [selectedIndicator, setSelectedIndicator] = useState(null);

  const [checklistItems, setChecklistItems] =
    useState(initialIndicators);

  // Update when dashboard sends a new program or filter.
  useEffect(() => {
    setSelectedProgram(initialProgram);
    setShowIncompleteOnly(initialIncompleteOnly);
  }, [initialProgram, initialIncompleteOnly]);

  const programs = ["BSIT", "BSHM", "BSHRM", "BSMM"];

  const incompleteStatuses = ["Missing", "Revision", "To review"];

  const filteredItems = checklistItems.filter((item) => {
    const matchesArea =
      selectedArea === "All 10 areas" ||
      item.area === selectedArea;

    const matchesIncomplete =
      !showIncompleteOnly ||
      incompleteStatuses.includes(item.status);

    return matchesArea && matchesIncomplete;
  });

  const linkedCount = checklistItems.filter(
    (item) => item.evidence
  ).length;

  const acceptedCount = checklistItems.filter(
    (item) => item.status === "Accepted"
  ).length;

  const revisionCount = checklistItems.filter(
    (item) => item.status === "Revision"
  ).length;

  const missingCount = checklistItems.filter(
    (item) => item.status === "Missing"
  ).length;

  const reviewCount = checklistItems.filter(
    (item) => item.status === "To review"
  ).length;

  const incompleteCount = checklistItems.filter((item) =>
    incompleteStatuses.includes(item.status)
  ).length;

  const handleUpload = () => {
    if (!selectedFile) {
      toast.error("Please select a document first.");
      return;
    }

    setChecklistItems((previous) =>
      previous.map((item) =>
        item.id === uploadTarget
          ? {
              ...item,
              evidence: selectedFile.name,
              status: "To review",
              viewed: "No",
              remarks: "New evidence submitted",
              uploadedFile: selectedFile,
            }
          : item
      )
    );

    toast.success("Evidence attached successfully.");

    setSelectedFile(null);
    setShowUploadPanel(false);
  };

  const handleViewEvidence = (item) => {
    if (item.uploadedFile) {
      const fileURL = URL.createObjectURL(item.uploadedFile);
      window.open(fileURL, "_blank", "noopener,noreferrer");
      return;
    }

    toast(
      "This is a sample evidence filename. No actual file is attached.",
      { icon: "ℹ️" }
    );
  };

  return (
    <section className="accreditation-checklist">
      <div className="checklist-breadcrumb">
        Workspace / Accreditation checklist
      </div>

      <div className="checklist-heading">
        <h2>Accreditation Checklist</h2>
        <p>
          Review indicators, linked evidence, remarks, and submission status.
        </p>
      </div>

      {/* PROGRAM SUMMARY */}
      <div className="checklist-program-summary">
        <div className="checklist-program-info">
          <strong>
            {selectedProgram === "BSIT"
              ? "Bachelor of Science in Information Technology"
              : selectedProgram === "BSHM"
                ? "Bachelor of Science in Hospitality Management"
                : selectedProgram === "BSHRM"
                  ? "Bachelor of Science in Hotel and Restaurant Management"
                  : "Bachelor of Science in Marketing Management"}
          </strong>

          <small>{selectedProgram} Program</small>
          <span className="checklist-instrument">PSV Instrument</span>
        </div>

        <div className="checklist-program-stats">
          <strong>{linkedCount}/200 linked</strong>
          <small>
            {acceptedCount} accepted · {checklistItems.length - acceptedCount} to review
          </small>
          <span>
            {revisionCount} revisions · {missingCount} missing
          </span>
        </div>
      </div>

      {/* INCOMPLETE SUMMARY */}
      {showIncompleteOnly && (
        <div className="checklist-incomplete-banner">
          <div>
            <AlertTriangle size={20} />
            <div>
              <strong>Incomplete Evidence</strong>
              <p>
                Showing indicators marked Missing, Revision, or To review.
              </p>
            </div>
          </div>

          <strong>{incompleteCount} item(s)</strong>

          <button
            type="button"
            onClick={() => setShowIncompleteOnly(false)}
          >
            Show all indicators
          </button>
        </div>
      )}

      {/* FILTERS AND ACTIONS */}
      <div className="checklist-toolbar">
        <div className="checklist-filters">
          <select
            value={selectedProgram}
            onChange={(event) => setSelectedProgram(event.target.value)}
          >
            {programs.map((program) => (
              <option key={program} value={program}>
                {program}
              </option>
            ))}
          </select>

          <select
            value={selectedArea}
            onChange={(event) => setSelectedArea(event.target.value)}
          >
            <option>All 10 areas</option>
            <option>Area I</option>
            <option>Area II</option>
            <option>Area III</option>
            <option>Area IV</option>
            <option>Area V</option>
            <option>Area VI</option>
            <option>Area VII</option>
            <option>Area VIII</option>
            <option>Area IX</option>
            <option>Area X</option>
          </select>

          <select
            value={selectedLevel}
            onChange={(event) => setSelectedLevel(event.target.value)}
          >
            <option>Candidate Status</option>
            <option>Level I</option>
            <option>Level II</option>
          </select>
        </div>

        <div className="checklist-actions">
          <button
            type="button"
            className={`checklist-revision-button ${
              showIncompleteOnly ? "selected" : ""
            }`}
            onClick={() => setShowIncompleteOnly((previous) => !previous)}
          >
            <Filter size={15} />
            {showIncompleteOnly
              ? "Show all indicators"
              : "View incomplete"}
          </button>

          <button
            type="button"
            className="checklist-upload-button"
            onClick={() => setShowUploadPanel(true)}
          >
            <Upload size={15} />
            Upload evidence
          </button>
        </div>
      </div>

      {/* INCOMPLETE COUNTS */}
      {showIncompleteOnly && (
        <div className="checklist-incomplete-counts">
          <span>Missing: <strong>{missingCount}</strong></span>
          <span>Revision: <strong>{revisionCount}</strong></span>
          <span>To review: <strong>{reviewCount}</strong></span>
        </div>
      )}

      {/* PARAMETER HEADING */}
      <div className="checklist-parameter-heading">
        <h3>
          Parameter 1.A · Statement of Vision, Mission, Goals and Objectives
        </h3>
        <p>
          Workbook columns preserved · Evidence links, review status,
          viewed, and remarks added for OQAMS
        </p>
      </div>

      {/* CHECKLIST TABLE */}
      <div className="checklist-table-wrapper">
        <table className="checklist-table">
          <thead>
            <tr>
              <th>Code / Indicator</th>
              <th>Att.</th>
              <th>Exh.</th>
              <th>Rating</th>
              <th>Evidence Link</th>
              <th>Review</th>
              <th>Viewed</th>
              <th>Remarks</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <tr key={item.id}>
                  <td className="checklist-indicator">
                    <strong>{item.id}</strong>
                    <span>{item.indicator}</span>
                  </td>

                  <td>{item.att}</td>
                  <td>{item.exh}</td>
                  <td>{item.rating}</td>

                  <td>
                    {item.evidence ? (
                      <button
                        type="button"
                        className="checklist-evidence-link"
                        onClick={() => handleViewEvidence(item)}
                      >
                        {item.evidence}
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="checklist-add-evidence"
                        onClick={() => {
                          setUploadTarget(item.id);
                          setShowUploadPanel(true);
                        }}
                      >
                        + Add evidence
                      </button>
                    )}
                  </td>

                  <td>
                    <span
                      className={`checklist-review-status ${item.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td>{item.viewed}</td>

                  <td className="checklist-remarks">
                    {item.remarks}
                  </td>

                  <td>
                    <button
                      type="button"
                      className="checklist-row-action"
                      title="View indicator details"
                      onClick={() => setSelectedIndicator(item)}
                    >
                      <ExternalLink size={14} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="checklist-empty">
                  {showIncompleteOnly
                    ? "No incomplete indicators found for this selection."
                    : "No sample indicators available for this area yet."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="checklist-table-footer">
        <span>
          {filteredItems.length} indicator(s) displayed
        </span>

        <span>Official ratings: not entered</span>
      </div>

      <div className="checklist-bottom-note">
        <span>ARCMS · MSU-Naawan · OQAMS</span>
        <span>
          Evidence completeness does not constitute an AACCUP rating.
        </span>
      </div>

      {/* INDICATOR DETAILS */}
      {selectedIndicator && (
        <div className="checklist-modal-overlay">
          <div className="checklist-upload-modal">
            <div className="checklist-modal-heading">
              <div>
                <h3>Indicator Details</h3>
                <p>{selectedIndicator.id}</p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndicator(null)}
              >
                <X size={20} />
              </button>
            </div>

            <strong>{selectedIndicator.indicator}</strong>

            <p>
              Area: {selectedIndicator.area}
            </p>

            <p>
              Status: {selectedIndicator.status}
            </p>

            <p>
              Evidence: {selectedIndicator.evidence || "No evidence attached"}
            </p>

            <p>
              Remarks: {selectedIndicator.remarks}
            </p>

            {!selectedIndicator.evidence && (
              <button
                type="button"
                className="checklist-confirm-upload"
                onClick={() => {
                  setUploadTarget(selectedIndicator.id);
                  setSelectedIndicator(null);
                  setShowUploadPanel(true);
                }}
              >
                <Upload size={15} />
                Add Evidence
              </button>
            )}
          </div>
        </div>
      )}

      {/* UPLOAD EVIDENCE PANEL */}
      {showUploadPanel && (
        <div className="checklist-modal-overlay">
          <div className="checklist-upload-modal">
            <div className="checklist-modal-heading">
              <div>
                <h3>Upload Evidence</h3>
                <p>Attach a document to a checklist indicator.</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowUploadPanel(false);
                  setSelectedFile(null);
                }}
              >
                <X size={20} />
              </button>
            </div>

            <label htmlFor="uploadTarget">
              Select Indicator
            </label>

            <select
              id="uploadTarget"
              value={uploadTarget}
              onChange={(event) => setUploadTarget(event.target.value)}
            >
              {checklistItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.id} - {item.indicator}
                </option>
              ))}
            </select>

            <label htmlFor="evidenceFile">
              Supporting Evidence
            </label>

            <input
              id="evidenceFile"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(event) =>
                setSelectedFile(event.target.files[0] || null)
              }
            />

            <small className="checklist-file-note">
              Accepted formats: PDF, JPG, and PNG.
            </small>

            {selectedFile && (
              <div className="checklist-selected-file">
                <FileText size={18} />
                <span>{selectedFile.name}</span>
              </div>
            )}

            <div className="checklist-modal-actions">
              <button
                type="button"
                className="checklist-cancel-button"
                onClick={() => {
                  setShowUploadPanel(false);
                  setSelectedFile(null);
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                className="checklist-confirm-upload"
                onClick={handleUpload}
                disabled={!selectedFile}
              >
                <Upload size={15} />
                Attach Evidence
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AccreditationChecklist;
