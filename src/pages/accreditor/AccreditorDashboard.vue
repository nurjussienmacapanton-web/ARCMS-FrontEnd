<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  LayoutDashboard,
  ClipboardList,
  FileSearch,
  Star,
  UserRound,
  Bell,
  Menu,
  X,
  ArrowRight,
  ArrowLeft,
  FileText,
  Eye,
  EyeOff,
  CheckCircle,
  Clock,
  Send,
  LogOut,
  Edit,
  Save,
  User,
  Mail,
  Phone,
  Building2,
  LockKeyhole,
} from 'lucide-vue-next'
import { toast } from 'vue-sonner'
import {
  authApi,
  clearAuthSession,
  getApiError,
  getAuthToken,
  getStoredUser,
  setAuthSession,
} from '../../services/api'
import '../../styles/accreditor/AccreditorDashboard.css'

const initialAreas = [
  { id: 1, name: 'Area I', title: 'Vision, Mission, Goals and Objectives' },
  { id: 2, name: 'Area II', title: 'Faculty' },
  { id: 3, name: 'Area III', title: 'Curriculum and Instruction' },
  { id: 4, name: 'Area IV', title: 'Support to Students' },
  { id: 5, name: 'Area V', title: 'Research' },
  { id: 6, name: 'Area VI', title: 'Extension and Community Involvement' },
  { id: 7, name: 'Area VII', title: 'Library' },
  { id: 8, name: 'Area VIII', title: 'Physical Plant and Facilities' },
  { id: 9, name: 'Area IX', title: 'Laboratories' },
  { id: 10, name: 'Area X', title: 'Administration' },
]

const sampleEvidence = {
  1: [
    {
      id: 1,
      name: 'Vision and Mission Statement.pdf',
      type: 'PDF',
      submittedBy: 'CBIT Faculty',
      date: 'December 10, 2026',
      status: 'Submitted',
    },
    {
      id: 2,
      name: 'Program Objectives.pdf',
      type: 'PDF',
      submittedBy: 'CBIT Faculty',
      date: 'December 10, 2026',
      status: 'Submitted',
    },
  ],
  2: [
    {
      id: 3,
      name: 'Faculty Profile.pdf',
      type: 'PDF',
      submittedBy: 'CBIT Faculty',
      date: 'December 11, 2026',
      status: 'Submitted',
    },
  ],
  3: [
    {
      id: 4,
      name: 'Curriculum Documents.pdf',
      type: 'PDF',
      submittedBy: 'CBIT Faculty',
      date: 'December 11, 2026',
      status: 'Submitted',
    },
  ],
}

const storedAccreditor = getStoredUser()
const initialProfile = {
  name: storedAccreditor?.fullName || 'Angela Ramos',
  email: storedAccreditor?.email || 'angela.ramos@msunaawan.edu.ph',
  phone: storedAccreditor?.phone || 'Not provided',
  position: 'AACCUP Accreditor',
  assignedProgram:
    storedAccreditor?.programs?.join(', ') ||
    storedAccreditor?.program ||
    'BSIT',
  institution:
    storedAccreditor?.institution || 'Mindanao State University at Naawan',
}

const router = useRouter()

const activePage = ref('Dashboard')
const sidebarOpen = ref(false)

const selectedProgram = ref('')
const selectedArea = ref(null)

const showNotifications = ref(false)

const profile = ref({ ...initialProfile })
const editingProfile = ref(false)
const profileForm = ref({ ...initialProfile })

const showPasswordModal = ref(false)
const isUpdatingPassword = ref(false)
const showCurrentPassword = ref(false)
const showNewPassword = ref(false)
const showConfirmPassword = ref(false)
const passwordForm = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
})

const selectedDocument = ref(null)

const requestDocument = ref('')
const requestReason = ref('')
const evidenceRequests = ref([])

const areaRatings = ref({})

