import { useEffect, useRef } from 'react';

export default function Results({ results }) {
  const ref = useRef(null);

  useEffect(() => {
    if (results && ref.current) {
      setTimeout(() => {
        ref.current.classList.add('visible');
        ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  }, [results]);

  function getPillClass(grade) {
    if (grade >= 75) return '';
    if (grade >= 50) return 'average';
    return 'risk';
  }

  function getPillLabel(grade) {
    if (grade >= 75) return 'On track';
    if (grade >= 50) return 'Average';
    return 'At risk';
  }

  function getCaption(grade) {
    if (grade >= 75) return 'Your profile is consistent with students performing in the top 30%.';
    if (grade >= 50) return 'You are performing near the average. Small habit changes can move the needle.';
    return 'Your current habits suggest a risk of underperforming. Focus on attendance and study hours.';
  }

  if (!results) return null;

  const { grade, recommendation } = results;

  return (
    <div className="results-wrapper" ref={ref}>
      <div className="results-card">
        <div className="results-header">
          <div className="results-header-left">
            <h2>Your Predicted Grade</h2>
            <p>Based on your inputs and academic pattern analysis</p>
          </div>
          <div className="score-badge">
            <div className="score-number">{grade}</div>
            <div className="score-denom">out of 100</div>
          </div>
        </div>

        <div className="results-body">
          <div className="status-row">
            <span className={`pill ${getPillClass(grade)}`}>{getPillLabel(grade)}</span>
            <span className="status-caption">{getCaption(grade)}</span>
          </div>

          <div className="gauge-wrap">
            <div className="gauge-labels">
              <span>0</span>
              <span>Score: {grade} / 100</span>
              <span>100</span>
            </div>
            <div className="gauge-track">
              <div className="gauge-fill" style={{ width: `${grade}%` }} />
            </div>
          </div>

          <div className="reco-block">
            <h3>Recommendation</h3>
            <p className="reco-text">{recommendation}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
