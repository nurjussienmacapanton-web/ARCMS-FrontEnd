
import { useEffect, useState } from "react";
import {
  KeyRound,
  CheckCircle,
  XCircle,
  Clock,
  Mail,
} from "lucide-react";

import "../../styles/auth/PasswordResetRequests.css";

function PasswordResetRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const savedRequests = JSON.parse(
      localStorage.getItem("arcmsPasswordResetRequests") || "[]"
    );

    setRequests(savedRequests);
  }, []);

  const updateRequestStatus = (id, status) => {
    const updatedRequests = requests.map((request) =>
      request.id === id
        ? { ...request, status }
        : request
    );

    setRequests(updatedRequests);

    localStorage.setItem(
      "arcmsPasswordResetRequests",
      JSON.stringify(updatedRequests)
    );
  };

  return (
    <div className="password-reset-page">
      <div className="password-reset-heading">
        <div>
          <h2>Password Reset Requests</h2>
          <p>
            Review and manage institutional account password
            assistance requests.
          </p>
        </div>
      </div>

      <div className="password-reset-summary">
        <div className="password-reset-summary-card">
          <Clock size={21} />
          <div>
            <strong>
              {requests.filter((r) => r.status === "Pending").length}
            </strong>
            <span>Pending Requests</span>
          </div>
        </div>

        <div className="password-reset-summary-card">
          <CheckCircle size={21} />
          <div>
            <strong>
              {requests.filter((r) => r.status === "Approved").length}
            </strong>
            <span>Approved Requests</span>
          </div>
        </div>

        <div className="password-reset-summary-card">
          <XCircle size={21} />
          <div>
            <strong>
              {requests.filter((r) => r.status === "Rejected").length}
            </strong>
            <span>Rejected Requests</span>
          </div>
        </div>
      </div>

      <section className="password-reset-table-card">
        <div className="password-reset-table-heading">
          <div>
            <h3>Request Records</h3>
            <p>Institutional users requesting password assistance.</p>
          </div>
        </div>

        {requests.length === 0 ? (
          <div className="password-reset-empty">
            <KeyRound size={34} />
            <strong>No password reset requests</strong>
            <p>
              New requests submitted through the login page
              will appear here.
            </p>
          </div>
        ) : (
          <div className="password-reset-table-wrapper">
            <table className="password-reset-table">
              <thead>
                <tr>
                  <th>Institutional Email</th>
                  <th>Date Requested</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {requests.map((request) => (
                  <tr key={request.id}>
                    <td>
                      <div className="password-reset-email">
                        <Mail size={16} />
                        {request.email}
                      </div>
                    </td>

                    <td>{request.date || "Not available"}</td>

                    <td>
                      <span
                        className={`password-reset-status ${request.status?.toLowerCase()}`}
                      >
                        {request.status || "Pending"}
                      </span>
                    </td>

                    <td>
                      {request.status === "Pending" ? (
                        <div className="password-reset-actions">
                          <button
                            type="button"
                            className="reset-approve-button"
                            onClick={() =>
                              updateRequestStatus(request.id, "Approved")
                            }
                          >
                            Approve
                          </button>

                          <button
                            type="button"
                            className="reset-reject-button"
                            onClick={() =>
                              updateRequestStatus(request.id, "Rejected")
                            }
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="reset-action-completed">
                          Processed
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <p className="password-reset-demo-note">
        Prototype notice: Requests and status changes are stored
        locally in this browser for demonstration purposes.
      </p>
    </div>
  );
}

export default PasswordResetRequests;
