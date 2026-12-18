import { useEffect, useMemo, useState } from 'react'
import { X } from 'lucide-react'
import toast from 'react-hot-toast'
import { getApiError, usersApi } from '../../services/api'
import '../../styles/admin/UserManagement.css'

const mapUserRecord = (u) => ({
  id: u.id,
  name: u.fullName || u.name,
  username: u.email || u.username,
  email: u.email,
  program: u.program || 'All CBIT programs',
  programs: u.programs || [],
  role: u.roleLabel || u.role,
  status: u.statusLabel || u.status,
})

export default function UserManagement() {
  const [activeTab, setActiveTab] = useState('registered')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProgram, setSelectedProgram] = useState('All programs')
  const [selectedStatus, setSelectedStatus] = useState('All statuses')
  const [selectedUser, setSelectedUser] = useState(null)
  const [selectedPrograms, setSelectedPrograms] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const [users, setUsers] = useState([])
  const [accountRequests, setAccountRequests] = useState([])
  const [summary, setSummary] = useState({
    registeredAccounts: 0,
    activeAccounts: 0,
    cbitPrograms: 4,
    pendingRequests: 0,
  })

  useEffect(() => {
    let active = true
    const fetchUsers = async () => {
      setIsLoading(true)
      try {
        const { data } = await usersApi.list()
        if (!active) return
        const all = (data.users || []).map(mapUserRecord)
        setUsers(
          all.filter((u) => u.status === 'Active' || u.status === 'Suspended')
        )
        setAccountRequests(all.filter((u) => u.status === 'Pending'))
        if (data.summary) setSummary(data.summary)
      } catch (err) {
        if (active) toast.error(getApiError(err, 'Failed to load users.'))
      } finally {
        if (active) setIsLoading(false)
      }
    }

    fetchUsers()
    return () => {
      active = false
    }
  }, [])

  const currentUsers = activeTab === 'registered' ? users : accountRequests

  const filteredUsers = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    return currentUsers.filter((user) => {
      const matchesSearch =
        !term ||
        user.name.toLowerCase().includes(term) ||
        user.username.toLowerCase().includes(term) ||
        (user.email && user.email.toLowerCase().includes(term))

      const userPrograms =
        user.role === 'AACCUP Accreditor'
          ? user.programs || []
          : [user.program]

      const matchesProgram =
        selectedProgram === 'All programs' ||
        userPrograms.includes(selectedProgram) ||
        user.program === selectedProgram

      const matchesStatus =
        selectedStatus === 'All statuses' || user.status === selectedStatus

      return matchesSearch && matchesProgram && matchesStatus
    })
  }, [currentUsers, searchTerm, selectedProgram, selectedStatus])

  const openManageModal = (user) => {
    if (user.role !== 'AACCUP Accreditor') {
      toast(`Account: ${user.name} (${user.email || user.username})`)
      return
    }

    setSelectedUser(user)
    setSelectedPrograms(
      user.programs?.length
        ? [...user.programs]
        : user.program
          ? [user.program]
          : []
    )
  }

  const toggleProgram = (program) => {
    setSelectedPrograms((prev) =>
      prev.includes(program)
        ? prev.filter((item) => item !== program)
        : [...prev, program]
    )
  }

  const saveProgramAssignments = async () => {
    if (selectedPrograms.length === 0) {
      toast.error('Please assign at least one program.')
      return
    }

    try {
      await usersApi.updatePrograms(selectedUser.id, selectedPrograms)
      setUsers((prev) =>
        prev.map((user) =>
          user.id === selectedUser.id
            ? { ...user, programs: [...selectedPrograms] }
            : user
        )
      )
      toast.success('Program assignments updated.')
      setSelectedUser(null)
      setSelectedPrograms([])
    } catch (err) {
      toast.error(getApiError(err, 'Failed to update program assignments.'))
    }
  }

  return (
    <section className="user-management">
      {selectedUser && (
        <div
          className="accreditor-modal-overlay"
          onClick={() => setSelectedUser(null)}
        >
          <div className="accreditor-modal" onClick={(e) => e.stopPropagation()}>
            <div className="accreditor-modal-header">
              <div>
                <h3>Manage Program Assignments</h3>
                <p>Select programs this accreditor can access.</p>
              </div>

              <button type="button" onClick={() => setSelectedUser(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="accreditor-user-info">
              <strong>{selectedUser.name}</strong>
              <span>{selectedUser.username}</span>
            </div>

            <div className="accreditor-program-list">
              {['BSIT', 'BSHM', 'BSHRM', 'BSMM'].map((program) => (
                <label key={program} className="accreditor-program-option">
                  <input
                    type="checkbox"
                    checked={selectedPrograms.includes(program)}
                    onChange={() => toggleProgram(program)}
                  />
                  <span>{program}</span>
                </label>
              ))}
            </div>

            <p>{selectedPrograms.length} program(s) selected</p>

            <div className="accreditor-modal-actions">
              <button type="button" onClick={() => setSelectedUser(null)}>
                Cancel
              </button>

              <button type="button" onClick={saveProgramAssignments}>
                Save Assignments
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="user-management-heading">
        <h2>User Management</h2>
        <p>
          Manage CBIT staff, program assignments, roles, and account access.
        </p>
      </div>

      <div className="user-summary-grid">
        <div className="user-summary-card">
          <span>Registered accounts</span>
          <h3>{summary.registeredAccounts}</h3>
        </div>

        <div className="user-summary-card">
          <span>Active accounts</span>
          <h3>{summary.activeAccounts}</h3>
        </div>

        <div className="user-summary-card">
          <span>CBIT programs</span>
          <h3>{summary.cbitPrograms}</h3>
        </div>

        <div className="user-summary-card">
          <span>Pending requests</span>
          <h3>{summary.pendingRequests}</h3>
        </div>
      </div>

      <div className="user-management-tabs">
        <button
          type="button"
          className={activeTab === 'registered' ? 'active' : ''}
          onClick={() => setActiveTab('registered')}
        >
          Registered users
        </button>

        <button
          type="button"
          className={activeTab === 'requests' ? 'active' : ''}
          onClick={() => setActiveTab('requests')}
        >
          Account requests
        </button>
      </div>

      <div className="user-management-filters">
        <input
          type="text"
          placeholder="Search staff or email"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={selectedProgram}
          onChange={(e) => setSelectedProgram(e.target.value)}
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
          onChange={(e) => setSelectedStatus(e.target.value)}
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

      <div className="user-table-wrapper">
        <table className="user-table">
          <thead>
            <tr>
              <th>Name / Email</th>
              <th>Program Assignment</th>
              <th>Role</th>
              <th>Status</th>
              <th>Password</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={6} className="user-empty-state">
                  Loading accounts...
                </td>
              </tr>
            ) : filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.id || user.username}>
                  <td>
                    <strong>{user.name}</strong>
                    <small>{user.username}</small>
                  </td>

                  <td>
                    {user.role === 'AACCUP Accreditor'
                      ? (user.programs || []).join(', ')
                      : user.program}
                  </td>

                  <td>{user.role}</td>

                  <td>
                    <span
                      className={`user-status ${user.status.toLowerCase()}`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td>
                    <span className="user-password-text">Set securely</span>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="user-manage-button"
                      onClick={() => openManageModal(user)}
                    >
                      {activeTab === 'registered' ? 'Manage' : 'Review'} →
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="user-empty-state">
                  No matching accounts found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
