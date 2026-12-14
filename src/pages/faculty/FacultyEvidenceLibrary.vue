<script setup>
import { computed, ref } from 'vue'
import '../../styles/faculty/FacultyEvidenceLibrary.css'

const STORAGE_KEY = 'arcmsFacultyEvidence'

const sampleEvidence = [
  {
    id: 1,
    title: 'Faculty Profile',
    filename: 'faculty-profile.pdf',
    area: 'Area I',
    indicator: '1.A.6',
    type: 'PDF',
    date: '2026-12-10',
    status: 'Submitted',
    description: 'Faculty information and professional profiles.',
  },
  {
    id: 2,
    title: 'Classroom Documentation',
    filename: 'classroom-documentation.jpg',
    area: 'Area II',
    indicator: '2.B.1',
    type: 'JPG',
    date: '2026-12-09',
    status: 'Approved',
    description: 'Photographic documentation of classroom facilities.',
  },
  {
    id: 3,
    title: 'Faculty Development Plan',
    filename: 'faculty-development-plan.docx',
    area: 'Area III',
    indicator: '3.A.2',
    type: 'DOCX',
    date: '2026-12-08',
    status: 'For Revision',
    description: 'Faculty training and professional development plan.',
  },
  {
    id: 4,
    title: 'Course Syllabus',
    filename: 'course-syllabus.pdf',
    area: 'Area IV',
    indicator: '4.A.1',
    type: 'PDF',
    date: '2026-12-07',
    status: 'Submitted',
    description: 'Sample course syllabus for the academic program.',
  },
  {
    id: 5,
    title: 'Faculty Research Output',
    filename: 'research-output.pdf',
    area: 'Area III',
    indicator: '3.B.4',
    type: 'PDF',
    date: '2026-12-06',
    status: 'Approved',
    description: 'Documentation of faculty research activities.',
  },
]

const areas = ['All Areas', 'Area I', 'Area II', 'Area III', 'Area IV']
const statuses = ['All Statuses', 'Submitted', 'Approved', 'For Revision']

const loadSavedEvidence = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

const savedEvidence = ref(loadSavedEvidence())
const search = ref('')
const selectedArea = ref('All Areas')
const selectedStatus = ref('All Statuses')
const selectedEvidence = ref(null)

const evidenceRecords = computed(() => [
  ...savedEvidence.value,
  ...sampleEvidence,
])

const approvedCount = computed(
  () => evidenceRecords.value.filter((item) => item.status === 'Approved').length
)
const submittedCount = computed(
  () => evidenceRecords.value.filter((item) => item.status === 'Submitted').length
)
const revisionCount = computed(
  () =>
    evidenceRecords.value.filter((item) => item.status === 'For Revision').length
)

const handleDelete = (id) => {
  const confirmed = window.confirm(
    'Are you sure you want to delete this uploaded evidence?'
  )

  if (!confirmed) return

  const updatedEvidence = savedEvidence.value.filter((item) => item.id !== id)

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEvidence))
  savedEvidence.value = updatedEvidence
  selectedEvidence.value = null
}

const filteredEvidence = computed(() => {
  return evidenceRecords.value.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.value.toLowerCase()) ||
      item.filename.toLowerCase().includes(search.value.toLowerCase()) ||
      item.indicator.toLowerCase().includes(search.value.toLowerCase())

    const matchesArea =
      selectedArea.value === 'All Areas' || item.area === selectedArea.value

    const matchesStatus =
      selectedStatus.value === 'All Statuses' ||
      item.status === selectedStatus.value

    return matchesSearch && matchesArea && matchesStatus
  })
})

const isUploadedItem = (id) =>
  savedEvidence.value.some((saved) => saved.id === id)

const getStatusClass = (status) => {
  if (status === 'Approved') return 'approved'
  if (status === 'For Revision') return 'revision'
  return 'submitted'
}

const getFileIcon = (type) => {
  if (type === 'PDF') return 'PDF'
  if (type === 'DOCX') return 'DOC'
  return 'IMG'
}
</script>

