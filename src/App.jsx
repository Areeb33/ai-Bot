
import React, { useState, useEffect } from 'react'
import './App.css'

// Survey Builder Component
const SurveyBuilder = ({ onSurveyCreate }) => {
  const [surveyTitle, setSurveyTitle] = useState('')
  const [questions, setQuestions] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState({ text: '', type: 'text', required: false })

  const addQuestion = () => {
    if (currentQuestion.text.trim()) {
      setQuestions([...questions, { ...currentQuestion, id: Date.now() }])
      setCurrentQuestion({ text: '', type: 'text', required: false })
    }
  }

  const createSurvey = () => {
    if (surveyTitle && questions.length > 0) {
      const survey = {
        id: Date.now(),
        title: surveyTitle,
        questions,
        responses: [],
        createdAt: new Date().toISOString()
      }
      onSurveyCreate(survey)
      setSurveyTitle('')
      setQuestions([])
    }
  }

  return (
    <div className="survey-builder">
      <h2>Survey Builder</h2>
      <div className="form-group">
        <input
          type="text"
          placeholder="Survey Title"
          value={surveyTitle}
          onChange={(e) => setSurveyTitle(e.target.value)}
          className="survey-input"
        />
      </div>
      
      <div className="question-builder">
        <h3>Add Questions</h3>
        <input
          type="text"
          placeholder="Question text"
          value={currentQuestion.text}
          onChange={(e) => setCurrentQuestion({...currentQuestion, text: e.target.value})}
          className="survey-input"
        />
        
        <select
          value={currentQuestion.type}
          onChange={(e) => setCurrentQuestion({...currentQuestion, type: e.target.value})}
          className="survey-select"
        >
          <option value="text">Text</option>
          <option value="voice">Voice</option>
          <option value="multiple-choice">Multiple Choice</option>
          <option value="rating">Rating</option>
        </select>
        
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={currentQuestion.required}
            onChange={(e) => setCurrentQuestion({...currentQuestion, required: e.target.checked})}
          />
          Required
        </label>
        
        <button onClick={addQuestion} className="add-btn">Add Question</button>
      </div>

      {questions.length > 0 && (
        <div className="questions-preview">
          <h3>Questions Preview:</h3>
          {questions.map((q, index) => (
            <div key={q.id} className="question-item">
              <span>{index + 1}. {q.text} ({q.type}) {q.required && '*'}</span>
            </div>
          ))}
        </div>
      )}

      <button onClick={createSurvey} className="create-survey-btn" disabled={!surveyTitle || questions.length === 0}>
        Create Survey
      </button>
    </div>
  )
}

