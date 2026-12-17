<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import '../../styles/faculty/FacultyDashboard.css'
import { clearAuthSession, getStoredUser } from '../../services/api'
import FacultyIcon from './FacultyIcon.vue'
import FacultyEvidenceUpload from './FacultyEvidenceUpload.vue'
import FacultyEvidenceLibrary from './FacultyEvidenceLibrary.vue'
import FacultyRevisions from './FacultyRevisions.vue'
import FacultyChecklist from './FacultyChecklist.vue'
import FacultyProfile from './FacultyProfile.vue'
import FacultyRatingSheet from './FacultyRatingSheet.vue'

const router = useRouter()

const menuItems = [
  { name: 'Dashboard', icon: 'dashboard' },
  { name: 'Checklist & Reuse', icon: 'checklist' },
  { name: 'Upload & Capture', icon: 'upload' },
  { name: 'Area Compilation', icon: 'folder' },
  { name: 'Revisions', icon: 'refresh' },
  { name: 'Rating Sheet', icon: 'star' },
]

const activePage = ref('Dashboard')
const showProfile = ref(false)

const storedUser = getStoredUser()
const facultyUser = ref({
  fullName: storedUser?.fullName || 'Juan Dela Cruz',
  employeeId: storedUser?.employeeId || 'CBIT-2026-001',
  department: storedUser?.department || 'Information Technology',
  program: storedUser?.program || 'BSIT',
  institution: storedUser?.institution || 'MSU–Naawan',
  role: 'Faculty',
})

const facultyInitials = computed(() =>
  facultyUser.value.fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join('') || 'JD'
)

const handleProfileUpdated = (updatedUser) => {
  facultyUser.value = {
    ...facultyUser.value,
    fullName: updatedUser.fullName || facultyUser.value.fullName,
    department: updatedUser.department || facultyUser.value.department,
    program: updatedUser.program || facultyUser.value.program,
  }
}

const handleLogout = () => {
  clearAuthSession()
  router.push('/login')
}
</script>

