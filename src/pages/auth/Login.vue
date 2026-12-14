<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  Eye,
  EyeOff,
  Lock,
  User,
  FileCheck,
  ClipboardList,
  ShieldCheck,
  ArrowRight,
} from 'lucide-vue-next'
import { toast } from 'vue-sonner'
import { authApi, getApiError, setAuthSession } from '../../services/api'
import '../../styles/auth/Login.css'

const router = useRouter()

const showPassword = ref(false)
const username = ref('')
const password = ref('')
const isSubmitting = ref(false)
const showForgotPassword = ref(false)
const resetEmail = ref('')
const lastResetEmail = ref('')
const lastResetToken = ref('')
const isAccreditorLogin = ref(false)
const showResetApproved = ref(false)
const showChangePassword = ref(false)

const newPassword = ref('')
const confirmPassword = ref('')
const showNewPassword = ref(false)
const showConfirmPassword = ref(false)

const handleLogin = async () => {
  if (!username.value.trim() || !password.value.trim()) {
    toast.error('Please enter your username and password.')
    return
  }

  const mode = isAccreditorLogin.value ? 'accreditor' : 'faculty'

  isSubmitting.value = true
  try {
    const { data } = await authApi.login({
      username: username.value.trim(),
      password: password.value,
      mode,
    })

    setAuthSession(data.token, data.user)
    toast.success(`Welcome back, ${data.user.fullName}!`)

    if (data.user.role === 'ACCREDITOR') {
      router.push('/accreditor/dashboard')
    } else {
      router.push('/faculty/dashboard')
    }
  } catch (err) {
    toast.error(getApiError(err, 'Invalid username or password.'))
  } finally {
    isSubmitting.value = false
  }
}

const handleRegularMode = () => {
  isAccreditorLogin.value = false
  username.value = ''
  password.value = ''
  showPassword.value = false
}

const handleAccreditorMode = () => {
  isAccreditorLogin.value = true
  username.value = ''
  password.value = ''
  showPassword.value = false
}

const handleForgotPasswordSubmit = async () => {
  const email = resetEmail.value.trim()
  if (!email) {
    toast.error('Please enter your institutional email.')
    return
  }

  try {
    const { data } = await authApi.forgotPassword(email)
    lastResetEmail.value = email
    lastResetToken.value = data?.request?.resetToken || ''
    resetEmail.value = ''
    showForgotPassword.value = false
    showResetApproved.value = true
  } catch (err) {
    toast.error(getApiError(err, 'Unable to submit password reset request.'))
  }
}

const handleChangePasswordSubmit = async () => {
  if (newPassword.value.length < 8) {
    toast.error('Password must contain at least 8 characters.')
    return
  }

  if (newPassword.value !== confirmPassword.value) {
    toast.error('Passwords do not match.')
    return
  }

  try {
    await authApi.resetPassword({
      email: lastResetEmail.value,
      resetToken: lastResetToken.value || undefined,
      newPassword: newPassword.value,
    })
    showChangePassword.value = false
    newPassword.value = ''
    confirmPassword.value = ''
    showNewPassword.value = false
    showConfirmPassword.value = false
    toast.success('Password changed successfully! You may now sign in.')
  } catch (err) {
    toast.error(getApiError(err, 'Unable to update password.'))
  }
}
</script>

