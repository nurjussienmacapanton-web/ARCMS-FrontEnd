<script setup>
import { computed, ref } from 'vue'
import {
  Search,
  FileText,
  Eye,
  CheckCircle,
  MessageSquare,
  RotateCcw,
  ClipboardCheck,
} from 'lucide-vue-next'
import '../../styles/admin/EvidenceReview.css'

// Sample records based on the existing Accreditation Checklist.
const evidenceItems = ref([
  {
    id: '1A.1',
    program: 'BSIT',
    area: 'Area I',
    indicator: 'Vision Statement.',
    evidence: 'Vision_statement.pdf',
    status: 'Accepted',
    viewed: 'Yes',
    remarks: 'Accepted by OQAMS',
    annotation: '',
  },
  {
    id: '1A.2',
    program: 'BSIT',
    area: 'Area I',
    indicator: 'Mission Statement.',
    evidence: 'Mission_statement.pdf',
    status: 'Accepted',
    viewed: 'Yes',
    remarks: 'Matches indicator',
    annotation: '',
  },
  {
    id: '1A.4',
    program: 'BSIT',
    area: 'Area I',
    indicator: 'Statement of the Program Objectives.',
    evidence: 'Program_objectives.pdf',
    status: 'To review',
    viewed: 'No',
    remarks: 'Check program alignment',
    annotation: '',
  },
  {
    id: '1A.6',
    program: 'BSIT',
    area: 'Area I',
    indicator:
      'Minutes of Meetings on the formulation, review and revision of the VMGO.',
    evidence: 'VMGO_minutes.pdf',
    status: 'Revision',
    viewed: 'Yes',
    remarks: 'Missing signed page',
    annotation: '',
  },
  {
    id: '1A.7',
    program: 'BSIT',
    area: 'Area I',
    indicator: 'File Copies of Letters of Invitation to Participants.',
    evidence: '',
    status: 'Missing',
    viewed: 'No',
    remarks: 'No evidence submitted',
    annotation: '',
  },
  {
    id: '1A.9',
    program: 'BSIT',
    area: 'Area I',
    indicator: 'Copies of CMOs relevant to VMGO formulation, if any.',
    evidence: 'Relevant_CMOs.pdf',
    status: 'To review',
    viewed: 'No',
    remarks: 'Verify applicability',
    annotation: '',
  },
])

const selectedProgram = ref('All Programs')
const selectedStatus = ref('All Statuses')
const searchTerm = ref('')
const selectedItem = ref(null)
const annotationText = ref('')

const filteredItems = computed(() => {
  return evidenceItems.value.filter((item) => {
    const matchesProgram =
      selectedProgram.value === 'All Programs' ||
      item.program === selectedProgram.value

    const matchesStatus =
      selectedStatus.value === 'All Statuses' ||
      item.status === selectedStatus.value

    const search = searchTerm.value.toLowerCase()

    const matchesSearch =
      item.id.toLowerCase().includes(search) ||
      item.indicator.toLowerCase().includes(search) ||
      item.evidence.toLowerCase().includes(search)

    return matchesProgram && matchesStatus && matchesSearch
  })
})

const pendingCount = computed(
  () => evidenceItems.value.filter((item) => item.status === 'To review').length
)
const acceptedCount = computed(
  () => evidenceItems.value.filter((item) => item.status === 'Accepted').length
)
const revisionCount = computed(
  () => evidenceItems.value.filter((item) => item.status === 'Revision').length
)
const missingCount = computed(
  () => evidenceItems.value.filter((item) => item.status === 'Missing').length
)

const openReview = (item) => {
  selectedItem.value = item
  annotationText.value = item.annotation || ''

  evidenceItems.value = evidenceItems.value.map((record) =>
    record.id === item.id ? { ...record, viewed: 'Yes' } : record
  )
}

const saveAnnotation = () => {
  if (!selectedItem.value) return

  evidenceItems.value = evidenceItems.value.map((item) =>
    item.id === selectedItem.value.id
      ? {
          ...item,
          annotation: annotationText.value.trim(),
          remarks: annotationText.value.trim() || item.remarks,
        }
      : item
  )

  selectedItem.value = {
    ...selectedItem.value,
    annotation: annotationText.value.trim(),
    remarks: annotationText.value.trim() || selectedItem.value.remarks,
  }
}

const updateReviewStatus = (newStatus) => {
  if (!selectedItem.value) return

  evidenceItems.value = evidenceItems.value.map((item) =>
    item.id === selectedItem.value.id
      ? {
          ...item,
          status: newStatus,
          viewed: 'Yes',
          remarks: annotationText.value.trim() || item.remarks,
        }
      : item
  )

  selectedItem.value = null
  annotationText.value = ''
}

const getStatusClass = (status) => {
  return status.toLowerCase().replace(/\s+/g, '-')
}
</script>

