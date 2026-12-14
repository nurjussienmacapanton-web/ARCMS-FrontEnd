
import { useMemo, useState } from "react";
import "../../styles/faculty/FacultyEvidenceLibrary.css";

const STORAGE_KEY = "arcmsFacultyEvidence";

const sampleEvidence = [
  {
    id: 1,
    title: "Faculty Profile",
    filename: "faculty-profile.pdf",
    area: "Area I",
    indicator: "1.A.6",
    type: "PDF",
    date: "2026-12-10",
    status: "Submitted",
    description: "Faculty information and professional profiles.",
  },
  {
    id: 2,
    title: "Classroom Documentation",
    filename: "classroom-documentation.jpg",
    area: "Area II",
    indicator: "2.B.1",
    type: "JPG",
    date: "2026-12-09",
    status: "Approved",
    description: "Photographic documentation of classroom facilities.",
  },
  {
    id: 3,
    title: "Faculty Development Plan",
    filename: "faculty-development-plan.docx",
    area: "Area III",
    indicator: "3.A.2",
    type: "DOCX",
    date: "2026-12-08",
    status: "For Revision",
    description: "Faculty training and professional development plan.",
  },
  {
    id: 4,
    title: "Course Syllabus",
    filename: "course-syllabus.pdf",
    area: "Area IV",
    indicator: "4.A.1",
    type: "PDF",
    date: "2026-12-07",
    status: "Submitted",
    description: "Sample course syllabus for the academic program.",
  },
  {
    id: 5,
    title: "Faculty Research Output",
    filename: "research-output.pdf",
    area: "Area III",
    indicator: "3.B.4",
    type: "PDF",
    date: "2026-12-06",
    status: "Approved",
    description: "Documentation of faculty research activities.",
  },
];

const areas = ["All Areas", "Area I", "Area II", "Area III", "Area IV"];
const statuses = ["All Statuses", "Submitted", "Approved", "For Revision"];

