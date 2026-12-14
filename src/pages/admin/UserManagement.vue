<script setup>
import { computed, onMounted, ref } from 'vue'
import { X } from 'lucide-vue-next'
import { toast } from 'vue-sonner'
import { getApiError, usersApi } from '../../services/api'
import '../../styles/admin/UserManagement.css'

const activeTab = ref('registered')
const searchTerm = ref('')
const selectedProgram = ref('All programs')
const selectedStatus = ref('All statuses')
const selectedUser = ref(null)
const selectedPrograms = ref([])
const isLoading = ref(false)

const users = ref([])
const accountRequests = ref([])
const summary = ref({
  registeredAccounts: 0,
  activeAccounts: 0,
  cbitPrograms: 4,
  pendingRequests: 0,
})

const mapUserRecord = (u) => ({
  id: u.id,
  name: u.fullName || u.name,
  username: u.email || u.username,
  email: u.email,
  program: u.program || 'All CBIT programs',
  programs: u.programs || [],
  role: u.roleLabel || u.role,
  status: u.statusLabel || u.status,
})

const fetchUsers = async () => {
  isLoading.value = true
  try {
    const { data } = await usersApi.list()
    const all = (data.users || []).map(mapUserRecord)
    users.value = all.filter((u) => u.status === 'Active' || u.status === 'Suspended')
    accountRequests.value = all.filter((u) => u.status === 'Pending')
    if (data.summary) {
      summary.value = data.summary
    }
  } catch (err) {
    toast.error(getApiError(err, 'Failed to load users.'))
  } finally {
    isLoading.value = false
  }
}

onMounted(fetchUsers)

const currentUsers = computed(() =>
  activeTab.value === 'registered' ? users.value : accountRequests.value
)

const filteredUsers = computed(() => {
  const term = searchTerm.value.trim().toLowerCase()
  return currentUsers.value.filter((user) => {
    const matchesSearch =
      !term ||
      user.name.toLowerCase().includes(term) ||
      user.username.toLowerCase().includes(term) ||
      (user.email && user.email.toLowerCase().includes(term))

    const userPrograms =
      user.role === 'AACCUP Accreditor'
        ? user.programs || []
        : [user.program]

    const matchesProgram =
      selectedProgram.value === 'All programs' ||
      userPrograms.includes(selectedProgram.value) ||
      user.program === selectedProgram.value

    const matchesStatus =
      selectedStatus.value === 'All statuses' ||
      user.status === selectedStatus.value

    return matchesSearch && matchesProgram && matchesStatus
  })
})

const openManageModal = (user) => {
  if (user.role !== 'AACCUP Accreditor') {
    toast.info(`Account: ${user.name} (${user.email || user.username})`)
    return
  }

  selectedUser.value = user
  selectedPrograms.value =
    user.programs?.length ? [...user.programs] : user.program ? [user.program] : []
}

const toggleProgram = (program) => {
  if (selectedPrograms.value.includes(program)) {
    selectedPrograms.value = selectedPrograms.value.filter(
      (item) => item !== program
    )
  } else {
    selectedPrograms.value = [...selectedPrograms.value, program]
  }
}

const saveProgramAssignments = async () => {
  if (selectedPrograms.value.length === 0) {
    toast.error('Please assign at least one program.')
    return
  }

  try {
    await usersApi.updatePrograms(selectedUser.value.id, selectedPrograms.value)
    users.value = users.value.map((user) =>
      user.id === selectedUser.value.id
        ? { ...user, programs: [...selectedPrograms.value] }
        : user
    )
    toast.success('Program assignments updated.')
    selectedUser.value = null
    selectedPrograms.value = []
  } catch (err) {
    toast.error(getApiError(err, 'Failed to update program assignments.'))
  }
}
</script>

