
import React from 'react';

const BarChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <div>No data available for bar chart</div>;
  }

  const maxValue = Math.max(...data.map(item => item.value));

  return (
    <div className="bar-chart">
      <h3>Bar Chart</h3>
      <div className="bar-chart-container">
        {data.map((item, index) => (
          <div key={index} className="bar-item">
            <div className="bar-label">{item.name}</div>
            <div className="bar-wrapper">
              <div 
                className="bar" 
                style={{ 
                  height: `${(item.value / maxValue) * 200}px`,
                  backgroundColor: `hsl(${index * 50}, 70%, 60%)`
                }}
              />
              <div className="bar-value">{item.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BarChart;
