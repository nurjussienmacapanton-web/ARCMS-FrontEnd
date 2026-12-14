<script setup>
import { computed, onMounted, ref } from 'vue'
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
} from 'lucide-vue-next'
import { toast } from 'vue-sonner'
import {
  authApi,
  getApiError,
  getAuthToken,
  getStoredUser,
  setAuthSession,
} from '../../services/api'
import '../../styles/auth/UserProfile.css'

const emit = defineEmits(['profile-updated'])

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

const stored = getStoredUser()
const profile = ref({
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

const isEditing = ref(false)
const isSavingProfile = ref(false)
const showPasswordModal = ref(false)
const isUpdatingPassword = ref(false)

const editForm = ref({ ...profile.value })

const passwordForm = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
})

const showCurrentPassword = ref(false)
const showNewPassword = ref(false)
const showConfirmPassword = ref(false)

const initials = computed(() => {
  const parts = (profile.value.fullName || 'JD').trim().split(/\s+/)
  return parts
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join('')
})

onMounted(async () => {
  if (!getAuthToken()) return
  try {
    const { data } = await authApi.me()
    if (data?.user) {
      profile.value = {
        fullName: data.user.fullName || defaultProfile.fullName,
        username: data.user.username || defaultProfile.username,
        email: data.user.email || defaultProfile.email,
        phone: data.user.phone || defaultProfile.phone,
        employeeId: data.user.employeeId || defaultProfile.employeeId,
        department: data.user.department || defaultProfile.department,
        program: data.user.program || defaultProfile.program,
        institution: data.user.institution || defaultProfile.institution,
        role: data.user.roleLabel || defaultProfile.role,
      }
      setAuthSession(null, data.user)
      emit('profile-updated', data.user)
    }
  } catch {
    // Keep fallback/stored profile when offline
  }
})

const handleEdit = () => {
  editForm.value = { ...profile.value }
  isEditing.value = true
}

const handleSave = async () => {
  if (!editForm.value.fullName.trim() || !editForm.value.email.trim()) {
    toast.error('Full name and email address are required.')
    return
  }

  isSavingProfile.value = true
  try {
    if (getAuthToken()) {
      const { data } = await authApi.updateProfile({
        fullName: editForm.value.fullName.trim(),
        username: editForm.value.username.trim(),
        email: editForm.value.email.trim(),
        phone: editForm.value.phone.trim(),
        department: editForm.value.department.trim(),
      })
      if (data?.user) {
        setAuthSession(null, data.user)
        emit('profile-updated', data.user)
      }
    }
    profile.value = { ...editForm.value }
    isEditing.value = false
    toast.success('Profile updated successfully.')
  } catch (err) {
    toast.error(getApiError(err, 'Unable to update profile.'))
  } finally {
    isSavingProfile.value = false
  }
}

const handleCancel = () => {
  editForm.value = { ...profile.value }
  isEditing.value = false
}

const resetPasswordForm = () => {
  passwordForm.value = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  }
}

const closePasswordModal = () => {
  resetPasswordForm()
  showCurrentPassword.value = false
  showNewPassword.value = false
  showConfirmPassword.value = false
  showPasswordModal.value = false
}

const handlePasswordChange = async () => {
  if (!passwordForm.value.currentPassword) {
    toast.error('Please enter your current password.')
    return
  }

  if (passwordForm.value.newPassword.length < 8) {
    toast.error('New password must be at least 8 characters.')
    return
  }

  if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
    toast.error('New password and confirmation do not match.')
    return
  }

  isUpdatingPassword.value = true
  try {
    await authApi.changePassword({
      currentPassword: passwordForm.value.currentPassword,
      newPassword: passwordForm.value.newPassword,
    })
    toast.success('Password updated successfully.')
    closePasswordModal()
  } catch (err) {
    toast.error(getApiError(err, 'Failed to update password.'))
  } finally {
    isUpdatingPassword.value = false
  }
}
</script>

