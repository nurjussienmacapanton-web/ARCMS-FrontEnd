import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Eye,
  EyeOff,
  Lock,
  User,
  ShieldAlert,
  ArrowRight,
  KeyRound,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { authApi, getApiError, setAuthSession } from '../../services/api'
import '../../styles/auth/AdminLogin.css'

export default function AdminLogin() {
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [showResetApproved, setShowResetApproved] = useState(false)
  const [showChangePassword, setShowChangePassword] = useState(false)
  const [resetEmail, setResetEmail] = useState('')
  const [lastResetEmail, setLastResetEmail] = useState('')
  const [lastResetToken, setLastResetToken] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleAdminLogin = async (e) => {
    e.preventDefault()
    if (!username.trim() || !password.trim()) {
      toast.error('Please enter your administrator username and password.')
      return
    }

    setIsSubmitting(true)
    try {
      const { data } = await authApi.login({
        username: username.trim(),
        password,
        mode: 'admin',
      })

      setAuthSession(data.token, data.user)
      toast.success(`Signed in as ${data.user.fullName}`)
      navigate('/admin/dashboard')
    } catch (err) {
      toast.error(getApiError(err, 'Invalid administrator credentials.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleForgotPasswordSubmit = async (e) => {
    e.preventDefault()
    const email = resetEmail.trim()
    if (!email) {
      toast.error('Please enter your institutional email.')
      return
    }

    try {
      const { data } = await authApi.forgotPassword(email)
      setLastResetEmail(email)
      setLastResetToken(data?.request?.resetToken || '')
      setResetEmail('')
      setShowForgotPassword(false)
      setShowResetApproved(true)
    } catch (err) {
      toast.error(getApiError(err, 'Unable to submit password reset request.'))
    }
  }

  const handleChangePasswordSubmit = async (e) => {
    e.preventDefault()
    if (newPassword.length < 8) {
      toast.error('Password must contain at least 8 characters.')
      return
    }

    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match.')
      return
    }

    try {
      await authApi.resetPassword({
        email: lastResetEmail,
        resetToken: lastResetToken || undefined,
        newPassword,
      })
      setShowChangePassword(false)
      setNewPassword('')
      setConfirmPassword('')
      setShowNewPassword(false)
      setShowConfirmPassword(false)
      toast.success('Password changed successfully! You may now sign in.')
    } catch (err) {
      toast.error(getApiError(err, 'Unable to update password.'))
    }
  }

  return (
    <div className="admin-login-page">
      <header className="admin-login-header">
        <div className="admin-login-brand">
          <img
            src="/msu-logo.png"
            alt="MSU–Naawan logo"
            className="admin-login-logo"
          />
          <div className="admin-login-brand-text">
            <span>ARCMS</span>
            <small>OQAMS Administration Console</small>
          </div>
        </div>

        <span className="admin-portal-pill">
          <Lock size={13} />
          Restricted Portal
        </span>
      </header>

      <main className="admin-login-main">
        <section className="admin-login-card">
          <div className="admin-card-emblem">
            <ShieldAlert size={26} />
          </div>

          <span className="admin-card-eyebrow">
            AUTHORIZED OQAMS PERSONNEL ONLY
          </span>
          <h1>Administrator Sign-in</h1>
          <p className="admin-card-subtitle">
            Sign in with your verified OQAMS administrator credentials to manage
            accreditation programs, users, and compliance records.
          </p>

          <form className="admin-login-form" onSubmit={handleAdminLogin}>
            <div className="admin-field">
              <label htmlFor="admin-username">
                Administrator Username or Email
              </label>
              <div className="admin-input-wrap">
                <User size={17} />
                <input
                  id="admin-username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  type="text"
                  placeholder="e.g. oqams_admin"
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div className="admin-field">
              <label htmlFor="admin-password">Password</label>
              <div className="admin-input-wrap">
                <Lock size={17} />
                <input
                  id="admin-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="admin-password-toggle"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <div className="admin-form-meta">
              <span>Encrypted JWT Session</span>
              <button
                type="button"
                className="admin-forgot-btn"
                onClick={() => setShowForgotPassword(true)}
              >
                <KeyRound size={13} />
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="admin-submit-btn"
              disabled={isSubmitting}
            >
              <span>
                {isSubmitting ? 'Verifying...' : 'Sign in to Console'}
              </span>
              <ArrowRight size={16} />
            </button>
          </form>

          <div className="admin-security-note">
            <strong>Security Notice</strong>
            <p>
              This sign-in portal is separate from the public faculty and
              accreditor login. Unauthorized access attempts are prohibited.
            </p>
          </div>
        </section>
      </main>

      {showForgotPassword && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <button
              type="button"
              className="admin-modal-close"
              onClick={() => setShowForgotPassword(false)}
              aria-label="Close modal"
            >
              ×
            </button>

            <h2>Administrator Password Recovery</h2>
            <p>
              Submit your institutional email to log a password recovery request
              with OQAMS system administration.
            </p>

            <form onSubmit={handleForgotPasswordSubmit}>
              <label htmlFor="admin-reset-email">Institutional Email</label>
              <input
                id="admin-reset-email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                type="email"
                placeholder="oqams.admin@msunaawan.edu.ph"
                required
              />
              <button type="submit" className="admin-submit-btn">
                Submit Recovery Request
              </button>
            </form>
          </div>
        </div>
      )}

      {showResetApproved && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <h2>Password Reset Approved!</h2>
            <p>
              Your password reset request has been approved. You may now create
              a new password.
            </p>

            <button
              type="button"
              className="admin-submit-btn"
              onClick={() => {
                setShowResetApproved(false)
                setShowChangePassword(true)
              }}
            >
              <span>Continue</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {showChangePassword && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <button
              type="button"
              className="admin-modal-close"
              onClick={() => setShowChangePassword(false)}
              aria-label="Close modal"
            >
              ×
            </button>

            <h2>Change Password</h2>
            <p>Enter your new administrator password below.</p>

            <form onSubmit={handleChangePasswordSubmit}>
              <label htmlFor="admin-new-password">New Password</label>
              <div className="admin-input-wrap">
                <Lock size={17} />
                <input
                  id="admin-new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  type={showNewPassword ? 'text' : 'password'}
                  placeholder="Enter new password"
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  className="admin-password-toggle"
                  onClick={() => setShowNewPassword((v) => !v)}
                  aria-label={
                    showNewPassword ? 'Hide new password' : 'Show new password'
                  }
                >
                  {showNewPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              <label htmlFor="admin-confirm-password">Confirm Password</label>
              <div className="admin-input-wrap">
                <Lock size={17} />
                <input
                  id="admin-confirm-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm new password"
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  className="admin-password-toggle"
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

              <button type="submit" className="admin-submit-btn">
                Update Password
              </button>
            </form>
          </div>
        </div>
      )}

      <footer className="admin-login-footer">
        <span>Mindanao State University at Naawan • OQAMS</span>
        <span>© 2026 ARCMS</span>
      </footer>
    </div>
  )
}
