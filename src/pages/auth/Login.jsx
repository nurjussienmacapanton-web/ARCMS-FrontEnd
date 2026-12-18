import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Eye,
  EyeOff,
  Lock,
  User,
  FileCheck,
  ClipboardList,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { authApi, getApiError, setAuthSession } from '../../services/api'
import '../../styles/auth/Login.css'

export default function Login() {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [resetEmail, setResetEmail] = useState('')
  const [lastResetEmail, setLastResetEmail] = useState('')
  const [lastResetToken, setLastResetToken] = useState('')
  const [isAccreditorLogin, setIsAccreditorLogin] = useState(false)
  const [showResetApproved, setShowResetApproved] = useState(false)
  const [showChangePassword, setShowChangePassword] = useState(false)

  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!username.trim() || !password.trim()) {
      toast.error('Please enter your username and password.')
      return
    }

    const mode = isAccreditorLogin ? 'accreditor' : 'faculty'
    setIsSubmitting(true)
    try {
      const { data } = await authApi.login({
        username: username.trim(),
        password,
        mode,
      })

      setAuthSession(data.token, data.user)
      toast.success(`Welcome back, ${data.user.fullName}!`)

      if (data.user.role === 'ACCREDITOR') {
        navigate('/accreditor/dashboard')
      } else {
        navigate('/faculty/dashboard')
      }
    } catch (err) {
      toast.error(getApiError(err, 'Invalid username or password.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleRegularMode = () => {
    setIsAccreditorLogin(false)
    setUsername('')
    setPassword('')
    setShowPassword(false)
  }

  const handleAccreditorMode = () => {
    setIsAccreditorLogin(true)
    setUsername('')
    setPassword('')
    setShowPassword(false)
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
    <div className="login-page">
      <header className="login-header">
        <div className="login-brand">
          <img
            src="/msu-logo.png"
            alt="MSU–Naawan logo"
            className="login-logo"
          />
          <span>ARCMS</span>
        </div>
      </header>

      <main className="login-main">
        <section className="login-introduction">
          <span className="login-badge">MSU-Naawan • OQAMS</span>

          <h1>
            ARCMS: An Accreditation Readiness Compliance Monitoring System
          </h1>

          <p className="login-description">
            One institutional workspace for AACCUP accreditation instruments,
            evidence, and readiness monitoring.
          </p>

          <div className="login-accent-line" />

          <div className="login-features">
            <div className="login-feature">
              <FileCheck size={30} />
              <p>Monitor evidence across accreditation areas</p>
            </div>

            <div className="login-feature">
              <ClipboardList size={30} />
              <p>Upload and link evidence to exact indicators</p>
            </div>

            <div className="login-feature">
              <ShieldCheck size={30} />
              <p>Review documents and monitor preparation</p>
            </div>
          </div>

          <div className="login-access-notice">
            <strong>INSTITUTIONAL ACCESS ONLY</strong>
            <p>
              Accounts are reviewed by an OQAMS administrator before access is
              granted.
            </p>
          </div>
        </section>

        <section className="login-card">
          <div className="login-card-heading">
            <span className="login-card-label">
              {isAccreditorLogin
                ? 'AUTHORIZED AACCUP ACCREDITOR ACCESS'
                : 'AUTHORIZED INSTITUTIONAL ACCESS'}
            </span>

            <h2>
              {isAccreditorLogin ? 'Accreditor Sign-in' : 'Sign in to ARCMS'}
            </h2>

            <p>
              {isAccreditorLogin
                ? 'Please use your approved accreditor account to continue.'
                : 'Please use your approved institutional account to continue.'}
            </p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="login-field">
              <label htmlFor="username">
                {isAccreditorLogin
                  ? 'Accreditor username or email'
                  : 'Username or institutional email'}
              </label>

              <div className="login-input-wrapper">
                <User size={17} />

                <input
                  id="username"
                  type="text"
                  placeholder={
                    isAccreditorLogin
                      ? 'Enter your accreditor username or email'
                      : 'Enter your username or email'
                  }
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div className="login-field">
              <label htmlFor="password">Password</label>

              <div className="login-input-wrapper">
                <Lock size={17} />

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <div className="login-forgot">
              <span>
                {isAccreditorLogin
                  ? 'Accreditor account'
                  : 'Institutional account'}
              </span>

              <button
                type="button"
                onClick={() => setShowForgotPassword(true)}
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="login-submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Signing in...'
                : isAccreditorLogin
                  ? 'Sign in as Accreditor'
                  : 'Sign in'}
              <ArrowRight size={15} />
            </button>
          </form>

          <div className="login-register">
            <button type="button" onClick={() => navigate('/register')}>
              New to ARCMS? Create an account
            </button>
          </div>

          <div className="login-account-notice">
            <strong>OQAMS-managed workspace</strong>
            <p>
              New accounts require administrator approval. An approval
              notification will confirm when you can sign in.
            </p>
          </div>

          {!isAccreditorLogin && (
            <button
              type="button"
              className="login-accreditor"
              onClick={handleAccreditorMode}
            >
              <ShieldCheck size={14} />
              Accreditor sign in
            </button>
          )}

          {isAccreditorLogin && (
            <button
              type="button"
              className="login-admin"
              onClick={handleRegularMode}
            >
              Back to Regular Sign-in
            </button>
          )}
        </section>

        {showForgotPassword && (
          <div className="forgot-password-overlay">
            <div className="forgot-password-modal">
              <button
                type="button"
                className="forgot-password-close"
                onClick={() => setShowForgotPassword(false)}
              >
                ×
              </button>

              <h2>Forgot Password?</h2>

              <p>
                Enter your institutional email address to request password reset
                assistance from OQAMS.
              </p>

              <form onSubmit={handleForgotPasswordSubmit}>
                <label htmlFor="resetEmail">Institutional Email</label>

                <input
                  id="resetEmail"
                  type="email"
                  placeholder="name@msunaawan.edu.ph"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  required
                />

                <button type="submit">Send Reset Request</button>
              </form>
            </div>
          </div>
        )}
      </main>

      {showResetApproved && (
        <div className="forgot-password-overlay">
          <div className="forgot-password-modal">
            <h2>Password Reset Approved!</h2>

            <p>
              Your password reset request has been approved. You may now create
              a new password.
            </p>

            <button
              type="button"
              className="login-submit"
              onClick={() => {
                setShowResetApproved(false)
                setShowChangePassword(true)
              }}
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {showChangePassword && (
        <div className="forgot-password-overlay">
          <div className="forgot-password-modal">
            <button
              type="button"
              className="forgot-password-close"
              onClick={() => setShowChangePassword(false)}
            >
              ×
            </button>

            <h2>Change Password</h2>

            <p>Enter your new password below.</p>

            <form onSubmit={handleChangePasswordSubmit}>
              <label htmlFor="newPassword">New Password</label>

              <div className="modal-password-wrapper">
                <input
                  id="newPassword"
                  type={showNewPassword ? 'text' : 'password'}
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  className="modal-password-toggle"
                  onClick={() => setShowNewPassword((v) => !v)}
                  aria-label={
                    showNewPassword ? 'Hide new password' : 'Show new password'
                  }
                >
                  {showNewPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              <label htmlFor="confirmPassword">Confirm Password</label>

              <div className="modal-password-wrapper">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  className="modal-password-toggle"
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

              <button type="submit">Update Password</button>
            </form>
          </div>
        </div>
      )}

      <footer className="login-footer">
        <div className="footer-left">
          <strong>Mindanao State University at Naawan</strong>
          <p>Office of the Quality Assurance and Management System</p>
        </div>

        <div className="footer-right">© 2026 MSU-Naawan</div>
      </footer>
    </div>
  )
}