// Survey Response Component
const SurveyResponse = ({ survey, onSubmitResponse }) => {
  const [responses, setResponses] = useState({})
  const [isRecording, setIsRecording] = useState(false)

  const handleInputChange = (questionId, value) => {
    setResponses({ ...responses, [questionId]: value })
  }

  const startVoiceRecording = (questionId) => {
    setIsRecording(questionId)
    // Simulate voice recording
    setTimeout(() => {
      const mockTranscription = "This is a mock voice response converted to text"
      handleInputChange(questionId, mockTranscription)
      setIsRecording(false)
    }, 2000)
  }

  const submitResponse = () => {
    const response = {
      id: Date.now(),
      surveyId: survey.id,
      responses,
      timestamp: new Date().toISOString(),
      language: 'en' // Default to English
    }
    onSubmitResponse(response)
    setResponses({})
  }

  return (
    <div className="survey-response">
      <h2>{survey.title}</h2>
      <div className="questions">
        {survey.questions.map((question) => (
          <div key={question.id} className="question-container">
            <label className="question-label">
              {question.text} {question.required && <span className="required">*</span>}
            </label>
            
            {question.type === 'text' && (
              <input
                type="text"
                value={responses[question.id] || ''}
                onChange={(e) => handleInputChange(question.id, e.target.value)}
                className="response-input"
              />
            )}
            
            {question.type === 'voice' && (
              <div className="voice-input">
                <button
                  onClick={() => startVoiceRecording(question.id)}
                  disabled={isRecording === question.id}
                  className="voice-btn"
                >
                  {isRecording === question.id ? '🎤 Recording...' : '🎤 Record Voice Answer'}
                </button>
                {responses[question.id] && (
                  <div className="transcription">
                    Transcribed: {responses[question.id]}
                  </div>
                )}
              </div>
            )}
            
            {question.type === 'rating' && (
              <div className="rating-input">
                {[1,2,3,4,5].map(rating => (
                  <button
                    key={rating}
                    onClick={() => handleInputChange(question.id, rating)}
                    className={`rating-btn ${responses[question.id] === rating ? 'selected' : ''}`}
                  >
                    {rating}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      
      <button onClick={submitResponse} className="submit-btn">
        Submit Response
      </button>
    </div>
  )
}

// Dashboard Component
const Dashboard = ({ surveys, responses }) => {
  const getSurveyStats = (surveyId) => {
    const surveyResponses = responses.filter(r => r.surveyId === surveyId)
    return {
      totalResponses: surveyResponses.length,
      completionRate: '85%', // Mock data
      avgTime: '2.5 min' // Mock data
    }
  }

  return (
    <div className="dashboard">
      <h2>Survey Dashboard</h2>
      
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
          <h3>Languages Supported</h3>
          <div className="stat-number">10+</div>
        </div>
      </div>

      <div className="surveys-list">
        <h3>Active Surveys</h3>
        {surveys.map(survey => {
          const stats = getSurveyStats(survey.id)
          return (
            <div key={survey.id} className="survey-card">
              <h4>{survey.title}</h4>
              <div className="survey-stats">
                <span>Responses: {stats.totalResponses}</span>
                <span>Completion: {stats.completionRate}</span>
                <span>Avg Time: {stats.avgTime}</span>
              </div>
              <div className="survey-actions">
                <button className="share-btn">📱 Share on WhatsApp</button>
                <button className="analytics-btn">📊 View Analytics</button>
              </div>
            </div>
          )
        })}
      </div>

      {responses.length > 0 && (
        <div className="recent-responses">
          <h3>Recent Responses</h3>
          {responses.slice(-5).map(response => (
            <div key={response.id} className="response-item">
              <span>Survey ID: {response.surveyId}</span>
              <span>Time: {new Date(response.timestamp).toLocaleString()}</span>
              <span>Language: {response.language}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// Main App Component
export default function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [surveys, setSurveys] = useState([])
  const [responses, setResponses] = useState([])
  const [selectedSurvey, setSelectedSurvey] = useState(null)

  // Load sample data on mount
  useEffect(() => {
    const sampleSurvey = {
      id: 1,
      title: 'Customer Satisfaction Survey',
      questions: [
        { id: 1, text: 'How satisfied are you with our service?', type: 'rating', required: true },
        { id: 2, text: 'Any additional feedback?', type: 'voice', required: false }
      ],
      createdAt: new Date().toISOString()
    }
    setSurveys([sampleSurvey])
  }, [])

  const handleSurveyCreate = (survey) => {
    setSurveys([...surveys, survey])
    setCurrentView('dashboard')
  }

  const handleResponseSubmit = (response) => {
    setResponses([...responses, response])
    setCurrentView('dashboard')
    alert('Response submitted successfully!')
  }

  const startSurvey = (survey) => {
    setSelectedSurvey(survey)
    setCurrentView('response')
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🤖 AI Smart Survey Assistant</h1>
        <nav className="nav-buttons">
          <button 
            onClick={() => setCurrentView('dashboard')} 
            className={currentView === 'dashboard' ? 'active' : ''}
          >
            📊 Dashboard
          </button>
          <button 
            onClick={() => setCurrentView('builder')} 
            className={currentView === 'builder' ? 'active' : ''}
          >
            ➕ Create Survey
          </button>
        </nav>
      </header>

      <main className="app-content">
        {currentView === 'dashboard' && (
          <div>
            <Dashboard surveys={surveys} responses={responses} />
            {surveys.length > 0 && (
              <div className="test-survey">
                <h3>Test Your Surveys</h3>
                {surveys.map(survey => (
                  <button 
                    key={survey.id}
                    onClick={() => startSurvey(survey)}
                    className="test-btn"
                  >
                    Test: {survey.title}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
        
        {currentView === 'builder' && (
          <SurveyBuilder onSurveyCreate={handleSurveyCreate} />
        )}
        
        {currentView === 'response' && selectedSurvey && (
          <SurveyResponse 
            survey={selectedSurvey} 
            onSubmitResponse={handleResponseSubmit}
          />
        )}
      </main>
    </div>
  )
}
