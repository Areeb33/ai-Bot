
import React from 'react'
import { useSurvey } from '../context/SurveyContext'
import { useAuth } from '../context/AuthContext'
import QualityDashboard from '../components/dashboard/QualityDashboard'

const Home = ({ onNavigate, onStartSurvey }) => {
  const { surveys, responses } = useSurvey()
  const { user } = useAuth()

  const getSurveyStats = (surveyId) => {
    const surveyResponses = responses.filter(r => r.surveyId === surveyId)
    const avgDuration = surveyResponses.reduce((acc, r) => acc + (r.paradata?.duration || 0), 0) / surveyResponses.length || 0
    
    return {
      totalResponses: surveyResponses.length,
      completionRate: Math.round((surveyResponses.length / 100) * 100) + '%',
      avgTime: `${Math.round(avgDuration / 60)} min`,
      verifiedResponses: surveyResponses.filter(r => r.paradata?.aadhaarVerified).length
    }
  }

  const getZoneStats = () => {
    const zoneResponses = responses.filter(r => r.zone === user.zone)
    return {
      zoneResponses: zoneResponses.length,
      uniqueEnumerators: new Set(responses.map(r => r.enumerator)).size,
      avgAccuracy: '95.2%',
      dataQualityScore: '8.7/10'
    }
  }

  const zoneStats = getZoneStats()

  return (
    <div className="home-page">
      <div className="navigation-cards">
        {(user.role === 'admin' || user.role === 'supervisor') && (
          <button 
            onClick={() => onNavigate('builder')} 
            className="nav-card"
          >
            ➕ Create Survey
          </button>
        )}
        <button 
          onClick={() => onNavigate('dashboard')} 
          className="nav-card"
        >
          📊 Dashboard
        </button>
        <button 
          onClick={() => onNavigate('quality')} 
          className="nav-card"
        >
          🔍 Quality Monitor
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Surveys</h3>
          <div className="stat-number">{surveys.length}</div>
        </div>
        <div className="stat-card">
          <h3>Total Responses</h3>
          <div className="stat-number">{responses.length}</div>
        </div>
        <div className="stat-card">
          <h3>Zone Responses</h3>
          <div className="stat-number">{zoneStats.zoneResponses}</div>
        </div>
        <div className="stat-card">
          <h3>Active Enumerators</h3>
          <div className="stat-number">{zoneStats.uniqueEnumerators}</div>
        </div>
      </div>

      <div className="active-surveys">
        <h3>Active NSS Surveys</h3>
        {surveys.map(survey => {
          const stats = getSurveyStats(survey.id)
          return (
            <div key={survey.id} className="survey-card">
              <h4>{survey.title} ({survey.type})</h4>
              <div className="survey-stats">
                <span>Responses: {stats.totalResponses}</span>
                <span>Completion: {stats.completionRate}</span>
                <span>Avg Time: {stats.avgTime}</span>
                <span>Verified: {stats.verifiedResponses}</span>
              </div>
              <div className="survey-actions">
                <button 
                  onClick={() => onStartSurvey(survey)}
                  className="test-btn"
                >
                  Start Survey
                </button>
                <button className="share-btn">📱 WhatsApp Share</button>
                <button className="analytics-btn">📊 Analytics</button>
                <button className="export-btn">📋 Export Data</button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Home
