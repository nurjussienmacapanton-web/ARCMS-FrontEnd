<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  Bell,
  LogOut,
  LayoutDashboard,
  Users,
  UserCheck,
  ClipboardList,
  RefreshCw,
  Star,
  FileSearch,
  FileText,
  ChartNoAxesColumn,
  ShieldCheck,
  UserRound,
  Globe,
  Phone,
  Mail,
  X,
  ArrowRight,
  AlertCircle,
  CheckCircle,
  History,
  GraduationCap,
  AlertTriangle,
  FileCheck,
  Clock,
} from 'lucide-vue-next'

import '../../styles/admin/AdminDashboard.css'
import { clearAuthSession } from '../../services/api'

import UserManagement from './UserManagement.vue'
import AccountApproval from './AccountApproval.vue'
import AccreditationChecklist from '../accreditor/AccreditationChecklist.vue'
import Revisions from './Revisions.vue'
import Reports from './Reports.vue'
import ChecklistAdministration from './ChecklistAdministration.vue'
import UserProfile from './UserProfile.vue'
import EvidenceReview from './EvidenceReview.vue'
import InternalRating from './InternalRating.vue'

const router = useRouter()

// NOTIFICATION STATES
const showNotifications = ref(false)
const showAllNotifications = ref(false)
const notificationRef = ref(null)

const notifications = ref([
  {
    id: 1,
    title: 'New evidence submitted',
    message: 'A new accreditation evidence document is waiting for review.',
    time: '5 minutes ago',
    icon: FileCheck,
    read: false,
    targetPage: 'Evidence Review',
  },
  {
    id: 2,
    title: 'Account approval pending',
    message: 'A new user registration requires administrator approval.',
    time: '30 minutes ago',
    icon: UserCheck,
    read: false,
    targetPage: 'Account Approval',
  },
  {
    id: 3,
    title: 'Evidence revision requested',
    message: 'A document has been returned for revision.',
    time: '2 hours ago',
    icon: RefreshCw,
    read: false,
    targetPage: 'Revisions',
  },
  {
    id: 4,
    title: 'Review reminder',
    message: 'Some submitted documents are still awaiting review.',
    time: 'Yesterday',
    icon: Clock,
    read: true,
    targetPage: 'Evidence Review',
  },
  {
    id: 5,
    title: 'Accreditation checklist updated',
    message: 'The program checklist has been updated.',
    time: '2 days ago',
    icon: ClipboardList,
    read: true,
    targetPage: 'Accreditation Monitoring',
  },
])

const unreadCount = computed(
  () => notifications.value.filter((notification) => !notification.read).length
)

const displayedNotifications = computed(() =>
  showAllNotifications.value
    ? notifications.value
    : notifications.value.slice(0, 3)
)

const handleOutsideClick = (event) => {
  if (
    notificationRef.value &&
    !notificationRef.value.contains(event.target)
  ) {
    showNotifications.value = false
  }
}

onMounted(() => {
  document.addEventListener('mousedown', handleOutsideClick)
})

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', handleOutsideClick)
})

const markNotificationAsRead = (id) => {
  notifications.value = notifications.value.map((notification) =>
    notification.id === id ? { ...notification, read: true } : notification
  )
}

const activePage = ref('Dashboard')
const accountApprovalSection = ref('accounts')
const selectedProgram = ref(null)
const checklistProgram = ref('BSIT')
const showIncompleteOnly = ref(false)

const programLevels = ref({
  BSIT: 'Candidate Status',
  BSHM: 'Candidate Status',
  BSHRM: 'Candidate Status',
  BSMM: 'Candidate Status',
})

const showPromotionConfirm = ref(false)
const promotionHistory = ref([])

const programs = ['BSIT', 'BSHM', 'BSHRM', 'BSMM']

const menuItems = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'User Management', icon: Users },
  { label: 'Account Approval', icon: UserCheck },
  { label: 'Accreditation Monitoring', icon: ClipboardList },
  { label: 'Evidence Review', icon: FileSearch },
  { label: 'Internal Rating', icon: Star },
  { label: 'Revisions', icon: RefreshCw },
  { label: 'Reports', icon: ChartNoAxesColumn },
  { label: 'Checklist Administration', icon: FileText },
]

