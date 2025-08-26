import React, { useState, useEffect } from 'react';
import { useSurvey } from '../context/SurveyContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import QualityDashboard from '../components/dashboard/QualityDashboard.jsx'
import PieChart from '../components/charts/PieChart'
import BarChart from '../components/charts/BarChart'
import LineChart from '../components/charts/LineChart'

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
      // Default data when no surveys exist
      const defaultData = [
        { name: 'Household', value: 45 },
        { name: 'Employment', value: 32 },
        { name: 'Health', value: 28 },
        { name: 'Education', value: 15 }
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

  return (
    <div className='p-4'>
      <QualityDashboard surveys={surveys || []} responses={responses || []} user={user} />

      <div className='flex flex-col md:flex-row justify-between items-center mb-4'>
        <h2 className='text-2xl font-bold mb-2 md:mb-0'>Sales Quality Overview</h2>
        <div className='flex space-x-2'>
          <button
            onClick={() => handleChartTypeChange('bar')}
            className={`px-4 py-2 rounded-lg ${chartType === 'bar' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          >
            Bar Chart
          </button>
          <button
            onClick={() => handleChartTypeChange('pie')}
            className={`px-4 py-2 rounded-lg ${chartType === 'pie' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          >
            Pie Chart
          </button>
          <button
            onClick={() => handleChartTypeChange('line')}
            className={`px-4 py-2 rounded-lg ${chartType === 'line' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          >
            Line Chart
          </button>
        </div>
      </div>

      <div className='w-full md:w-3/4 mx-auto bg-white p-6 rounded-lg shadow-md'>
        {renderChart()}
      </div>
    </div>
  )
}

export default SurveyDashboard