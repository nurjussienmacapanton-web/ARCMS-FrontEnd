<script setup>
import { computed, ref, watch } from 'vue'
import {
  Upload,
  FileText,
  ExternalLink,
  X,
  AlertTriangle,
  Filter,
} from 'lucide-vue-next'
import { toast } from 'vue-sonner'
import '../../styles/accreditor/AccreditationChecklist.css'

const props = defineProps({
  initialProgram: {
    type: String,
    default: 'BSIT',
  },
  initialIncompleteOnly: {
    type: Boolean,
    default: false,
  },
})

const initialIndicators = [
  {
    id: '1A.1',
    indicator: 'Vision Statement.',
    att: '1',
    exh: '—',
    rating: '—',
    evidence: 'Vision_statement.pdf',
    status: 'Accepted',
    viewed: 'Yes',
    remarks: 'Accepted by OQAMS',
    area: 'Area I',
  },
  {
    id: '1A.2',
    indicator: 'Mission Statement.',
    att: '1',
    exh: '—',
    rating: '—',
    evidence: 'Mission_statement.pdf',
    status: 'Accepted',
    viewed: 'Yes',
    remarks: 'Matches indicator',
    area: 'Area I',
  },
  {
    id: '1A.3',
    indicator: 'Statement of the Goals of the Academic Unit.',
    att: '1',
    exh: '—',
    rating: '—',
    evidence: 'College_goals.pdf',
    status: 'Accepted',
    viewed: 'Yes',
    remarks: 'Approved copy verified',
    area: 'Area I',
  },
  {
    id: '1A.4',
    indicator: 'Statement of the Program Objectives.',
    att: '1',
    exh: '—',
    rating: '—',
    evidence: 'Program_objectives.pdf',
    status: 'To review',
    viewed: 'No',
    remarks: 'Check program alignment',
    area: 'Area I',
  },
  {
    id: '1A.5',
    indicator: 'Copy of the Charter of the Institution.',
    att: '1',
    exh: '—',
    rating: '—',
    evidence: 'Institution_charter.pdf',
    status: 'Accepted',
    viewed: 'Yes',
    remarks: 'Certified copy',
    area: 'Area I',
  },
  {
    id: '1A.6',
    indicator:
      'Minutes of Meetings on the formulation, review and revision of the VMGO.',
    att: '1',
    exh: '—',
    rating: '—',
    evidence: 'VMGO_minutes.pdf',
    status: 'Revision',
    viewed: 'Yes',
    remarks: 'Missing signed page',
    area: 'Area I',
  },
  {
    id: '1A.7',
    indicator: 'File Copies of Letters of Invitation to Participants.',
    att: '—',
    exh: '—',
    rating: '—',
    evidence: '',
    status: 'Missing',
    viewed: 'No',
    remarks: 'Assigned staff notified',
    area: 'Area I',
  },
  {
    id: '1A.8',
    indicator: 'Attendance Record of Stakeholder-Participants.',
    att: '1',
    exh: '—',
    rating: '—',
    evidence: '',
    status: 'Missing',
    viewed: 'No',
    remarks: 'Assigned staff notified',
    area: 'Area I',
  },
  {
    id: '1A.9',
    indicator: 'Copies of CMOs relevant to VMGO formulation, if any.',
    att: '1',
    exh: '—',
    rating: '—',
    evidence: 'Relevant_CMOs.pdf',
    status: 'To review',
    viewed: 'No',
    remarks: 'Verify applicability',
    area: 'Area I',
  },
]

const selectedProgram = ref(props.initialProgram)
const selectedArea = ref('All 10 areas')
const selectedLevel = ref('Level I')
const showIncompleteOnly = ref(props.initialIncompleteOnly)

watch(
  () => props.initialProgram,
  (val) => {
    selectedProgram.value = val
  }
)

watch(
  () => props.initialIncompleteOnly,
  (val) => {
    showIncompleteOnly.value = val
  }
)

const showUploadPanel = ref(false)
const uploadTarget = ref('1A.4')
const selectedFile = ref(null)

const selectedIndicator = ref(null)

const checklistItems = ref(initialIndicators)

const programs = ['BSIT', 'BSHM', 'BSHRM', 'BSMM']

const incompleteStatuses = ['Missing', 'Revision', 'To review']

const filteredItems = computed(() => {
  return checklistItems.value.filter((item) => {
    const matchesArea =
      selectedArea.value === 'All 10 areas' || item.area === selectedArea.value

    const matchesIncomplete =
      !showIncompleteOnly.value || incompleteStatuses.includes(item.status)

    return matchesArea && matchesIncomplete
  })
})

const linkedCount = computed(
  () => checklistItems.value.filter((item) => item.evidence).length
)
const acceptedCount = computed(
  () => checklistItems.value.filter((item) => item.status === 'Accepted').length
)
const revisionCount = computed(
  () => checklistItems.value.filter((item) => item.status === 'Revision').length
)
const missingCount = computed(
  () => checklistItems.value.filter((item) => item.status === 'Missing').length
)
const reviewCount = computed(
  () => checklistItems.value.filter((item) => item.status === 'To review').length
)
const incompleteCount = computed(
  () =>
    checklistItems.value.filter((item) =>
      incompleteStatuses.includes(item.status)
    ).length
)