const notifications = ref([
  {
    id: 1,
    title: 'New Evidence Submitted',
    message:
      'New supporting evidence has been submitted for BSIT Area I.',
    time: '5 minutes ago',
    read: false,
  },
  {
    id: 2,
    title: 'Evidence Request Update',
    message: 'OQAMS has received your request for additional evidence.',
    time: '30 minutes ago',
    read: false,
  },
  {
    id: 3,
    title: 'Review Reminder',
    message: 'You have pending evidence to review under BSIT.',
    time: '1 hour ago',
    read: false,
  },
])

const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Assigned Programs', icon: ClipboardList },
  { name: 'Evidence Review', icon: FileSearch },
  { name: 'Ratings and Feedback', icon: Star },
  { name: 'Profile', icon: UserRound },
]

const areas = initialAreas

const unreadCount = computed(
  () => notifications.value.filter((notification) => !notification.read).length
)

const completedReviewsCount = computed(
  () => Object.keys(areaRatings.value).length
)
const pendingReviewsCount = computed(
  () => areas.length - completedReviewsCount.value
)

const currentEvidence = computed(() =>
  selectedArea.value ? sampleEvidence[selectedArea.value.id] || [] : []
)

const areaEvidenceRequests = computed(() =>
  selectedArea.value
    ? evidenceRequests.value.filter(
        (request) => request.area === selectedArea.value.id
      )
    : []
)

const handleNavigation = (page) => {
  activePage.value = page
  selectedArea.value = null
  sidebarOpen.value = false
  showNotifications.value = false

  if (page !== 'Assigned Programs' && page !== 'Dashboard') {
    selectedProgram.value = 'BSIT'
  }
}

const openProgram = () => {
  selectedProgram.value = 'BSIT'
  selectedArea.value = null
  activePage.value = 'Assigned Programs'
}

const openArea = (area) => {
  selectedArea.value = area
  activePage.value = 'Evidence Review'
}

const goBackToAreas = () => {
  selectedArea.value = null
  activePage.value = 'Assigned Programs'
}

const markNotificationRead = (id) => {
  notifications.value = notifications.value.map((notification) =>
    notification.id === id ? { ...notification, read: true } : notification
  )

  showNotifications.value = false
  activePage.value = 'Assigned Programs'
  selectedProgram.value = 'BSIT'
  selectedArea.value = null
}

const markAllNotificationsRead = () => {
  notifications.value = notifications.value.map((notification) => ({
    ...notification,
    read: true,
  }))
}

const dismissNotification = (id) => {
  notifications.value = notifications.value.filter(
    (notification) => notification.id !== id
  )
}

const handleEvidenceRequest = () => {
  if (!requestDocument.value.trim() || !requestReason.value.trim()) {
    window.alert('Please complete all evidence request fields.')
    return
  }

  if (!selectedArea.value) return

  const newRequest = {
    id: Date.now(),
    area: selectedArea.value.id,
    areaName: selectedArea.value.name,
    document: requestDocument.value.trim(),
    reason: requestReason.value.trim(),
    status: 'Pending',
    date: new Date().toLocaleDateString(),
  }

  evidenceRequests.value = [...evidenceRequests.value, newRequest]

  requestDocument.value = ''
  requestReason.value = ''

  window.alert('Evidence request submitted successfully!')
}

const handleProfileSave = async () => {
  if (!profileForm.value.name.trim() || !profileForm.value.email.trim()) {
    toast.error('Name and email are required.')
    return
  }

  try {
    if (getAuthToken()) {
      const { data } = await authApi.updateProfile({
        fullName: profileForm.value.name.trim(),
        email: profileForm.value.email.trim(),
        phone: profileForm.value.phone.trim(),
      })
      if (data?.user) {
        setAuthSession(null, data.user)
      }
    }

    profile.value = { ...profileForm.value }
    editingProfile.value = false
    toast.success('Profile updated successfully!')
  } catch (err) {
    toast.error(getApiError(err, 'Unable to update profile.'))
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
    toast.success('Password updated successfully!')
    closePasswordModal()
  } catch (err) {
    toast.error(getApiError(err, 'Failed to update password.'))
  } finally {
    isUpdatingPassword.value = false
  }
}

