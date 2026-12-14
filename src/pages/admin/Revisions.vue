<script setup>
import { computed, ref } from 'vue'
import {
  Eye,
  MessageSquare,
  Clock,
  CheckCircle,
  AlertCircle,
  Search,
  X,
} from 'lucide-vue-next'
import '../../styles/admin/Revisions.css'

const sampleRevisions = [
  {
    id: 1,
    program: 'BSIT',
    area: 'Area I - Vision, Mission, Goals, and Objectives',
    indicator: '1A.6',
    evidence: 'VMGO Meeting Minutes',
    submittedBy: 'Juan Dela Cruz',
    dateRequested: 'November 28, 2026',
    status: 'Revision Required',
    comment:
      'Please upload the complete meeting minutes. The submitted document is missing a signed page.',
    history: [
      'Evidence submitted by faculty.',
      'OQAMS requested a revision.',
    ],
  },
  {
    id: 2,
    program: 'BSHM',
    area: 'Area II - Faculty',
    indicator: '2A.3',
    evidence: 'Faculty Records',
    submittedBy: 'Maria Santos',
    dateRequested: 'November 29, 2026',
    status: 'Resubmitted',
    comment:
      'Please ensure that the faculty records are complete and include the required supporting documents.',
    history: [
      'Evidence submitted by faculty.',
      'OQAMS requested a revision.',
      'Faculty resubmitted the evidence.',
    ],
  },
  {
    id: 3,
    program: 'BSHRM',
    area: 'Area III - Curriculum and Instruction',
    indicator: '3A.2',
    evidence: 'Course Syllabi',
    submittedBy: 'Pedro Garcia',
    dateRequested: 'November 25, 2026',
    status: 'Resolved',
    comment: 'The updated document has been reviewed and accepted.',
    history: [
      'Evidence submitted by faculty.',
      'OQAMS requested a revision.',
      'Faculty resubmitted the evidence.',
      'OQAMS accepted the revised evidence.',
    ],
  },
]

const revisions = ref(sampleRevisions)
const activeTab = ref('All')
const searchTerm = ref('')
const selectedRevision = ref(null)

const pendingCount = computed(
  () => revisions.value.filter((item) => item.status === 'Revision Required').length
)

const resubmittedCount = computed(
  () => revisions.value.filter((item) => item.status === 'Resubmitted').length
)

const resolvedCount = computed(
  () => revisions.value.filter((item) => item.status === 'Resolved').length
)

const filteredRevisions = computed(() => {
  return revisions.value.filter((item) => {
    const matchesTab =
      activeTab.value === 'All' || item.status === activeTab.value

    const matchesSearch = [
      item.program,
      item.area,
      item.indicator,
      item.evidence,
      item.submittedBy,
    ]
      .join(' ')
      .toLowerCase()
      .includes(searchTerm.value.toLowerCase())

    return matchesTab && matchesSearch
  })
})

const markAsResolved = (id) => {
  revisions.value = revisions.value.map((item) =>
    item.id === id
      ? {
          ...item,
          status: 'Resolved',
          comment: 'The revised evidence has been reviewed and accepted.',
          history: [
            ...item.history,
            'OQAMS accepted the revised evidence.',
          ],
        }
      : item
  )

  selectedRevision.value = null
}
</script>