const handleFileChange = (event) => {
  selectedFile.value = event.target.files?.[0] || null
}

const handleUpload = () => {
  if (!selectedFile.value) {
    toast.error('Please select a document first.')
    return
  }

  checklistItems.value = checklistItems.value.map((item) =>
    item.id === uploadTarget.value
      ? {
          ...item,
          evidence: selectedFile.value.name,
          status: 'To review',
          viewed: 'No',
          remarks: 'New evidence submitted',
          uploadedFile: selectedFile.value,
        }
      : item
  )

  toast.success('Evidence attached successfully.')

  selectedFile.value = null
  showUploadPanel.value = false
}

const handleViewEvidence = (item) => {
  if (item.uploadedFile) {
    const fileURL = URL.createObjectURL(item.uploadedFile)
    window.open(fileURL, '_blank', 'noopener,noreferrer')
    return
  }

  toast.info('This is a sample evidence filename. No actual file is attached.')
}

const closeUploadPanel = () => {
  showUploadPanel.value = false
  selectedFile.value = null
}
</script>

<template>
  <section class="accreditation-checklist">
    <div class="checklist-breadcrumb">
      Workspace / Accreditation checklist
    </div>

    <div class="checklist-heading">
      <h2>Accreditation Checklist</h2>
      <p>
        Review indicators, linked evidence, remarks, and submission status.
      </p>
    </div>

    <!-- PROGRAM SUMMARY -->
    <div class="checklist-program-summary">
      <div class="checklist-program-info">
        <strong>
          {{
            selectedProgram === 'BSIT'
              ? 'Bachelor of Science in Information Technology'
              : selectedProgram === 'BSHM'
                ? 'Bachelor of Science in Hospitality Management'
                : selectedProgram === 'BSHRM'
                  ? 'Bachelor of Science in Hotel and Restaurant Management'
                  : 'Bachelor of Science in Marketing Management'
          }}
        </strong>

        <small>{{ selectedProgram }} Program</small>
        <span class="checklist-instrument">PSV Instrument</span>
      </div>

      <div class="checklist-program-stats">
        <strong>{{ linkedCount }}/200 linked</strong>
        <small>
          {{ acceptedCount }} accepted ·
          {{ checklistItems.length - acceptedCount }} to review
        </small>
        <span>
          {{ revisionCount }} revisions · {{ missingCount }} missing
        </span>
      </div>
    </div>

    <!-- INCOMPLETE SUMMARY -->
    <div v-if="showIncompleteOnly" class="checklist-incomplete-banner">
      <div>
        <AlertTriangle :size="20" />
        <div>
          <strong>Incomplete Evidence</strong>
          <p>
            Showing indicators marked Missing, Revision, or To review.
          </p>
        </div>
      </div>

      <strong>{{ incompleteCount }} item(s)</strong>

      <button type="button" @click="showIncompleteOnly = false">
        Show all indicators
      </button>
    </div>

    <!-- FILTERS AND ACTIONS -->
    <div class="checklist-toolbar">
      <div class="checklist-filters">
        <select v-model="selectedProgram">
          <option v-for="program in programs" :key="program" :value="program">
            {{ program }}
          </option>
        </select>

        <select v-model="selectedArea">
          <option>All 10 areas</option>
          <option>Area I</option>
          <option>Area II</option>
          <option>Area III</option>
          <option>Area IV</option>
          <option>Area V</option>
          <option>Area VI</option>
          <option>Area VII</option>
          <option>Area VIII</option>
          <option>Area IX</option>
          <option>Area X</option>
        </select>

        <select v-model="selectedLevel">
          <option>Candidate Status</option>
          <option>Level I</option>
          <option>Level II</option>
        </select>
      </div>

      <div class="checklist-actions">
        <button
          type="button"
          :class="`checklist-revision-button ${showIncompleteOnly ? 'selected' : ''}`"
          @click="showIncompleteOnly = !showIncompleteOnly"
        >
          <Filter :size="15" />
          {{ showIncompleteOnly ? 'Show all indicators' : 'View incomplete' }}
        </button>

        <button
          type="button"
          class="checklist-upload-button"
          @click="showUploadPanel = true"
        >
          <Upload :size="15" />
          Upload evidence
        </button>
      </div>
    </div>

    <!-- INCOMPLETE COUNTS -->
    <div v-if="showIncompleteOnly" class="checklist-incomplete-counts">
      <span>Missing: <strong>{{ missingCount }}</strong></span>
      <span>Revision: <strong>{{ revisionCount }}</strong></span>
      <span>To review: <strong>{{ reviewCount }}</strong></span>
    </div>

    <!-- PARAMETER HEADING -->
    <div class="checklist-parameter-heading">
      <h3>
        Parameter 1.A · Statement of Vision, Mission, Goals and Objectives
      </h3>
      <p>
        Workbook columns preserved · Evidence links, review status,
        viewed, and remarks added for OQAMS
      </p>
    </div>

    <!-- CHECKLIST TABLE -->
    <div class="checklist-table-wrapper">
      <table class="checklist-table">
        <thead>
          <tr>
            <th>Code / Indicator</th>
            <th>Att.</th>
            <th>Exh.</th>
            <th>Rating</th>
            <th>Evidence Link</th>
            <th>Review</th>
            <th>Viewed</th>
            <th>Remarks</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          <template v-if="filteredItems.length > 0">
            <tr v-for="item in filteredItems" :key="item.id">
              <td class="checklist-indicator">
                <strong>{{ item.id }}</strong>
                <span>{{ item.indicator }}</span>
              </td>

              <td>{{ item.att }}</td>
              <td>{{ item.exh }}</td>
              <td>{{ item.rating }}</td>

              <td>
                <button
                  v-if="item.evidence"
                  type="button"
                  class="checklist-evidence-link"
                  @click="handleViewEvidence(item)"
                >
                  {{ item.evidence }}
                </button>
                <button
                  v-else
                  type="button"
                  class="checklist-add-evidence"
                  @click="uploadTarget = item.id; showUploadPanel = true"
                >
                  + Add evidence
                </button>
              </td>

              <td>
                <span
                  :class="`checklist-review-status ${item.status
                    .toLowerCase()
                    .replace(' ', '-')}`"
                >
                  {{ item.status }}
                </span>
              </td>

              <td>{{ item.viewed }}</td>

              <td class="checklist-remarks">
                {{ item.remarks }}
              </td>

              <td>
                <button
                  type="button"
                  class="checklist-row-action"
                  title="View indicator details"
                  @click="selectedIndicator = item"
                >
                  <ExternalLink :size="14" />
                </button>
              </td>
            </tr>
          </template>

          <tr v-else>
            <td colspan="9" class="checklist-empty">
              {{
                showIncompleteOnly
                  ? 'No incomplete indicators found for this selection.'
                  : 'No sample indicators available for this area yet.'
              }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="checklist-table-footer">
      <span>{{ filteredItems.length }} indicator(s) displayed</span>

      <span>Official ratings: not entered</span>
    </div>

    <div class="checklist-bottom-note">
      <span>ARCMS · MSU-Naawan · OQAMS</span>
      <span>
        Evidence completeness does not constitute an AACCUP rating.
      </span>
    </div>

    <!-- INDICATOR DETAILS -->
    <div v-if="selectedIndicator" class="checklist-modal-overlay">
      <div class="checklist-upload-modal">
        <div class="checklist-modal-heading">
          <div>
            <h3>Indicator Details</h3>
            <p>{{ selectedIndicator.id }}</p>
          </div>

          <button type="button" @click="selectedIndicator = null">
            <X :size="20" />
          </button>
        </div>

        <strong>{{ selectedIndicator.indicator }}</strong>

        <p>Area: {{ selectedIndicator.area }}</p>

        <p>Status: {{ selectedIndicator.status }}</p>

        <p>
          Evidence: {{ selectedIndicator.evidence || 'No evidence attached' }}
        </p>

        <p>Remarks: {{ selectedIndicator.remarks }}</p>

        <button
          v-if="!selectedIndicator.evidence"
          type="button"
          class="checklist-confirm-upload"
          @click="
            uploadTarget = selectedIndicator.id;
            selectedIndicator = null;
            showUploadPanel = true
          "
        >
          <Upload :size="15" />
          Add Evidence
        </button>
      </div>
    </div>

    <!-- UPLOAD EVIDENCE PANEL -->
    <div v-if="showUploadPanel" class="checklist-modal-overlay">
      <div class="checklist-upload-modal">
        <div class="checklist-modal-heading">
          <div>
            <h3>Upload Evidence</h3>
            <p>Attach a document to a checklist indicator.</p>
          </div>

          <button type="button" @click="closeUploadPanel">
            <X :size="20" />
          </button>
        </div>

        <label for="uploadTarget">
          Select Indicator
        </label>

        <select id="uploadTarget" v-model="uploadTarget">
          <option
            v-for="item in checklistItems"
            :key="item.id"
            :value="item.id"
          >
            {{ item.id }} - {{ item.indicator }}
          </option>
        </select>

        <label for="evidenceFile">
          Supporting Evidence
        </label>

        <input
          id="evidenceFile"
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          @change="handleFileChange"
        />

        <small class="checklist-file-note">
          Accepted formats: PDF, JPG, and PNG.
        </small>

        <div v-if="selectedFile" class="checklist-selected-file">
          <FileText :size="18" />
          <span>{{ selectedFile.name }}</span>
        </div>

        <div class="checklist-modal-actions">
          <button
            type="button"
            class="checklist-cancel-button"
            @click="closeUploadPanel"
          >
            Cancel
          </button>

          <button
            type="button"
            class="checklist-confirm-upload"
            @click="handleUpload"
            :disabled="!selectedFile"
          >
            <Upload :size="15" />
            Attach Evidence
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
