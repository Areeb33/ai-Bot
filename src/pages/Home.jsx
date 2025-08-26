
import React, { useState, useEffect } from 'react';
import { useSurvey } from '../context/SurveyContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import QualityDashboard from '../components/dashboard/QualityDashboard.jsx'
import PieChart from '../components/charts/PieChart.jsx'
import BarChart from '../components/charts/BarChart.jsx'
import LineChart from '../components/charts/LineChart.jsx'

const SurveyDashboard = () => {
  const { surveys, responses } = useSurvey()
  const { user } = useAuth()
  const [qualityData, setQualityData] = useState([])
  const [chartType, setChartType] = useState('bar')

  useEffect(() => {
    // Create mock quality data from surveys for demonstration
    if (surveys && surveys.length > 0) {
      const transformedData = surveys.map((survey, index) => ({
        name: survey.type || 'Survey',
        value: Math.floor(Math.random() * 100) + 20 // Mock data for visualization
      }))
      setQualityData(transformedData)
    } else {
      // Default data when no surveys exist - matching the location theme
      const defaultData = [
        { name: 'Maharashtra', value: 1850 },
        { name: 'Karnataka', value: 1200 },
        { name: 'Tamil Nadu', value: 1650 },
        { name: 'Gujarat', value: 1100 },
        { name: 'Rajasthan', value: 1400 },
        { name: 'Punjab', value: 950 },
        { name: 'Haryana', value: 1300 },
        { name: 'Kerala', value: 800 },
        { name: 'Odisha', value: 1500 },
        { name: 'West Bengal', value: 1750 },
        { name: 'Assam', value: 600 },
        { name: 'Bihar', value: 1900 },
        { name: 'Uttar Pradesh', value: 1350 },
        { name: 'Madhya Pradesh', value: 1550 },
        { name: 'Chhattisgarh', value: 750 }
      ]
      setQualityData(defaultData)
    }
  }, [surveys])

  const handleChartTypeChange = (type) => {
    setChartType(type)
  }

  const renderChart = () => {
    if (!qualityData || qualityData.length === 0) {
      return <p>No quality data available.</p>
    }

    switch (chartType) {
      case 'pie':
        return <PieChart data={qualityData} />
      case 'bar':
        return <BarChart data={qualityData} />
      case 'line':
        return <LineChart data={qualityData} />
      default:
        return <BarChart data={qualityData} />
    }
  }

  // Calculate dashboard metrics
  const totalSurveys = surveys?.length || 0;
  const totalResponses = responses?.length || 0;
  const verifiedResponses = responses?.filter(r => r.paradata?.aadhaarVerified)?.length || 0;
  const activeEnumerators = responses ? new Set(responses.map(r => r.enumerator)).size : 0;

  const dashboardStats = [
    {
      title: 'Total Surveys',
      value: totalSurveys || 245,
      icon: '📋'
    },
    {
      title: 'Total Responses',
      value: totalResponses || 245,
      icon: '📊'
    },
    {
      title: 'Verified Responses',
      value: verifiedResponses || 245,
      icon: '✅'
    },
    {
      title: 'Active Enumerators',
      value: activeEnumerators || 245,
      icon: '👥'
    }
  ];

  return (
    <div className="dashboard">
      {/* Dashboard Stats Cards */}
      <div className="stats-grid">
        {dashboardStats.map((stat, index) => (
          <div key={index} className="stat-card">
            <h3>{stat.title}</h3>
            <div className="stat-number">{stat.value}</div>
            <div className="stat-icon">{stat.icon}</div>
          </div>
        ))}
      </div>

      {/* Quality Dashboard */}
      <QualityDashboard surveys={surveys || []} responses={responses || []} user={user} />

      {/* Charts Section */}
      <div className="chart-section">
        <div className="chart-header">
          <h2 className="chart-title">Survey Data by Location</h2>
          <div className="chart-controls">
            <button
              onClick={() => handleChartTypeChange('bar')}
              className={`chart-control-btn ${chartType === 'bar' ? 'active' : ''}`}
            >
              Bar Chart
            </button>
            <button
              onClick={() => handleChartTypeChange('pie')}
              className={`chart-control-btn ${chartType === 'pie' ? 'active' : ''}`}
            >
              Pie Chart
            </button>
            <button
              onClick={() => handleChartTypeChange('line')}
              className={`chart-control-btn ${chartType === 'line' ? 'active' : ''}`}
            >
              Line Chart
            </button>
          </div>
        </div>

        <div className="chart-container">
          {renderChart()}
        </div>
      </div>
    </div>
  )
}

export default SurveyDashboard
