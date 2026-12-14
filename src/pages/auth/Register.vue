<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Eye, EyeOff } from 'lucide-vue-next'
import { toast } from 'vue-sonner'
import { authApi, getApiError } from '../../services/api'
import '../../styles/auth/Register.css'

const router = useRouter()

const accountType = ref('')
const fullName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const program = ref('')
const isSubmitting = ref(false)

const handleAccountTypeChange = () => {
  program.value = ''
}

const handleRegister = async () => {
  if (!accountType.value) {
    toast.error('Please select an account type.')
    return
  }

  if (accountType.value === 'Faculty' && !program.value) {
    toast.error('Please select your college/program.')
    return
  }

  if (password.value.length < 8) {
    toast.error('Password must contain at least 8 characters.')
    return
  }

  if (password.value !== confirmPassword.value) {
    toast.error('Passwords do not match.')
    return
  }

  isSubmitting.value = true
  try {
    await authApi.register({
      fullName: fullName.value.trim(),
      email: email.value.trim(),
      accountType: accountType.value,
      program: accountType.value === 'Faculty' ? program.value : undefined,
      password: password.value,
    })

    toast.success('Registration request submitted for OQAMS approval.')
    router.push('/login')
  } catch (err) {
    toast.error(getApiError(err, 'Unable to submit registration request.'))
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="register-page">
    <div class="register-card">
      <h1>Create an ARCMS Account</h1>

      <p>
        Submit your registration details for OQAMS administrator approval.
      </p>

      <form @submit.prevent="handleRegister">
        <label for="fullName">Full Name</label>
        <input
          id="fullName"
          type="text"
          v-model="fullName"
          placeholder="Enter your full name"
          required
        />

        <label for="email">Institutional Email</label>
        <input
          id="email"
          type="email"
          v-model="email"
          placeholder="Enter your email address"
          required
        />

        <label for="accountType">Account Type</label>
        <select
          id="accountType"
          v-model="accountType"
          @change="handleAccountTypeChange"
          required
        >
          <option value="">Select account type</option>
          <option value="Faculty">Faculty</option>
          <option value="External Accreditor">External Accreditor</option>
        </select>

        <template v-if="accountType === 'Faculty'">
          <label for="program">College / Program</label>
          <select
            id="program"
            v-model="program"
            required
          >
            <option value="">Select your program</option>
            <option value="BSIT">BSIT</option>
            <option value="BSHM">BSHM</option>
            <option value="BSHRM">BSHRM</option>
            <option value="BSMM">BSMM</option>
          </select>
        </template>

        <label for="password">Password</label>
        <div class="register-password-wrapper">
          <input
            id="password"
            :type="showPassword ? 'text' : 'password'"
            v-model="password"
            placeholder="Create a password"
            minlength="8"
            required
          />
          <button
            type="button"
            class="register-password-toggle"
            @click="showPassword = !showPassword"
            :aria-label="showPassword ? 'Hide password' : 'Show password'"
          >
            <EyeOff v-if="showPassword" :size="17" />
            <Eye v-else :size="17" />
          </button>
        </div>

        <label for="confirmPassword">Confirm Password</label>
        <div class="register-password-wrapper">
          <input
            id="confirmPassword"
            :type="showConfirmPassword ? 'text' : 'password'"
            v-model="confirmPassword"
            placeholder="Confirm your password"
            minlength="8"
            required
          />
          <button
            type="button"
            class="register-password-toggle"
            @click="showConfirmPassword = !showConfirmPassword"
            :aria-label="showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'"
          >
            <EyeOff v-if="showConfirmPassword" :size="17" />
            <Eye v-else :size="17" />
          </button>
        </div>

        <button type="submit">Submit Registration</button>
      </form>

      <button
        type="button"
        class="register-back"
        @click="router.push('/login')"
      >
        Back to Login
      </button>
    </div>
  </div>
</template>
