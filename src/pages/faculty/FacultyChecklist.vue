<script setup>
import { computed, ref } from 'vue'
import '../../styles/faculty/FacultyChecklist.css'

const sampleChecklist = [
  {
    id: 1,
    area: 'Area I',
    category: 'Faculty Profile',
    indicator: '1.A.1',
    requirement: 'Updated faculty profile',
    status: 'Available',
    evidence: 'Faculty Profile.pdf',
  },
  {
    id: 2,
    area: 'Area I',
    category: 'Faculty Profile',
    indicator: '1.A.2',
    requirement: 'Updated curriculum vitae',
    status: 'Missing',
    evidence: '',
  },
  {
    id: 3,
    area: 'Area II',
    category: 'Instruction',
    indicator: '2.B.1',
    requirement: 'Classroom documentation',
    status: 'Available',
    evidence: 'Classroom Documentation.jpg',
  },
  {
    id: 4,
    area: 'Area III',
    category: 'Faculty Development',
    indicator: '3.A.2',
    requirement: 'Faculty development plan',
    status: 'For Revision',
    evidence: 'Faculty Development Plan.docx',
  },
  {
    id: 5,
    area: 'Area IV',
    category: 'Curriculum',
    indicator: '4.A.1',
    requirement: 'Updated course syllabus',
    status: 'Available',
    evidence: 'Course Syllabus.pdf',
  },
]

const checklist = ref(sampleChecklist)
const searchTerm = ref('')
const selectedArea = ref('All Areas')
const selectedStatus = ref('All Statuses')

const areas = computed(() => [
  'All Areas',
  ...new Set(checklist.value.map((item) => item.area)),
])

const filteredChecklist = computed(() => {
  return checklist.value.filter((item) => {
    const matchesSearch =
      item.requirement.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      item.indicator.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      item.evidence.toLowerCase().includes(searchTerm.value.toLowerCase())

    const matchesArea =
      selectedArea.value === 'All Areas' || item.area === selectedArea.value

    const matchesStatus =
      selectedStatus.value === 'All Statuses' ||
      item.status === selectedStatus.value

    return matchesSearch && matchesArea && matchesStatus
  })
})

const availableCount = computed(
  () => checklist.value.filter((item) => item.status === 'Available').length
)

const missingCount = computed(
  () => checklist.value.filter((item) => item.status === 'Missing').length
)

const revisionCount = computed(
  () => checklist.value.filter((item) => item.status === 'For Revision').length
)

const handleReuse = (id) => {
  checklist.value = checklist.value.map((item) =>
    item.id === id ? { ...item, status: 'Available' } : item
  )
}
</script>

<template>
  <div class="faculty-checklist-page">
    <div class="checklist-header">
      <div>
        <h1>Checklist &amp; Reuse</h1>
        <p>
          Monitor accreditation requirements and identify evidence
          that can be reused.
        </p>
      </div>
    </div>

    <div class="checklist-summary">
      <div class="checklist-summary-card">
        <span>Total Requirements</span>
        <h2>{{ checklist.length }}</h2>
      </div>

      <div class="checklist-summary-card">
        <span>Available Evidence</span>
        <h2>{{ availableCount }}</h2>
      </div>

      <div class="checklist-summary-card">
        <span>Missing Evidence</span>
        <h2>{{ missingCount }}</h2>
      </div>

      <div class="checklist-summary-card">
        <span>For Revision</span>
        <h2>{{ revisionCount }}</h2>
      </div>
    </div>

    <div class="checklist-content">
      <div class="checklist-toolbar">
        <input
          type="text"
          placeholder="Search requirements or evidence..."
          v-model="searchTerm"
        />

        <select v-model="selectedArea">
          <option v-for="area in areas" :key="area" :value="area">
            {{ area }}
          </option>
        </select>

        <select v-model="selectedStatus">
          <option>All Statuses</option>
          <option>Available</option>
          <option>Missing</option>
          <option>For Revision</option>
        </select>
      </div>

      <div class="checklist-table-wrapper">
        <table class="checklist-table">
          <thead>
            <tr>
              <th>Area</th>
              <th>Indicator</th>
              <th>Requirement</th>
              <th>Evidence</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="item in filteredChecklist" :key="item.id">
              <td>{{ item.area }}</td>
              <td>{{ item.indicator }}</td>
              <td>{{ item.requirement }}</td>
              <td>{{ item.evidence || 'No evidence attached' }}</td>
              <td>
                <span
                  :class="`checklist-status ${
                    item.status === 'Available'
                      ? 'checklist-available'
                      : item.status === 'Missing'
                        ? 'checklist-missing'
                        : 'checklist-revision'
                  }`"
                >
                  {{ item.status }}
                </span>
              </td>
              <td>
                <span
                  v-if="item.status === 'Available'"
                  class="checklist-no-action"
                >
                  Available
                </span>
                <span
                  v-else-if="item.status === 'Missing'"
                  class="checklist-no-action"
                >
                  Upload needed
                </span>
                <button
                  v-else
                  class="checklist-reuse-button"
                  @click="handleReuse(item.id)"
                >
                  Mark Reused
                </button>
              </td>
            </tr>

            <tr v-if="filteredChecklist.length === 0">
              <td colspan="6" class="checklist-empty">
                No matching requirements found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
