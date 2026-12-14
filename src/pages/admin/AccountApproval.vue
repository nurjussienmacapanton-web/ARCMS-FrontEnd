<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import {
  Search,
  Eye,
  CheckCircle,
  XCircle,
  FileText,
  X,
  UserCheck,
  KeyRound,
  Mail,
} from 'lucide-vue-next'
import { toast } from 'vue-sonner'
import { getApiError, usersApi } from '../../services/api'
import '../../styles/admin/AccountApproval.css'

const props = defineProps({
  initialSection: {
    type: String,
    default: 'accounts', // 'accounts' | 'passwordResets'
  },
})

const API_ORIGIN = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(
  /\/api\/?$/,
  ''
)

const activeSection = ref(props.initialSection)
const activeTab = ref('Pending')
const searchTerm = ref('')
const selectedRequest = ref(null)
const rejectionReason = ref('')
const showRejectForm = ref(false)
const isLoading = ref(false)
const isProcessing = ref(false)

// Account registration requests
const requests = ref([])

// Password reset requests
const passwordResetTab = ref('Pending')
const passwordResetSearch = ref('')
const passwordResets = ref([])

watch(
  () => props.initialSection,
  (section) => {
    if (section) activeSection.value = section
  }
)

const formatDate = (value) => {
  if (!value) return 'Not available'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  return date.toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

const fetchAccountRequests = async () => {
  try {
    const { data } = await usersApi.approvals()
    requests.value = (data.requests || []).map((req) => ({
      id: req.id,
      name: req.fullName || req.name,
      username: req.username,
      email: req.email,
      role: req.roleLabel || req.role,
      program: req.program || 'Pending assignment',
      document: req.document || 'Institutional ID',
      documentUrl: req.documentUrl ? `${API_ORIGIN}${req.documentUrl}` : null,
      submitted: formatDate(req.submitted || req.createdAt),
      status: req.status,
      reason: req.reason || '',
    }))
  } catch (err) {
    toast.error(getApiError(err, 'Failed to load account approval requests.'))
  }
}

const fetchPasswordResets = async () => {
  try {
    const { data } = await usersApi.passwordResets()
    passwordResets.value = (data.requests || []).map((req) => ({
      id: req.id,
      email: req.email,
      fullName: req.user?.fullName || null,
      username: req.user?.username || null,
      date: formatDate(req.date),
      status: req.status || 'Pending',
      resetToken: req.resetToken || null,
      completedAt: req.completedAt || null,
    }))
  } catch (err) {
    toast.error(getApiError(err, 'Failed to load password reset requests.'))
  }
}

const loadAll = async () => {
  isLoading.value = true
  try {
    await Promise.all([fetchAccountRequests(), fetchPasswordResets()])
  } finally {
    isLoading.value = false
  }
}

onMounted(loadAll)

// Account registration computed
const counts = computed(() => ({
  Pending: requests.value.filter((request) => request.status === 'Pending').length,
  Approved: requests.value.filter((request) => request.status === 'Approved').length,
  Rejected: requests.value.filter((request) => request.status === 'Rejected').length,
}))

const filteredRequests = computed(() => {
  const term = searchTerm.value.trim().toLowerCase()
  return requests.value.filter((request) => {
    const matchesTab = request.status === activeTab.value
    const matchesSearch =
      !term ||
      request.name.toLowerCase().includes(term) ||
      request.username.toLowerCase().includes(term) ||
      request.email.toLowerCase().includes(term)

    return matchesTab && matchesSearch
  })
})

// Password reset computed
const resetCounts = computed(() => ({
  Pending: passwordResets.value.filter((r) => r.status === 'Pending').length,
  Approved: passwordResets.value.filter((r) => r.status === 'Approved').length,
  Rejected: passwordResets.value.filter((r) => r.status === 'Rejected').length,
}))

const filteredPasswordResets = computed(() => {
  const term = passwordResetSearch.value.trim().toLowerCase()
  return passwordResets.value.filter((request) => {
    const matchesTab = request.status === passwordResetTab.value
    const matchesSearch =
      !term ||
      request.email.toLowerCase().includes(term) ||
      (request.fullName && request.fullName.toLowerCase().includes(term)) ||
      (request.username && request.username.toLowerCase().includes(term))

    return matchesTab && matchesSearch
  })
})

// Account approval actions
const handleApprove = async (id) => {
  isProcessing.value = true
  try {
    await usersApi.approveAccount(id)
    requests.value = requests.value.map((request) =>
      request.id === id ? { ...request, status: 'Approved', reason: '' } : request
    )
    selectedRequest.value = null
    toast.success('Account request approved.')
  } catch (err) {
    toast.error(getApiError(err, 'Failed to approve account request.'))
  } finally {
    isProcessing.value = false
  }
}

const handleReject = async () => {
  if (!rejectionReason.value.trim()) {
    toast.error('Please provide a rejection reason.')
    return
  }

  isProcessing.value = true
  try {
    const reason = rejectionReason.value.trim()
    await usersApi.rejectAccount(selectedRequest.value.id, reason)
    requests.value = requests.value.map((request) =>
      request.id === selectedRequest.value.id
        ? { ...request, status: 'Rejected', reason }
        : request
    )

    selectedRequest.value = null
    showRejectForm.value = false
    rejectionReason.value = ''
    toast.success('Account request rejected.')
  } catch (err) {
    toast.error(getApiError(err, 'Failed to reject account request.'))
  } finally {
    isProcessing.value = false
  }
}

// Password reset actions
const handlePasswordResetDecision = async (id, action) => {
  isProcessing.value = true
  try {
    if (action === 'approve') {
      await usersApi.approvePasswordReset(id)
      passwordResets.value = passwordResets.value.map((r) =>
        r.id === id ? { ...r, status: 'Approved' } : r
      )
      toast.success('Password reset request approved.')
    } else {
      await usersApi.rejectPasswordReset(id)
      passwordResets.value = passwordResets.value.map((r) =>
        r.id === id ? { ...r, status: 'Rejected' } : r
      )
      toast.success('Password reset request rejected.')
    }
  } catch (err) {
    toast.error(getApiError(err, 'Failed to update password reset request.'))
  } finally {
    isProcessing.value = false
  }
}

const closeModal = () => {
  selectedRequest.value = null
  showRejectForm.value = false
  rejectionReason.value = ''
}

const openDocumentPreview = (documentUrl) => {
  window.open(documentUrl, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <section class="account-approval">
    <div class="account-approval-heading">
      <h2>Account Approval</h2>
      <p>
        Review account registration requests, verify supporting documents,
        and manage institutional password reset requests.
      </p>
    </div>

    <!-- SECTION SWITCHER: ACCOUNT REGISTRATION vs PASSWORD RESET REQUESTS -->
    <div class="approval-section-switcher">
      <button
        type="button"
        :class="activeSection === 'accounts' ? 'active' : ''"
        @click="activeSection = 'accounts'"
      >
        <UserCheck :size="16" />
        <span>Account Registration Requests</span>
        <strong v-if="counts.Pending > 0" class="switcher-badge">
          {{ counts.Pending }}
        </strong>
      </button>

      <button
        type="button"
        :class="activeSection === 'passwordResets' ? 'active' : ''"
        @click="activeSection = 'passwordResets'"
      >
        <KeyRound :size="16" />
        <span>Password Reset Requests</span>
        <strong v-if="resetCounts.Pending > 0" class="switcher-badge">
          {{ resetCounts.Pending }}
        </strong>
      </button>
    </div>

    <!-- ===================================================== -->
    <!-- SECTION 1: ACCOUNT REGISTRATION REQUESTS              -->
    <!-- ===================================================== -->
    <template v-if="activeSection === 'accounts'">
      <!-- SUMMARY CARDS -->
      <div class="approval-summary-grid">
        <div class="approval-summary-card">
          <span>Pending Requests</span>
          <h3>{{ counts.Pending }}</h3>
          <small>Awaiting review</small>
        </div>

        <div class="approval-summary-card">
          <span>Approved Accounts</span>
          <h3>{{ counts.Approved }}</h3>
          <small>Approved requests</small>
        </div>

        <div class="approval-summary-card">
          <span>Rejected Requests</span>
          <h3>{{ counts.Rejected }}</h3>
          <small>Declined requests</small>
        </div>
      </div>

      <!-- REQUEST TABS -->
      <div class="approval-tabs">
        <button
          v-for="tab in ['Pending', 'Approved', 'Rejected']"
          :key="tab"
          type="button"
          :class="activeTab === tab ? 'active' : ''"
          @click="activeTab = tab"
        >
          {{ tab }}
          <span>{{ counts[tab] }}</span>
        </button>
      </div>

      <!-- SEARCH -->
      <div class="approval-toolbar">
        <div class="approval-search">
          <Search :size="17" />
          <input
            type="text"
            placeholder="Search applicant or email..."
            v-model="searchTerm"
          />
        </div>

        <span class="approval-security-note">
          <FileText :size="15" />
          Supporting document verification recommended
        </span>
      </div>

      <!-- REQUEST TABLE -->
      <div class="approval-table-wrapper">
        <table class="approval-table">
          <thead>
            <tr>
              <th>Applicant</th>
              <th>Requested Role</th>
              <th>Program</th>
              <th>Supporting Document</th>
              <th>Date Submitted</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr v-if="isLoading">
              <td colspan="7" class="approval-empty-state">
                Loading account requests...
              </td>
            </tr>

            <template v-else-if="filteredRequests.length > 0">
              <tr v-for="request in filteredRequests" :key="request.id">
                <td>
                  <strong>{{ request.name }}</strong>
                  <small>{{ request.email }}</small>
                </td>

                <td>{{ request.role }}</td>
                <td>{{ request.program }}</td>

                <td>
                  <span class="approval-document">
                    <FileText :size="15" />
                    {{ request.document }}
                  </span>
                </td>

                <td>{{ request.submitted }}</td>

                <td>
                  <span :class="`approval-status ${request.status.toLowerCase()}`">
                    {{ request.status }}
                  </span>
                </td>

                <td>
                  <button
                    type="button"
                    class="approval-review-button"
                    @click="selectedRequest = request"
                  >
                    <Eye :size="15" />
                    Review
                  </button>
                </td>
              </tr>
            </template>

            <tr v-else>
              <td colspan="7" class="approval-empty-state">
                No {{ activeTab.toLowerCase() }} account requests found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>

    <!-- ===================================================== -->
    <!-- SECTION 2: PASSWORD RESET REQUESTS                    -->
    <!-- ===================================================== -->
    <template v-else>
      <!-- SUMMARY CARDS -->
      <div class="approval-summary-grid">
        <div class="approval-summary-card">
          <span>Pending Reset Requests</span>
          <h3>{{ resetCounts.Pending }}</h3>
          <small>Awaiting administrator review</small>
        </div>

        <div class="approval-summary-card">
          <span>Approved Resets</span>
          <h3>{{ resetCounts.Approved }}</h3>
          <small>Authorized for password change</small>
        </div>

        <div class="approval-summary-card">
          <span>Rejected Resets</span>
          <h3>{{ resetCounts.Rejected }}</h3>
          <small>Declined reset requests</small>
        </div>
      </div>

      <!-- STATUS TABS -->
      <div class="approval-tabs">
        <button
          v-for="tab in ['Pending', 'Approved', 'Rejected']"
          :key="tab"
          type="button"
          :class="passwordResetTab === tab ? 'active' : ''"
          @click="passwordResetTab = tab"
        >
          {{ tab }}
          <span>{{ resetCounts[tab] }}</span>
        </button>
      </div>

      <!-- SEARCH -->
      <div class="approval-toolbar">
        <div class="approval-search">
          <Search :size="17" />
          <input
            type="text"
            placeholder="Search institutional email or user..."
            v-model="passwordResetSearch"
          />
        </div>

        <span class="approval-security-note">
          <KeyRound :size="15" />
          Verify user identity before approving password resets
        </span>
      </div>

      <!-- PASSWORD RESET TABLE -->
      <div class="approval-table-wrapper">
        <table class="approval-table approval-reset-table">
          <thead>
            <tr>
              <th>Institutional Email</th>
              <th>Account Holder</th>
              <th>Date Requested</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr v-if="isLoading">
              <td colspan="5" class="approval-empty-state">
                Loading password reset requests...
              </td>
            </tr>

            <template v-else-if="filteredPasswordResets.length > 0">
              <tr v-for="request in filteredPasswordResets" :key="request.id">
                <td>
                  <span class="approval-document">
                    <Mail :size="15" />
                    {{ request.email }}
                  </span>
                </td>

                <td>
                  <template v-if="request.fullName">
                    <strong>{{ request.fullName }}</strong>
                    <small>{{ request.username }}</small>
                  </template>
                  <span v-else class="approval-muted-text">Unmatched account</span>
                </td>

                <td>{{ request.date }}</td>

                <td>
                  <span :class="`approval-status ${request.status.toLowerCase()}`">
                    {{ request.status }}
                  </span>
                </td>

                <td>
                  <div
                    v-if="request.status === 'Pending'"
                    class="approval-inline-actions"
                  >
                    <button
                      type="button"
                      class="approval-inline-approve"
                      :disabled="isProcessing"
                      @click="handlePasswordResetDecision(request.id, 'approve')"
                    >
                      <CheckCircle :size="14" />
                      Approve
                    </button>

                    <button
                      type="button"
                      class="approval-inline-reject"
                      :disabled="isProcessing"
                      @click="handlePasswordResetDecision(request.id, 'reject')"
                    >
                      <XCircle :size="14" />
                      Reject
                    </button>
                  </div>

                  <span v-else class="approval-processed-label">
                    {{ request.completedAt ? 'Completed' : 'Processed' }}
                  </span>
                </td>
              </tr>
            </template>

            <tr v-else>
              <td colspan="5" class="approval-empty-state">
                No {{ passwordResetTab.toLowerCase() }} password reset requests found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>

    <!-- REQUEST DETAILS MODAL -->
    <div v-if="selectedRequest" class="approval-modal-overlay">
      <div class="approval-modal">
        <div class="approval-modal-header">
          <div>
            <h3>Review Account Request</h3>
            <p>Verify the applicant's information.</p>
          </div>

          <button type="button" @click="closeModal">
            <X :size="20" />
          </button>
        </div>

        <div class="approval-details">
          <div>
            <small>Full Name</small>
            <strong>{{ selectedRequest.name }}</strong>
          </div>

          <div>
            <small>Username</small>
            <strong>{{ selectedRequest.username }}</strong>
          </div>

          <div>
            <small>Email Address</small>
            <strong>{{ selectedRequest.email }}</strong>
          </div>

          <div>
            <small>Requested Role</small>
            <strong>{{ selectedRequest.role }}</strong>
          </div>

          <div>
            <small>Program Assignment</small>
            <strong>{{ selectedRequest.program }}</strong>
          </div>

          <div>
            <small>Date Submitted</small>
            <strong>{{ selectedRequest.submitted }}</strong>
          </div>
        </div>

        <div class="approval-document-preview">
          <h4>Supporting Document</h4>

          <div class="approval-document-file">
            <FileText :size="24" />
            <div>
              <strong>{{ selectedRequest.document }}</strong>
              <small>
                {{
                  selectedRequest.documentUrl
                    ? 'Uploaded verification file available'
                    : 'No file uploaded (verify manually if approved)'
                }}
              </small>
            </div>
          </div>

          <button
            v-if="selectedRequest.documentUrl"
            type="button"
            class="approval-view-document"
            @click="openDocumentPreview(selectedRequest.documentUrl)"
          >
            <Eye :size="15" />
            View uploaded document
          </button>

          <p v-else class="approval-no-document">
            No supporting document file was attached during registration.
            Verify the applicant's institutional identity before approving.
          </p>
        </div>

        <div
          v-if="selectedRequest.status === 'Rejected'"
          class="approval-rejection-reason"
        >
          <strong>Rejection Reason</strong>
          <p>{{ selectedRequest.reason }}</p>
        </div>

        <template v-if="selectedRequest.status === 'Pending'">
          <div v-if="showRejectForm" class="approval-reject-form">
            <label for="rejectionReason">
              Reason for rejection
            </label>

            <textarea
              id="rejectionReason"
              rows="3"
              placeholder="Explain why this request is being rejected..."
              v-model="rejectionReason"
            />

            <div class="approval-modal-actions">
              <button
                type="button"
                class="approval-cancel-button"
                @click="showRejectForm = false; rejectionReason = ''"
              >
                Cancel
              </button>

              <button
                type="button"
                class="approval-reject-button"
                :disabled="isProcessing"
                @click="handleReject"
              >
                Confirm Rejection
              </button>
            </div>
          </div>

          <div v-else class="approval-modal-actions">
            <button
              type="button"
              class="approval-cancel-button"
              @click="selectedRequest = null"
            >
              Close
            </button>

            <button
              type="button"
              class="approval-reject-button"
              :disabled="isProcessing"
              @click="showRejectForm = true"
            >
              <XCircle :size="16" />
              Reject
            </button>

            <button
              type="button"
              class="approval-approve-button"
              :disabled="isProcessing"
              @click="handleApprove(selectedRequest.id)"
            >
              <CheckCircle :size="16" />
              Approve
            </button>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>
