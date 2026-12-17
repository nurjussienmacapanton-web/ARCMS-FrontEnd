<script setup>
import { computed, ref } from 'vue'
import { getStoredUser } from '../../services/api'
import '../../styles/faculty/FacultyRatingSheet.css'

const storedUser = getStoredUser()
const programCode = storedUser?.program || 'BSIT'

const sampleInternalOutcomes = [
  {
    id: 1,
    area: 'Area I',
    areaTitle: 'Vision, Mission, Goals and Objectives',
    indicator: '1A.1',
    requirement: 'Approved University Vision and Mission Statements',
    internalScore: 9,
    score: 4.5,
    outcome: 'Compliant',
    rating: 'Very Satisfactory',
    evaluator: 'OQAMS Internal Evaluation Team',
    date: '2026-12-12',
    comments:
      'Vision and Mission statements are clearly documented, officially approved, and consistently published across handbooks and syllabi.',
  },
  {
    id: 2,
    area: 'Area I',
    areaTitle: 'Vision, Mission, Goals and Objectives',
    indicator: '1A.6',
    requirement: 'Stakeholder Participation in VMGO Review (Meeting Minutes)',
    internalScore: 7,
    score: 3.5,
    outcome: 'Needs Minor Revision',
    rating: 'Satisfactory',
    evaluator: 'OQAMS Internal Evaluation Team',
    date: '2026-12-12',
    comments:
      'Consultation minutes are well-written, but please attach the signed stakeholder attendance sheet before external evaluation.',
  },
  {
    id: 3,
    area: 'Area II',
    areaTitle: 'Faculty',
    indicator: '2A.1',
    requirement: 'Updated Faculty Profile and Academic Qualifications',
    internalScore: 9,
    score: 4.5,
    outcome: 'Compliant',
    rating: 'Very Satisfactory',
    evaluator: 'OQAMS Internal Evaluation Team',
    date: '2026-12-11',
    comments:
      'Complete and properly organized faculty personal data sheets, diplomas, and transcripts.',
  },
  {
    id: 4,
    area: 'Area II',
    areaTitle: 'Faculty',
    indicator: '2B.1',
    requirement: 'Faculty Development Plan and Seminar Certificates',
    internalScore: 8,
    score: 4.0,
    outcome: 'Compliant',
    rating: 'Very Satisfactory',
    evaluator: 'OQAMS Internal Evaluation Team',
    date: '2026-12-10',
    comments:
      'Strong faculty development roadmap; include the latest 2026 training budget summary for completeness.',
  },
  {
    id: 5,
    area: 'Area III',
    areaTitle: 'Curriculum and Instruction',
    indicator: '3A.1',
    requirement: 'CHED-Compliant OBE Course Syllabi Compilation',
    internalScore: 9,
    score: 4.5,
    outcome: 'Compliant',
    rating: 'Very Satisfactory',
    evaluator: 'OQAMS Internal Evaluation Team',
    date: '2026-12-09',
    comments:
      'Course syllabi follow the institutional OBE format and align cleanly with CHED PSG standards.',
  },
  {
    id: 6,
    area: 'Area III',
    areaTitle: 'Curriculum and Instruction',
    indicator: '3B.2',
    requirement: 'Instructional Materials and Assessment Rubrics',
    internalScore: 7,
    score: 3.5,
    outcome: 'Needs Minor Revision',
    rating: 'Satisfactory',
    evaluator: 'OQAMS Internal Evaluation Team',
    date: '2026-12-08',
    comments:
      'Sample exams and TOS are uploaded; add standardized laboratory rubrics for senior-level IT courses.',
  },
  {
    id: 7,
    area: 'Area IV',
    areaTitle: 'Support to Students',
    indicator: '4A.1',
    requirement: 'Student Services and Academic Advising Records',
    internalScore: 9,
    score: 4.5,
    outcome: 'Compliant',
    rating: 'Very Satisfactory',
    evaluator: 'OQAMS Internal Evaluation Team',
    date: '2026-12-07',
    comments:
      'Clear advising logs and student support documentation ready for AACCUP verification.',
  },
]

const ratings = ref(sampleInternalOutcomes)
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

const internalAverage = computed(
  () =>
    ratings.value.reduce((total, item) => total + item.internalScore, 0) /
    (ratings.value.length || 1)
)

const equivalentScore = computed(
  () =>
    ratings.value.reduce((total, item) => total + item.score, 0) /
    (ratings.value.length || 1)
)

const areaOutcomes = computed(() => {
  const grouped = new Map()
  for (const item of ratings.value) {
    if (!grouped.has(item.area)) {
      grouped.set(item.area, {
        area: item.area,
        areaTitle: item.areaTitle,
        scores: [],
        compliantCount: 0,
      })
    }
    const entry = grouped.get(item.area)
    entry.scores.push(item.internalScore)
    if (item.outcome === 'Compliant') entry.compliantCount += 1
  }

  return Array.from(grouped.values()).map((entry) => {
    const avg =
      entry.scores.reduce((sum, s) => sum + s, 0) / (entry.scores.length || 1)
    return {
      area: entry.area,
      areaTitle: entry.areaTitle,
      average: Number(avg.toFixed(2)),
      percent: Math.round((avg / 10) * 100),
      indicatorCount: entry.scores.length,
      status: avg >= 8.5 ? 'Ready' : avg >= 7.5 ? 'On Track' : 'Needs Action',
    }
  })
})

const getRatingLabel = (scoreOutOf10) => {
  if (scoreOutOf10 >= 9.0) return 'Outstanding'
  if (scoreOutOf10 >= 8.0) return 'Very Satisfactory'
  if (scoreOutOf10 >= 7.0) return 'Satisfactory'
  if (scoreOutOf10 >= 5.0) return 'Needs Improvement'
  return 'Poor'
}

