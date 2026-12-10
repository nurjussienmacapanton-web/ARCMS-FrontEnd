
import { useState } from "react";
import {
  Search,
  Eye,
  CheckCircle,
  XCircle,
  FileText,
  Clock,
  X,
} from "lucide-react";
import { toast } from "react-hot-toast";
import "../../styles/AccountApproval.css";

function AccountApproval() {
  const [activeTab, setActiveTab] = useState("Pending");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [showRejectForm, setShowRejectForm] = useState(false);

  const [requests, setRequests] = useState([
    {
      id: 1,
      name: "Sample Faculty",
      username: "sample.faculty",
      email: "sample.faculty@msunaawan.edu.ph",
      role: "CBIT Faculty",
      program: "BSIT",
      document: "Institutional ID",
      documentFile: null,
      submitted: "December 1, 2026",
      status: "Pending",
      reason: "",
    },
    {
      id: 2,
      name: "Sample Accreditor",
      username: "sample.accreditor",
      email: "sample.accreditor@example.com",
      role: "AACCUP Accreditor",
      program: "BSHM",
      document: "Certificate of Employment / Appointment",
      documentFile: null,
      submitted: "December 1, 2026",
      status: "Pending",
      reason: "",
    },
    {
      id: 3,
      name: "Sample Personnel",
      username: "sample.personnel",
      email: "sample.personnel@msunaawan.edu.ph",
      role: "OQAMS Personnel",
      program: "All CBIT programs",
      document: "Institutional ID",
      documentFile: null,
      submitted: "December 2, 2026",
      status: "Pending",
      reason: "",
    },
  ]);

  const counts = {
    Pending: requests.filter((request) => request.status === "Pending").length,
    Approved: requests.filter((request) => request.status === "Approved").length,
    Rejected: requests.filter((request) => request.status === "Rejected").length,
  };

  const filteredRequests = requests.filter((request) => {
    const matchesTab = request.status === activeTab;
    const matchesSearch =
      request.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.email.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const handleApprove = (id) => {
    setRequests((previous) =>
      previous.map((request) =>
        request.id === id
          ? { ...request, status: "Approved" }
          : request
      )
    );

    setSelectedRequest(null);
    toast.success("Account request approved.");
  };

  const handleReject = () => {
    if (!rejectionReason.trim()) {
      toast.error("Please provide a rejection reason.");
      return;
    }

    setRequests((previous) =>
      previous.map((request) =>
        request.id === selectedRequest.id
          ? {
              ...request,
              status: "Rejected",
              reason: rejectionReason.trim(),
            }
          : request
      )
    );

    setSelectedRequest(null);
    setShowRejectForm(false);
    setRejectionReason("");
    toast.success("Account request rejected.");
  };

  return (
    <section className="account-approval">
      <div className="account-approval-heading">
        <h2>Account Approval</h2>
        <p>
          Review registration requests and verify supporting documents
          before granting account access.
        </p>
      </div>

      {/* SUMMARY CARDS */}
      <div className="approval-summary-grid">
        <div className="approval-summary-card">
          <span>Pending Requests</span>
          <h3>{counts.Pending}</h3>
          <small>Awaiting review</small>
        </div>

        <div className="approval-summary-card">
          <span>Approved Accounts</span>
          <h3>{counts.Approved}</h3>
          <small>Approved requests</small>
        </div>

        <div className="approval-summary-card">
          <span>Rejected Requests</span>
          <h3>{counts.Rejected}</h3>
          <small>Declined requests</small>
        </div>
      </div>

      {/* REQUEST TABS */}
      <div className="approval-tabs">
        {["Pending", "Approved", "Rejected"].map((tab) => (
          <button
            key={tab}
            type="button"
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
            <span>{counts[tab]}</span>
          </button>
        ))}
      </div>

      {/* SEARCH */}
      <div className="approval-toolbar">
        <div className="approval-search">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search applicant or email..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <span className="approval-security-note">
          <FileText size={15} />
          Supporting document verification required
        </span>
      </div>

      {/* REQUEST TABLE */}
      <div className="approval-table-wrapper">
        <table className="approval-table">
          <thead>
            <tr>
              <th>Applicant</th>
              <th>Requested Role</th>
              <th>Program</th>
              <th>Supporting Document</th>
              <th>Date Submitted</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredRequests.length > 0 ? (
              filteredRequests.map((request) => (
                <tr key={request.id}>
                  <td>
                    <strong>{request.name}</strong>
                    <small>{request.email}</small>
                  </td>

                  <td>{request.role}</td>
                  <td>{request.program}</td>

                  <td>
                    <span className="approval-document">
                      <FileText size={15} />
                      {request.document}
                    </span>
                  </td>

                  <td>{request.submitted}</td>

                  <td>
                    <span
                      className={`approval-status ${request.status.toLowerCase()}`}
                    >
                      {request.status}
                    </span>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="approval-review-button"
                      onClick={() => setSelectedRequest(request)}
                    >
                      <Eye size={15} />
                      Review
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="approval-empty-state">
                  No {activeTab.toLowerCase()} requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* REQUEST DETAILS MODAL */}
      {selectedRequest && (
        <div className="approval-modal-overlay">
          <div className="approval-modal">
            <div className="approval-modal-header">
              <div>
                <h3>Review Account Request</h3>
                <p>Verify the applicant's information.</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedRequest(null);
                  setShowRejectForm(false);
                  setRejectionReason("");
                }}
              >
                <X size={20} />
              </button>
            </div>

            <div className="approval-details">
              <div>
                <small>Full Name</small>
                <strong>{selectedRequest.name}</strong>
              </div>

              <div>
                <small>Username</small>
                <strong>{selectedRequest.username}</strong>
              </div>

              <div>
                <small>Email Address</small>
                <strong>{selectedRequest.email}</strong>
              </div>

              <div>
                <small>Requested Role</small>
                <strong>{selectedRequest.role}</strong>
              </div>

              <div>
                <small>Program Assignment</small>
                <strong>{selectedRequest.program}</strong>
              </div>

              <div>
                <small>Date Submitted</small>
                <strong>{selectedRequest.submitted}</strong>
              </div>
            </div>

            <div className="approval-document-preview">
              <h4>Supporting Document</h4>

              <div className="approval-document-file">
                <FileText size={24} />
                <div>
                  <strong>{selectedRequest.document}</strong>
                  <small>
                    {selectedRequest.documentFile
                      ? selectedRequest.documentFile.name
                      : "No sample file attached"}
                  </small>
                </div>
              </div>

              {selectedRequest.documentFile && (
                <button
                  type="button"
                  className="approval-view-document"
                  onClick={() =>
                    window.open(
                      URL.createObjectURL(selectedRequest.documentFile),
                      "_blank",
                      "noopener,noreferrer"
                    )
                  }
                >
                  <Eye size={15} />
                  View uploaded document
                </button>
              )}

              {!selectedRequest.documentFile && (
                <p className="approval-no-document">
                  This sample request has no uploaded document.
                  Actual approval should wait until a valid document
                  has been submitted and verified.
                </p>
              )}
            </div>

            {selectedRequest.status === "Rejected" && (
              <div className="approval-rejection-reason">
                <strong>Rejection Reason</strong>
                <p>{selectedRequest.reason}</p>
              </div>
            )}

            {selectedRequest.status === "Pending" && (
              <>
                {showRejectForm ? (
                  <div className="approval-reject-form">
                    <label htmlFor="rejectionReason">
                      Reason for rejection
                    </label>

                    <textarea
                      id="rejectionReason"
                      rows="3"
                      placeholder="Explain why this request is being rejected..."
                      value={rejectionReason}
                      onChange={(event) =>
                        setRejectionReason(event.target.value)
                      }
                    />

                    <div className="approval-modal-actions">
                      <button
                        type="button"
                        className="approval-cancel-button"
                        onClick={() => {
                          setShowRejectForm(false);
                          setRejectionReason("");
                        }}
                      >
                        Cancel
                      </button>

                      <button
                        type="button"
                        className="approval-reject-button"
                        onClick={handleReject}
                      >
                        Confirm Rejection
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="approval-modal-actions">
                    <button
                      type="button"
                      className="approval-cancel-button"
                      onClick={() => setSelectedRequest(null)}
                    >
                      Close
                    </button>

                    <button
                      type="button"
                      className="approval-reject-button"
                      onClick={() => setShowRejectForm(true)}
                    >
                      <XCircle size={16} />
                      Reject
                    </button>

                    <button
                      type="button"
                      className="approval-approve-button"
                      disabled={!selectedRequest.documentFile}
                      title={
                        !selectedRequest.documentFile
                          ? "A supporting document is required"
                          : "Approve request"
                      }
                      onClick={() => handleApprove(selectedRequest.id)}
                    >
                      <CheckCircle size={16} />
                      Approve
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default AccountApproval;
