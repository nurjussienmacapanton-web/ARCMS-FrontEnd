<script setup>
import { computed, ref } from 'vue'
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  ClipboardList,
} from 'lucide-vue-next'
import '../../styles/admin/ChecklistAdministration.css'

const areaRomanNumerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

const selectedProgram = ref('BSIT')
const selectedLevel = ref('Candidate Status')
const selectedArea = ref('All Areas')
const searchTerm = ref('')

const indicators = ref([
  {
    id: 1,
    code: 'A.1',
    indicator: 'Sample checklist indicator',
    requirement: 'Sample required evidence description',
    area: 'Area I',
  },
  {
    id: 2,
    code: 'A.2',
    indicator: 'Sample checklist indicator',
    requirement: 'Sample required evidence description',
    area: 'Area I',
  },
  {
    id: 3,
    code: 'B.1',
    indicator: 'Sample checklist indicator',
    requirement: 'Sample required evidence description',
    area: 'Area II',
  },
])

const filteredIndicators = computed(() => {
  return indicators.value.filter((item) => {
    const matchesSearch =
      item.code.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      item.indicator.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      item.requirement.toLowerCase().includes(searchTerm.value.toLowerCase())

    const matchesArea =
      selectedArea.value === 'All Areas' || item.area === selectedArea.value

    return matchesSearch && matchesArea
  })
})

const handleAddIndicator = () => {
  const newIndicator = {
    id: Date.now(),
    code: `NEW-${indicators.value.length + 1}`,
    indicator: 'New checklist indicator',
    requirement: 'Add required evidence description',
    area: selectedArea.value === 'All Areas' ? 'Area I' : selectedArea.value,
  }

  indicators.value = [...indicators.value, newIndicator]
}

const handleEditIndicator = (item) => {
  const updatedIndicator = window.prompt(
    'Enter the checklist indicator:',
    item.indicator
  )

  if (updatedIndicator === null || !updatedIndicator.trim()) return

  const updatedRequirement = window.prompt(
    'Enter the required evidence description:',
    item.requirement
  )

  if (updatedRequirement === null || !updatedRequirement.trim()) return

  indicators.value = indicators.value.map((indicator) =>
    indicator.id === item.id
      ? {
          ...indicator,
          indicator: updatedIndicator.trim(),
          requirement: updatedRequirement.trim(),
        }
      : indicator
  )
}

const handleDeleteIndicator = (id) => {
  const confirmed = window.confirm(
    'Are you sure you want to delete this checklist indicator?'
  )

  if (!confirmed) return

  indicators.value = indicators.value.filter((item) => item.id !== id)
}
</script>

<template>
  <div class="checklist-admin-page">
    <div class="checklist-admin-heading">
      <div>
        <h2>Checklist Administration</h2>
        <p>Manage accreditation checklist indicators and requirements.</p>
      </div>

      <button
        class="checklist-add-button"
        @click="handleAddIndicator"
      >
        <Plus :size="16" />
        Add Indicator
      </button>
    </div>

    <div class="checklist-admin-summary">
      <div class="checklist-summary-icon">
        <ClipboardList :size="23" />
      </div>
      <div>
        <h3>{{ indicators.length }}</h3>
        <p>Total Checklist Indicators</p>
      </div>
    </div>

    <div class="checklist-admin-filters">
      <div class="checklist-admin-filter">
        <label>Program</label>
        <select v-model="selectedProgram">
          <option>BSIT</option>
          <option>BSHM</option>
          <option>BSHRM</option>
          <option>BSMM</option>
        </select>
      </div>

      <div class="checklist-admin-filter">
        <label>Accreditation Level</label>
        <select v-model="selectedLevel">
          <option>Candidate Status</option>
          <option>Level I</option>
          <option>Level II</option>
        </select>
      </div>

      <div class="checklist-admin-filter">
        <label>Area</label>
        <select v-model="selectedArea">
          <option>All Areas</option>
          <option v-for="(roman, index) in areaRomanNumerals" :key="index">
            Area {{ roman }}
          </option>
        </select>
      </div>
    </div>

    <div class="checklist-admin-table-section">
      <div class="checklist-admin-table-heading">
        <div>
          <h3>Checklist Indicators</h3>
          <p>{{ selectedProgram }} | {{ selectedLevel }}</p>
        </div>

        <div class="checklist-admin-search">
          <Search :size="16" />
          <input
            type="text"
            placeholder="Search indicators..."
            v-model="searchTerm"
          />
        </div>
      </div>

      <div class="checklist-admin-table-wrapper">
        <table class="checklist-admin-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Area</th>
              <th>Checklist Indicator</th>
              <th>Required Evidence</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <template v-if="filteredIndicators.length > 0">
              <tr v-for="item in filteredIndicators" :key="item.id">
                <td>{{ item.code }}</td>
                <td>{{ item.area }}</td>
                <td>{{ item.indicator }}</td>
                <td>{{ item.requirement }}</td>
                <td>
                  <div class="checklist-admin-actions">
                    <button
                      class="checklist-edit-button"
                      @click="handleEditIndicator(item)"
                      title="Edit indicator"
                    >
                      <Pencil :size="15" />
                    </button>

                    <button
                      class="checklist-delete-button"
                      @click="handleDeleteIndicator(item.id)"
                      title="Delete indicator"
                    >
                      <Trash2 :size="15" />
                    </button>
                  </div>
                </td>
              </tr>
            </template>

            <tr v-else>
              <td colspan="5" class="checklist-admin-empty">
                No checklist indicators found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