const handleLogout = () => {
  clearAuthSession()
  router.push('/login')
}

const startEditingProfile = () => {
  profileForm.value = { ...profile.value }
  editingProfile.value = true
}

const cancelEditingProfile = () => {
  profileForm.value = { ...profile.value }
  editingProfile.value = false
}
</script>

<template>
  <div class="accreditor-dashboard">
    <!-- SIDEBAR -->
    <aside :class="`accreditor-sidebar ${sidebarOpen ? 'active' : ''}`">
      <div class="accreditor-sidebar-header">
        <div class="accreditor-logo">
          <img src="/msu-logo.png" alt="MSU–Naawan Logo" />
        </div>

        <div>
          <h2>ARCMS</h2>
          <p>Accreditor Portal</p>
        </div>

        <button
          class="accreditor-close-sidebar"
          @click="sidebarOpen = false"
        >
          <X :size="20" />
        </button>
      </div>

      <div class="accreditor-sidebar-label">
        MAIN MENU
      </div>

      <nav class="accreditor-navigation">
        <button
          v-for="item in navigation"
          :key="item.name"
          :class="`accreditor-nav-item ${
            activePage === item.name ? 'active' : ''
          }`"
          @click="handleNavigation(item.name)"
        >
          <component :is="item.icon" :size="19" />
          <span>{{ item.name }}</span>
        </button>
      </nav>

      <div class="accreditor-sidebar-bottom">
        <div class="accreditor-user-mini">
          <div class="accreditor-user-avatar">
            {{ profile.name.charAt(0).toUpperCase() }}
          </div>

          <div>
            <strong>{{ profile.name }}</strong>
            <span>{{ profile.position }}</span>
          </div>
        </div>

        <button
          class="accreditor-logout-button"
          @click="handleLogout"
        >
          <LogOut :size="18" />
          <span>Log Out</span>
        </button>
      </div>
    </aside>

    <button
      v-if="sidebarOpen"
      class="accreditor-sidebar-backdrop"
      @click="sidebarOpen = false"
      aria-label="Close navigation menu"
    />

    <!-- MAIN CONTENT -->
    <main class="accreditor-main">
      <!-- HEADER -->
      <header class="accreditor-header">
        <div class="accreditor-header-left">
          <button
            class="accreditor-menu-button"
            @click="sidebarOpen = true"
            aria-label="Open navigation menu"
          >
            <Menu :size="23" />
          </button>

          <h2>Accreditor Dashboard</h2>
        </div>

        <div class="accreditor-header-right">
          <div class="accreditor-notification-wrapper">
            <button
              class="accreditor-notification-button"
              @click="showNotifications = !showNotifications"
              aria-label="Notifications"
            >
              <Bell :size="21" />
              <span
                v-if="unreadCount > 0"
                class="accreditor-notification-badge"
              >
                {{ unreadCount }}
              </span>
            </button>

            <div
              v-if="showNotifications"
              class="accreditor-notification-dropdown"
            >
              <div class="accreditor-notification-heading">
                <div>
                  <h3>Notifications</h3>
                  <span>{{ unreadCount }} unread</span>
                </div>
                <button @click="markAllNotificationsRead">
                  Mark all as read
                </button>
              </div>

              <div
                v-if="notifications.length > 0"
                class="accreditor-notification-list"
              >
                <div
                  v-for="notification in notifications"
                  :key="notification.id"
                  :class="`accreditor-notification-item ${
                    notification.read ? 'read' : 'unread'
                  }`"
                >
                  <button
                    class="accreditor-notification-content"
                    @click="markNotificationRead(notification.id)"
                  >
                    <strong>{{ notification.title }}</strong>
                    <p>{{ notification.message }}</p>
                    <span>{{ notification.time }}</span>
                  </button>

                  <button
                    class="accreditor-dismiss-notification"
                    @click="dismissNotification(notification.id)"
                    aria-label="Dismiss notification"
                  >
                    <X :size="15" />
                  </button>
                </div>
              </div>

              <div v-else class="accreditor-empty-notifications">
                <Bell :size="25" />
                <p>No notifications available.</p>
              </div>
            </div>
          </div>

          <button
            class="accreditor-header-profile"
            @click="handleNavigation('Profile')"
          >
            <div class="accreditor-user-avatar">
              {{ profile.name.charAt(0).toUpperCase() }}
            </div>
            <span>{{ profile.name }}</span>
          </button>
        </div>
      </header>

      <!-- PAGE CONTENT -->
      <div class="accreditor-content">
        <!-- DASHBOARD PAGE -->
        <template v-if="activePage === 'Dashboard'">
          <div class="accreditor-welcome">
            <div>
              <h1>Welcome, {{ profile.name }}!</h1>
              <p>
                Review your assigned accreditation program and monitor
                your evaluation progress.
              </p>
            </div>
          </div>

          <div class="accreditor-section-heading">
            <div>
              <h2>Overview</h2>
              <p>Your current accreditation assignment.</p>
            </div>
          </div>

          <div class="accreditor-stats-grid">
            <div class="accreditor-stat-card">
              <div class="accreditor-stat-icon">
                <ClipboardList :size="23" />
              </div>
              <div>
                <span>Assigned Programs</span>
                <h3>1</h3>
              </div>
            </div>

            <div class="accreditor-stat-card">
              <div class="accreditor-stat-icon">
                <FileSearch :size="23" />
              </div>
              <div>
                <span>Total Areas</span>
                <h3>10</h3>
              </div>
            </div>

            <div class="accreditor-stat-card">
              <div class="accreditor-stat-icon">
                <CheckCircle :size="23" />
              </div>
              <div>
                <span>Completed Reviews</span>
                <h3>{{ completedReviewsCount }}</h3>
              </div>
            </div>

            <div class="accreditor-stat-card">
              <div class="accreditor-stat-icon">
                <Clock :size="23" />
              </div>
              <div>
                <span>Pending Reviews</span>
                <h3>{{ pendingReviewsCount }}</h3>
              </div>
            </div>
          </div>

          <div class="accreditor-section-heading">
            <div>
              <h2>My Assigned Program</h2>
              <p>Program assigned to your accreditor account.</p>
            </div>
          </div>

          <div class="accreditor-program-card">
            <div>
              <span class="accreditor-program-tag">
                ASSIGNED PROGRAM
              </span>
              <h3>BSIT</h3>
              <p>
                Bachelor of Science in Information Technology
              </p>
              <span class="accreditor-program-subtext">
                10 accreditation areas assigned
              </span>
            </div>

            <button
              class="accreditor-primary-button"
              @click="openProgram"
            >
              Open Assigned Program
              <ArrowRight :size="16" />
            </button>
          </div>
        </template>

        <!-- ASSIGNED PROGRAMS PAGE -->
        <template v-if="activePage === 'Assigned Programs' && !selectedArea">
          <div class="accreditor-page-heading">
            <h1>Assigned Programs</h1>
            <p>
              View the program and accreditation areas assigned to you.
            </p>
          </div>

          <div
            v-if="selectedProgram !== 'BSIT'"
            class="accreditor-program-card"
          >
            <div>
              <span class="accreditor-program-tag">
                ASSIGNED PROGRAM
              </span>
              <h3>BSIT</h3>
              <p>
                Bachelor of Science in Information Technology
              </p>
              <span class="accreditor-program-subtext">
                10 accreditation areas assigned
              </span>
            </div>

            <button
              class="accreditor-primary-button"
              @click="selectedProgram = 'BSIT'"
            >
              View Areas
              <ArrowRight :size="16" />
            </button>
          </div>

          <template v-if="selectedProgram === 'BSIT'">
            <div class="accreditor-section-heading">
              <div>
                <h2>BSIT Accreditation Areas</h2>
                <p>
                  Select an area to review its submitted evidence.
                </p>
              </div>

              <button
                class="accreditor-back-button"
                @click="selectedProgram = ''"
              >
                <ArrowLeft :size="16" />
                Back to Programs
              </button>
            </div>

            <div class="accreditor-area-grid">
              <button
                v-for="area in areas"
                :key="area.id"
                class="accreditor-area-card"
                @click="openArea(area)"
              >
                <div class="accreditor-area-card-top">
                  <span>{{ area.name }}</span>

                  <CheckCircle v-if="areaRatings[area.id]" :size="19" />
                  <Clock v-else :size="19" />
                </div>

                <h3>{{ area.title }}</h3>

                <span class="accreditor-area-status">
                  {{
                    areaRatings[area.id]
                      ? 'Evaluation Completed'
                      : 'Pending Review'
                  }}
                </span>

                <span class="accreditor-area-card-link">
                  Evaluate Area
                  <ArrowRight :size="15" />
                </span>
              </button>
            </div>
          </template>
        </template>

        <!-- EVIDENCE REVIEW PAGE -->
        <template v-if="activePage === 'Evidence Review'">
          <template v-if="selectedArea">
            <button
              class="accreditor-back-button"
              @click="goBackToAreas"
            >
              <ArrowLeft :size="16" />
              Back to Areas
            </button>

            <div class="accreditor-page-heading">
              <h1>{{ selectedArea.name }}</h1>
              <p>{{ selectedArea.title }}</p>
            </div>

            <div class="accreditor-review-panel">
              <div class="accreditor-section-heading">
                <div>
                  <h2>Submitted Evidence</h2>
                  <p>
                    Review the supporting documents submitted for
                    this area.
                  </p>
                </div>
              </div>

              <div
                v-if="currentEvidence.length > 0"
                class="accreditor-evidence-list"
              >
                <div
                  v-for="document in currentEvidence"
                  :key="document.id"
                  class="accreditor-evidence-row"
                >
                  <div class="accreditor-evidence-icon">
                    <FileText :size="22" />
                  </div>

                  <div class="accreditor-evidence-details">
                    <strong>{{ document.name }}</strong>
                    <span>
                      {{ document.submittedBy }} · {{ document.date }}
                    </span>
                  </div>

                  <span class="accreditor-evidence-status">
                    {{ document.status }}
                  </span>

                  <button
                    class="accreditor-view-button"
                    @click="selectedDocument = document"
                  >
                    <Eye :size="16" />
                    View
                  </button>
                </div>
              </div>

              <div v-else class="accreditor-empty-state">
                <FileSearch :size="35" />
                <h3>No Evidence Submitted</h3>
                <p>
                  There are currently no documents available for
                  this area.
                </p>
              </div>
            </div>

            <!-- REQUEST ADDITIONAL EVIDENCE -->
            <div class="accreditor-review-panel">
              <div class="accreditor-section-heading">
                <div>
                  <h2>Request Additional Evidence</h2>
                  <p>
                    Specify the document needed and explain why it
                    is required.
                  </p>
                </div>
              </div>

              <form
                class="accreditor-request-form"
                @submit.prevent="handleEvidenceRequest"
              >
                <div class="accreditor-form-group">
                  <label>Requested Document</label>
                  <input
                    type="text"
                    v-model="requestDocument"
                    placeholder="Enter the name of the required document"
                    required
                  />
                </div>

                <div class="accreditor-form-group">
                  <label>Reason for Request</label>
                  <textarea
                    v-model="requestReason"
                    placeholder="Explain why this evidence is needed..."
                    rows="4"
                    required
                  />
                </div>

                <button
                  type="submit"
                  class="accreditor-primary-button"
                >
                  <Send :size="16" />
                  Submit Evidence Request
                </button>
              </form>

              <div
                v-if="areaEvidenceRequests.length > 0"
                class="accreditor-request-history"
              >
                <h3>Request History</h3>

                <div
                  v-for="request in areaEvidenceRequests"
                  :key="request.id"
                  class="accreditor-request-item"
                >
                  <div>
                    <strong>{{ request.document }}</strong>
                    <p>{{ request.reason }}</p>
                    <span>{{ request.date }}</span>
                  </div>

                  <span class="accreditor-request-status">
                    {{ request.status }}
                  </span>
                </div>
              </div>
            </div>
          </template>

          <div v-else class="accreditor-empty-state">
            <FileSearch :size="35" />
            <h3>Select an Accreditation Area</h3>
            <p>
              Open your assigned program and select an area to
              review its evidence.
            </p>
            <button
              class="accreditor-primary-button"
              @click="openProgram"
            >
              Go to Assigned Program
              <ArrowRight :size="16" />
            </button>
          </div>
        </template>

        <!-- RATINGS AND FEEDBACK PAGE -->
        <template v-if="activePage === 'Ratings and Feedback'">
          <div class="accreditor-page-heading">
            <h1>Ratings and Feedback</h1>
            <p>
              View the ratings and feedback submitted for each
              accreditation area.
            </p>
          </div>

          <div class="accreditor-review-summary">
            <div>
              <span>Total Areas</span>
              <h3>10</h3>
            </div>

            <div>
              <span>Completed Evaluations</span>
              <h3>{{ completedReviewsCount }}</h3>
            </div>

            <div>
              <span>Pending Evaluations</span>
              <h3>{{ pendingReviewsCount }}</h3>
            </div>
          </div>

          <div class="accreditor-ratings-list">
            <div
              v-for="area in areas"
              :key="area.id"
              class="accreditor-rating-card"
            >
              <div class="accreditor-rating-card-heading">
                <div>
                  <span>{{ area.name }}</span>
                  <h3>{{ area.title }}</h3>
                </div>

                <span
                  :class="`accreditor-rating-status ${
                    areaRatings[area.id] ? 'completed' : 'pending'
                  }`"
                >
                  {{ areaRatings[area.id] ? 'Completed' : 'Pending' }}
                </span>
              </div>

              <div
                v-if="areaRatings[area.id]"
                class="accreditor-rating-details"
              >
                <div class="accreditor-rating-score">
                  <Star :size="18" />
                  <strong>
                    {{ areaRatings[area.id].rating.toFixed(2) }} / 5.00
                  </strong>
                </div>

                <p>{{ areaRatings[area.id].feedback }}</p>

                <div class="accreditor-rating-meta">
                  <span>
                    Evaluator: {{ areaRatings[area.id].evaluatorName }}
                  </span>
                  <span>
                    Submitted: {{ areaRatings[area.id].submittedAt }}
                  </span>
                </div>
              </div>

              <p v-else class="accreditor-pending-text">
                No evaluation has been submitted for this area.
              </p>

              <button
                class="accreditor-view-button"
                @click="selectedProgram = 'BSIT'; openArea(area)"
              >
                {{ areaRatings[area.id] ? 'View Evaluation' : 'Evaluate Area' }}
                <ArrowRight :size="15" />
              </button>
            </div>
          </div>
        </template>

        <!-- PROFILE PAGE -->
        <template v-if="activePage === 'Profile'">
          <div class="accreditor-page-heading">
            <h1>My Profile</h1>
            <p>
              View and manage your accreditor account information.
            </p>
          </div>

          <div class="accreditor-profile-card">
            <div class="accreditor-profile-header">
              <div class="accreditor-profile-avatar">
                {{ profile.name.charAt(0).toUpperCase() }}
              </div>

              <div>
                <h2>{{ profile.name }}</h2>
                <p>{{ profile.position }}</p>
                <span class="accreditor-profile-role">
                  Authorized AACCUP Accreditor
                </span>
              </div>

              <button
                v-if="!editingProfile"
                class="accreditor-primary-button"
                @click="startEditingProfile"
              >
                <Edit :size="16" />
                Edit Profile
              </button>
            </div>

            <div class="accreditor-profile-divider" />

            <form
              v-if="editingProfile"
              class="accreditor-profile-form"
              @submit.prevent="handleProfileSave"
            >
              <div class="accreditor-section-heading">
                <div>
                  <h2>Edit Profile Information</h2>
                  <p>Update your personal account details.</p>
                </div>
              </div>

              <div class="accreditor-profile-fields">
                <div class="accreditor-form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    v-model="profileForm.name"
                    required
                  />
                </div>

                <div class="accreditor-form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    v-model="profileForm.email"
                    required
                  />
                </div>

                <div class="accreditor-form-group">
                  <label>Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    v-model="profileForm.phone"
                  />
                </div>

                <div class="accreditor-form-group">
                  <label>Position</label>
                  <input
                    type="text"
                    :value="profileForm.position"
                    disabled
                  />
                </div>

                <div class="accreditor-form-group">
                  <label>Assigned Program</label>
                  <input
                    type="text"
                    :value="profileForm.assignedProgram"
                    disabled
                  />
                </div>

                <div class="accreditor-form-group">
                  <label>Institution</label>
                  <input
                    type="text"
                    :value="profileForm.institution"
                    disabled
                  />
                </div>
              </div>

              <div class="accreditor-profile-actions">
                <button
                  type="button"
                  class="accreditor-back-button"
                  @click="cancelEditingProfile"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  class="accreditor-primary-button"
                >
                  <Save :size="16" />
                  Save Changes
                </button>
              </div>
            </form>

            <template v-else>
              <div class="accreditor-section-heading">
                <div>
                  <h2>Personal Information</h2>
                  <p>Your registered account details.</p>
                </div>
              </div>

              <div class="accreditor-profile-information">
                <div class="accreditor-profile-info-item">
                  <User :size="19" />
                  <div>
                    <span>Full Name</span>
                    <strong>{{ profile.name }}</strong>
                  </div>
                </div>

                <div class="accreditor-profile-info-item">
                  <Mail :size="19" />
                  <div>
                    <span>Email Address</span>
                    <strong>{{ profile.email }}</strong>
                  </div>
                </div>

                <div class="accreditor-profile-info-item">
                  <Phone :size="19" />
                  <div>
                    <span>Phone Number</span>
                    <strong>{{ profile.phone }}</strong>
                  </div>
                </div>

                <div class="accreditor-profile-info-item">
                  <UserRound :size="19" />
                  <div>
                    <span>Position</span>
                    <strong>{{ profile.position }}</strong>
                  </div>
                </div>

                <div class="accreditor-profile-info-item">
                  <ClipboardList :size="19" />
                  <div>
                    <span>Assigned Program</span>
                    <strong>{{ profile.assignedProgram }}</strong>
                  </div>
                </div>

                <div class="accreditor-profile-info-item">
                  <Building2 :size="19" />
                  <div>
                    <span>Institution</span>
                    <strong>{{ profile.institution }}</strong>
                  </div>
                </div>
              </div>
            </template>
          </div>

          <!-- ACCOUNT SECURITY / CHANGE PASSWORD -->
          <div class="accreditor-security-card">
            <div class="accreditor-section-heading">
              <div>
                <h2>Account Security</h2>
                <p>Manage your password and accreditor account protection.</p>
              </div>
            </div>

            <div class="accreditor-security-row">
              <div class="accreditor-security-icon">
                <LockKeyhole :size="21" />
              </div>

              <div class="accreditor-security-info">
                <strong>Password</strong>
                <p>Keep your accreditor account secure by updating your password.</p>
              </div>

              <button
                type="button"
                class="accreditor-change-password-btn"
                @click="showPasswordModal = true"
              >
                Change Password
              </button>
            </div>
          </div>
        </template>
      </div>

      <!-- FOOTER -->
      <footer class="accreditor-footer">
        <p>
          © 2026 ARCMS – Accreditation Readiness Compliance Monitoring
          System
        </p>
        <span>Mindanao State University at Naawan</span>
      </footer>
    </main>

    <!-- CHANGE PASSWORD MODAL -->
    <div
      v-if="showPasswordModal"
      class="accreditor-modal-overlay"
      @click="closePasswordModal"
    >
      <div class="accreditor-password-modal" @click.stop>
        <div class="accreditor-modal-header">
          <div>
            <h2>Change Password</h2>
            <p>Enter your current and new password below.</p>
          </div>

          <button
            type="button"
            @click="closePasswordModal"
            aria-label="Close change password modal"
          >
            <X :size="20" />
          </button>
        </div>

        <form class="accreditor-password-form" @submit.prevent="handlePasswordChange">
          <div class="accreditor-form-group">
            <label>Current Password</label>
            <div class="accreditor-password-wrapper">
              <input
                :type="showCurrentPassword ? 'text' : 'password'"
                v-model="passwordForm.currentPassword"
                placeholder="Enter current password"
                required
              />
              <button
                type="button"
                class="accreditor-password-toggle"
                @click="showCurrentPassword = !showCurrentPassword"
                :aria-label="showCurrentPassword ? 'Hide current password' : 'Show current password'"
              >
                <EyeOff v-if="showCurrentPassword" :size="17" />
                <Eye v-else :size="17" />
              </button>
            </div>
          </div>

          <div class="accreditor-form-group">
            <label>New Password</label>
            <div class="accreditor-password-wrapper">
              <input
                :type="showNewPassword ? 'text' : 'password'"
                v-model="passwordForm.newPassword"
                placeholder="Enter new password"
                minlength="8"
                required
              />
              <button
                type="button"
                class="accreditor-password-toggle"
                @click="showNewPassword = !showNewPassword"
                :aria-label="showNewPassword ? 'Hide new password' : 'Show new password'"
              >
                <EyeOff v-if="showNewPassword" :size="17" />
                <Eye v-else :size="17" />
              </button>
            </div>
            <small class="accreditor-password-hint">Use at least 8 characters.</small>
          </div>

          <div class="accreditor-form-group">
            <label>Confirm New Password</label>
            <div class="accreditor-password-wrapper">
              <input
                :type="showConfirmPassword ? 'text' : 'password'"
                v-model="passwordForm.confirmPassword"
                placeholder="Confirm new password"
                required
              />
              <button
                type="button"
                class="accreditor-password-toggle"
                @click="showConfirmPassword = !showConfirmPassword"
                :aria-label="showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'"
              >
                <EyeOff v-if="showConfirmPassword" :size="17" />
                <Eye v-else :size="17" />
              </button>
            </div>
          </div>

          <div class="accreditor-profile-actions">
            <button
              type="button"
              class="accreditor-back-button"
              @click="closePasswordModal"
            >
              Cancel
            </button>

            <button
              type="submit"
              class="accreditor-primary-button"
              :disabled="isUpdatingPassword"
            >
              <Save :size="15" />
              {{ isUpdatingPassword ? 'Updating...' : 'Update Password' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- DOCUMENT PREVIEW MODAL -->
    <div
      v-if="selectedDocument"
      class="accreditor-modal-overlay"
      @click="selectedDocument = null"
    >
      <div class="accreditor-document-modal" @click.stop>
        <div class="accreditor-modal-header">
          <div>
            <h2>Document Preview</h2>
            <p>{{ selectedDocument.name }}</p>
          </div>

          <button
            @click="selectedDocument = null"
            aria-label="Close document preview"
          >
            <X :size="21" />
          </button>
        </div>

        <div class="accreditor-document-placeholder">
          <FileText :size="55" />
          <h3>{{ selectedDocument.name }}</h3>
          <p>
            Document preview will be available when the evidence
            file storage is connected.
          </p>
        </div>

        <div class="accreditor-modal-footer">
          <button
            class="accreditor-back-button"
            @click="selectedDocument = null"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
