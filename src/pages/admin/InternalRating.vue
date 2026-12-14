<script setup>
import { computed, ref } from 'vue'
import { ClipboardList } from 'lucide-vue-next'
import '../../styles/admin/InternalRating.css'

const programs = ['BSIT', 'BSHM', 'BSHRM', 'BSMM']

const areas = ['Area I']

const parameters = [
  {
    id: '1.A',
    area: 'Area I',
    name: 'Statement of Vision, Mission, Goals and Objectives',
    indicators: [
      { id: '1A.1', name: 'Vision Statement.' },
      { id: '1A.2', name: 'Mission Statement.' },
      { id: '1A.3', name: 'Statement of the Goals of the Academic Unit.' },
      { id: '1A.4', name: 'Statement of the Program Objectives.' },
      { id: '1A.5', name: 'Copy of the Charter of the Institution.' },
      {
        id: '1A.6',
        name: 'Minutes of Meetings on the formulation, review and revision of the VMGO.',
      },
      {
        id: '1A.7',
        name: 'File Copies of Letters of Invitation to Participants.',
      },
      {
        id: '1A.8',
        name: 'Attendance Record of Stakeholder-Participants.',
      },
      {
        id: '1A.9',
        name: 'Copies of CMOs relevant to VMGO formulation, if any.',
      },
    ],
  },
]

const selectedProgram = ref('BSIT')
const selectedArea = ref('Area I')
const selectedParameter = ref('1.A')
const ratings = ref({})
const comments = ref({})

const areaParameters = computed(() =>
  parameters.filter((parameter) => parameter.area === selectedArea.value)
)

const currentParameter = computed(() =>
  parameters.find(
    (parameter) =>
      parameter.id === selectedParameter.value &&
      parameter.area === selectedArea.value
  )
)

const currentIndicators = computed(
  () => currentParameter.value?.indicators || []
)

const ratedIndicators = computed(() =>
  currentIndicators.value.filter(
    (indicator) => ratings.value[`${selectedProgram.value}-${indicator.id}`] > 0
  )
)

const areaAverage = computed(() =>
  ratedIndicators.value.length
    ? ratedIndicators.value.reduce(
        (total, indicator) =>
          total + ratings.value[`${selectedProgram.value}-${indicator.id}`],
        0
      ) / ratedIndicators.value.length
    : 0
)

const programAreaRatings = computed(() => {
  return areas.map((area) => {
    const areaIndicators = parameters
      .filter((parameter) => parameter.area === area)
      .flatMap((parameter) => parameter.indicators)

    const rated = areaIndicators.filter(
      (indicator) =>
        ratings.value[`${selectedProgram.value}-${indicator.id}`] > 0
    )

    const average = rated.length
      ? rated.reduce(
          (total, indicator) =>
            total + ratings.value[`${selectedProgram.value}-${indicator.id}`],
          0
        ) / rated.length
      : 0

    return {
      area,
      average,
      ratedCount: rated.length,
      totalCount: areaIndicators.length,
    }
  })
})

const completedAreas = computed(() =>
  programAreaRatings.value.filter((area) => area.ratedCount > 0)
)

const programAverage = computed(() =>
  completedAreas.value.length
    ? completedAreas.value.reduce((total, area) => total + area.average, 0) /
      completedAreas.value.length
    : 0
)

const handleAreaChange = () => {
  const firstParameter = parameters.find(
    (parameter) => parameter.area === selectedArea.value
  )
  selectedParameter.value = firstParameter?.id || ''
}

const handleRating = (indicatorId, value) => {
  ratings.value = {
    ...ratings.value,
    [`${selectedProgram.value}-${indicatorId}`]: value,
  }
}

const handleComment = (indicatorId, value) => {
  comments.value = {
    ...comments.value,
    [`${selectedProgram.value}-${indicatorId}`]: value,
  }
}

const handleSave = () => {
  window.alert(
    'Ratings are currently stored only in this page session. Backend saving will be added later.'
  )
}
</script>

