
import { useMemo, useState } from "react";
import "../../styles/faculty/FacultyRatingSheet.css";

const sampleRatings = [
  {
    id: 1,
    area: "Area I",
    indicator: "1.A.6",
    requirement: "Updated Faculty Profile",
    score: 4,
    rating: "Very Satisfactory",
    evaluator: "Accreditation Evaluator",
    date: "2026-12-10",
    comments: "Complete and properly organized supporting documents.",
  },
  {
    id: 2,
    area: "Area II",
    indicator: "2.B.1",
    requirement: "Classroom Documentation",
    score: 5,
    rating: "Outstanding",
    evaluator: "Accreditation Evaluator",
    date: "2026-12-09",
    comments: "Clear documentation with sufficient supporting evidence.",
  },
  {
    id: 3,
    area: "Area III",
    indicator: "3.A.2",
    requirement: "Faculty Development Plan",
    score: 3,
    rating: "Satisfactory",
    evaluator: "Accreditation Evaluator",
    date: "2026-12-08",
    comments: "Additional documentation and improvements are recommended.",
  },
  {
    id: 4,
    area: "Area IV",
    indicator: "4.A.1",
    requirement: "Course Syllabus",
    score: 4,
    rating: "Very Satisfactory",
    evaluator: "Accreditation Evaluator",
    date: "2026-12-07",
    comments: "The syllabus is complete and follows the required format.",
  },
];

export default function FacultyRatingSheet() {
  const [ratings] = useState(sampleRatings);
  const [selectedArea, setSelectedArea] = useState("All Areas");

  const areas = [
    "All Areas",
    ...new Set(ratings.map((item) => item.area)),
  ];

  const filteredRatings = useMemo(() => {
    return selectedArea === "All Areas"
      ? ratings
      : ratings.filter((item) => item.area === selectedArea);
  }, [ratings, selectedArea]);

  const averageScore =
    ratings.reduce((total, item) => total + item.score, 0) /
    (ratings.length || 1);

  const getRatingLabel = (score) => {
    if (score >= 5) return "Outstanding";
    if (score >= 4) return "Very Satisfactory";
    if (score >= 3) return "Satisfactory";
    if (score >= 2) return "Needs Improvement";
    return "Poor";
  };

  return (
    <div className="faculty-rating-page">
      <div className="rating-header">
        <div>
          <h1>Rating Sheet</h1>
          <p>
            Review evaluator ratings, scores, and feedback for your
            submitted evidence.
          </p>
        </div>
      </div>

      <div className="rating-summary">
        <div className="rating-summary-card">
          <span>Total Rated Indicators</span>
          <h2>{ratings.length}</h2>
        </div>

        <div className="rating-summary-card">
          <span>Average Score</span>
          <h2>{averageScore.toFixed(2)} / 5</h2>
        </div>

        <div className="rating-summary-card">
          <span>Overall Rating</span>
          <h2>{getRatingLabel(averageScore)}</h2>
        </div>
      </div>

      <div className="rating-content">
        <div className="rating-toolbar">
          <h2>Evaluation Results</h2>

          <select
            value={selectedArea}
            onChange={(event) => setSelectedArea(event.target.value)}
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
                <th>Score</th>
                <th>Rating</th>
                <th>Evaluation Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredRatings.map((item) => (
                <tr key={item.id}>
                  <td>{item.area}</td>
                  <td>{item.indicator}</td>
                  <td>{item.requirement}</td>
                  <td>
                    <strong>{item.score} / 5</strong>
                  </td>
                  <td>{item.rating}</td>
                  <td>{item.date}</td>
                </tr>
              ))}

              {filteredRatings.length === 0 && (
                <tr>
                  <td colSpan="6" className="rating-empty">
                    No ratings available for this area.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rating-feedback-section">
        <h2>Evaluator Feedback</h2>

        <div className="rating-feedback-list">
          {filteredRatings.map((item) => (
            <div className="rating-feedback-card" key={item.id}>
              <div className="rating-feedback-header">
                <div>
                  <h3>{item.requirement}</h3>
                  <span>
                    {item.area} · {item.indicator}
                  </span>
                </div>

                <strong>{item.score} / 5</strong>
              </div>

              <p>{item.comments}</p>

              <div className="rating-feedback-footer">
                Evaluated by: {item.evaluator}
                <span>{item.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
