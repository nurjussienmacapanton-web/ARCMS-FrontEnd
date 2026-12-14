<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  Eye,
  EyeOff,
  Lock,
  User,
  ShieldAlert,
  ArrowRight,
  KeyRound,
} from 'lucide-vue-next'
import { toast } from 'vue-sonner'
import { authApi, getApiError, setAuthSession } from '../../services/api'
import '../../styles/auth/AdminLogin.css'

const router = useRouter()

const username = ref('')
const password = ref('')
const showPassword = ref(false)
const isSubmitting = ref(false)

const showForgotPassword = ref(false)
const showResetApproved = ref(false)
const showChangePassword = ref(false)
const resetEmail = ref('')
const lastResetEmail = ref('')
const lastResetToken = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const showNewPassword = ref(false)
const showConfirmPassword = ref(false)

const handleAdminLogin = async () => {
  if (!username.value.trim() || !password.value.trim()) {
    toast.error('Please enter your administrator username and password.')
    return
  }

  isSubmitting.value = true
  try {
    const { data } = await authApi.login({
      username: username.value.trim(),
      password: password.value,
      mode: 'admin',
    })

    setAuthSession(data.token, data.user)
    toast.success(`Signed in as ${data.user.fullName}`)
    router.push('/admin/dashboard')
  } catch (err) {
    toast.error(getApiError(err, 'Invalid administrator credentials.'))
  } finally {
    isSubmitting.value = false
  }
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
  <div class="admin-login-page">
    <header class="admin-login-header">
      <div class="admin-login-brand">
        <img
          src="/msu-logo.png"
          alt="MSU–Naawan logo"
          class="admin-login-logo"
        />
        <div class="admin-login-brand-text">
          <span>ARCMS</span>
          <small>OQAMS Administration Console</small>
        </div>
      </div>

      <span class="admin-portal-pill">
        <Lock :size="13" />
        Restricted Portal
      </span>
    </header>

    <main class="admin-login-main">
      <section class="admin-login-card">
        <div class="admin-card-emblem">
          <ShieldAlert :size="26" />
        </div>

        <span class="admin-card-eyebrow">AUTHORIZED OQAMS PERSONNEL ONLY</span>
        <h1>Administrator Sign-in</h1>
        <p class="admin-card-subtitle">
          Sign in with your verified OQAMS administrator credentials to manage
          accreditation programs, users, and compliance records.
        </p>

        <form class="admin-login-form" @submit.prevent="handleAdminLogin">
          <div class="admin-field">
            <label for="admin-username">Administrator Username or Email</label>
            <div class="admin-input-wrap">
              <User :size="17" />
              <input
                id="admin-username"
                v-model="username"
                type="text"
                placeholder="e.g. oqams_admin"
                autocomplete="username"
                required
              />
            </div>
          </div>

          <div class="admin-field">
            <label for="admin-password">Password</label>
            <div class="admin-input-wrap">
              <Lock :size="17" />
              <input
                id="admin-password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Enter your password"
                autocomplete="current-password"
                required
              />
              <button
                type="button"
                class="admin-password-toggle"
                @click="showPassword = !showPassword"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
              >
                <EyeOff v-if="showPassword" :size="17" />
                <Eye v-else :size="17" />
              </button>
            </div>
          </div>

          <div class="admin-form-meta">
            <span>Encrypted JWT Session</span>
            <button
              type="button"
              class="admin-forgot-btn"
              @click="showForgotPassword = true"
            >
              <KeyRound :size="13" />
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            class="admin-submit-btn"
            :disabled="isSubmitting"
          >
            <span>{{ isSubmitting ? 'Verifying...' : 'Sign in to Console' }}</span>
            <ArrowRight :size="16" />
          </button>
        </form>

        <div class="admin-security-note">
          <strong>Security Notice</strong>
          <p>
            This sign-in portal is separate from the public faculty and accreditor
            login. Unauthorized access attempts are prohibited.
          </p>
        </div>
      </section>
    </main>

    <div v-if="showForgotPassword" class="admin-modal-overlay">
      <div class="admin-modal">
        <button
          type="button"
          class="admin-modal-close"
          @click="showForgotPassword = false"
          aria-label="Close modal"
        >
          ×
        </button>

        <h2>Administrator Password Recovery</h2>
        <p>
          Submit your institutional email to log a password recovery request with
          OQAMS system administration.
        </p>

        <form @submit.prevent="handleForgotPasswordSubmit">
          <label for="admin-reset-email">Institutional Email</label>
          <input
            id="admin-reset-email"
            v-model="resetEmail"
            type="email"
            placeholder="oqams.admin@msunaawan.edu.ph"
            required
          />
          <button type="submit" class="admin-submit-btn">
            Submit Recovery Request
          </button>
        </form>
      </div>
    </div>

    <!-- Password Reset Approval Floater -->
    <div v-if="showResetApproved" class="admin-modal-overlay">
      <div class="admin-modal">
        <h2>Password Reset Approved!</h2>
        <p>
          Your password reset request has been approved.
          You may now create a new password.
        </p>

        <button
          type="button"
          class="admin-submit-btn"
          @click="showResetApproved = false; showChangePassword = true"
        >
          <span>Continue</span>
          <ArrowRight :size="16" />
        </button>
      </div>
    </div>

    <!-- Change Password Modal -->
    <div v-if="showChangePassword" class="admin-modal-overlay">
      <div class="admin-modal">
        <button
          type="button"
          class="admin-modal-close"
          @click="showChangePassword = false"
          aria-label="Close modal"
        >
          ×
        </button>

        <h2>Change Password</h2>
        <p>Enter your new administrator password below.</p>

        <form @submit.prevent="handleChangePasswordSubmit">
          <label for="admin-new-password">New Password</label>
          <div class="admin-input-wrap">
            <Lock :size="17" />
            <input
              id="admin-new-password"
              v-model="newPassword"
              :type="showNewPassword ? 'text' : 'password'"
              placeholder="Enter new password"
              minlength="8"
              required
            />
            <button
              type="button"
              class="admin-password-toggle"
              @click="showNewPassword = !showNewPassword"
              :aria-label="showNewPassword ? 'Hide new password' : 'Show new password'"
            >
              <EyeOff v-if="showNewPassword" :size="17" />
              <Eye v-else :size="17" />
            </button>
          </div>

          <label for="admin-confirm-password">Confirm Password</label>
          <div class="admin-input-wrap">
            <Lock :size="17" />
            <input
              id="admin-confirm-password"
              v-model="confirmPassword"
              :type="showConfirmPassword ? 'text' : 'password'"
              placeholder="Confirm new password"
              minlength="8"
              required
            />
            <button
              type="button"
              class="admin-password-toggle"
              @click="showConfirmPassword = !showConfirmPassword"
              :aria-label="showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'"
            >
              <EyeOff v-if="showConfirmPassword" :size="17" />
              <Eye v-else :size="17" />
            </button>
          </div>

          <button type="submit" class="admin-submit-btn">
            Update Password
          </button>
        </form>
      </div>
    </div>

    <footer class="admin-login-footer">
      <span>Mindanao State University at Naawan • OQAMS</span>
      <span>© 2026 ARCMS</span>
    </footer>
  </div>
</template>
