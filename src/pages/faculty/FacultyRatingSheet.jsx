import { useMemo, useState } from 'react'
import { getStoredUser } from '../../services/api'
import '../../styles/faculty/FacultyRatingSheet.css'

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

export default function FacultyRatingSheet() {
  const storedUser = getStoredUser()
  const programCode = storedUser?.program || 'BSIT'

  const [ratings] = useState(sampleInternalOutcomes)
  const [selectedArea, setSelectedArea] = useState('All Areas')

  const areas = useMemo(
    () => ['All Areas', ...new Set(ratings.map((item) => item.area))],
    [ratings]
  )

  const filteredRatings = useMemo(
    () =>
      selectedArea === 'All Areas'
        ? ratings
        : ratings.filter((item) => item.area === selectedArea),
    [ratings, selectedArea]
  )

  const internalAverage = useMemo(
    () =>
      ratings.reduce((total, item) => total + item.internalScore, 0) /
      (ratings.length || 1),
    [ratings]
  )

  const equivalentScore = useMemo(
    () =>
      ratings.reduce((total, item) => total + item.score, 0) /
      (ratings.length || 1),
    [ratings]
  )

  const areaOutcomes = useMemo(() => {
    const grouped = new Map()
    for (const item of ratings) {
      if (!grouped.has(item.area)) {
        grouped.set(item.area, {
          area: item.area,
          areaTitle: item.areaTitle,
          scores: [],
        })
      }
      grouped.get(item.area).scores.push(item.internalScore)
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
  }, [ratings])

  return (
    <div className="faculty-rating-page">
      <div className="rating-header">
        <div>
          <h1>Rating Sheet &amp; Internal Rating Outcome</h1>
          <p>
            Review OQAMS internal pre-assessment scores, area readiness
            averages, and evaluator feedback for your program.
          </p>
        </div>
      </div>

      <section className="internal-outcome-banner">
        <div>
          <span className="internal-outcome-eyebrow">
            OQAMS INTERNAL RATING OUTCOME
          </span>
          <h2>{programCode} — Candidate Status Pre-Assessment</h2>
          <p>
            Consolidated internal mock evaluation conducted prior to the AACCUP
            survey visit.
          </p>
        </div>

        <div className="internal-outcome-badge-box">
          <span className="internal-outcome-pill">
            {getOutcomeStatus(internalAverage)}
          </span>
          <strong>{internalAverage.toFixed(2)} / 10</strong>
          <small>{getRatingLabel(internalAverage)}</small>
        </div>
      </section>

      <div className="rating-summary">
        <div className="rating-summary-card">
          <span>Total Rated Indicators</span>
          <h2>{ratings.length}</h2>
          <small>Across {areaOutcomes.length} evaluated areas</small>
        </div>

        <div className="rating-summary-card">
          <span>Internal Rating Average</span>
          <h2>{internalAverage.toFixed(2)} / 10</h2>
          <small>OQAMS 10-point internal scale</small>
        </div>

        <div className="rating-summary-card">
          <span>AACCUP Equivalent</span>
          <h2>{equivalentScore.toFixed(2)} / 5</h2>
          <small>Converted 5-point scale</small>
        </div>

        <div className="rating-summary-card">
          <span>Overall Outcome</span>
          <h2>{getRatingLabel(internalAverage)}</h2>
          <small>{getOutcomeStatus(internalAverage)}</small>
        </div>
      </div>

      <section className="rating-content">
        <div className="rating-toolbar">
          <div>
            <h2>Area Internal Rating Summary</h2>
            <p className="rating-subtext">
              Average internal scores per AACCUP accreditation area.
            </p>
          </div>
        </div>

        <div className="area-outcome-grid">
          {areaOutcomes.map((areaItem) => (
            <div key={areaItem.area} className="area-outcome-card">
              <div className="area-outcome-top">
                <div>
                  <strong>{areaItem.area}</strong>
                  <span>{areaItem.areaTitle}</span>
                </div>
                <span
                  className={`area-outcome-tag ${areaItem.status
                    .toLowerCase()
                    .replace(/\s+/g, '-')}`}
                >
                  {areaItem.status}
                </span>
              </div>

              <div className="area-outcome-bar-track">
                <div
                  className="area-outcome-bar-fill"
                  style={{ width: `${areaItem.percent}%` }}
                />
              </div>

              <div className="area-outcome-meta">
                <span>{areaItem.indicatorCount} indicator(s) rated</span>
                <strong>{areaItem.average.toFixed(2)} / 10</strong>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="rating-content">
        <div className="rating-toolbar">
          <div>
            <h2>Indicator Evaluation Results</h2>
            <p className="rating-subtext">
              Detailed indicator ratings from the latest internal evaluation.
            </p>
          </div>

          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
          >
            {areas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>

        <div className="rating-table-wrapper">
          <table className="rating-table">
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
              {filteredRatings.map((item) => (
                <tr key={item.id}>
                  <td>{item.area}</td>
                  <td>
                    <strong>{item.indicator}</strong>
                  </td>
                  <td>{item.requirement}</td>
                  <td>
                    <strong>{item.internalScore} / 10</strong>
                  </td>
                  <td>{item.score.toFixed(1)} / 5</td>
                  <td>
                    <span
                      className={`rating-outcome-pill ${
                        item.outcome === 'Compliant' ? 'compliant' : 'revision'
                      }`}
                    >
                      {item.outcome}
                    </span>
                  </td>
                  <td>{item.date}</td>
                </tr>
              ))}

              {filteredRatings.length === 0 && (
                <tr>
                  <td colSpan={7} className="rating-empty">
                    No ratings available for this area.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rating-feedback-section">
        <h2>OQAMS &amp; Evaluator Remarks</h2>

        <div className="rating-feedback-list">
          {filteredRatings.map((item) => (
            <div key={item.id} className="rating-feedback-card">
              <div className="rating-feedback-header">
                <div>
                  <h3>{item.requirement}</h3>
                  <span>
                    {item.area} · {item.indicator} · {item.rating}
                  </span>
                </div>

                <strong>{item.internalScore} / 10</strong>
              </div>

              <p>{item.comments}</p>

              <div className="rating-feedback-footer">
                <span>Evaluated by: {item.evaluator}</span>
                <span>{item.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="rating-demo-note">
        Note: Sample internal rating outcomes are displayed for demonstration
        purposes.
      </p>
    </div>
  )
}
