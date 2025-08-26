
import React, { useState, useEffect } from 'react'
import './App.css'

// Login Component
const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({ username: '', password: '' })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      if (credentials.username && credentials.password) {
        const user = {
          id: Date.now(),
          username: credentials.username,
          name: credentials.username.charAt(0).toUpperCase() + credentials.username.slice(1),
          email: `${credentials.username}@example.com`,
          role: 'admin'
        }
        onLogin(user)
      } else {
        alert('Please enter both username and password')
      }
      setIsLoading(false)
    }, 1000)
  }

  const handleDemoLogin = () => {
    const demoUser = {
      id: 1,
      username: 'demo',
      name: 'Demo User',
      email: 'demo@surveyai.com',
      role: 'admin'
    }
    onLogin(demoUser)
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🤖 AI Smart Survey Assistant</h1>
          <p>Please login to continue</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={credentials.username}
              onChange={(e) => setCredentials({...credentials, username: e.target.value})}
              placeholder="Enter your username"
              className="login-input"
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={credentials.password}
              onChange={(e) => setCredentials({...credentials, password: e.target.value})}
              placeholder="Enter your password"
              className="login-input"
            />
          </div>
          
          <button type="submit" disabled={isLoading} className="login-btn">
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        
        <div className="demo-section">
          <p>Or try the demo:</p>
          <button onClick={handleDemoLogin} className="demo-btn">
            🚀 Demo Login
          </button>
        </div>
        
        <div className="login-features">
          <h3>Features:</h3>
          <ul>
            <li>✨ AI-powered survey creation</li>
            <li>🎤 Voice response collection</li>
            <li>🌐 Multi-language support</li>
            <li>📱 WhatsApp integration</li>
            <li>📊 Real-time analytics</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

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
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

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

  const handleLogin = (userData) => {
    setUser(userData)
    setIsAuthenticated(true)
    localStorage.setItem('surveyUser', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    setIsAuthenticated(false)
    setCurrentView('dashboard')
    localStorage.removeItem('surveyUser')
  }

  // Check for existing login on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('surveyUser')
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        setUser(userData)
        setIsAuthenticated(true)
      } catch (error) {
        localStorage.removeItem('surveyUser')
      }
    }
  }, [])

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <h1>🤖 AI Smart Survey Assistant</h1>
          {user && <span className="welcome-text">Welcome, {user.name}!</span>}
        </div>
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
          <div className="user-menu">
            <span className="user-info">👤 {user?.username}</span>
            <button onClick={handleLogout} className="logout-btn">
              🚪 Logout
            </button>
          </div>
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
