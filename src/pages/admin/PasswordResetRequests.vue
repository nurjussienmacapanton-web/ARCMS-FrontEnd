<script setup>
import { computed, onMounted, ref } from 'vue'
import {
  KeyRound,
  CheckCircle,
  XCircle,
  Clock,
  Mail,
} from 'lucide-vue-next'
import '../../styles/auth/PasswordResetRequests.css'

const requests = ref([])

onMounted(() => {
  const savedRequests = JSON.parse(
    localStorage.getItem('arcmsPasswordResetRequests') || '[]'
  )
  requests.value = savedRequests
})

const pendingCount = computed(
  () => requests.value.filter((r) => r.status === 'Pending').length
)
const approvedCount = computed(
  () => requests.value.filter((r) => r.status === 'Approved').length
)
const rejectedCount = computed(
  () => requests.value.filter((r) => r.status === 'Rejected').length
)

const updateRequestStatus = (id, status) => {
  const updatedRequests = requests.value.map((request) =>
    request.id === id ? { ...request, status } : request
  )

  requests.value = updatedRequests

  localStorage.setItem(
    'arcmsPasswordResetRequests',
    JSON.stringify(updatedRequests)
  )
}
</script>

<template>
  <div class="password-reset-page">
    <div class="password-reset-heading">
      <div>
        <h2>Password Reset Requests</h2>
        <p>
          Review and manage institutional account password
          assistance requests.
        </p>
      </div>
    </div>

    <div class="password-reset-summary">
      <div class="password-reset-summary-card">
        <Clock :size="21" />
        <div>
          <strong>{{ pendingCount }}</strong>
          <span>Pending Requests</span>
        </div>
      </div>

      <div class="password-reset-summary-card">
        <CheckCircle :size="21" />
        <div>
          <strong>{{ approvedCount }}</strong>
          <span>Approved Requests</span>
        </div>
      </div>

      <div class="password-reset-summary-card">
        <XCircle :size="21" />
        <div>
          <strong>{{ rejectedCount }}</strong>
          <span>Rejected Requests</span>
        </div>
      </div>
    </div>

    <section class="password-reset-table-card">
      <div class="password-reset-table-heading">
        <div>
          <h3>Request Records</h3>
          <p>Institutional users requesting password assistance.</p>
        </div>
      </div>

      <div v-if="requests.length === 0" class="password-reset-empty">
        <KeyRound :size="34" />
        <strong>No password reset requests</strong>
        <p>
          New requests submitted through the login page
          will appear here.
        </p>
      </div>

      <div v-else class="password-reset-table-wrapper">
        <table class="password-reset-table">
          <thead>
            <tr>
              <th>Institutional Email</th>
              <th>Date Requested</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="request in requests" :key="request.id">
              <td>
                <div class="password-reset-email">
                  <Mail :size="16" />
                  {{ request.email }}
                </div>
              </td>

              <td>{{ request.date || 'Not available' }}</td>

              <td>
                <span
                  :class="`password-reset-status ${request.status?.toLowerCase()}`"
                >
                  {{ request.status || 'Pending' }}
                </span>
              </td>

              <td>
                <div
                  v-if="request.status === 'Pending'"
                  class="password-reset-actions"
                >
                  <button
                    type="button"
                    class="reset-approve-button"
                    @click="updateRequestStatus(request.id, 'Approved')"
                  >
                    Approve
                  </button>

                  <button
                    type="button"
                    class="reset-reject-button"
                    @click="updateRequestStatus(request.id, 'Rejected')"
                  >
                    Reject
                  </button>
                </div>

                <span v-else class="reset-action-completed">
                  Processed
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <p class="password-reset-demo-note">
      Prototype notice: Requests and status changes are stored
      locally in this browser for demonstration purposes.
    </p>
  </div>
</template>