<template>
  <section class="user-management">
    <div
      v-if="selectedUser"
      class="accreditor-modal-overlay"
      @click="selectedUser = null"
    >
      <div class="accreditor-modal" @click.stop>
        <div class="accreditor-modal-header">
          <div>
            <h3>Manage Program Assignments</h3>
            <p>Select programs this accreditor can access.</p>
          </div>

          <button type="button" @click="selectedUser = null">
            <X :size="20" />
          </button>
        </div>

        <div class="accreditor-user-info">
          <strong>{{ selectedUser.name }}</strong>
          <span>{{ selectedUser.username }}</span>
        </div>

        <div class="accreditor-program-list">
          <label
            v-for="program in ['BSIT', 'BSHM', 'BSHRM', 'BSMM']"
            :key="program"
            class="accreditor-program-option"
          >
            <input
              type="checkbox"
              :checked="selectedPrograms.includes(program)"
              @change="toggleProgram(program)"
            />
            <span>{{ program }}</span>
          </label>
        </div>

        <p>{{ selectedPrograms.length }} program(s) selected</p>

        <div class="accreditor-modal-actions">
          <button type="button" @click="selectedUser = null">
            Cancel
          </button>

          <button type="button" @click="saveProgramAssignments">
            Save Assignments
          </button>
        </div>
      </div>
    </div>

    <!-- PAGE HEADING -->
    <div class="user-management-heading">
      <h2>User Management</h2>
      <p>
        Manage CBIT staff, program assignments, roles, and account access.
      </p>
    </div>

    <!-- SUMMARY CARDS -->
    <div class="user-summary-grid">
      <div class="user-summary-card">
        <span>Registered accounts</span>
        <h3>{{ summary.registeredAccounts }}</h3>
      </div>

      <div class="user-summary-card">
        <span>Active accounts</span>
        <h3>{{ summary.activeAccounts }}</h3>
      </div>

      <div class="user-summary-card">
        <span>CBIT programs</span>
        <h3>{{ summary.cbitPrograms }}</h3>
      </div>

      <div class="user-summary-card">
        <span>Pending requests</span>
        <h3>{{ summary.pendingRequests }}</h3>
      </div>
    </div>

    <!-- MANAGEMENT TABS -->
    <div class="user-management-tabs">
      <button
        type="button"
        :class="activeTab === 'registered' ? 'active' : ''"
        @click="activeTab = 'registered'"
      >
        Registered users
      </button>

      <button
        type="button"
        :class="activeTab === 'requests' ? 'active' : ''"
        @click="activeTab = 'requests'"
      >
        Account requests
      </button>
    </div>

    <!-- SEARCH AND FILTERS -->
    <div class="user-management-filters">
      <input
        type="text"
        placeholder="Search staff or username"
        v-model="searchTerm"
      />

      <select v-model="selectedProgram">
        <option>All programs</option>
        <option>BSIT</option>
        <option>BSHM</option>
        <option>BSHRM</option>
        <option>BSMM</option>
        <option>All CBIT programs</option>
      </select>

      <select v-model="selectedStatus">
        <option>All statuses</option>
        <option>Active</option>
        <option>Suspended</option>
        <option>Pending</option>
      </select>

      <span class="user-password-notice">
        Passwords stay private. Use secure reset links.
      </span>
    </div>

    <!-- USER TABLE -->
    <div class="user-table-wrapper">
      <table class="user-table">
        <thead>
          <tr>
            <th>Name / Username</th>
            <th>Program Assignment</th>
            <th>Role</th>
            <th>Status</th>
            <th>Password</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="isLoading">
            <td colspan="6" class="user-empty-state">
              Loading accounts...
            </td>
          </tr>

          <template v-else-if="filteredUsers.length > 0">
            <tr v-for="user in filteredUsers" :key="user.id || user.username">
              <td>
                <strong>{{ user.name }}</strong>
                <small>{{ user.username }}</small>
              </td>

              <td>
                {{
                  user.role === 'AACCUP Accreditor'
                    ? (user.programs || []).join(', ')
                    : user.program
                }}
              </td>

              <td>{{ user.role }}</td>

              <td>
                <span :class="`user-status ${user.status.toLowerCase()}`">
                  {{ user.status }}
                </span>
              </td>

              <td>
                <span class="user-password-text">
                  Set securely
                </span>
              </td>

              <td>
                <button
                  type="button"
                  class="user-manage-button"
                  @click="openManageModal(user)"
                >
                  {{ activeTab === 'registered' ? 'Manage' : 'Review' }}
                  →
                </button>
              </td>
            </tr>
          </template>

          <tr v-else>
            <td colspan="6" class="user-empty-state">
              No matching accounts found.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