<template>
  <div class="faculty-dashboard">
    <header class="faculty-header">
      <div class="faculty-brand">
        <img
          src="/msu-logo.png"
          alt="MSU-Naawan Logo"
          class="faculty-logo"
        />
        <h1>ARCMS</h1>
        <div class="faculty-brand-description">
          <span>
            Accreditation Readiness Compliance Monitoring System
          </span>
          <small>CBIT Faculty Workspace</small>
        </div>
      </div>

      <div class="faculty-header-actions">
        <button
          type="button"
          class="faculty-notification"
          title="Notifications"
          aria-label="Notifications"
          @click="activePage = 'Notifications'"
        >
          <FacultyIcon name="bell" :size="20" />
          <span>3</span>
        </button>

        <div class="faculty-profile-container">
          <button
            type="button"
            class="faculty-account"
            @click="showProfile = !showProfile"
            :aria-expanded="showProfile"
          >
            <FacultyIcon name="user" :size="24" />
            <div>
              <strong>{{ facultyUser.fullName }}</strong>
              <small>Faculty Member</small>
            </div>
          </button>

          <div v-if="showProfile" class="faculty-profile-dropdown">
            <div class="faculty-profile-heading">
              <div class="faculty-profile-avatar">{{ facultyInitials }}</div>
              <div>
                <strong>{{ facultyUser.fullName }}</strong>
                <span>CBIT Faculty Member</span>
              </div>
            </div>

            <div class="faculty-profile-details">
              <div>
                <span>Employee ID</span>
                <strong>{{ facultyUser.employeeId }}</strong>
              </div>
              <div>
                <span>Department</span>
                <strong>{{ facultyUser.department }}</strong>
              </div>
              <div>
                <span>Program</span>
                <strong>{{ facultyUser.program }}</strong>
              </div>
              <div>
                <span>Institution</span>
                <strong>{{ facultyUser.institution }}</strong>
              </div>
              <div>
                <span>Account Role</span>
                <strong>{{ facultyUser.role }}</strong>
              </div>
            </div>

            <button
              type="button"
              class="faculty-profile-view"
              @click="showProfile = false; activePage = 'My Profile'"
            >
              <FacultyIcon name="user" :size="16" />
              View Profile
            </button>
          </div>
        </div>

        <button
          type="button"
          class="faculty-logout"
          @click="handleLogout"
          title="Log out"
          aria-label="Log out"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5" />
            <path d="M10 17l5-5-5-5" />
            <path d="M15 12H3" />
          </svg>
          <span>Log out</span>
        </button>
      </div>
    </header>

    <div class="faculty-layout">
      <aside class="faculty-sidebar">
        <div class="faculty-sidebar-heading">
          <span>INSTITUTIONAL WORKSPACE</span>
          <h2>MSU–Naawan</h2>
          <p>Mindanao State University at Naawan</p>
        </div>

        <nav class="faculty-navigation">
          <button
            v-for="item in menuItems"
            :key="item.name"
            type="button"
            :class="activePage === item.name ? 'active-menu' : ''"
            @click="activePage = item.name"
          >
            <FacultyIcon :name="item.icon" :size="17" />
            <span>{{ item.name }}</span>
          </button>
        </nav>

        <div class="faculty-sidebar-footer">
          <FacultyIcon name="shield" :size="20" />
          <strong>Managed by OQAMS</strong>
          <p>
            Office of the Quality Assurance and Management System
          </p>
          <span>MSU–Naawan Official Workspace</span>
        </div>
      </aside>

      <main class="faculty-main">
        <template v-if="activePage === 'Dashboard'">
          <div class="faculty-page-heading">
            <div>
              <h2>Dashboard</h2>
              <p>
                Monitor readiness, prepare evidence, and build your
                accreditation portfolio.
              </p>
            </div>
          </div>

          <section class="faculty-program-card">
            <div>
              <span class="faculty-section-label">
                ACADEMIC PROGRAM
              </span>
              <h3>
                Bachelor of Science in Information Technology
              </h3>
              <p>Major in Database Systems</p>
            </div>
            <div class="faculty-program-status">
              <span>Accreditation Level</span>
              <strong>For Assessment</strong>
            </div>
          </section>

          <section class="faculty-stats">
            <div class="faculty-stat-card">
              <div class="faculty-stat-top">
                <span>Checklist Readiness</span>
                <span class="faculty-stat-icon">%</span>
              </div>
              <h3>78%</h3>
              <p>Overall completion</p>
            </div>

            <div class="faculty-stat-card">
              <div class="faculty-stat-top">
                <span>Reusable Evidence</span>
                <span class="faculty-stat-icon">
                  <FacultyIcon name="file" :size="17" />
                </span>
              </div>
              <h3>64</h3>
              <p>Available files</p>
            </div>

            <div class="faculty-stat-card">
              <div class="faculty-stat-top">
                <span>Revisions Required</span>
                <span class="faculty-stat-icon">
                  <FacultyIcon name="alert" :size="17" />
                </span>
              </div>
              <h3>5</h3>
              <p>Items requiring attention</p>
            </div>
          </section>

          <section class="faculty-content-card">
            <div class="faculty-card-heading">
              <div>
                <h3>
                  <FacultyIcon name="checklist" :size="18" />
                  Accreditation Readiness
                </h3>
                <p>Overall checklist completion</p>
              </div>
              <strong>78%</strong>
            </div>
            <div class="faculty-progress-track">
              <div class="faculty-progress-fill" />
            </div>
            <div class="faculty-progress-labels">
              <span>Evidence checklist progress</span>
              <span>78% completed</span>
            </div>
          </section>

          <section class="faculty-content-card">
            <div class="faculty-card-heading">
              <div>
                <h3>
                  <FacultyIcon name="clock" :size="18" />
                  Recent Activity
                </h3>
                <p>Sample faculty activity records</p>
              </div>
            </div>

            <div class="faculty-activity-item">
              <FacultyIcon name="check" :size="19" />
              <div>
                <strong>Evidence submitted</strong>
                <p>Sample academic evidence submission</p>
              </div>
              <span class="faculty-activity-status">
                Submitted
              </span>
            </div>

            <div class="faculty-activity-item">
              <FacultyIcon name="alert" :size="19" />
              <div>
                <strong>Revision requested</strong>
                <p>One evidence item requires correction</p>
              </div>
              <span class="faculty-activity-status revision">
                For Revision
              </span>
            </div>

            <div class="faculty-activity-item">
              <FacultyIcon name="file" :size="19" />
              <div>
                <strong>Evidence checklist updated</strong>
                <p>Sample checklist progress update</p>
              </div>
              <span class="faculty-activity-status">
                Updated
              </span>
            </div>
          </section>

          <p class="faculty-demo-note">
            Note: Dashboard figures and activity records are
            demonstration data and are not actual accreditation results.
          </p>
        </template>

        <FacultyChecklist v-else-if="activePage === 'Checklist & Reuse'" />
        <FacultyEvidenceUpload v-else-if="activePage === 'Upload & Capture'" />
        <FacultyEvidenceLibrary v-else-if="activePage === 'Area Compilation'" />
        <FacultyRevisions v-else-if="activePage === 'Revisions'" />
        <FacultyRatingSheet v-else-if="activePage === 'Rating Sheet'" />
        <FacultyProfile
          v-else-if="activePage === 'My Profile'"
          @profile-updated="handleProfileUpdated"
        />

        <div v-else class="faculty-page-heading">
          <div>
            <h2>{{ activePage }}</h2>
            <p>
              Manage your accreditation evidence and faculty submissions.
            </p>
          </div>
        </div>
      </main>
    </div>

    <footer class="faculty-footer">
      <div>
        <strong>Mindanao State University at Naawan</strong>
        <span>
          Office of the Quality Assurance and Management System
        </span>
      </div>
      <span>© 2026 MSU–Naawan</span>
    </footer>
  </div>
</template>