const getOutcomeStatus = (scoreOutOf10) => {
  if (scoreOutOf10 >= 8.0) return 'Ready for Assessment'
  if (scoreOutOf10 >= 7.0) return 'For Minor Refinement'
  return 'Action Required'
}
</script>

<template>
  <div class="faculty-rating-page">
    <div class="rating-header">
      <div>
        <h1>Rating Sheet &amp; Internal Rating Outcome</h1>
        <p>
          Review OQAMS internal pre-assessment scores, area readiness averages,
          and evaluator feedback for your program.
        </p>
      </div>
    </div>

    <!-- INTERNAL RATING OUTCOME BANNER -->
    <section class="internal-outcome-banner">
      <div>
        <span class="internal-outcome-eyebrow">OQAMS INTERNAL RATING OUTCOME</span>
        <h2>{{ programCode }} — Candidate Status Pre-Assessment</h2>
        <p>
          Consolidated internal mock evaluation conducted prior to the AACCUP
          survey visit.
        </p>
      </div>

      <div class="internal-outcome-badge-box">
        <span class="internal-outcome-pill">
          {{ getOutcomeStatus(internalAverage) }}
        </span>
        <strong>{{ internalAverage.toFixed(2) }} / 10</strong>
        <small>{{ getRatingLabel(internalAverage) }}</small>
      </div>
    </section>

    <!-- SUMMARY CARDS -->
    <div class="rating-summary">
      <div class="rating-summary-card">
        <span>Total Rated Indicators</span>
        <h2>{{ ratings.length }}</h2>
        <small>Across {{ areaOutcomes.length }} evaluated areas</small>
      </div>

      <div class="rating-summary-card">
        <span>Internal Rating Average</span>
        <h2>{{ internalAverage.toFixed(2) }} / 10</h2>
        <small>OQAMS 10-point internal scale</small>
      </div>

      <div class="rating-summary-card">
        <span>AACCUP Equivalent</span>
        <h2>{{ equivalentScore.toFixed(2) }} / 5</h2>
        <small>Converted 5-point scale</small>
      </div>

      <div class="rating-summary-card">
        <span>Overall Outcome</span>
        <h2>{{ getRatingLabel(internalAverage) }}</h2>
        <small>{{ getOutcomeStatus(internalAverage) }}</small>
      </div>
    </div>

    <!-- AREA-BY-AREA INTERNAL RATING BREAKDOWN -->
    <section class="rating-content">
      <div class="rating-toolbar">
        <div>
          <h2>Area Internal Rating Summary</h2>
          <p class="rating-subtext">
            Average internal scores per AACCUP accreditation area.
          </p>
        </div>
      </div>

      <div class="area-outcome-grid">
        <div
          v-for="areaItem in areaOutcomes"
          :key="areaItem.area"
          class="area-outcome-card"
        >
          <div class="area-outcome-top">
            <div>
              <strong>{{ areaItem.area }}</strong>
              <span>{{ areaItem.areaTitle }}</span>
            </div>
            <span
              :class="`area-outcome-tag ${areaItem.status.toLowerCase().replace(/\s+/g, '-')}`"
            >
              {{ areaItem.status }}
            </span>
          </div>

          <div class="area-outcome-bar-track">
            <div
              class="area-outcome-bar-fill"
              :style="{ width: `${areaItem.percent}%` }"
            />
          </div>

          <div class="area-outcome-meta">
            <span>{{ areaItem.indicatorCount }} indicator(s) rated</span>
            <strong>{{ areaItem.average.toFixed(2) }} / 10</strong>
          </div>
        </div>
      </div>
    </section>

    <!-- INDICATOR EVALUATION RESULTS TABLE -->
    <div class="rating-content">
      <div class="rating-toolbar">
        <div>
          <h2>Indicator Evaluation Results</h2>
          <p class="rating-subtext">
            Detailed indicator ratings from the latest internal evaluation.
          </p>
        </div>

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
              <th>Internal Score</th>
              <th>Equivalent</th>
              <th>Outcome</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="item in filteredRatings" :key="item.id">
              <td>{{ item.area }}</td>
              <td><strong>{{ item.indicator }}</strong></td>
              <td>{{ item.requirement }}</td>
              <td>
                <strong>{{ item.internalScore }} / 10</strong>
              </td>
              <td>{{ item.score.toFixed(1) }} / 5</td>
              <td>
                <span
                  :class="`rating-outcome-pill ${
                    item.outcome === 'Compliant' ? 'compliant' : 'revision'
                  }`"
                >
                  {{ item.outcome }}
                </span>
              </td>
              <td>{{ item.date }}</td>
            </tr>

            <tr v-if="filteredRatings.length === 0">
              <td colspan="7" class="rating-empty">
                No ratings available for this area.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- EVALUATOR FEEDBACK -->
    <div class="rating-feedback-section">
      <h2>OQAMS &amp; Evaluator Remarks</h2>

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
                {{ item.area }} · {{ item.indicator }} · {{ item.rating }}
              </span>
            </div>

            <strong>{{ item.internalScore }} / 10</strong>
          </div>

          <p>{{ item.comments }}</p>

          <div class="rating-feedback-footer">
            <span>Evaluated by: {{ item.evaluator }}</span>
            <span>{{ item.date }}</span>
          </div>
        </div>
      </div>
    </div>

    <p class="rating-demo-note">
      Note: Sample internal rating outcomes are displayed for demonstration
      purposes.
    </p>
  </div>
</template>