<template>
  <section class="internal-rating-page">
    <div class="internal-rating-heading">
      <div>
        <span class="internal-rating-breadcrumb">
          Workspace / Internal Rating
        </span>
        <h2>Internal Rating</h2>
        <p>
          Evaluate accreditation indicators and view area and program
          rating summaries.
        </p>
      </div>
    </div>

    <div class="internal-rating-selection">
      <div>
        <label for="rating-program">Select Program</label>
        <select id="rating-program" v-model="selectedProgram">
          <option v-for="program in programs" :key="program" :value="program">
            {{ program }}
          </option>
        </select>
      </div>

      <div>
        <label for="rating-area">Select Area</label>
        <select
          id="rating-area"
          v-model="selectedArea"
          @change="handleAreaChange"
        >
          <option v-for="area in areas" :key="area" :value="area">
            {{ area }}
          </option>
        </select>
      </div>

      <div>
        <label for="rating-parameter">Select Parameter</label>
        <select id="rating-parameter" v-model="selectedParameter">
          <option
            v-for="parameter in areaParameters"
            :key="parameter.id"
            :value="parameter.id"
          >
            Parameter {{ parameter.id }}
          </option>
        </select>
      </div>
    </div>

    <template v-if="currentParameter">
      <div class="internal-rating-parameter-heading">
        <div>
          <span>Selected Parameter</span>
          <h3>
            Parameter {{ currentParameter.id }} — {{ currentParameter.name }}
          </h3>
          <p>{{ selectedProgram }} · {{ selectedArea }}</p>
        </div>
        <ClipboardList :size="28" />
      </div>

      <div class="internal-rating-summary">
        <div class="internal-rating-summary-card">
          <span>Area Overall Rating</span>
          <strong>{{ areaAverage.toFixed(2) }} / 10</strong>
        </div>
        <div class="internal-rating-summary-card">
          <span>Rated Indicators</span>
          <strong>
            {{ ratedIndicators.length }} / {{ currentIndicators.length }}
          </strong>
        </div>
        <div class="internal-rating-summary-card">
          <span>Program Overall Rating</span>
          <strong>{{ programAverage.toFixed(2) }} / 10</strong>
        </div>
      </div>

      <div class="internal-rating-list-heading">
        <div>
          <h3>Indicator Ratings</h3>
          <p>Select a score from 1 to 10 for each indicator.</p>
        </div>
      </div>

      <div class="internal-rating-indicators">
        <article
          v-for="indicator in currentIndicators"
          :key="indicator.id"
          class="internal-rating-indicator"
        >
          <div class="internal-rating-indicator-title">
            <div>
              <strong>{{ indicator.id }}</strong>
              <h4>{{ indicator.name }}</h4>
            </div>
            <span>
              {{
                ratings[`${selectedProgram}-${indicator.id}`]
                  ? `${ratings[`${selectedProgram}-${indicator.id}`]} / 10`
                  : 'Not rated'
              }}
            </span>
          </div>

          <div class="internal-rating-scale">
            <button
              v-for="number in 10"
              :key="number"
              type="button"
              :class="
                ratings[`${selectedProgram}-${indicator.id}`] === number
                  ? 'active'
                  : ''
              "
              @click="handleRating(indicator.id, number)"
            >
              {{ number }}
            </button>
          </div>

          <label :for="`comment-${indicator.id}`">
            Admin Comments / Observations
          </label>
          <textarea
            :id="`comment-${indicator.id}`"
            rows="2"
            :value="comments[`${selectedProgram}-${indicator.id}`] || ''"
            @input="handleComment(indicator.id, $event.target.value)"
            placeholder="Write your assessment comments..."
          />
        </article>
      </div>

      <div class="internal-rating-footer">
        <span>
          {{ ratedIndicators.length }} of {{ currentIndicators.length }} indicators
          rated
        </span>
        <button type="button" @click="handleSave">
          Save Ratings
        </button>
      </div>
    </template>

    <div class="internal-rating-area-results">
      <h3>Area Rating Summary</h3>
      <div
        v-for="area in programAreaRatings"
        :key="area.area"
        class="internal-rating-area-row"
      >
        <div>
          <strong>{{ area.area }}</strong>
          <span>
            {{ area.ratedCount }} / {{ area.totalCount }} indicators rated
          </span>
        </div>
        <strong>{{ area.average.toFixed(2) }} / 10</strong>
      </div>
    </div>

    <div class="internal-rating-program-result">
      <span>{{ selectedProgram }} Program Overall Rating</span>
      <strong>{{ programAverage.toFixed(2) }} / 10</strong>
      <small>
        Based on areas with at least one rated indicator.
      </small>
    </div>
  </section>
</template>
