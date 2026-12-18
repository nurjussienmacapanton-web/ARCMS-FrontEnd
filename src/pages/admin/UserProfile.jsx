import { useState } from 'react'
import {
  UserRound,
  Mail,
  Building2,
  ShieldCheck,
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

export default function UserProfile() {
  const storedUser = getStoredUser()
  const [profile, setProfile] = useState({
    fullName: storedUser?.fullName || 'OQAMS Administrator',
    username: storedUser?.username || 'oqams_admin',
    email: storedUser?.email || 'oqams.admin@msunaawan.edu.ph',
    office:
      storedUser?.office ||
      'Office of the Quality Assurance and Management System',
    role: 'Administrator',
  })

  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState(profile)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false)

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleEdit = () => {
    setEditForm({ ...profile })
    setIsEditing(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      if (getAuthToken()) {
        const { data } = await authApi.updateProfile({
          fullName: editForm.fullName,
          username: editForm.username,
          email: editForm.email,
        })
        if (data?.user) setAuthSession(null, data.user)
      }
      setProfile({ ...editForm })
      setIsEditing(false)
      toast.success('Profile updated successfully.')
    } catch (err) {
      toast.error(getApiError(err, 'Failed to update profile.'))
    }
  }

  const handleCancel = () => {
    setEditForm({ ...profile })
    setIsEditing(false)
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
          <p>View and manage your administrator account information.</p>
        </div>
      </div>

      <section className="user-profile-card">
        <div className="user-profile-avatar">
          <UserRound size={52} />
        </div>

        <div className="user-profile-basic-info">
          <h3>{profile.fullName}</h3>
          <p>{profile.role}</p>
          <span className="user-profile-status">Active Account</span>
        </div>

        <button
          type="button"
          className="user-profile-edit-button"
          onClick={handleEdit}
        >
          <Pencil size={15} />
          Edit Profile
        </button>
      </section>

      <section className="user-profile-section">
        <div className="user-profile-section-heading">
          <div>
            <h3>Personal Information</h3>
            <p>Your registered administrator information.</p>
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
                  placeholder="Enter email address"
                />
              </div>

              <div className="user-profile-field">
                <label>Role</label>
                <input type="text" value={profile.role} disabled />
              </div>

              <div className="user-profile-field full-width">
                <label>Office / Department</label>
                <input type="text" value={profile.office} disabled />
              </div>
            </div>

            <div className="user-profile-form-actions">
              <button
                type="button"
                className="user-profile-cancel-button"
                onClick={handleCancel}
              >
                <X size={15} />
                Cancel
              </button>

              <button type="submit" className="user-profile-save-button">
                <Save size={15} />
                Save Changes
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
                <strong>{profile.email || 'Not provided'}</strong>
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
                <small>Office / Department</small>
                <strong>{profile.office}</strong>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="user-profile-section">
        <div className="user-profile-section-heading">
          <div>
            <h3>Account Security</h3>
            <p>Manage your account security settings.</p>
          </div>
        </div>

        <div className="user-profile-security">
          <div className="user-profile-security-icon">
            <LockKeyhole size={21} />
          </div>

          <div className="user-profile-security-info">
            <strong>Password</strong>
            <p>Keep your account secure by updating your password.</p>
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
                <p>Enter your password information below.</p>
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