<template>
  <div class="login-page">
    <header class="login-header">
      <div class="login-brand">
        <img
          src="/msu-logo.png"
          alt="MSU–Naawan logo"
          class="login-logo"
        />
        <span>ARCMS</span>
      </div>
    </header>

    <main class="login-main">
      <section class="login-introduction">
        <span class="login-badge">
          MSU-Naawan • OQAMS
        </span>

        <h1>
          ARCMS: An Accreditation Readiness and Compliance
          Monitoring System
        </h1>

        <p class="login-description">
          One institutional workspace for AACCUP accreditation
          instruments, evidence, and readiness monitoring.
        </p>

        <div class="login-accent-line"></div>

        <div class="login-features">
          <div class="login-feature">
            <FileCheck :size="30" />
            <p>Monitor evidence across accreditation areas</p>
          </div>

          <div class="login-feature">
            <ClipboardList :size="30" />
            <p>Upload and link evidence to exact indicators</p>
          </div>

          <div class="login-feature">
            <ShieldCheck :size="30" />
            <p>Review documents and monitor preparation</p>
          </div>
        </div>

        <div class="login-access-notice">
          <strong>INSTITUTIONAL ACCESS ONLY</strong>
          <p>
            Accounts are reviewed by an OQAMS administrator
            before access is granted.
          </p>
        </div>
      </section>

      <section class="login-card">
        <div class="login-card-heading">
          <span class="login-card-label">
            {{
              isAccreditorLogin
                ? 'AUTHORIZED AACCUP ACCREDITOR ACCESS'
                : 'AUTHORIZED INSTITUTIONAL ACCESS'
            }}
          </span>

          <h2>
            {{
              isAccreditorLogin
                ? 'Accreditor Sign-in'
                : 'Sign in to ARCMS'
            }}
          </h2>

          <p>
            {{
              isAccreditorLogin
                ? 'Please use your approved accreditor account to continue.'
                : 'Please use your approved institutional account to continue.'
            }}
          </p>
        </div>

        <form @submit.prevent="handleLogin">
          <div class="login-field">
            <label for="username">
              {{
                isAccreditorLogin
                  ? 'Accreditor username or email'
                  : 'Username or institutional email'
              }}
            </label>

            <div class="login-input-wrapper">
              <User :size="17" />

              <input
                id="username"
                type="text"
                :placeholder="
                  isAccreditorLogin
                    ? 'Enter your accreditor username or email'
                    : 'Enter your username or email'
                "
                v-model="username"
                autocomplete="username"
                required
              />
            </div>
          </div>

          <div class="login-field">
            <label for="password">Password</label>

            <div class="login-input-wrapper">
              <Lock :size="17" />

              <input
                id="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Enter your password"
                v-model="password"
                autocomplete="current-password"
                required
              />

              <button
                type="button"
                class="password-toggle"
                @click="showPassword = !showPassword"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
              >
                <EyeOff v-if="showPassword" :size="17" />
                <Eye v-else :size="17" />
              </button>
            </div>
          </div>

          <div class="login-forgot">
            <span>
              {{
                isAccreditorLogin
                  ? 'Accreditor account'
                  : 'Institutional account'
              }}
            </span>

            <button
              type="button"
              @click="showForgotPassword = true"
            >
              Forgot password?
            </button>
          </div>

          <button type="submit" class="login-submit" :disabled="isSubmitting">
            {{
              isSubmitting
                ? 'Signing in...'
                : isAccreditorLogin
                  ? 'Sign in as Accreditor'
                  : 'Sign in'
            }}
            <ArrowRight :size="15" />
          </button>
        </form>

        <div class="login-register">
          <button
            type="button"
            @click="router.push('/register')"
          >
            New to ARCMS? Create an account
          </button>
        </div>

        <div class="login-account-notice">
          <strong>OQAMS-managed workspace</strong>
          <p>
            New accounts require administrator approval.
            An approval notification will confirm when you can sign in.
          </p>
        </div>

        <button
          v-if="!isAccreditorLogin"
          type="button"
          class="login-accreditor"
          @click="handleAccreditorMode"
        >
          <ShieldCheck :size="14" />
          Accreditor sign in
        </button>

        <button
          v-if="isAccreditorLogin"
          type="button"
          class="login-admin"
          @click="handleRegularMode"
        >
          Back to Regular Sign-in
        </button>
      </section>

      <div v-if="showForgotPassword" class="forgot-password-overlay">
        <div class="forgot-password-modal">
          <button
            type="button"
            class="forgot-password-close"
            @click="showForgotPassword = false"
          >
            ×
          </button>

          <h2>Forgot Password?</h2>

          <p>
            Enter your institutional email address to request
            password reset assistance from OQAMS.
          </p>

          <form @submit.prevent="handleForgotPasswordSubmit">
            <label for="resetEmail">Institutional Email</label>

            <input
              id="resetEmail"
              type="email"
              placeholder="name@msunaawan.edu.ph"
              v-model="resetEmail"
              required
            />

            <button type="submit">
              Send Reset Request
            </button>
          </form>
        </div>
      </div>
    </main>

    <!-- Password Reset Approval Popup -->
    <div v-if="showResetApproved" class="forgot-password-overlay">
      <div class="forgot-password-modal">
        <h2>Password Reset Approved!</h2>

        <p>
          Your password reset request has been approved.
          You may now create a new password.
        </p>

        <button
          type="button"
          class="login-submit"
          @click="showResetApproved = false; showChangePassword = true"
        >
          Continue
        </button>
      </div>
    </div>

    <!-- Change Password Screen -->
    <div v-if="showChangePassword" class="forgot-password-overlay">
      <div class="forgot-password-modal">
        <button
          type="button"
          class="forgot-password-close"
          @click="showChangePassword = false"
        >
          ×
        </button>

        <h2>Change Password</h2>

        <p>Enter your new password below.</p>

        <form @submit.prevent="handleChangePasswordSubmit">
          <label for="newPassword">New Password</label>

          <div class="modal-password-wrapper">
            <input
              id="newPassword"
              :type="showNewPassword ? 'text' : 'password'"
              placeholder="Enter new password"
              v-model="newPassword"
              required
              minlength="8"
            />
            <button
              type="button"
              class="modal-password-toggle"
              @click="showNewPassword = !showNewPassword"
              :aria-label="showNewPassword ? 'Hide new password' : 'Show new password'"
            >
              <EyeOff v-if="showNewPassword" :size="17" />
              <Eye v-else :size="17" />
            </button>
          </div>

          <label for="confirmPassword">Confirm Password</label>

          <div class="modal-password-wrapper">
            <input
              id="confirmPassword"
              :type="showConfirmPassword ? 'text' : 'password'"
              placeholder="Confirm new password"
              v-model="confirmPassword"
              required
              minlength="8"
            />
            <button
              type="button"
              class="modal-password-toggle"
              @click="showConfirmPassword = !showConfirmPassword"
              :aria-label="showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'"
            >
              <EyeOff v-if="showConfirmPassword" :size="17" />
              <Eye v-else :size="17" />
            </button>
          </div>

          <button type="submit">
            Update Password
          </button>
        </form>
      </div>
    </div>

    <footer class="login-footer">
      <div class="footer-left">
        <strong>Mindanao State University at Naawan</strong>
        <p>
          Office of the Quality Assurance and Management System
        </p>
      </div>

      <div class="footer-right">
        © 2026 MSU-Naawan
      </div>
    </footer>
  </div>
</template>
