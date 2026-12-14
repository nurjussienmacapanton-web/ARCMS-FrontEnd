
import { useState } from "react";
import {
  FileCheck,
  FolderCheck,
  RefreshCw,
  ChartNoAxesColumn,
  Download,
  Eye,
} from "lucide-react";
import "../../styles/admin/Reports.css";

function Reports() {
  const [selectedProgram, setSelectedProgram] = useState("All Programs");
  const [selectedLevel, setSelectedLevel] = useState("All Levels");

  const reports = [
    {
      title: "Accreditation Readiness Report",
      description: "View the overall accreditation readiness of each program.",
      icon: FileCheck,
      status: "Available",
    },
    {
      title: "Evidence Submission Report",
      description: "Review submitted, missing, and pending evidence.",
      icon: FolderCheck,
      status: "Available",
    },
    {
      title: "Revision Report",
      description: "Monitor evidence requiring revision and resubmission.",
      icon: RefreshCw,
      status: "Available",
    },
    {
      title: "Program Progress Report",
      description: "View the accreditation preparation progress of programs.",
      icon: ChartNoAxesColumn,
      status: "Available",
    },
  ];

  const handleViewReport = (title) => {
    alert(`${title}\n\nReport preview will be available in the next development stage.`);
  };

  const handleExport = (title) => {
    alert(`${title}\n\nExport functionality will be added in a future development stage.`);
  };

  return (
    <div className="reports-page">
      <div className="reports-heading">
        <div>
          <h2>Reports</h2>
          <p>Generate and review accreditation monitoring reports.</p>
        </div>
      </div>

      <div className="reports-filters">
        <div className="reports-filter-group">
          <label>Program</label>
          <select
            value={selectedProgram}
            onChange={(e) => setSelectedProgram(e.target.value)}
          >
            <option>All Programs</option>
            <option>BSIT</option>
            <option>BSHM</option>
            <option>BSHRM</option>
            <option>BSMM</option>
          </select>
        </div>

        <div className="reports-filter-group">
          <label>Accreditation Level</label>
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
          >
            <option>All Levels</option>
            <option>Candidate Status</option>
            <option>Level I</option>
            <option>Level II</option>
          </select>
        </div>
      </div>

      <div className="reports-section-heading">
        <h3>Available Reports</h3>
        <span>4 Report Types</span>
      </div>

      <div className="reports-grid">
        {reports.map((report, index) => {
          const Icon = report.icon;

          return (
            <div className="report-card" key={index}>
              <div className="report-card-top">
                <div className="report-icon">
                  <Icon size={22} />
                </div>
                <span className="report-status">{report.status}</span>
              </div>

              <h4>{report.title}</h4>
              <p>{report.description}</p>

              <div className="report-card-actions">
                <button
                  className="report-view-button"
                  onClick={() => handleViewReport(report.title)}
                >
                  <Eye size={15} />
                  View Report
                </button>

                <button
                  className="report-export-button"
                  onClick={() => handleExport(report.title)}
                  title="Export Report"
                >
                  <Download size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Reports;