<template>
  <div class="user-profile-page">
    <div class="user-profile-heading">
      <div>
        <h2>My Profile</h2>
        <p>View and manage your CBIT faculty account information and security.</p>
      </div>
    </div>

    <!-- PROFILE OVERVIEW -->
    <section class="user-profile-card">
      <div class="user-profile-avatar">
        <span>{{ initials }}</span>
      </div>

      <div class="user-profile-basic-info">
        <h3>{{ profile.fullName }}</h3>
        <p>{{ profile.role }} • {{ profile.program }}</p>
        <span class="user-profile-status">Active Account</span>
      </div>

      <button
        v-if="!isEditing"
        type="button"
        class="user-profile-edit-button"
        @click="handleEdit"
      >
        <Pencil :size="15" />
        Edit Profile
      </button>
    </section>

    <!-- PERSONAL INFORMATION -->
    <section class="user-profile-section">
      <div class="user-profile-section-heading">
        <div>
          <h3>Personal & Academic Information</h3>
          <p>Your registered MSU–Naawan CBIT faculty details.</p>
        </div>
      </div>

      <form v-if="isEditing" @submit.prevent="handleSave">
        <div class="user-profile-form-grid">
          <div class="user-profile-field">
            <label>Full Name</label>
            <input type="text" v-model="editForm.fullName" required />
          </div>

          <div class="user-profile-field">
            <label>Username</label>
            <input type="text" v-model="editForm.username" required />
          </div>

          <div class="user-profile-field">
            <label>Email Address</label>
            <input type="email" v-model="editForm.email" required />
          </div>

          <div class="user-profile-field">
            <label>Phone Number</label>
            <input
              type="text"
              v-model="editForm.phone"
              placeholder="e.g. +63 917 000 0000"
            />
          </div>

          <div class="user-profile-field">
            <label>Department</label>
            <input type="text" v-model="editForm.department" />
          </div>

          <div class="user-profile-field">
            <label>Employee ID</label>
            <input type="text" :value="profile.employeeId" disabled />
          </div>

          <div class="user-profile-field">
            <label>Assigned Program</label>
            <input type="text" :value="profile.program" disabled />
          </div>

          <div class="user-profile-field">
            <label>Account Role</label>
            <input type="text" :value="profile.role" disabled />
          </div>

          <div class="user-profile-field full-width">
            <label>Institution</label>
            <input type="text" :value="profile.institution" disabled />
          </div>
        </div>

        <div class="user-profile-form-actions">
          <button
            type="button"
            class="user-profile-cancel-button"
            @click="handleCancel"
          >
            <X :size="15" />
            Cancel
          </button>

          <button
            type="submit"
            class="user-profile-save-button"
            :disabled="isSavingProfile"
          >
            <Save :size="15" />
            {{ isSavingProfile ? 'Saving...' : 'Save Changes' }}
          </button>
        </div>
      </form>

      <div v-else class="user-profile-details-grid">
        <div class="user-profile-detail">
          <UserRound :size="18" />
          <div>
            <small>Full Name</small>
            <strong>{{ profile.fullName }}</strong>
          </div>
        </div>

        <div class="user-profile-detail">
          <UserRound :size="18" />
          <div>
            <small>Username</small>
            <strong>{{ profile.username }}</strong>
          </div>
        </div>

        <div class="user-profile-detail">
          <Mail :size="18" />
          <div>
            <small>Email Address</small>
            <strong>{{ profile.email }}</strong>
          </div>
        </div>

        <div class="user-profile-detail">
          <Phone :size="18" />
          <div>
            <small>Phone Number</small>
            <strong>{{ profile.phone || 'Not provided' }}</strong>
          </div>
        </div>

        <div class="user-profile-detail">
          <IdCard :size="18" />
          <div>
            <small>Employee ID</small>
            <strong>{{ profile.employeeId }}</strong>
          </div>
        </div>

        <div class="user-profile-detail">
          <GraduationCap :size="18" />
          <div>
            <small>Assigned Program</small>
            <strong>{{ profile.program }}</strong>
          </div>
        </div>

        <div class="user-profile-detail">
          <Building2 :size="18" />
          <div>
            <small>Department</small>
            <strong>{{ profile.department }}</strong>
          </div>
        </div>

        <div class="user-profile-detail">
          <ShieldCheck :size="18" />
          <div>
            <small>Account Role</small>
            <strong>{{ profile.role }}</strong>
          </div>
        </div>

        <div class="user-profile-detail full-width">
          <Building2 :size="18" />
          <div>
            <small>Institution</small>
            <strong>{{ profile.institution }}</strong>
          </div>
        </div>
      </div>
    </section>

    <!-- ACCOUNT SECURITY -->
    <section class="user-profile-section">
      <div class="user-profile-section-heading">
        <div>
          <h3>Account Security</h3>
          <p>Manage your password and account protection settings.</p>
        </div>
      </div>

      <div class="user-profile-security">
        <div class="user-profile-security-icon">
          <LockKeyhole :size="21" />
        </div>

        <div class="user-profile-security-info">
          <strong>Password</strong>
          <p>Keep your faculty account secure by updating your password regularly.</p>
        </div>

        <button
          type="button"
          class="user-profile-change-password"
          @click="showPasswordModal = true"
        >
          Change Password
        </button>
      </div>
    </section>

    <!-- CHANGE PASSWORD MODAL -->
    <div v-if="showPasswordModal" class="password-modal-overlay">
      <div class="password-modal">
        <div class="password-modal-heading">
          <div>
            <h3>Change Password</h3>
            <p>Enter your current and new password below.</p>
          </div>

          <button
            type="button"
            class="password-modal-close"
            @click="closePasswordModal"
          >
            <X :size="20" />
          </button>
        </div>

        <form @submit.prevent="handlePasswordChange">
          <div class="user-profile-field">
            <label>Current Password</label>
            <div class="profile-password-wrapper">
              <input
                :type="showCurrentPassword ? 'text' : 'password'"
                v-model="passwordForm.currentPassword"
                placeholder="Enter current password"
                required
              />
              <button
                type="button"
                class="profile-password-toggle"
                @click="showCurrentPassword = !showCurrentPassword"
                :aria-label="showCurrentPassword ? 'Hide current password' : 'Show current password'"
              >
                <EyeOff v-if="showCurrentPassword" :size="17" />
                <Eye v-else :size="17" />
              </button>
            </div>
          </div>

          <div class="user-profile-field">
            <label>New Password</label>
            <div class="profile-password-wrapper">
              <input
                :type="showNewPassword ? 'text' : 'password'"
                v-model="passwordForm.newPassword"
                placeholder="Enter new password"
                minlength="8"
                required
              />
              <button
                type="button"
                class="profile-password-toggle"
                @click="showNewPassword = !showNewPassword"
                :aria-label="showNewPassword ? 'Hide new password' : 'Show new password'"
              >
                <EyeOff v-if="showNewPassword" :size="17" />
                <Eye v-else :size="17" />
              </button>
            </div>
            <small class="password-hint">Use at least 8 characters.</small>
          </div>

          <div class="user-profile-field">
            <label>Confirm New Password</label>
            <div class="profile-password-wrapper">
              <input
                :type="showConfirmPassword ? 'text' : 'password'"
                v-model="passwordForm.confirmPassword"
                placeholder="Confirm new password"
                required
              />
              <button
                type="button"
                class="profile-password-toggle"
                @click="showConfirmPassword = !showConfirmPassword"
                :aria-label="showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'"
              >
                <EyeOff v-if="showConfirmPassword" :size="17" />
                <Eye v-else :size="17" />
              </button>
            </div>
          </div>

          <div class="password-modal-actions">
            <button
              type="button"
              class="user-profile-cancel-button"
              @click="closePasswordModal"
            >
              Cancel
            </button>

            <button
              type="submit"
              class="user-profile-save-button"
              :disabled="isUpdatingPassword"
            >
              <Save :size="15" />
              {{ isUpdatingPassword ? 'Updating...' : 'Update Password' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