const handleNotificationClick = (notification) => {
  markNotificationAsRead(notification.id)

  if (notification.targetPage) {
    if (notification.targetPage === 'Password Reset Requests') {
      accountApprovalSection.value = 'passwordResets'
      activePage.value = 'Account Approval'
    } else {
      if (notification.targetPage === 'Account Approval') {
        accountApprovalSection.value = 'accounts'
      }
      activePage.value = notification.targetPage
    }
  }

  showNotifications.value = false
  showAllNotifications.value = false

  selectedProgram.value = null
  showPromotionConfirm.value = false
}

const markAllNotificationsAsRead = () => {
  notifications.value = notifications.value.map((notification) => ({
    ...notification,
    read: true,
  }))
}

const handleMenuClick = (label) => {
  selectedProgram.value = null
  showPromotionConfirm.value = false

  if (label === 'Accreditation Monitoring') {
    showIncompleteOnly.value = false
  }

  if (label === 'Account Approval') {
    accountApprovalSection.value = 'accounts'
  }

  activePage.value = label
}

const handleLogout = () => {
  clearAuthSession()
  router.push('/admin/login')
}

const openMissingEvidence = (program = 'BSIT') => {
  checklistProgram.value = program
  showIncompleteOnly.value = true
  selectedProgram.value = null
  showPromotionConfirm.value = false
  activePage.value = 'Accreditation Monitoring'
}

const openFullChecklist = (program = 'BSIT') => {
  checklistProgram.value = program
  showIncompleteOnly.value = false
  selectedProgram.value = null
  showPromotionConfirm.value = false
  activePage.value = 'Accreditation Monitoring'
}

const openPromotionConfirmation = () => {
  if (!selectedProgram.value) return
  if (programLevels.value[selectedProgram.value] === 'Level I') return

  showPromotionConfirm.value = true
}

const handlePromotion = () => {
  if (!selectedProgram.value) return

  const previousLevel = programLevels.value[selectedProgram.value]

  if (previousLevel === 'Level I') {
    showPromotionConfirm.value = false
    return
  }

  const newLevel = 'Level I'

  const promotionDate = new Date().toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  programLevels.value = {
    ...programLevels.value,
    [selectedProgram.value]: newLevel,
  }

  promotionHistory.value = [
    {
      id: Date.now(),
      program: selectedProgram.value,
      previousLevel,
      newLevel,
      date: promotionDate,
    },
    ...promotionHistory.value,
  ]

  showPromotionConfirm.value = false
  selectedProgram.value = null
}

const selectedProgramLevel = computed(() =>
  selectedProgram.value ? programLevels.value[selectedProgram.value] : ''
)
</script>

