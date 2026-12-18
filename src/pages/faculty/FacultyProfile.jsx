import { useEffect, useMemo, useState } from 'react'
import {
  UserRound,
  Mail,
  Phone,
  Building2,
  ShieldCheck,
  GraduationCap,
  IdCard,
  Pencil,
  LockKeyhole,
  Save,
  X,
  Eye,
  EyeOff,
} from 'lucide-react'
import toast from 'react-hot-toast'
import {
  authApi,
  getApiError,
  getAuthToken,
  getStoredUser,
  setAuthSession,
} from '../../services/api'
import '../../styles/auth/UserProfile.css'

const defaultProfile = {
  fullName: 'Juan Dela Cruz',
  username: 'j.delacruz',
  email: 'juan.delacruz@msunaawan.edu.ph',
  phone: '+63 917 482 1903',
  employeeId: 'CBIT-2026-001',
  department: 'Information Technology',
  program: 'BSIT',
  institution: 'Mindanao State University at Naawan',
  role: 'CBIT Faculty',
}

export default function FacultyProfile({ onProfileUpdated }) {
  const stored = getStoredUser()
  const [profile, setProfile] = useState({
    fullName: stored?.fullName || defaultProfile.fullName,
    username: stored?.username || defaultProfile.username,
    email: stored?.email || defaultProfile.email,
    phone: stored?.phone || defaultProfile.phone,
    employeeId: stored?.employeeId || defaultProfile.employeeId,
    department: stored?.department || defaultProfile.department,
    program: stored?.program || defaultProfile.program,
    institution: stored?.institution || defaultProfile.institution,
    role: stored?.roleLabel || defaultProfile.role,
  })

  const [isEditing, setIsEditing] = useState(false)
  const [isSavingProfile, setIsSavingProfile] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false)
  const [editForm, setEditForm] = useState(profile)

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const initials = useMemo(() => {
    const parts = (profile.fullName || 'JD').trim().split(/\s+/)
    return parts
      .slice(0, 2)
      .map((p) => p.charAt(0).toUpperCase())
      .join('')
  }, [profile.fullName])

  useEffect(() => {
    if (!getAuthToken()) return
    let active = true
    authApi
      .me()
      .then(({ data }) => {
        if (!active || !data?.user) return
        setProfile({
          fullName: data.user.fullName || defaultProfile.fullName,
          username: data.user.username || defaultProfile.username,
          email: data.user.email || defaultProfile.email,
          phone: data.user.phone || defaultProfile.phone,
          employeeId: data.user.employeeId || defaultProfile.employeeId,
          department: data.user.department || defaultProfile.department,
          program: data.user.program || defaultProfile.program,
          institution: data.user.institution || defaultProfile.institution,
          role: data.user.roleLabel || defaultProfile.role,
        })
        setAuthSession(null, data.user)
        onProfileUpdated?.(data.user)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [onProfileUpdated])

  const handleEdit = () => {
    setEditForm({ ...profile })
    setIsEditing(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!editForm.fullName.trim() || !editForm.email.trim()) {
      toast.error('Full name and email address are required.')
      return
    }

    setIsSavingProfile(true)
    try {
      if (getAuthToken()) {
        const { data } = await authApi.updateProfile({
          fullName: editForm.fullName.trim(),
          username: editForm.username.trim(),
          email: editForm.email.trim(),
          phone: editForm.phone.trim(),
          department: editForm.department.trim(),
        })
        if (data?.user) {
          setAuthSession(null, data.user)
          onProfileUpdated?.(data.user)
        }
      }
      setProfile({ ...editForm })
      setIsEditing(false)
      toast.success('Profile updated successfully.')
    } catch (err) {
      toast.error(getApiError(err, 'Unable to update profile.'))
    } finally {
      setIsSavingProfile(false)
    }
  }

  const closePasswordModal = () => {
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    })
    setShowCurrentPassword(false)
    setShowNewPassword(false)
    setShowConfirmPassword(false)
    setShowPasswordModal(false)
  }

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    if (!passwordForm.currentPassword) {
      toast.error('Please enter your current password.')
      return
    }
    if (passwordForm.newPassword.length < 8) {
      toast.error('New password must be at least 8 characters.')
      return
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('New password and confirmation do not match.')
      return
    }

    setIsUpdatingPassword(true)
    try {
      await authApi.changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      })
      toast.success('Password updated successfully.')
      closePasswordModal()
    } catch (err) {
      toast.error(getApiError(err, 'Failed to update password.'))
    } finally {
      setIsUpdatingPassword(false)
    }
  }

  return (
    <div className="user-profile-page">
      <div className="user-profile-heading">
        <div>
          <h2>My Profile</h2>
          <p>
            View and manage your CBIT faculty account information and security.
          </p>
        </div>
      </div>

      <section className="user-profile-card">
        <div className="user-profile-avatar">
          <span>{initials}</span>
        </div>

        <div className="user-profile-basic-info">
          <h3>{profile.fullName}</h3>
          <p>
            {profile.role} • {profile.program}
          </p>
          <span className="user-profile-status">Active Account</span>
        </div>

        {!isEditing && (
          <button
            type="button"
            className="user-profile-edit-button"
            onClick={handleEdit}
          >
            <Pencil size={15} />
            Edit Profile
          </button>
        )}
      </section>

      <section className="user-profile-section">
        <div className="user-profile-section-heading">
          <div>
            <h3>Personal &amp; Academic Information</h3>
            <p>Your registered MSU–Naawan CBIT faculty details.</p>
          </div>
        </div>

        {isEditing ? (
          <form onSubmit={handleSave}>
            <div className="user-profile-form-grid">
              <div className="user-profile-field">
                <label>Full Name</label>
                <input
                  type="text"
                  value={editForm.fullName}
                  onChange={(e) =>
                    setEditForm({ ...editForm, fullName: e.target.value })
                  }
                  required
                />
              </div>

              <div className="user-profile-field">
                <label>Username</label>
                <input
                  type="text"
                  value={editForm.username}
                  onChange={(e) =>
                    setEditForm({ ...editForm, username: e.target.value })
                  }
                  required
                />
              </div>

              <div className="user-profile-field">
                <label>Email Address</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) =>
                    setEditForm({ ...editForm, email: e.target.value })
                  }
                  required
                />
              </div>

              <div className="user-profile-field">
                <label>Phone Number</label>
                <input
                  type="text"
                  value={editForm.phone}
                  onChange={(e) =>
                    setEditForm({ ...editForm, phone: e.target.value })
                  }
                  placeholder="e.g. +63 917 000 0000"
                />
              </div>

              <div className="user-profile-field">
                <label>Department</label>
                <input
                  type="text"
                  value={editForm.department}
                  onChange={(e) =>
                    setEditForm({ ...editForm, department: e.target.value })
                  }
                />
              </div>

              <div className="user-profile-field">
                <label>Employee ID</label>
                <input type="text" value={profile.employeeId} disabled />
              </div>

              <div className="user-profile-field">
                <label>Assigned Program</label>
                <input type="text" value={profile.program} disabled />
              </div>

              <div className="user-profile-field">
                <label>Account Role</label>
                <input type="text" value={profile.role} disabled />
              </div>

              <div className="user-profile-field full-width">
                <label>Institution</label>
                <input type="text" value={profile.institution} disabled />
              </div>
            </div>

            <div className="user-profile-form-actions">
              <button
                type="button"
                className="user-profile-cancel-button"
                onClick={() => {
                  setEditForm({ ...profile })
                  setIsEditing(false)
                }}
              >
                <X size={15} />
                Cancel
              </button>

              <button
                type="submit"
                className="user-profile-save-button"
                disabled={isSavingProfile}
              >
                <Save size={15} />
                {isSavingProfile ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        ) : (
          <div className="user-profile-details-grid">
            <div className="user-profile-detail">
              <UserRound size={18} />
              <div>
                <small>Full Name</small>
                <strong>{profile.fullName}</strong>
              </div>
            </div>

            <div className="user-profile-detail">
              <UserRound size={18} />
              <div>
                <small>Username</small>
                <strong>{profile.username}</strong>
              </div>
            </div>

            <div className="user-profile-detail">
              <Mail size={18} />
              <div>
                <small>Email Address</small>
                <strong>{profile.email}</strong>
              </div>
            </div>

            <div className="user-profile-detail">
              <Phone size={18} />
              <div>
                <small>Phone Number</small>
                <strong>{profile.phone || 'Not provided'}</strong>
              </div>
            </div>

            <div className="user-profile-detail">
              <IdCard size={18} />
              <div>
                <small>Employee ID</small>
                <strong>{profile.employeeId}</strong>
              </div>
            </div>

            <div className="user-profile-detail">
              <GraduationCap size={18} />
              <div>
                <small>Assigned Program</small>
                <strong>{profile.program}</strong>
              </div>
            </div>

            <div className="user-profile-detail">
              <Building2 size={18} />
              <div>
                <small>Department</small>
                <strong>{profile.department}</strong>
              </div>
            </div>

            <div className="user-profile-detail">
              <ShieldCheck size={18} />
              <div>
                <small>Account Role</small>
                <strong>{profile.role}</strong>
              </div>
            </div>

            <div className="user-profile-detail full-width">
              <Building2 size={18} />
              <div>
                <small>Institution</small>
                <strong>{profile.institution}</strong>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="user-profile-section">
        <div className="user-profile-section-heading">
          <div>
            <h3>Account Security</h3>
            <p>Manage your password and account protection settings.</p>
          </div>
        </div>

        <div className="user-profile-security">
          <div className="user-profile-security-icon">
            <LockKeyhole size={21} />
          </div>

          <div className="user-profile-security-info">
            <strong>Password</strong>
            <p>
              Keep your faculty account secure by updating your password
              regularly.
            </p>
          </div>

          <button
            type="button"
            className="user-profile-change-password"
            onClick={() => setShowPasswordModal(true)}
          >
            Change Password
          </button>
        </div>
      </section>

      {showPasswordModal && (
        <div className="password-modal-overlay">
          <div className="password-modal">
            <div className="password-modal-heading">
              <div>
                <h3>Change Password</h3>
                <p>Enter your current and new password below.</p>
              </div>

              <button
                type="button"
                className="password-modal-close"
                onClick={closePasswordModal}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handlePasswordChange}>
              <div className="user-profile-field">
                <label>Current Password</label>
                <div className="profile-password-wrapper">
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    value={passwordForm.currentPassword}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        currentPassword: e.target.value,
                      })
                    }
                    placeholder="Enter current password"
                    required
                  />
                  <button
                    type="button"
                    className="profile-password-toggle"
                    onClick={() => setShowCurrentPassword((v) => !v)}
                    aria-label={
                      showCurrentPassword
                        ? 'Hide current password'
                        : 'Show current password'
                    }
                  >
                    {showCurrentPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>
                </div>
              </div>

              <div className="user-profile-field">
                <label>New Password</label>
                <div className="profile-password-wrapper">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    value={passwordForm.newPassword}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        newPassword: e.target.value,
                      })
                    }
                    placeholder="Enter new password"
                    minLength={8}
                    required
                  />
                  <button
                    type="button"
                    className="profile-password-toggle"
                    onClick={() => setShowNewPassword((v) => !v)}
                    aria-label={
                      showNewPassword
                        ? 'Hide new password'
                        : 'Show new password'
                    }
                  >
                    {showNewPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                <small className="password-hint">Use at least 8 characters.</small>
              </div>

              <div className="user-profile-field">
                <label>Confirm New Password</label>
                <div className="profile-password-wrapper">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={passwordForm.confirmPassword}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        confirmPassword: e.target.value,
                      })
                    }
                    placeholder="Confirm new password"
                    required
                  />
                  <button
                    type="button"
                    className="profile-password-toggle"
                    onClick={() => setShowConfirmPassword((v) => !v)}
                    aria-label={
                      showConfirmPassword
                        ? 'Hide confirm password'
                        : 'Show confirm password'
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>
                </div>
              </div>

              <div className="password-modal-actions">
                <button
                  type="button"
                  className="user-profile-cancel-button"
                  onClick={closePasswordModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="user-profile-save-button"
                  disabled={isUpdatingPassword}
                >
                  <Save size={15} />
                  {isUpdatingPassword ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
