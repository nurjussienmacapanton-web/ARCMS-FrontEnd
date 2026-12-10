
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ClipboardList,
  Star,
} from "lucide-react";
import "../../styles/InternalRating.css";

const programs = ["BSIT", "BSHM", "BSHRM", "BSMM"];

const areas = ["Area I"];

const parameters = [
  {
    id: "1.A",
    area: "Area I",
    name: "Statement of Vision, Mission, Goals and Objectives",
    indicators: [
      { id: "1A.1", name: "Vision Statement." },
      { id: "1A.2", name: "Mission Statement." },
      { id: "1A.3", name: "Statement of the Goals of the Academic Unit." },
      { id: "1A.4", name: "Statement of the Program Objectives." },
      { id: "1A.5", name: "Copy of the Charter of the Institution." },
      {
        id: "1A.6",
        name: "Minutes of Meetings on the formulation, review and revision of the VMGO.",
      },
      {
        id: "1A.7",
        name: "File Copies of Letters of Invitation to Participants.",
      },
      {
        id: "1A.8",
        name: "Attendance Record of Stakeholder-Participants.",
      },
      {
        id: "1A.9",
        name: "Copies of CMOs relevant to VMGO formulation, if any.",
      },
    ],
  },
];

function InternalRating() {
  const [selectedProgram, setSelectedProgram] = useState("BSIT");
  const [selectedArea, setSelectedArea] = useState("Area I");
  const [selectedParameter, setSelectedParameter] = useState("1.A");
  const [ratings, setRatings] = useState({});
  const [comments, setComments] = useState({});

  const currentParameter = parameters.find(
    (parameter) =>
      parameter.id === selectedParameter &&
      parameter.area === selectedArea
  );

  const currentIndicators = currentParameter?.indicators || [];

  const ratedIndicators = currentIndicators.filter(
    (indicator) =>
      ratings[`${selectedProgram}-${indicator.id}`] > 0
  );

  const areaAverage = ratedIndicators.length
    ? ratedIndicators.reduce(
        (total, indicator) =>
          total + ratings[`${selectedProgram}-${indicator.id}`],
        0
      ) / ratedIndicators.length
    : 0;

  const programAreaRatings = useMemo(() => {
    return areas.map((area) => {
      const areaIndicators = parameters
        .filter((parameter) => parameter.area === area)
        .flatMap((parameter) => parameter.indicators);

      const rated = areaIndicators.filter(
        (indicator) =>
          ratings[`${selectedProgram}-${indicator.id}`] > 0
      );

      const average = rated.length
        ? rated.reduce(
            (total, indicator) =>
              total + ratings[`${selectedProgram}-${indicator.id}`],
            0
          ) / rated.length
        : 0;

      return {
        area,
        average,
        ratedCount: rated.length,
        totalCount: areaIndicators.length,
      };
    });
  }, [ratings, selectedProgram]);

  const completedAreas = programAreaRatings.filter(
    (area) => area.ratedCount > 0
  );

  const programAverage = completedAreas.length
    ? completedAreas.reduce(
        (total, area) => total + area.average,
        0
      ) / completedAreas.length
    : 0;

  const handleRating = (indicatorId, value) => {
    setRatings((previous) => ({
      ...previous,
      [`${selectedProgram}-${indicatorId}`]: value,
    }));
  };

  const handleComment = (indicatorId, value) => {
    setComments((previous) => ({
      ...previous,
      [`${selectedProgram}-${indicatorId}`]: value,
    }));
  };

  const handleSave = () => {
    alert(
      "Ratings are currently stored only in this page session. Backend saving will be added later."
    );
  };

  return (
    <section className="internal-rating-page">
      <div className="internal-rating-heading">
        <div>
          <span className="internal-rating-breadcrumb">
            Workspace / Internal Rating
          </span>
          <h2>Internal Rating</h2>
          <p>
            Evaluate accreditation indicators and view area and program
            rating summaries.
          </p>
        </div>
      </div>

      <div className="internal-rating-selection">
        <div>
          <label htmlFor="rating-program">Select Program</label>
          <select
            id="rating-program"
            value={selectedProgram}
            onChange={(event) => setSelectedProgram(event.target.value)}
          >
            {programs.map((program) => (
              <option key={program} value={program}>
                {program}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="rating-area">Select Area</label>
          <select
            id="rating-area"
            value={selectedArea}
            onChange={(event) => {
              setSelectedArea(event.target.value);
              const firstParameter = parameters.find(
                (parameter) => parameter.area === event.target.value
              );
              setSelectedParameter(firstParameter?.id || "");
            }}
          >
            {areas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="rating-parameter">Select Parameter</label>
          <select
            id="rating-parameter"
            value={selectedParameter}
            onChange={(event) => setSelectedParameter(event.target.value)}
          >
            {parameters
              .filter((parameter) => parameter.area === selectedArea)
              .map((parameter) => (
                <option key={parameter.id} value={parameter.id}>
                  Parameter {parameter.id}
                </option>
              ))}
          </select>
        </div>
      </div>

      {currentParameter && (
        <>
          <div className="internal-rating-parameter-heading">
            <div>
              <span>Selected Parameter</span>
              <h3>
                Parameter {currentParameter.id} — {currentParameter.name}
              </h3>
              <p>{selectedProgram} · {selectedArea}</p>
            </div>
            <ClipboardList size={28} />
          </div>

          <div className="internal-rating-summary">
            <div className="internal-rating-summary-card">
              <span>Area Overall Rating</span>
              <strong>{areaAverage.toFixed(2)} / 10</strong>
            </div>
            <div className="internal-rating-summary-card">
              <span>Rated Indicators</span>
              <strong>
                {ratedIndicators.length} / {currentIndicators.length}
              </strong>
            </div>
            <div className="internal-rating-summary-card">
              <span>Program Overall Rating</span>
              <strong>{programAverage.toFixed(2)} / 10</strong>
            </div>
          </div>

          <div className="internal-rating-list-heading">
            <div>
              <h3>Indicator Ratings</h3>
              <p>Select a score from 1 to 10 for each indicator.</p>
            </div>
          </div>

          <div className="internal-rating-indicators">
            {currentIndicators.map((indicator) => {
              const ratingKey = `${selectedProgram}-${indicator.id}`;
              const selectedRating = ratings[ratingKey] || 0;

              return (
                <article
                  className="internal-rating-indicator"
                  key={indicator.id}
                >
                  <div className="internal-rating-indicator-title">
                    <div>
                      <strong>{indicator.id}</strong>
                      <h4>{indicator.name}</h4>
                    </div>
                    <span>
                      {selectedRating
                        ? `${selectedRating} / 10`
                        : "Not rated"}
                    </span>
                  </div>

                  <div className="internal-rating-scale">
                    {Array.from(
                      { length: 10 },
                      (_, index) => index + 1
                    ).map((number) => (
                      <button
                        type="button"
                        key={number}
                        className={
                          selectedRating === number ? "active" : ""
                        }
                        onClick={() =>
                          handleRating(indicator.id, number)
                        }
                      >
                        {number}
                      </button>
                    ))}
                  </div>

                  <label htmlFor={`comment-${indicator.id}`}>
                    Admin Comments / Observations
                  </label>
                  <textarea
                    id={`comment-${indicator.id}`}
                    rows="2"
                    value={comments[ratingKey] || ""}
                    onChange={(event) =>
                      handleComment(indicator.id, event.target.value)
                    }
                    placeholder="Write your assessment comments..."
                  />
                </article>
              );
            })}
          </div>

          <div className="internal-rating-footer">
            <span>
              {ratedIndicators.length} of {currentIndicators.length} indicators
              rated
            </span>
            <button type="button" onClick={handleSave}>
              Save Ratings
            </button>
          </div>
        </>
      )}

      <div className="internal-rating-area-results">
        <h3>Area Rating Summary</h3>
        {programAreaRatings.map((area) => (
          <div className="internal-rating-area-row" key={area.area}>
            <div>
              <strong>{area.area}</strong>
              <span>
                {area.ratedCount} / {area.totalCount} indicators rated
              </span>
            </div>
            <strong>{area.average.toFixed(2)} / 10</strong>
          </div>
        ))}
      </div>

      <div className="internal-rating-program-result">
        <span>{selectedProgram} Program Overall Rating</span>
        <strong>{programAverage.toFixed(2)} / 10</strong>
        <small>
          Based on areas with at least one rated indicator.
        </small>
      </div>
    </section>
  );
}

export default InternalRating;
