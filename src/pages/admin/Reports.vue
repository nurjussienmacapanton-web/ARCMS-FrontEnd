<script setup>
import { ref } from 'vue'
import {
  FileCheck,
  FolderCheck,
  RefreshCw,
  ChartNoAxesColumn,
  Download,
  Eye,
} from 'lucide-vue-next'
import '../../styles/admin/Reports.css'

const selectedProgram = ref('All Programs')
const selectedLevel = ref('All Levels')

const reports = [
  {
    title: 'Accreditation Readiness Report',
    description: 'View the overall accreditation readiness of each program.',
    icon: FileCheck,
    status: 'Available',
  },
  {
    title: 'Evidence Submission Report',
    description: 'Review submitted, missing, and pending evidence.',
    icon: FolderCheck,
    status: 'Available',
  },
  {
    title: 'Revision Report',
    description: 'Monitor evidence requiring revision and resubmission.',
    icon: RefreshCw,
    status: 'Available',
  },
  {
    title: 'Program Progress Report',
    description: 'View the accreditation preparation progress of programs.',
    icon: ChartNoAxesColumn,
    status: 'Available',
  },
]

const handleViewReport = (title) => {
  window.alert(
    `${title}\n\nReport preview will be available in the next development stage.`
  )
}

const handleExport = (title) => {
  window.alert(
    `${title}\n\nExport functionality will be added in a future development stage.`
  )
}
</script>

<template>
  <div class="reports-page">
    <div class="reports-heading">
      <div>
        <h2>Reports</h2>
        <p>Generate and review accreditation monitoring reports.</p>
      </div>
    </div>

    <div class="reports-filters">
      <div class="reports-filter-group">
        <label>Program</label>
        <select v-model="selectedProgram">
          <option>All Programs</option>
          <option>BSIT</option>
          <option>BSHM</option>
          <option>BSHRM</option>
          <option>BSMM</option>
        </select>
      </div>

      <div class="reports-filter-group">
        <label>Accreditation Level</label>
        <select v-model="selectedLevel">
          <option>All Levels</option>
          <option>Candidate Status</option>
          <option>Level I</option>
          <option>Level II</option>
        </select>
      </div>
    </div>

    <div class="reports-section-heading">
      <h3>Available Reports</h3>
      <span>4 Report Types</span>
    </div>

    <div class="reports-grid">
      <div
        v-for="(report, index) in reports"
        :key="index"
        class="report-card"
      >
        <div class="report-card-top">
          <div class="report-icon">
            <component :is="report.icon" :size="22" />
          </div>
          <span class="report-status">{{ report.status }}</span>
        </div>

        <h4>{{ report.title }}</h4>
        <p>{{ report.description }}</p>

        <div class="report-card-actions">
          <button
            class="report-view-button"
            @click="handleViewReport(report.title)"
          >
            <Eye :size="15" />
            View Report
          </button>

          <button
            class="report-export-button"
            @click="handleExport(report.title)"
            title="Export Report"
          >
            <Download :size="16" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