<template>
  <div class="evidence-library-page">
    <div class="library-heading">
      <div>
        <span>BSIT-DS / EVIDENCE MANAGEMENT</span>
        <h2>Evidence Library</h2>
        <p>
          Organize, search, and access your accreditation supporting
          documents.
        </p>
      </div>
    </div>

    <section class="library-summary">
      <div class="library-summary-card">
        <span>Total Evidence</span>
        <strong>{{ evidenceRecords.length }}</strong>
        <small>Available records</small>
      </div>

      <div class="library-summary-card">
        <span>Approved</span>
        <strong>{{ approvedCount }}</strong>
        <small>Approved evidence</small>
      </div>

      <div class="library-summary-card">
        <span>Submitted</span>
        <strong>{{ submittedCount }}</strong>
        <small>Awaiting review</small>
      </div>

      <div class="library-summary-card">
        <span>For Revision</span>
        <strong>{{ revisionCount }}</strong>
        <small>Needs attention</small>
      </div>
    </section>

    <section class="library-content-card">
      <div class="library-content-heading">
        <div>
          <h3>My Evidence Documents</h3>
          <p>Browse your evidence by accreditation area and status.</p>
        </div>
        <span class="library-record-count">
          {{ filteredEvidence.length }} records
        </span>
      </div>

      <div class="library-filters">
        <div class="library-search">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search title, filename, or indicator..."
            v-model="search"
          />
        </div>

        <select
          v-model="selectedArea"
          aria-label="Filter by accreditation area"
        >
          <option v-for="area in areas" :key="area" :value="area">
            {{ area }}
          </option>
        </select>

        <select
          v-model="selectedStatus"
          aria-label="Filter by evidence status"
        >
          <option v-for="status in statuses" :key="status" :value="status">
            {{ status }}
          </option>
        </select>
      </div>

      <div class="library-table-wrapper">
        <table class="library-table">
          <thead>
            <tr>
              <th>Document</th>
              <th>Area / Indicator</th>
              <th>Upload Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="item in filteredEvidence" :key="item.id">
              <td>
                <div class="library-document">
                  <span :class="`library-file-icon ${item.type.toLowerCase()}`">
                    {{ getFileIcon(item.type) }}
                  </span>
                  <div>
                    <strong>{{ item.title }}</strong>
                    <small>{{ item.filename }}</small>
                  </div>
                </div>
              </td>

              <td>
                <strong>{{ item.area }}</strong>
                <small class="library-indicator">{{ item.indicator }}</small>
              </td>

              <td>{{ item.date }}</td>

              <td>
                <span :class="`library-status ${getStatusClass(item.status)}`">
                  {{ item.status }}
                </span>
              </td>

              <td>
                <button
                  type="button"
                  class="library-view-button"
                  @click="selectedEvidence = item"
                >
                  View details
                </button>

                <button
                  v-if="isUploadedItem(item.id)"
                  type="button"
                  class="library-delete-button"
                  @click="handleDelete(item.id)"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>

        <div v-if="filteredEvidence.length === 0" class="library-empty">
          <strong>No evidence found</strong>
          <p>Try changing your search or filters.</p>
        </div>
      </div>
    </section>

    <div
      v-if="selectedEvidence"
      class="library-modal-overlay"
      @click="selectedEvidence = null"
    >
      <section
        class="library-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="library-modal-title"
        @click.stop
      >
        <div class="library-modal-heading">
          <div>
            <span>DOCUMENT DETAILS</span>
            <h3 id="library-modal-title">{{ selectedEvidence.title }}</h3>
          </div>
          <button
            type="button"
            @click="selectedEvidence = null"
            aria-label="Close details"
          >
            ×
          </button>
        </div>

        <div class="library-detail-list">
          <div>
            <span>Filename</span>
            <strong>{{ selectedEvidence.filename }}</strong>
          </div>
          <div>
            <span>Accreditation Area</span>
            <strong>{{ selectedEvidence.area }}</strong>
          </div>
          <div>
            <span>Indicator</span>
            <strong>{{ selectedEvidence.indicator }}</strong>
          </div>
          <div>
            <span>File Type</span>
            <strong>{{ selectedEvidence.type }}</strong>
          </div>
          <div>
            <span>Upload Date</span>
            <strong>{{ selectedEvidence.date }}</strong>
          </div>
          <div>
            <span>Status</span>
            <strong>{{ selectedEvidence.status }}</strong>
          </div>
        </div>

        <div class="library-detail-description">
          <span>Description</span>
          <p>{{ selectedEvidence.description }}</p>
        </div>

        <div class="library-modal-actions">
          <button
            v-if="isUploadedItem(selectedEvidence.id)"
            type="button"
            class="library-delete-button"
            @click="handleDelete(selectedEvidence.id)"
          >
            Delete evidence
          </button>

          <button
            type="button"
            class="library-close-button"
            @click="selectedEvidence = null"
          >
            Close
          </button>
        </div>
      </section>
    </div>

    <p class="library-demo-note">
      Demonstration only: These are sample evidence records. Actual uploaded
      documents will be connected when backend integration is implemented.
    </p>
  </div>
</template>
