import React from "react";

const QualityDashboard = ({ surveys = [], responses = [], user = {} }) => {
  const calculateQualityMetrics = () => {
    const totalResponses = responses.length;
    const verifiedResponses = responses.filter(
      (r) => r.paradata?.aadhaarVerified,
    ).length;
    const avgDuration =
      responses.reduce((acc, r) => acc + (r.paradata?.duration || 0), 0) /
        totalResponses || 0;
    const locationCoverage = responses.filter((r) => r.location).length;

    return {
      dataQualityScore: totalResponses > 0 ? (
        (verifiedResponses / totalResponses) * 0.4 +
        (locationCoverage / totalResponses) * 0.3 +
        (avgDuration > 60 ? 0.3 : (avgDuration / 60) * 0.3)
      ).toFixed(1) : '0.0',
      verificationRate: totalResponses > 0 ? ((verifiedResponses / totalResponses) * 100).toFixed(1) : '0.0',
      locationCoverage: totalResponses > 0 ? ((locationCoverage / totalResponses) * 100).toFixed(1) : '0.0',
      avgCompletionTime: totalResponses > 0 ? Math.round(avgDuration / 60) : 0,
    };
  };

  const metrics = calculateQualityMetrics();

  const getDataQualityAlerts = () => {
    const alerts = [];

    if (parseFloat(metrics.verificationRate) < 80) {
      alerts.push({
        type: "warning",
        message: "Aadhaar verification rate below 80%",
      });
    }

    if (parseFloat(metrics.locationCoverage) < 90) {
      alerts.push({
        type: "warning",
        message: "GPS location capture below 90%",
      });
    }

    if (metrics.avgCompletionTime < 2) {
      alerts.push({
        type: "caution",
        message: "Very fast completion times detected - review for quality",
      });
    }

    return alerts;
  };

  const alerts = getDataQualityAlerts();

  return (
    <div className="quality-dashboard">
      <h2>Data Quality Dashboard - {user.zone || 'Zone-A'}</h2>

      <div className="quality-metrics">
        <div className="metric-card">
          <h3>Overall Quality Score</h3>
          <div className="metric-value">{metrics.dataQualityScore}/10</div>
        </div>

        <div className="metric-card">
          <h3>Verification Rate</h3>
          <div className="metric-value">{metrics.verificationRate}%</div>
        </div>

        <div className="metric-card">
          <h3>Location Coverage</h3>
          <div className="metric-value">{metrics.locationCoverage}%</div>
        </div>

        <div className="metric-card">
          <h3>Avg Completion Time</h3>
          <div className="metric-value">{metrics.avgCompletionTime} min</div>
        </div>
      </div>

      {alerts.length > 0 && (
        <div className="quality-alerts">
          <h3>Quality Alerts</h3>
          {alerts.map((alert, index) => (
            <div key={index} className={`alert alert-${alert.type}`}>
              ⚠️ {alert.message}
            </div>
          ))}
        </div>
      )}

      <div className="enumerator-performance">
        <h3>Enumerator Performance</h3>
        <div className="performance-table">
          <div className="table-header">
            <span>Enumerator</span>
            <span>Responses</span>
            <span>Quality Score</span>
            <span>Verification Rate</span>
          </div>
          {responses.length > 0 ? (
            Array.from(new Set(responses.map((r) => r.enumerator))).map(
              (enumerator) => {
                const enumeratorResponses = responses.filter(
                  (r) => r.enumerator === enumerator,
                );
                const verified = enumeratorResponses.filter(
                  (r) => r.paradata?.aadhaarVerified,
                ).length;
                const verificationRate = (
                  (verified / enumeratorResponses.length) *
                  100
                ).toFixed(1);

                return (
                  <div key={enumerator} className="table-row">
                    <span>{enumerator}</span>
                    <span>{enumeratorResponses.length}</span>
                    <span>8.5/10</span>
                    <span>{verificationRate}%</span>
                  </div>
                );
              },
            )
          ) : (
            <div className="table-row">
              <span>No data available</span>
              <span>-</span>
              <span>-</span>
              <span>-</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QualityDashboard;
