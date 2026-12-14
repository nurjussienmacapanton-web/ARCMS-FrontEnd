<script setup>
import { computed, ref } from 'vue'
import '../../styles/faculty/FacultyRatingSheet.css'

const sampleRatings = [
  {
    id: 1,
    area: 'Area I',
    indicator: '1.A.6',
    requirement: 'Updated Faculty Profile',
    score: 4,
    rating: 'Very Satisfactory',
    evaluator: 'Accreditation Evaluator',
    date: '2026-12-10',
    comments: 'Complete and properly organized supporting documents.',
  },
  {
    id: 2,
    area: 'Area II',
    indicator: '2.B.1',
    requirement: 'Classroom Documentation',
    score: 5,
    rating: 'Outstanding',
    evaluator: 'Accreditation Evaluator',
    date: '2026-12-09',
    comments: 'Clear documentation with sufficient supporting evidence.',
  },
  {
    id: 3,
    area: 'Area III',
    indicator: '3.A.2',
    requirement: 'Faculty Development Plan',
    score: 3,
    rating: 'Satisfactory',
    evaluator: 'Accreditation Evaluator',
    date: '2026-12-08',
    comments: 'Additional documentation and improvements are recommended.',
  },
  {
    id: 4,
    area: 'Area IV',
    indicator: '4.A.1',
    requirement: 'Course Syllabus',
    score: 4,
    rating: 'Very Satisfactory',
    evaluator: 'Accreditation Evaluator',
    date: '2026-12-07',
    comments: 'The syllabus is complete and follows the required format.',
  },
]

const ratings = ref(sampleRatings)
const selectedArea = ref('All Areas')

const areas = computed(() => [
  'All Areas',
  ...new Set(ratings.value.map((item) => item.area)),
])

const filteredRatings = computed(() => {
  return selectedArea.value === 'All Areas'
    ? ratings.value
    : ratings.value.filter((item) => item.area === selectedArea.value)
})

const averageScore = computed(
  () =>
    ratings.value.reduce((total, item) => total + item.score, 0) /
    (ratings.value.length || 1)
)

const getRatingLabel = (score) => {
  if (score >= 5) return 'Outstanding'
  if (score >= 4) return 'Very Satisfactory'
  if (score >= 3) return 'Satisfactory'
  if (score >= 2) return 'Needs Improvement'
  return 'Poor'
}
</script>

<template>
  <div class="faculty-rating-page">
    <div class="rating-header">
      <div>
        <h1>Rating Sheet</h1>
        <p>
          Review evaluator ratings, scores, and feedback for your
          submitted evidence.
        </p>
      </div>
    </div>

    <div class="rating-summary">
      <div class="rating-summary-card">
        <span>Total Rated Indicators</span>
        <h2>{{ ratings.length }}</h2>
      </div>

      <div class="rating-summary-card">
        <span>Average Score</span>
        <h2>{{ averageScore.toFixed(2) }} / 5</h2>
      </div>

      <div class="rating-summary-card">
        <span>Overall Rating</span>
        <h2>{{ getRatingLabel(averageScore) }}</h2>
      </div>
    </div>

    <div class="rating-content">
      <div class="rating-toolbar">
        <h2>Evaluation Results</h2>

        <select v-model="selectedArea">
          <option v-for="area in areas" :key="area" :value="area">
            {{ area }}
          </option>
        </select>
      </div>

      <div class="rating-table-wrapper">
        <table class="rating-table">
          <thead>
            <tr>
              <th>Area</th>
              <th>Indicator</th>
              <th>Requirement</th>
              <th>Score</th>
              <th>Rating</th>
              <th>Evaluation Date</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="item in filteredRatings" :key="item.id">
              <td>{{ item.area }}</td>
              <td>{{ item.indicator }}</td>
              <td>{{ item.requirement }}</td>
              <td>
                <strong>{{ item.score }} / 5</strong>
              </td>
              <td>{{ item.rating }}</td>
              <td>{{ item.date }}</td>
            </tr>

            <tr v-if="filteredRatings.length === 0">
              <td colspan="6" class="rating-empty">
                No ratings available for this area.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="rating-feedback-section">
      <h2>Evaluator Feedback</h2>

      <div class="rating-feedback-list">
        <div
          v-for="item in filteredRatings"
          :key="item.id"
          class="rating-feedback-card"
        >
          <div class="rating-feedback-header">
            <div>
              <h3>{{ item.requirement }}</h3>
              <span>
                {{ item.area }} · {{ item.indicator }}
              </span>
            </div>

            <strong>{{ item.score }} / 5</strong>
          </div>

          <p>{{ item.comments }}</p>

          <div class="rating-feedback-footer">
            Evaluated by: {{ item.evaluator }}
            <span>{{ item.date }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
