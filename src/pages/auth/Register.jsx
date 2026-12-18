import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'
import { authApi, getApiError } from '../../services/api'
import '../../styles/auth/Register.css'

export default function Register() {
  const navigate = useNavigate()

  const [accountType, setAccountType] = useState('')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [program, setProgram] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleAccountTypeChange = (e) => {
    setAccountType(e.target.value)
    setProgram('')
  }

  const handleRegister = async (e) => {
    e.preventDefault()

    if (!accountType) {
      toast.error('Please select an account type.')
      return
    }

    if (accountType === 'Faculty' && !program) {
      toast.error('Please select your college/program.')
      return
    }

    if (password.length < 8) {
      toast.error('Password must contain at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match.')
      return
    }

    setIsSubmitting(true)
    try {
      await authApi.register({
        fullName: fullName.trim(),
        email: email.trim(),
        accountType,
        program: accountType === 'Faculty' ? program : undefined,
        password,
      })

      toast.success('Registration request submitted for OQAMS approval.')
      navigate('/login')
    } catch (err) {
      toast.error(getApiError(err, 'Unable to submit registration request.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="register-page">
      <div className="register-card">
        <h1>Create an ARCMS Account</h1>

        <p>
          Submit your registration details for OQAMS administrator approval.
        </p>

        <form onSubmit={handleRegister}>
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name"
            required
          />

          <label htmlFor="email">Institutional Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
          />

          <label htmlFor="accountType">Account Type</label>
          <select
            id="accountType"
            value={accountType}
            onChange={handleAccountTypeChange}
            required
          >
            <option value="">Select account type</option>
            <option value="Faculty">Faculty</option>
            <option value="External Accreditor">External Accreditor</option>
          </select>

          {accountType === 'Faculty' && (
            <>
              <label htmlFor="program">College / Program</label>
              <select
                id="program"
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                required
              >
                <option value="">Select your program</option>
                <option value="BSIT">BSIT</option>
                <option value="BSHM">BSHM</option>
                <option value="BSHRM">BSHRM</option>
                <option value="BSMM">BSMM</option>
              </select>
            </>
          )}

          <label htmlFor="password">Password</label>
          <div className="register-password-wrapper">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              minLength={8}
              required
            />
            <button
              type="button"
              className="register-password-toggle"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          <label htmlFor="confirmPassword">Confirm Password</label>
          <div className="register-password-wrapper">
            <input
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              minLength={8}
              required
            />
            <button
              type="button"
              className="register-password-toggle"
              onClick={() => setShowConfirmPassword((v) => !v)}
              aria-label={
                showConfirmPassword
                  ? 'Hide confirm password'
                  : 'Show confirm password'
              }
            >
              {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Registration'}
          </button>
        </form>

        <button
          type="button"
          className="register-back"
          onClick={() => navigate('/login')}
        >
          Back to Login
        </button>
      </div>
    </div>
  )
}