<template>
  <section class="evidence-review-page">
    <div class="evidence-review-heading">
      <div>
        <h2>Evidence Review</h2>
        <p>
          Review submitted evidence, provide annotations,
          and monitor evidence compliance.
        </p>
      </div>
    </div>

    <!-- SUMMARY CARDS -->
    <div class="evidence-review-summary">
      <div class="evidence-review-summary-card">
        <span>To Review</span>
        <strong>{{ pendingCount }}</strong>
      </div>

      <div class="evidence-review-summary-card">
        <span>Accepted</span>
        <strong>{{ acceptedCount }}</strong>
      </div>

      <div class="evidence-review-summary-card">
        <span>For Revision</span>
        <strong>{{ revisionCount }}</strong>
      </div>

      <div class="evidence-review-summary-card">
        <span>Missing</span>
        <strong>{{ missingCount }}</strong>
      </div>
    </div>

    <!-- FILTERS -->
    <div class="evidence-review-toolbar">
      <div class="evidence-review-search">
        <Search :size="17" />

        <input
          type="text"
          placeholder="Search indicator or evidence..."
          v-model="searchTerm"
        />
      </div>

      <select v-model="selectedProgram">
        <option>All Programs</option>
        <option>BSIT</option>
        <option>BSHM</option>
        <option>BSHRM</option>
        <option>BSMM</option>
      </select>

      <select v-model="selectedStatus">
        <option>All Statuses</option>
        <option>To review</option>
        <option>Accepted</option>
        <option>Revision</option>
        <option>Missing</option>
      </select>
    </div>

    <!-- EVIDENCE TABLE -->
    <div class="evidence-review-table-card">
      <div class="evidence-review-table-heading">
        <div>
          <h3>Submitted Evidence</h3>
          <p>
            Select a record to inspect and provide an annotation.
          </p>
        </div>

        <span>{{ filteredItems.length }} record(s)</span>
      </div>

      <div class="evidence-review-table-wrapper">
        <table class="evidence-review-table">
          <thead>
            <tr>
              <th>Indicator</th>
              <th>Program</th>
              <th>Evidence File</th>
              <th>Status</th>
              <th>Viewed</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <template v-if="filteredItems.length > 0">
              <tr v-for="item in filteredItems" :key="item.id">
                <td class="evidence-review-indicator">
                  <strong>{{ item.id }}</strong>
                  <span>{{ item.indicator }}</span>
                </td>

                <td>{{ item.program }}</td>

                <td>
                  <span v-if="item.evidence" class="evidence-review-filename">
                    <FileText :size="15" />
                    {{ item.evidence }}
                  </span>
                  <span v-else class="evidence-review-no-file">
                    No file submitted
                  </span>
                </td>

                <td>
                  <span
                    :class="`evidence-review-status ${getStatusClass(item.status)}`"
                  >
                    {{ item.status }}
                  </span>
                </td>

                <td>{{ item.viewed }}</td>

                <td>
                  <button
                    type="button"
                    class="evidence-review-open-button"
                    @click="openReview(item)"
                  >
                    <Eye :size="15" />
                    Review
                  </button>
                </td>
              </tr>
            </template>

            <tr v-else>
              <td colspan="6" class="evidence-review-empty-table">
                No evidence records match your search.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- REVIEW DETAILS MODAL -->
    <div
      v-if="selectedItem"
      class="evidence-review-overlay"
      @click="selectedItem = null"
    >
      <div
        class="evidence-review-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="evidence-review-modal-title"
        @click.stop
      >
        <div class="evidence-review-modal-header">
          <div>
            <span> EVIDENCE REVIEW </span>
            <h3 id="evidence-review-modal-title">
              {{ selectedItem.id }}
            </h3>
          </div>

          <button
            type="button"
            aria-label="Close review"
            @click="selectedItem = null"
          >
            ×
          </button>
        </div>

        <div class="evidence-review-modal-body">
          <div class="evidence-review-detail">
            <span>Program</span>
            <strong>{{ selectedItem.program }}</strong>
          </div>

          <div class="evidence-review-detail">
            <span>Area</span>
            <strong>{{ selectedItem.area }}</strong>
          </div>

          <div class="evidence-review-detail">
            <span>Indicator</span>
            <strong>{{ selectedItem.indicator }}</strong>
          </div>

          <div class="evidence-review-detail">
            <span>Submitted Evidence</span>

            <strong>
              {{ selectedItem.evidence || 'No evidence submitted' }}
            </strong>
          </div>

          <div class="evidence-review-file-notice">
            <FileText :size="19" />

            <p>
              {{
                selectedItem.evidence
                  ? 'This is a sample filename. Actual document preview will be available when the evidence file is connected.'
                  : 'There is no submitted file to inspect for this indicator.'
              }}
            </p>
          </div>

          <label
            class="evidence-review-annotation-label"
            for="evidence-annotation"
          >
            Admin Annotation / Review Remarks
          </label>

          <textarea
            id="evidence-annotation"
            v-model="annotationText"
            placeholder="Write your observations, comments, or required corrections..."
            rows="5"
          />

          <div class="evidence-review-current-status">
            <span>Current Status</span>

            <strong
              :class="`evidence-review-status ${getStatusClass(selectedItem.status)}`"
            >
              {{ selectedItem.status }}
            </strong>
          </div>
        </div>

        <div class="evidence-review-modal-actions">
          <button
            type="button"
            class="evidence-review-save-button"
            @click="saveAnnotation"
          >
            <MessageSquare :size="16" />
            Save Annotation
          </button>

          <button
            type="button"
            class="evidence-review-revision-button"
            :disabled="!selectedItem.evidence"
            @click="updateReviewStatus('Revision')"
          >
            <RotateCcw :size="16" />
            Request Revision
          </button>

          <button
            type="button"
            class="evidence-review-accept-button"
            :disabled="!selectedItem.evidence"
            @click="updateReviewStatus('Accepted')"
          >
            <CheckCircle :size="16" />
            Mark Accepted
          </button>

          <button
            type="button"
            class="evidence-review-pending-button"
            @click="updateReviewStatus('To review')"
          >
            <ClipboardCheck :size="16" />
            Keep for Review
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