<template>
  <div class="admin-dashboard">
    <!-- HEADER -->
    <header class="admin-header">
      <div class="admin-brand">
        <img src="/msu-logo.png" alt="MSU-Naawan Logo" />

        <div class="admin-brand-text">
          <h1>ARCMS</h1>
          <div>
            <strong>
              Accreditation Readiness Compliance
              Monitoring System
            </strong>
            <span>OQAMS Administrative Workspace</span>
          </div>
        </div>
      </div>

      <div class="admin-header-actions">
        <!-- NOTIFICATIONS -->
        <div
          class="admin-notification-wrapper"
          ref="notificationRef"
        >
          <button
            type="button"
            class="admin-notification"
            :aria-label="`Notifications, ${unreadCount} unread`"
            :aria-expanded="showNotifications"
            @click="showNotifications = !showNotifications"
          >
            <Bell :size="20" />

            <span v-if="unreadCount > 0" class="admin-notification-badge">
              {{ unreadCount > 9 ? '9+' : unreadCount }}
            </span>
          </button>

          <div
            v-if="showNotifications"
            class="notification-dropdown"
            role="dialog"
            aria-label="Notifications"
          >
            <div class="notification-dropdown-header">
              <h3>Notifications ({{ unreadCount }})</h3>

              <button
                v-if="unreadCount > 0"
                type="button"
                @click="markAllNotificationsAsRead"
              >
                Mark all as read
              </button>
            </div>

            <div class="notification-list">
              <template v-if="displayedNotifications.length > 0">
                <button
                  v-for="notification in displayedNotifications"
                  :key="notification.id"
                  type="button"
                  :class="`notification-item ${!notification.read ? 'unread' : ''}`"
                  @click="handleNotificationClick(notification)"
                >
                  <div class="notification-item-icon">
                    <component :is="notification.icon" :size="18" />
                  </div>

                  <div class="notification-item-content">
                    <strong>{{ notification.title }}</strong>
                    <span>{{ notification.message }}</span>
                    <small>{{ notification.time }}</small>
                  </div>

                  <span
                    v-if="!notification.read"
                    class="notification-unread-dot"
                  />
                </button>
              </template>

              <div v-else class="notification-empty">
                No notifications available.
              </div>
            </div>

            <div class="notification-dropdown-footer">
              <button
                type="button"
                @click="showAllNotifications = !showAllNotifications"
              >
                {{
                  showAllNotifications
                    ? 'Show fewer notifications'
                    : 'View all notifications'
                }}
              </button>
            </div>
          </div>
        </div>

        <!-- ADMIN PROFILE -->
        <button
          type="button"
          class="admin-profile"
          @click="selectedProgram = null; activePage = 'User Profile'"
        >
          <div class="admin-profile-avatar">
            <UserRound :size="19" />
          </div>

          <span>
            <strong>OQAMS</strong>
            <small>Administrator</small>
          </span>
        </button>

        <!-- LOGOUT -->
        <button
          type="button"
          class="admin-logout"
          @click="handleLogout"
        >
          <LogOut :size="17" />
          <span>Log out</span>
        </button>
      </div>
    </header>

    <div class="admin-body">
      <!-- SIDEBAR -->
      <aside class="admin-sidebar">
        <div class="admin-institution">
          <small>INSTITUTIONAL WORKSPACE</small>
          <h3>MSU–Naawan</h3>
          <p>Mindanao State University at Naawan</p>
        </div>

        <nav class="admin-navigation">
          <button
            v-for="item in menuItems"
            :key="item.label"
            type="button"
            :class="activePage === item.label ? 'active' : ''"
            @click="handleMenuClick(item.label)"
          >
            <component :is="item.icon" :size="17" />
            <span>{{ item.label }}</span>
          </button>
        </nav>

        <div class="admin-sidebar-footer">
          <ShieldCheck :size="20" />
          <strong>Managed by OQAMS</strong>

          <p>
            Office of the Quality Assurance and Management System
          </p>

          <div class="sidebar-contact">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
            >
              <Globe :size="14" />
              <span>MSU–Naawan Official</span>
            </a>

            <a href="tel:+639123456789">
              <Phone :size="14" />
              <span>+63 912 345 6789</span>
            </a>

            <a href="mailto:oqams@msunaawan.edu.ph">
              <Mail :size="14" />
              <span>oqams@msunaawan.edu.ph</span>
            </a>
          </div>
        </div>
      </aside>

      <!-- MAIN CONTENT -->
      <main class="admin-main">
        <section class="admin-content">
          <template v-if="activePage === 'Dashboard'">
            <div class="admin-page-heading">
              <h2>Accreditation Readiness Overview</h2>
              <p>
                Monitor evidence, reviews, and accreditation preparation.
              </p>
            </div>

            <!-- PROGRAM PREPARATION -->
            <section class="admin-section">
              <div class="admin-section-heading">
                <h3>Program Preparation</h3>
                <span>Accreditation readiness monitoring</span>
              </div>

              <div class="admin-program-grid">
                <button
                  v-for="program in programs"
                  :key="program"
                  type="button"
                  class="admin-program-card"
                  @click="selectedProgram = program"
                >
                  <span
                    :class="`program-level ${
                      programLevels[program] === 'Level I'
                        ? 'program-level-promoted'
                        : ''
                    }`"
                  >
                    {{ programLevels[program] }}
                  </span>

                  <h4>{{ program }}</h4>

                  <p>Program preparation overview</p>

                  <span class="program-card-link">
                    View program overview
                    <ArrowRight :size="16" />
                  </span>
                </button>
              </div>
            </section>

            <!-- PROGRAM PROMOTION HISTORY -->
            <section class="promotion-history-section">
              <div class="promotion-history-heading">
                <div class="promotion-history-title">
                  <h3>
                    <History :size="19" />
                    Program Promotion History
                  </h3>

                  <p>
                    Record of program accreditation level changes.
                  </p>
                </div>

                <span class="promotion-history-count">
                  {{ promotionHistory.length }} record(s)
                </span>
              </div>

              <div
                v-if="promotionHistory.length > 0"
                class="promotion-history-list"
              >
                <div
                  v-for="record in promotionHistory"
                  :key="record.id"
                  class="promotion-history-item"
                >
                  <div class="promotion-history-icon">
                    <GraduationCap :size="20" />
                  </div>

                  <div class="promotion-history-details">
                    <strong>{{ record.program }}</strong>

                    <span>
                      {{ record.previousLevel }} → {{ record.newLevel }}
                    </span>

                    <small>{{ record.date }}</small>
                  </div>

                  <span class="promotion-history-status">
                    <CheckCircle :size="14" />
                    Promoted
                  </span>
                </div>
              </div>

              <div v-else class="promotion-history-empty">
                <History :size="25" />

                <div>
                  <strong>No promotion records yet</strong>

                  <span>
                    Program status changes will appear here.
                  </span>
                </div>
              </div>
            </section>

            <!-- REVIEW QUEUE AND RECENT ACTIVITY -->
            <section class="admin-bottom-grid">
              <div class="admin-panel">
                <h3>Review Queue</h3>
                <p>
                  Evidence and account requests requiring attention.
                </p>

                <div class="admin-queue-item">
                  <strong>Evidence submissions</strong>
                  <span>Awaiting review</span>
                </div>

                <div class="admin-queue-item">
                  <strong>Returned documents</strong>
                  <span>Revisions required</span>
                </div>

                <div class="admin-queue-item">
                  <strong>New account requests</strong>
                  <span>Pending approval</span>
                </div>
              </div>

              <div class="admin-panel">
                <h3>Recent Activity</h3>
                <p>
                  Latest administrative activities will appear here.
                </p>

                <div class="admin-activity-item">
                  <strong>Evidence submitted</strong>
                  <small>Recent submission activity</small>
                </div>

                <div class="admin-activity-item">
                  <strong>Account registration</strong>
                  <small>New registration request</small>
                </div>

                <div class="admin-activity-item">
                  <strong>Document revision</strong>
                  <small>Updated evidence submission</small>
                </div>
              </div>
            </section>
          </template>

          <UserManagement v-else-if="activePage === 'User Management'" />
          <AccountApproval
            v-else-if="activePage === 'Account Approval'"
            :initialSection="accountApprovalSection"
          />
          <AccreditationChecklist
            v-else-if="activePage === 'Accreditation Monitoring'"
            :initialProgram="checklistProgram"
            :initialIncompleteOnly="showIncompleteOnly"
          />
          <EvidenceReview v-else-if="activePage === 'Evidence Review'" />
          <InternalRating v-else-if="activePage === 'Internal Rating'" />
          <Revisions v-else-if="activePage === 'Revisions'" />
          <Reports v-else-if="activePage === 'Reports'" />
          <ChecklistAdministration
            v-else-if="activePage === 'Checklist Administration'"
          />
          <UserProfile v-else-if="activePage === 'User Profile'" />
          <div v-else class="dashboard-content">
            <h2>{{ activePage }}</h2>
            <p>This section is not yet available.</p>
          </div>
        </section>

        <!-- FOOTER -->
        <footer class="admin-footer">
          <div>
            <strong>Mindanao State University at Naawan</strong>
            <span>
              Office of the Quality Assurance and Management System
            </span>
          </div>

          <small>© 2026 MSU–Naawan</small>
        </footer>
      </main>
    </div>

    <!-- PROGRAM OVERVIEW MODAL -->
    <div
      v-if="selectedProgram"
      class="program-modal-overlay"
      @click="selectedProgram = null"
    >
      <div
        class="program-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="program-modal-title"
        @click.stop
      >
        <div class="program-modal-header">
          <div>
            <span class="program-modal-label">
              PROGRAM OVERVIEW
            </span>

            <h2 id="program-modal-title">{{ selectedProgram }}</h2>

            <p>Accreditation preparation and monitoring</p>
          </div>

          <button
            type="button"
            class="program-modal-close"
            aria-label="Close program overview"
            @click="selectedProgram = null"
          >
            <X :size="21" />
          </button>
        </div>

        <div class="program-modal-body">
          <!-- CURRENT ACCREDITATION LEVEL -->
          <div class="program-current-level">
            <span>Current Accreditation Status</span>
            <strong>{{ selectedProgramLevel }}</strong>

            <small>
              This is the currently recorded status for this program.
            </small>
          </div>

          <!-- EVIDENCE COMPLETION -->
          <div class="program-evidence-overview">
            <div class="program-evidence-heading">
              <div>
                <strong>Evidence Completion</strong>
                <span>
                  Submitted evidence compared with checklist indicators
                </span>
              </div>

              <strong class="program-evidence-percentage">
                78%
              </strong>
            </div>

            <div class="program-progress-track">
              <div
                class="program-progress-fill"
                style="width: 78%"
              />
            </div>

            <div class="program-progress-labels">
              <span>7 submitted</span>
              <span>2 missing</span>
            </div>
          </div>

          <!-- EVIDENCE STATISTICS -->
          <div class="program-metrics-grid">
            <div class="program-metric">
              <strong>7</strong>
              <span>Submitted evidence</span>
            </div>

            <div class="program-metric">
              <strong>2</strong>
              <span>Missing evidence</span>
            </div>

            <div class="program-metric">
              <strong>4</strong>
              <span>Accepted</span>
            </div>

            <div class="program-metric">
              <strong>2</strong>
              <span>To review</span>
            </div>

            <div class="program-metric">
              <strong>1</strong>
              <span>For revision</span>
            </div>

            <div class="program-metric">
              <strong>9</strong>
              <span>Total indicators</span>
            </div>
          </div>

          <p class="program-sample-note">
            Sample data: the current checklist contains indicators for
            Area I only. Other areas have not yet been populated.
          </p>

          <!-- VIEW MISSING EVIDENCE -->
          <button
            type="button"
            class="program-modal-action"
            @click="openMissingEvidence(selectedProgram)"
          >
            <div class="program-modal-action-icon">
              <AlertTriangle :size="20" />
            </div>

            <div>
              <strong>View Missing Evidence</strong>
              <span>
                Review missing, revision, and pending-review evidence.
              </span>
            </div>

            <ArrowRight :size="19" />
          </button>

          <!-- PROGRAM PROMOTION -->
          <button
            v-if="selectedProgramLevel !== 'Level I'"
            type="button"
            class="program-promote-button"
            @click="openPromotionConfirmation"
          >
            <GraduationCap :size="19" />
            Promote to Level I
            <ArrowRight :size="17" />
          </button>

          <div v-else class="program-promoted-label">
            <CheckCircle :size="18" />
            This program is already recorded as Level I.
          </div>

          <div class="program-modal-notice">
            <AlertCircle :size="19" />

            <p>
              Review the program's official accreditation result before
              changing its recorded status. Promotion should only be
              recorded after formal approval.
            </p>
          </div>

          <!-- OPEN COMPLETE CHECKLIST -->
          <button
            type="button"
            class="program-modal-secondary"
            @click="openFullChecklist(selectedProgram)"
          >
            Open complete checklist
            <ArrowRight :size="16" />
          </button>
        </div>

        <div class="program-modal-footer">
          <span>MSU–Naawan | ARCMS</span>

          <button
            type="button"
            @click="selectedProgram = null"
          >
            Close
          </button>
        </div>
      </div>
    </div>

    <!-- PROMOTION CONFIRMATION -->
    <div
      v-if="showPromotionConfirm && selectedProgram"
      class="promotion-confirm-overlay"
      @click="showPromotionConfirm = false"
    >
      <div
        class="promotion-confirm-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="promotion-confirm-title"
        @click.stop
      >
        <div class="promotion-confirm-icon">
          <GraduationCap :size="27" />
        </div>

        <h3 id="promotion-confirm-title">
          Confirm Program Promotion
        </h3>

        <p>
          Are you sure you want to update
          <strong>{{ selectedProgram }}</strong> from
          <strong>{{ programLevels[selectedProgram] }}</strong> to
          <strong>Level I</strong>?
        </p>

        <small>
          Only continue if the program has received official approval.
          This action will add a record to the promotion history.
        </small>

        <div class="promotion-confirm-actions">
          <button
            type="button"
            class="promotion-cancel-button"
            @click="showPromotionConfirm = false"
          >
            Cancel
          </button>

          <button
            type="button"
            class="promotion-confirm-button"
            @click="handlePromotion"
          >
            Confirm Promotion
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
