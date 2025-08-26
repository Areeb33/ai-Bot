
import React from 'react';

const LineChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <div>No data available for line chart</div>;
  }

  const maxValue = Math.max(...data.map(item => item.value));

  return (
    <div className="line-chart">
      <h3>Line Chart</h3>
      <div className="line-chart-container">
        <svg width="100%" height="300" viewBox="0 0 400 300">
          <polyline
            points={data.map((item, index) => 
              `${(index / (data.length - 1)) * 350 + 25},${250 - (item.value / maxValue) * 200}`
            ).join(' ')}
            fill="none"
            stroke="#667eea"
            strokeWidth="3"
          />
          {data.map((item, index) => (
            <g key={index}>
              <circle
                cx={(index / (data.length - 1)) * 350 + 25}
                cy={250 - (item.value / maxValue) * 200}
                r="4"
                fill="#667eea"
              />
              <text
                x={(index / (data.length - 1)) * 350 + 25}
                y="280"
                textAnchor="middle"
                fontSize="12"
                fill="#666"
              >
                {item.name}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};

export default LineChart;
