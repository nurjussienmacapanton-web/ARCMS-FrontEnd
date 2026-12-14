
import { useMemo, useState } from "react";
import "../../styles/faculty/FacultyChecklist.css";

const sampleChecklist = [
  {
    id: 1,
    area: "Area I",
    category: "Faculty Profile",
    indicator: "1.A.1",
    requirement: "Updated faculty profile",
    status: "Available",
    evidence: "Faculty Profile.pdf",
  },
  {
    id: 2,
    area: "Area I",
    category: "Faculty Profile",
    indicator: "1.A.2",
    requirement: "Updated curriculum vitae",
    status: "Missing",
    evidence: "",
  },
  {
    id: 3,
    area: "Area II",
    category: "Instruction",
    indicator: "2.B.1",
    requirement: "Classroom documentation",
    status: "Available",
    evidence: "Classroom Documentation.jpg",
  },
  {
    id: 4,
    area: "Area III",
    category: "Faculty Development",
    indicator: "3.A.2",
    requirement: "Faculty development plan",
    status: "For Revision",
    evidence: "Faculty Development Plan.docx",
  },
  {
    id: 5,
    area: "Area IV",
    category: "Curriculum",
    indicator: "4.A.1",
    requirement: "Updated course syllabus",
    status: "Available",
    evidence: "Course Syllabus.pdf",
  },
];

export default function FacultyChecklist() {
  const [checklist, setChecklist] = useState(sampleChecklist);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedArea, setSelectedArea] = useState("All Areas");
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");

  const areas = ["All Areas", ...new Set(checklist.map((item) => item.area))];

  const filteredChecklist = useMemo(() => {
    return checklist.filter((item) => {
      const matchesSearch =
        item.requirement.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.indicator.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.evidence.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesArea =
        selectedArea === "All Areas" || item.area === selectedArea;

      const matchesStatus =
        selectedStatus === "All Statuses" || item.status === selectedStatus;

      return matchesSearch && matchesArea && matchesStatus;
    });
  }, [checklist, searchTerm, selectedArea, selectedStatus]);

  const availableCount = checklist.filter(
    (item) => item.status === "Available"
  ).length;

  const missingCount = checklist.filter(
    (item) => item.status === "Missing"
  ).length;

  const revisionCount = checklist.filter(
    (item) => item.status === "For Revision"
  ).length;

  const handleReuse = (id) => {
    const updated = checklist.map((item) =>
      item.id === id
        ? { ...item, status: "Available" }
        : item
    );

    setChecklist(updated);
  };

  return (
    <div className="faculty-checklist-page">
      <div className="checklist-header">
        <div>
          <h1>Checklist & Reuse</h1>
          <p>
            Monitor accreditation requirements and identify evidence
            that can be reused.
          </p>
        </div>
      </div>

      <div className="checklist-summary">
        <div className="checklist-summary-card">
          <span>Total Requirements</span>
          <h2>{checklist.length}</h2>
        </div>

        <div className="checklist-summary-card">
          <span>Available Evidence</span>
          <h2>{availableCount}</h2>
        </div>

        <div className="checklist-summary-card">
          <span>Missing Evidence</span>
          <h2>{missingCount}</h2>
        </div>

        <div className="checklist-summary-card">
          <span>For Revision</span>
          <h2>{revisionCount}</h2>
        </div>
      </div>

      <div className="checklist-content">
        <div className="checklist-toolbar">
          <input
            type="text"
            placeholder="Search requirements or evidence..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <select
            value={selectedArea}
            onChange={(event) => setSelectedArea(event.target.value)}
          >
            {areas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(event) => setSelectedStatus(event.target.value)}
          >
            <option>All Statuses</option>
            <option>Available</option>
            <option>Missing</option>
            <option>For Revision</option>
          </select>
        </div>

        <div className="checklist-table-wrapper">
          <table className="checklist-table">
            <thead>
              <tr>
                <th>Area</th>
                <th>Indicator</th>
                <th>Requirement</th>
                <th>Evidence</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredChecklist.map((item) => (
                <tr key={item.id}>
                  <td>{item.area}</td>
                  <td>{item.indicator}</td>
                  <td>{item.requirement}</td>
                  <td>{item.evidence || "No evidence attached"}</td>
                  <td>
                    <span
                      className={`checklist-status ${
                        item.status === "Available"
                          ? "checklist-available"
                          : item.status === "Missing"
                            ? "checklist-missing"
                            : "checklist-revision"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td>
                    {item.status === "Available" ? (
                      <span className="checklist-no-action">Available</span>
                    ) : item.status === "Missing" ? (
                      <span className="checklist-no-action">Upload needed</span>
                    ) : (
                      <button
                        className="checklist-reuse-button"
                        onClick={() => handleReuse(item.id)}
                      >
                        Mark Reused
                      </button>
                    )}
                  </td>
                </tr>
              ))}

              {filteredChecklist.length === 0 && (
                <tr>
                  <td colSpan="6" className="checklist-empty">
                    No matching requirements found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
