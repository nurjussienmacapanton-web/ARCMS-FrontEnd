
import { useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  ClipboardList,
} from "lucide-react";
import "../../styles/admin/ChecklistAdministration.css";

function ChecklistAdministration() {
  const [selectedProgram, setSelectedProgram] = useState("BSIT");
  const [selectedLevel, setSelectedLevel] = useState("Candidate Status");
  const [selectedArea, setSelectedArea] = useState("All Areas");
  const [searchTerm, setSearchTerm] = useState("");

  const [indicators, setIndicators] = useState([
    {
      id: 1,
      code: "A.1",
      indicator: "Sample checklist indicator",
      requirement: "Sample required evidence description",
      area: "Area I",
    },
    {
      id: 2,
      code: "A.2",
      indicator: "Sample checklist indicator",
      requirement: "Sample required evidence description",
      area: "Area I",
    },
    {
      id: 3,
      code: "B.1",
      indicator: "Sample checklist indicator",
      requirement: "Sample required evidence description",
      area: "Area II",
    },
  ]);

  const filteredIndicators = indicators.filter((item) => {
    const matchesSearch =
      item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.indicator.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.requirement.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesArea =
      selectedArea === "All Areas" || item.area === selectedArea;

    return matchesSearch && matchesArea;
  });

  const handleAddIndicator = () => {
    const newIndicator = {
      id: Date.now(),
      code: `NEW-${indicators.length + 1}`,
      indicator: "New checklist indicator",
      requirement: "Add required evidence description",
      area: selectedArea === "All Areas" ? "Area I" : selectedArea,
    };

    setIndicators([...indicators, newIndicator]);
  };

  const handleEditIndicator = (item) => {
    const updatedIndicator = prompt(
      "Enter the checklist indicator:",
      item.indicator
    );

    if (updatedIndicator === null || !updatedIndicator.trim()) return;

    const updatedRequirement = prompt(
      "Enter the required evidence description:",
      item.requirement
    );

    if (updatedRequirement === null || !updatedRequirement.trim()) return;

    setIndicators(
      indicators.map((indicator) =>
        indicator.id === item.id
          ? {
              ...indicator,
              indicator: updatedIndicator.trim(),
              requirement: updatedRequirement.trim(),
            }
          : indicator
      )
    );
  };

  const handleDeleteIndicator = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this checklist indicator?"
    );

    if (!confirmed) return;

    setIndicators(indicators.filter((item) => item.id !== id));
  };

  return (
    <div className="checklist-admin-page">
      <div className="checklist-admin-heading">
        <div>
          <h2>Checklist Administration</h2>
          <p>Manage accreditation checklist indicators and requirements.</p>
        </div>

        <button
          className="checklist-add-button"
          onClick={handleAddIndicator}
        >
          <Plus size={16} />
          Add Indicator
        </button>
      </div>

      <div className="checklist-admin-summary">
        <div className="checklist-summary-icon">
          <ClipboardList size={23} />
        </div>
        <div>
          <h3>{indicators.length}</h3>
          <p>Total Checklist Indicators</p>
        </div>
      </div>

      <div className="checklist-admin-filters">
        <div className="checklist-admin-filter">
          <label>Program</label>
          <select
            value={selectedProgram}
            onChange={(e) => setSelectedProgram(e.target.value)}
          >
            <option>BSIT</option>
            <option>BSHM</option>
            <option>BSHRM</option>
            <option>BSMM</option>
          </select>
        </div>

        <div className="checklist-admin-filter">
          <label>Accreditation Level</label>
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
          >
            <option>Candidate Status</option>
            <option>Level I</option>
            <option>Level II</option>
          </select>
        </div>

        <div className="checklist-admin-filter">
          <label>Area</label>
          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
          >
            <option>All Areas</option>
            {Array.from({ length: 10 }, (_, index) => (
              <option key={index}>Area {["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][index]}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="checklist-admin-table-section">
        <div className="checklist-admin-table-heading">
          <div>
            <h3>Checklist Indicators</h3>
            <p>
              {selectedProgram} | {selectedLevel}
            </p>
          </div>

          <div className="checklist-admin-search">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search indicators..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="checklist-admin-table-wrapper">
          <table className="checklist-admin-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Area</th>
                <th>Checklist Indicator</th>
                <th>Required Evidence</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredIndicators.length > 0 ? (
                filteredIndicators.map((item) => (
                  <tr key={item.id}>
                    <td>{item.code}</td>
                    <td>{item.area}</td>
                    <td>{item.indicator}</td>
                    <td>{item.requirement}</td>
                    <td>
                      <div className="checklist-admin-actions">
                        <button
                          className="checklist-edit-button"
                          onClick={() => handleEditIndicator(item)}
                          title="Edit indicator"
                        >
                          <Pencil size={15} />
                        </button>

                        <button
                          className="checklist-delete-button"
                          onClick={() => handleDeleteIndicator(item.id)}
                          title="Delete indicator"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="checklist-admin-empty">
                    No checklist indicators found.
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

export default ChecklistAdministration;