export default function FacultyEvidenceLibrary() {
  const [savedEvidence, setSavedEvidence] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [selectedArea, setSelectedArea] = useState("All Areas");
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");
  const [selectedEvidence, setSelectedEvidence] = useState(null);

  const evidenceRecords = useMemo(
    () => [...savedEvidence, ...sampleEvidence],
    [savedEvidence]
  );

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this uploaded evidence?"
    );

    if (!confirmed) return;

    const updatedEvidence = savedEvidence.filter(
      (item) => item.id !== id
    );

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEvidence));
    setSavedEvidence(updatedEvidence);
    setSelectedEvidence(null);
  };

  const filteredEvidence = useMemo(() => {
    return evidenceRecords.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.filename.toLowerCase().includes(search.toLowerCase()) ||
        item.indicator.toLowerCase().includes(search.toLowerCase());

      const matchesArea =
        selectedArea === "All Areas" || item.area === selectedArea;

      const matchesStatus =
        selectedStatus === "All Statuses" ||
        item.status === selectedStatus;

      return matchesSearch && matchesArea && matchesStatus;
    });
  }, [search, selectedArea, selectedStatus, evidenceRecords]);

  const getStatusClass = (status) => {
    if (status === "Approved") return "approved";
    if (status === "For Revision") return "revision";
    return "submitted";
  };

  const getFileIcon = (type) => {
    if (type === "PDF") return "PDF";
    if (type === "DOCX") return "DOC";
    return "IMG";
  };

  return (
    <div className="evidence-library-page">
      <div className="library-heading">
        <div>
          <span>BSIT-DS / EVIDENCE MANAGEMENT</span>
          <h2>Evidence Library</h2>
          <p>
            Organize, search, and access your accreditation supporting
            documents.
          </p>
        </div>
      </div>

      <section className="library-summary">
        <div className="library-summary-card">
          <span>Total Evidence</span>
          <strong>{evidenceRecords.length}</strong>
          <small>Available records</small>
        </div>

        <div className="library-summary-card">
          <span>Approved</span>
          <strong>
            {evidenceRecords.filter((item) => item.status === "Approved").length}
          </strong>
          <small>Approved evidence</small>
        </div>

        <div className="library-summary-card">
          <span>Submitted</span>
          <strong>
            {evidenceRecords.filter((item) => item.status === "Submitted").length}
          </strong>
          <small>Awaiting review</small>
        </div>

        <div className="library-summary-card">
          <span>For Revision</span>
          <strong>
            {evidenceRecords.filter((item) => item.status === "For Revision").length}
          </strong>
          <small>Needs attention</small>
        </div>
      </section>

      <section className="library-content-card">
        <div className="library-content-heading">
          <div>
            <h3>My Evidence Documents</h3>
            <p>Browse your evidence by accreditation area and status.</p>
          </div>
          <span className="library-record-count">
            {filteredEvidence.length} records
          </span>
        </div>

        <div className="library-filters">
          <div className="library-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search title, filename, or indicator..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={selectedArea}
            onChange={(event) => setSelectedArea(event.target.value)}
            aria-label="Filter by accreditation area"
          >
            {areas.map((area) => (
              <option key={area} value={area}>{area}</option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(event) => setSelectedStatus(event.target.value)}
            aria-label="Filter by evidence status"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>

        <div className="library-table-wrapper">
          <table className="library-table">
            <thead>
              <tr>
                <th>Document</th>
                <th>Area / Indicator</th>
                <th>Upload Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredEvidence.map((item) => {
                const isUploaded = savedEvidence.some(
                  (saved) => saved.id === item.id
                );

                return (
                  <tr key={item.id}>
                    <td>
                      <div className="library-document">
                        <span className={`library-file-icon ${item.type.toLowerCase()}`}>
                          {getFileIcon(item.type)}
                        </span>
                        <div>
                          <strong>{item.title}</strong>
                          <small>{item.filename}</small>
                        </div>
                      </div>
                    </td>

                    <td>
                      <strong>{item.area}</strong>
                      <small className="library-indicator">{item.indicator}</small>
                    </td>

                    <td>{item.date}</td>

                    <td>
                      <span className={`library-status ${getStatusClass(item.status)}`}>
                        {item.status}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="library-view-button"
                        onClick={() => setSelectedEvidence(item)}
                      >
                        View details
                      </button>

                      {isUploaded && (
                        <button
                          type="button"
                          className="library-delete-button"
                          onClick={() => handleDelete(item.id)}
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredEvidence.length === 0 && (
            <div className="library-empty">
              <strong>No evidence found</strong>
              <p>Try changing your search or filters.</p>
            </div>
          )}
        </div>
      </section>

      {selectedEvidence && (
        <div
          className="library-modal-overlay"
          onClick={() => setSelectedEvidence(null)}
        >
          <section
            className="library-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="library-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="library-modal-heading">
              <div>
                <span>DOCUMENT DETAILS</span>
                <h3 id="library-modal-title">{selectedEvidence.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEvidence(null)}
                aria-label="Close details"
              >
                ×
              </button>
            </div>

            <div className="library-detail-list">
              <div>
                <span>Filename</span>
                <strong>{selectedEvidence.filename}</strong>
              </div>
              <div>
                <span>Accreditation Area</span>
                <strong>{selectedEvidence.area}</strong>
              </div>
              <div>
                <span>Indicator</span>
                <strong>{selectedEvidence.indicator}</strong>
              </div>
              <div>
                <span>File Type</span>
                <strong>{selectedEvidence.type}</strong>
              </div>
              <div>
                <span>Upload Date</span>
                <strong>{selectedEvidence.date}</strong>
              </div>
              <div>
                <span>Status</span>
                <strong>{selectedEvidence.status}</strong>
              </div>
            </div>

            <div className="library-detail-description">
              <span>Description</span>
              <p>{selectedEvidence.description}</p>
            </div>

            <div className="library-modal-actions">
              {savedEvidence.some(
                (item) => item.id === selectedEvidence.id
              ) && (
                <button
                  type="button"
                  className="library-delete-button"
                  onClick={() => handleDelete(selectedEvidence.id)}
                >
                  Delete evidence
                </button>
              )}

              <button
                type="button"
                className="library-close-button"
                onClick={() => setSelectedEvidence(null)}
              >
                Close
              </button>
            </div>
          </section>
        </div>
      )}

      <p className="library-demo-note">
        Demonstration only: These are sample evidence records. Actual uploaded
        documents will be connected when backend integration is implemented.
      </p>
    </div>
  );
}