<template>
  <div class="revisions-page">
    <div class="revisions-heading">
      <div>
        <h1>Revisions</h1>
        <p>Monitor evidence that requires correction and resubmission.</p>
      </div>
    </div>

    <div class="revision-summary">
      <div class="revision-summary-card">
        <div class="revision-summary-icon pending">
          <AlertCircle :size="22" />
        </div>
        <div>
          <h3>{{ pendingCount }}</h3>
          <p>Pending Revisions</p>
        </div>
      </div>

      <div class="revision-summary-card">
        <div class="revision-summary-icon resubmitted">
          <Clock :size="22" />
        </div>
        <div>
          <h3>{{ resubmittedCount }}</h3>
          <p>Resubmitted</p>
        </div>
      </div>

      <div class="revision-summary-card">
        <div class="revision-summary-icon resolved">
          <CheckCircle :size="22" />
        </div>
        <div>
          <h3>{{ resolvedCount }}</h3>
          <p>Resolved</p>
        </div>
      </div>
    </div>

    <div class="revisions-content">
      <div class="revisions-toolbar">
        <div class="revision-tabs">
          <button
            v-for="tab in ['All', 'Revision Required', 'Resubmitted', 'Resolved']"
            :key="tab"
            :class="activeTab === tab ? 'active' : ''"
            @click="activeTab = tab"
          >
            {{ tab }}
          </button>
        </div>

        <div class="revision-search">
          <Search :size="18" />
          <input
            type="text"
            placeholder="Search revisions..."
            v-model="searchTerm"
          />
        </div>
      </div>

      <div class="revisions-table-wrapper">
        <table class="revisions-table">
          <thead>
            <tr>
              <th>Program</th>
              <th>Area / Indicator</th>
              <th>Evidence</th>
              <th>Submitted By</th>
              <th>Date Requested</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <template v-if="filteredRevisions.length > 0">
              <tr v-for="item in filteredRevisions" :key="item.id">
                <td>
                  <strong>{{ item.program }}</strong>
                </td>
                <td>
                  <strong>{{ item.indicator }}</strong>
                  <span class="revision-area">{{ item.area }}</span>
                </td>
                <td>{{ item.evidence }}</td>
                <td>{{ item.submittedBy }}</td>
                <td>{{ item.dateRequested }}</td>
                <td>
                  <span
                    :class="`revision-status ${item.status
                      .toLowerCase()
                      .replaceAll(' ', '-')}`"
                  >
                    {{ item.status }}
                  </span>
                </td>
                <td>
                  <button
                    class="revision-view-button"
                    @click="selectedRevision = item"
                  >
                    <Eye :size="16" />
                    View
                  </button>
                </td>
              </tr>
            </template>

            <tr v-else>
              <td colspan="7" class="revision-empty">
                No revision records found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div
      v-if="selectedRevision"
      class="revision-modal-overlay"
      @click="selectedRevision = null"
    >
      <div class="revision-modal" @click.stop>
        <div class="revision-modal-header">
          <div>
            <h2>Revision Details</h2>
            <p>
              {{ selectedRevision.program }} • {{ selectedRevision.indicator }}
            </p>
          </div>
          <button
            class="revision-close-button"
            @click="selectedRevision = null"
          >
            <X :size="20" />
          </button>
        </div>

        <div class="revision-modal-body">
          <div class="revision-detail-grid">
            <div>
              <label>Evidence</label>
              <p>{{ selectedRevision.evidence }}</p>
            </div>
            <div>
              <label>Submitted By</label>
              <p>{{ selectedRevision.submittedBy }}</p>
            </div>
            <div>
              <label>Area</label>
              <p>{{ selectedRevision.area }}</p>
            </div>
            <div>
              <label>Date Requested</label>
              <p>{{ selectedRevision.dateRequested }}</p>
            </div>
          </div>

          <div class="revision-comment-box">
            <h3>
              <MessageSquare :size="17" />
              Review Comments
            </h3>
            <p>{{ selectedRevision.comment }}</p>
          </div>

          <div class="revision-history">
            <h3>Revision History</h3>
            <ol>
              <li
                v-for="(entry, index) in selectedRevision.history"
                :key="index"
              >
                {{ entry }}
              </li>
            </ol>
          </div>
        </div>

        <div class="revision-modal-footer">
          <button
            class="revision-cancel-button"
            @click="selectedRevision = null"
          >
            Close
          </button>

          <button
            v-if="selectedRevision.status === 'Resubmitted'"
            class="revision-resolve-button"
            @click="markAsResolved(selectedRevision.id)"
          >
            <CheckCircle :size="16" />
            Mark as Resolved
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
