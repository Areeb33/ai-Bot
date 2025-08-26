
import React from 'react';

const PieChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <div>No data available for pie chart</div>;
  }

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="pie-chart">
      <h3>Pie Chart</h3>
      <div className="pie-chart-container">
        {data.map((item, index) => (
          <div key={index} className="pie-item">
            <div className="pie-label">
              {item.name}: {item.value} ({Math.round((item.value / total) * 100)}%)
            </div>
            <div 
              className="pie-bar" 
              style={{ 
                width: `${(item.value / total) * 100}%`,
                backgroundColor: `hsl(${index * 50}, 70%, 60%)`
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PieChart;
