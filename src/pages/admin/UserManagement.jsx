
import { useMemo, useState } from "react";
import "../../styles/UserManagement.css";

function UserManagement() {
  const [activeTab, setActiveTab] = useState("registered");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProgram, setSelectedProgram] = useState("All programs");
  const [selectedStatus, setSelectedStatus] = useState("All statuses");

  // Sample accounts for the frontend prototype
  const users = [
    {
      name: "Elena Santos",
      username: "oqams.esantos",
      program: "All CBIT programs",
      role: "OQAMS Personnel",
      status: "Active",
    },
    {
      name: "Maria Dela Cruz",
      username: "m.delacruz",
      program: "BSIT",
      role: "CBIT Faculty",
      status: "Active",
    },
    {
      name: "Jose Mendoza",
      username: "j.mendoza",
      program: "BSHM",
      role: "CBIT Faculty",
      status: "Active",
    },
    {
      name: "Carlo Reyes",
      username: "c.reyes",
      program: "BSHRM",
      role: "CBIT Faculty",
      status: "Active",
    },
    {
      name: "Patricia Lim",
      username: "p.lim",
      program: "BSMM",
      role: "CBIT Faculty",
      status: "Active",
    },
    {
      name: "Angela Ramos",
      username: "a.ramos",
      program: "BSIT",
      role: "AACCUP Accreditor",
      status: "Active",
    },
    {
      name: "Miguel Torres",
      username: "m.torres",
      program: "BSHM",
      role: "AACCUP Accreditor",
      status: "Active",
    },
    {
      name: "Diana Flores",
      username: "d.flores",
      program: "BSHRM",
      role: "CBIT Faculty",
      status: "Suspended",
    },
  ];

  const accountRequests = [
    {
      name: "Sample Faculty",
      username: "sample.faculty",
      program: "BSIT",
      role: "CBIT Faculty",
      status: "Pending",
    },
    {
      name: "Sample Accreditor",
      username: "sample.accreditor",
      program: "BSHM",
      role: "AACCUP Accreditor",
      status: "Pending",
    },
    {
      name: "Sample Personnel",
      username: "sample.personnel",
      program: "All CBIT programs",
      role: "OQAMS Personnel",
      status: "Pending",
    },
  ];

  const currentUsers =
    activeTab === "registered" ? users : accountRequests;

  const filteredUsers = useMemo(() => {
    return currentUsers.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.username.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesProgram =
        selectedProgram === "All programs" ||
        user.program === selectedProgram;

      const matchesStatus =
        selectedStatus === "All statuses" ||
        user.status === selectedStatus;

      return matchesSearch && matchesProgram && matchesStatus;
    });
  }, [
    currentUsers,
    searchTerm,
    selectedProgram,
    selectedStatus,
  ]);

  return (
    <section className="user-management">

      {/* PAGE HEADING */}
      <div className="user-management-heading">
        <h2>User Management</h2>
        <p>
          Manage CBIT staff, program assignments, roles, and account access.
        </p>
      </div>

      {/* SUMMARY CARDS */}
      <div className="user-summary-grid">
        <div className="user-summary-card">
          <span>Registered accounts</span>
          <h3>8</h3>
        </div>

        <div className="user-summary-card">
          <span>Active accounts</span>
          <h3>7</h3>
        </div>

        <div className="user-summary-card">
          <span>CBIT programs</span>
          <h3>4</h3>
        </div>

        <div className="user-summary-card">
          <span>Pending requests</span>
          <h3>3</h3>
        </div>
      </div>

      {/* MANAGEMENT TABS */}
      <div className="user-management-tabs">
        <button
          type="button"
          className={activeTab === "registered" ? "active" : ""}
          onClick={() => setActiveTab("registered")}
        >
          Registered users
        </button>

        <button
          type="button"
          className={activeTab === "requests" ? "active" : ""}
          onClick={() => setActiveTab("requests")}
        >
          Account requests
        </button>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="user-management-filters">
        <input
          type="text"
          placeholder="Search staff or username"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          value={selectedProgram}
          onChange={(event) => setSelectedProgram(event.target.value)}
        >
          <option>All programs</option>
          <option>BSIT</option>
          <option>BSHM</option>
          <option>BSHRM</option>
          <option>BSMM</option>
          <option>All CBIT programs</option>
        </select>

        <select
          value={selectedStatus}
          onChange={(event) => setSelectedStatus(event.target.value)}
        >
          <option>All statuses</option>
          <option>Active</option>
          <option>Suspended</option>
          <option>Pending</option>
        </select>

        <span className="user-password-notice">
          Passwords stay private. Use secure reset links.
        </span>
      </div>

      {/* USER TABLE */}
      <div className="user-table-wrapper">
        <table className="user-table">
          <thead>
            <tr>
              <th>Name / Username</th>
              <th>Program Assignment</th>
              <th>Role</th>
              <th>Status</th>
              <th>Password</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.username}>
                  <td>
                    <strong>{user.name}</strong>
                    <small>{user.username}</small>
                  </td>

                  <td>{user.program}</td>

                  <td>{user.role}</td>

                  <td>
                    <span
                      className={`user-status ${user.status.toLowerCase()}`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td>
                    <span className="user-password-text">
                      Set securely
                    </span>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="user-manage-button"
                      onClick={() =>
                        alert(`Manage account: ${user.name}`)
                      }
                    >
                      {activeTab === "registered"
                        ? "Manage"
                        : "Review"}{" "}
                      →
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="user-empty-state">
                  No matching accounts found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </section>
  );
}

export default UserManagement;
