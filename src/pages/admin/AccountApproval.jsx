import { useEffect, useMemo, useState } from 'react'
import {
  Search,
  Eye,
  CheckCircle,
  XCircle,
  FileText,
  X,
  UserCheck,
  KeyRound,
  Mail,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { getApiError, usersApi } from '../../services/api'
import '../../styles/admin/AccountApproval.css'

const API_ORIGIN = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
).replace(/\/api\/?$/, '')

const formatDate = (value) => {
  if (!value) return 'Not available'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  return date.toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function AccountApproval({ initialSection = 'accounts' }) {
  const [activeSection, setActiveSection] = useState(initialSection)
  const [activeTab, setActiveTab] = useState('Pending')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRequest, setSelectedRequest] = useState(null)
  const [rejectionReason, setRejectionReason] = useState('')
  const [showRejectForm, setShowRejectForm] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const [requests, setRequests] = useState([])
  const [passwordResetTab, setPasswordResetTab] = useState('Pending')
  const [passwordResetSearch, setPasswordResetSearch] = useState('')
  const [passwordResets, setPasswordResets] = useState([])

  useEffect(() => {
    let active = true
    const loadAll = async () => {
      setIsLoading(true)
      try {
        const [accRes, resetRes] = await Promise.all([
          usersApi.approvals(),
          usersApi.passwordResets(),
        ])
        if (!active) return

        setRequests(
          (accRes.data.requests || []).map((req) => ({
            id: req.id,
            name: req.fullName || req.name,
            username: req.username,
            email: req.email,
            role: req.roleLabel || req.role,
            program: req.program || 'Pending assignment',
            document: req.document || 'Institutional ID',
            documentUrl: req.documentUrl
              ? `${API_ORIGIN}${req.documentUrl}`
              : null,
            submitted: formatDate(req.submitted || req.createdAt),
            status: req.status,
            reason: req.reason || '',
          }))
        )

        setPasswordResets(
          (resetRes.data.requests || []).map((req) => ({
            id: req.id,
            email: req.email,
            fullName: req.user?.fullName || null,
            username: req.user?.username || null,
            date: formatDate(req.date),
            status: req.status || 'Pending',
            resetToken: req.resetToken || null,
            completedAt: req.completedAt || null,
          }))
        )
      } catch (err) {
        if (active) {
          toast.error(getApiError(err, 'Failed to load approval requests.'))
        }
      } finally {
        if (active) setIsLoading(false)
      }
    }

    loadAll()
    return () => {
      active = false
    }
  }, [])

  const counts = useMemo(
    () => ({
      Pending: requests.filter((r) => r.status === 'Pending').length,
      Approved: requests.filter((r) => r.status === 'Approved').length,
      Rejected: requests.filter((r) => r.status === 'Rejected').length,
    }),
    [requests]
  )

  const filteredRequests = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    return requests.filter((request) => {
      const matchesTab = request.status === activeTab
      const matchesSearch =
        !term ||
        request.name.toLowerCase().includes(term) ||
        request.username.toLowerCase().includes(term) ||
        request.email.toLowerCase().includes(term)
      return matchesTab && matchesSearch
    })
  }, [requests, activeTab, searchTerm])

  const resetCounts = useMemo(
    () => ({
      Pending: passwordResets.filter((r) => r.status === 'Pending').length,
      Approved: passwordResets.filter((r) => r.status === 'Approved').length,
      Rejected: passwordResets.filter((r) => r.status === 'Rejected').length,
    }),
    [passwordResets]
  )

  const filteredPasswordResets = useMemo(() => {
    const term = passwordResetSearch.trim().toLowerCase()
    return passwordResets.filter((request) => {
      const matchesTab = request.status === passwordResetTab
      const matchesSearch =
        !term ||
        request.email.toLowerCase().includes(term) ||
        (request.fullName && request.fullName.toLowerCase().includes(term)) ||
        (request.username && request.username.toLowerCase().includes(term))
      return matchesTab && matchesSearch
    })
  }, [passwordResets, passwordResetTab, passwordResetSearch])

  const handleApprove = async (id) => {
    setIsProcessing(true)
    try {
      await usersApi.approveAccount(id)
      setRequests((prev) =>
        prev.map((request) =>
          request.id === id
            ? { ...request, status: 'Approved', reason: '' }
            : request
        )
      )
      setSelectedRequest(null)
      toast.success('Account request approved.')
    } catch (err) {
      toast.error(getApiError(err, 'Failed to approve account request.'))
    } finally {
      setIsProcessing(false)
    }
  }

  const handleReject = async () => {
    if (!rejectionReason.trim()) {
      toast.error('Please provide a rejection reason.')
      return
    }

    setIsProcessing(true)
    try {
      const reason = rejectionReason.trim()
      await usersApi.rejectAccount(selectedRequest.id, reason)
      setRequests((prev) =>
        prev.map((request) =>
          request.id === selectedRequest.id
            ? { ...request, status: 'Rejected', reason }
            : request
        )
      )
      setSelectedRequest(null)
      setShowRejectForm(false)
      setRejectionReason('')
      toast.success('Account request rejected.')
    } catch (err) {
      toast.error(getApiError(err, 'Failed to reject account request.'))
    } finally {
      setIsProcessing(false)
    }
  }

  const handlePasswordResetDecision = async (id, action) => {
    setIsProcessing(true)
    try {
      if (action === 'approve') {
        await usersApi.approvePasswordReset(id)
        setPasswordResets((prev) =>
          prev.map((r) => (r.id === id ? { ...r, status: 'Approved' } : r))
        )
        toast.success('Password reset request approved.')
      } else {
        await usersApi.rejectPasswordReset(id)
        setPasswordResets((prev) =>
          prev.map((r) => (r.id === id ? { ...r, status: 'Rejected' } : r))
        )
        toast.success('Password reset request rejected.')
      }
    } catch (err) {
      toast.error(getApiError(err, 'Failed to update password reset request.'))
    } finally {
      setIsProcessing(false)
    }
  }

  const closeModal = () => {
    setSelectedRequest(null)
    setShowRejectForm(false)
    setRejectionReason('')
  }

  const openDocumentPreview = (documentUrl) => {
    window.open(documentUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="account-approval">
      <div className="account-approval-heading">
        <h2>Account Approval</h2>
        <p>
          Review account registration requests, verify supporting documents, and
          manage institutional password reset requests.
        </p>
      </div>

      <div className="approval-section-switcher">
        <button
          type="button"
          className={activeSection === 'accounts' ? 'active' : ''}
          onClick={() => setActiveSection('accounts')}
        >
          <UserCheck size={16} />
          <span>Account Registration Requests</span>
          {counts.Pending > 0 && (
            <strong className="switcher-badge">{counts.Pending}</strong>
          )}
        </button>

        <button
          type="button"
          className={activeSection === 'passwordResets' ? 'active' : ''}
          onClick={() => setActiveSection('passwordResets')}
        >
          <KeyRound size={16} />
          <span>Password Reset Requests</span>
          {resetCounts.Pending > 0 && (
            <strong className="switcher-badge">{resetCounts.Pending}</strong>
          )}
        </button>
      </div>

      {activeSection === 'accounts' ? (
        <>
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

          <div className="approval-tabs">
            {['Pending', 'Approved', 'Rejected'].map((tab) => (
              <button
                key={tab}
                type="button"
                className={activeTab === tab ? 'active' : ''}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
                <span>{counts[tab]}</span>
              </button>
            ))}
          </div>

          <div className="approval-toolbar">
            <div className="approval-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search applicant or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <span className="approval-security-note">
              <FileText size={15} />
              Supporting document verification recommended
            </span>
          </div>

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
                {isLoading ? (
                  <tr>
                    <td colSpan={7} className="approval-empty-state">
                      Loading account requests...
                    </td>
                  </tr>
                ) : filteredRequests.length > 0 ? (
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
                    <td colSpan={7} className="approval-empty-state">
                      No {activeTab.toLowerCase()} account requests found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <>
          <div className="approval-summary-grid">
            <div className="approval-summary-card">
              <span>Pending Reset Requests</span>
              <h3>{resetCounts.Pending}</h3>
              <small>Awaiting administrator review</small>
            </div>

            <div className="approval-summary-card">
              <span>Approved Resets</span>
              <h3>{resetCounts.Approved}</h3>
              <small>Authorized for password change</small>
            </div>

            <div className="approval-summary-card">
              <span>Rejected Resets</span>
              <h3>{resetCounts.Rejected}</h3>
              <small>Declined reset requests</small>
            </div>
          </div>

          <div className="approval-tabs">
            {['Pending', 'Approved', 'Rejected'].map((tab) => (
              <button
                key={tab}
                type="button"
                className={passwordResetTab === tab ? 'active' : ''}
                onClick={() => setPasswordResetTab(tab)}
              >
                {tab}
                <span>{resetCounts[tab]}</span>
              </button>
            ))}
          </div>

          <div className="approval-toolbar">
            <div className="approval-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search institutional email or user..."
                value={passwordResetSearch}
                onChange={(e) => setPasswordResetSearch(e.target.value)}
              />
            </div>

            <span className="approval-security-note">
              <KeyRound size={15} />
              Verify user identity before approving password resets
            </span>
          </div>

          <div className="approval-table-wrapper">
            <table className="approval-table approval-reset-table">
              <thead>
                <tr>
                  <th>Institutional Email</th>
                  <th>Account Holder</th>
                  <th>Date Requested</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={5} className="approval-empty-state">
                      Loading password reset requests...
                    </td>
                  </tr>
                ) : filteredPasswordResets.length > 0 ? (
                  filteredPasswordResets.map((request) => (
                    <tr key={request.id}>
                      <td>
                        <span className="approval-document">
                          <Mail size={15} />
                          {request.email}
                        </span>
                      </td>

                      <td>
                        {request.fullName ? (
                          <>
                            <strong>{request.fullName}</strong>
                            <small>{request.username}</small>
                          </>
                        ) : (
                          <span className="approval-muted-text">
                            Unmatched account
                          </span>
                        )}
                      </td>

                      <td>{request.date}</td>

                      <td>
                        <span
                          className={`approval-status ${request.status.toLowerCase()}`}
                        >
                          {request.status}
                        </span>
                      </td>

                      <td>
                        {request.status === 'Pending' ? (
                          <div className="approval-inline-actions">
                            <button
                              type="button"
                              className="approval-inline-approve"
                              disabled={isProcessing}
                              onClick={() =>
                                handlePasswordResetDecision(
                                  request.id,
                                  'approve'
                                )
                              }
                            >
                              <CheckCircle size={14} />
                              Approve
                            </button>

                            <button
                              type="button"
                              className="approval-inline-reject"
                              disabled={isProcessing}
                              onClick={() =>
                                handlePasswordResetDecision(
                                  request.id,
                                  'reject'
                                )
                              }
                            >
                              <XCircle size={14} />
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="approval-processed-label">
                            {request.completedAt ? 'Completed' : 'Processed'}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="approval-empty-state">
                      No {passwordResetTab.toLowerCase()} password reset
                      requests found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {selectedRequest && (
        <div className="approval-modal-overlay">
          <div className="approval-modal">
            <div className="approval-modal-header">
              <div>
                <h3>Review Account Request</h3>
                <p>Verify the applicant&apos;s information.</p>
              </div>

              <button type="button" onClick={closeModal}>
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
                    {selectedRequest.documentUrl
                      ? 'Uploaded verification file available'
                      : 'No file uploaded (verify manually if approved)'}
                  </small>
                </div>
              </div>

              {selectedRequest.documentUrl ? (
                <button
                  type="button"
                  className="approval-view-document"
                  onClick={() =>
                    openDocumentPreview(selectedRequest.documentUrl)
                  }
                >
                  <Eye size={15} />
                  View uploaded document
                </button>
              ) : (
                <p className="approval-no-document">
                  No supporting document file was attached during registration.
                  Verify the applicant&apos;s institutional identity before
                  approving.
                </p>
              )}
            </div>

            {selectedRequest.status === 'Rejected' && (
              <div className="approval-rejection-reason">
                <strong>Rejection Reason</strong>
                <p>{selectedRequest.reason}</p>
              </div>
            )}

            {selectedRequest.status === 'Pending' &&
              (showRejectForm ? (
                <div className="approval-reject-form">
                  <label htmlFor="rejectionReason">Reason for rejection</label>

                  <textarea
                    id="rejectionReason"
                    rows={3}
                    placeholder="Explain why this request is being rejected..."
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                  />

                  <div className="approval-modal-actions">
                    <button
                      type="button"
                      className="approval-cancel-button"
                      onClick={() => {
                        setShowRejectForm(false)
                        setRejectionReason('')
                      }}
                    >
                      Cancel
                    </button>

                    <button
                      type="button"
                      className="approval-reject-button"
                      disabled={isProcessing}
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
                    disabled={isProcessing}
                    onClick={() => setShowRejectForm(true)}
                  >
                    <XCircle size={16} />
                    Reject
                  </button>

                  <button
                    type="button"
                    className="approval-approve-button"
                    disabled={isProcessing}
                    onClick={() => handleApprove(selectedRequest.id)}
                  >
                    <CheckCircle size={16} />
                    Approve
                  </button>
                </div>
              ))}
          </div>
        </div>
      )}
    </section>
  )
}
