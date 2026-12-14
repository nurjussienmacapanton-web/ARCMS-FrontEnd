<script setup>
import { computed, ref } from 'vue'
import '../../styles/faculty/FacultyRevisions.css'

const sampleRevisions = [
  {
    id: 1,
    title: 'Faculty Development Plan',
    area: 'Area III',
    indicator: '3.A.2',
    date: '2026-12-10',
    feedback:
      'Please update the development plan and include the activities conducted for the current academic year.',
    status: 'For Revision',
  },
  {
    id: 2,
    title: 'Faculty Profile',
    area: 'Area I',
    indicator: '1.A.6',
    date: '2026-12-08',
    feedback:
      'Please provide a clearer and more recent copy of the faculty profile.',
    status: 'For Revision',
  },
]

const revisions = ref(sampleRevisions)
const selectedRevision = ref(null)

const forRevisionCount = computed(
  () => revisions.value.filter((item) => item.status === 'For Revision').length
)

const resubmittedCount = computed(
  () => revisions.value.filter((item) => item.status === 'Resubmitted').length
)

const handleMarkCompleted = (id) => {
  revisions.value = revisions.value.map((item) =>
    item.id === id ? { ...item, status: 'Resubmitted' } : item
  )

  selectedRevision.value = null
}
</script>

<template>
  <div class="revisions-page">
    <div class="revisions-header">
      <div>
        <h1>Revisions</h1>
        <p>
          Review evaluator feedback and manage evidence that needs correction.
        </p>
      </div>
    </div>

    <div class="revisions-summary">
      <div class="revision-summary-card">
        <span>Total Revisions</span>
        <h2>{{ revisions.length }}</h2>
      </div>

      <div class="revision-summary-card">
        <span>For Revision</span>
        <h2>{{ forRevisionCount }}</h2>
      </div>

      <div class="revision-summary-card">
        <span>Resubmitted</span>
        <h2>{{ resubmittedCount }}</h2>
      </div>
    </div>

    <div class="revisions-content">
      <h2>Evidence Requiring Attention</h2>

      <p v-if="revisions.length === 0" class="revisions-empty">
        No revision requests available.
      </p>

      <div v-else class="revisions-list">
        <div
          v-for="item in revisions"
          :key="item.id"
          class="revision-card"
        >
          <div class="revision-card-top">
            <div>
              <h3>{{ item.title }}</h3>
              <p>
                {{ item.area }} · Indicator {{ item.indicator }}
              </p>
            </div>

            <span
              :class="`revision-status ${
                item.status === 'Resubmitted'
                  ? 'status-resubmitted'
                  : 'status-revision'
              }`"
            >
              {{ item.status }}
            </span>
          </div>

          <div class="revision-feedback">
            <strong>Evaluator Feedback</strong>
            <p>{{ item.feedback }}</p>
          </div>

          <div class="revision-card-bottom">
            <span>Requested: {{ item.date }}</span>

            <button @click="selectedRevision = item">
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="selectedRevision"
      class="revision-modal-overlay"
      @click="selectedRevision = null"
    >
      <div class="revision-modal" @click.stop>
        <h2>Revision Details</h2>

        <div class="revision-detail-row">
          <strong>Evidence:</strong>
          <span>{{ selectedRevision.title }}</span>
        </div>

        <div class="revision-detail-row">
          <strong>Area:</strong>
          <span>{{ selectedRevision.area }}</span>
        </div>

        <div class="revision-detail-row">
          <strong>Indicator:</strong>
          <span>{{ selectedRevision.indicator }}</span>
        </div>

        <div class="revision-detail-row">
          <strong>Requested Date:</strong>
          <span>{{ selectedRevision.date }}</span>
        </div>

        <div class="revision-detail-feedback">
          <strong>Evaluator Feedback</strong>
          <p>{{ selectedRevision.feedback }}</p>
        </div>

        <button
          v-if="selectedRevision.status === 'For Revision'"
          class="revision-complete-button"
          @click="handleMarkCompleted(selectedRevision.id)"
        >
          Mark as Resubmitted
        </button>

        <button
          class="revision-close-button"
          @click="selectedRevision = null"
        >
          Close
        </button>
      </div>
    </div>
  </div>
</template>
