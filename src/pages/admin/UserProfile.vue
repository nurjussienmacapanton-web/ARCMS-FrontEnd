<script setup>
import { ref } from 'vue'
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

const isEditing = ref(false)
const showPasswordModal = ref(false)
const isUpdatingPassword = ref(false)

const storedUser = getStoredUser()
const profile = ref({
  fullName: storedUser?.fullName || 'OQAMS Administrator',
  username: storedUser?.username || 'oqams_admin',
  email: storedUser?.email || 'oqams.admin@msunaawan.edu.ph',
  office:
    storedUser?.office ||
    'Office of the Quality Assurance and Management System',
  role: 'Administrator',
})

const editForm = ref({ ...profile.value })

const passwordForm = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
})

const showCurrentPassword = ref(false)
const showNewPassword = ref(false)
const showConfirmPassword = ref(false)

const handleEdit = () => {
  editForm.value = { ...profile.value }
  isEditing.value = true
}

const handleSave = async () => {
  try {
    if (getAuthToken()) {
      const { data } = await authApi.updateProfile({
        fullName: editForm.value.fullName,
        username: editForm.value.username,
        email: editForm.value.email,
      })
      if (data?.user) setAuthSession(null, data.user)
    }
    profile.value = { ...editForm.value }
    isEditing.value = false
    toast.success('Profile updated successfully.')
  } catch (err) {
    toast.error(getApiError(err, 'Failed to update profile.'))
  }
}

const handleCancel = () => {
  editForm.value = { ...profile.value }
  isEditing.value = false
}

const handlePasswordChange = async () => {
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

const closePasswordModal = () => {
  passwordForm.value = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  }
  showCurrentPassword.value = false
  showNewPassword.value = false
  showConfirmPassword.value = false
  showPasswordModal.value = false
}
</script>

<template>
  <div class="user-profile-page">
    <div class="user-profile-heading">
      <div>
        <h2>My Profile</h2>
        <p>View and manage your administrator account information.</p>
      </div>
    </div>

    <!-- PROFILE OVERVIEW -->
    <section class="user-profile-card">
      <div class="user-profile-avatar">
        <UserRound :size="52" />
      </div>

      <div class="user-profile-basic-info">
        <h3>{{ profile.fullName }}</h3>
        <p>{{ profile.role }}</p>
        <span class="user-profile-status">Active Account</span>
      </div>

      <button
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
          <h3>Personal Information</h3>
          <p>Your registered administrator information.</p>
        </div>
      </div>

      <form v-if="isEditing" @submit.prevent="handleSave">
        <div class="user-profile-form-grid">
          <div class="user-profile-field">
            <label>Full Name</label>
            <input
              type="text"
              v-model="editForm.fullName"
              required
            />
          </div>

          <div class="user-profile-field">
            <label>Username</label>
            <input
              type="text"
              v-model="editForm.username"
              required
            />
          </div>

          <div class="user-profile-field">
            <label>Email Address</label>
            <input
              type="email"
              v-model="editForm.email"
              placeholder="Enter email address"
            />
          </div>

          <div class="user-profile-field">
            <label>Role</label>
            <input type="text" :value="profile.role" disabled />
          </div>

          <div class="user-profile-field full-width">
            <label>Office / Department</label>
            <input type="text" :value="profile.office" disabled />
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

          <button type="submit" class="user-profile-save-button">
            <Save :size="15" />
            Save Changes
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
            <strong>{{ profile.email || 'Not provided' }}</strong>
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
            <small>Office / Department</small>
            <strong>{{ profile.office }}</strong>
          </div>
        </div>
      </div>
    </section>

    <!-- ACCOUNT SECURITY -->
    <section class="user-profile-section">
      <div class="user-profile-section-heading">
        <div>
          <h3>Account Security</h3>
          <p>Manage your account security settings.</p>
        </div>
      </div>

      <div class="user-profile-security">
        <div class="user-profile-security-icon">
          <LockKeyhole :size="21" />
        </div>

        <div class="user-profile-security-info">
          <strong>Password</strong>
          <p>Keep your account secure by updating your password.</p>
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
            <p>Enter your password information below.</p>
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
            <small class="password-hint">
              Use at least 8 characters.
            </small>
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
            >
              <Save :size="15" />
              Update Password
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
