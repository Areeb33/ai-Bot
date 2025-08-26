
import React, { useState, useEffect } from 'react'
import './App.css'

// Login Component with Enumerator Support
const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({ username: '', password: '', role: 'enumerator' })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    setTimeout(() => {
      if (credentials.username && credentials.password) {
        const user = {
          id: Date.now(),
          username: credentials.username,
          name: credentials.username.charAt(0).toUpperCase() + credentials.username.slice(1),
          email: `${credentials.username}@nss.gov.in`,
          role: credentials.role,
          zone: 'Zone-A',
          district: 'Sample District'
        }
        onLogin(user)
      } else {
        alert('कृपया username और password दोनों दर्ज करें')
      }
      setIsLoading(false)
    }, 1000)
  }

  const handleDemoLogin = () => {
    const demoUser = {
      id: 1,
      username: 'nss_demo',
      name: 'NSS Enumerator',
      email: 'demo@nss.gov.in',
      role: 'admin',
      zone: 'Zone-Demo',
      district: 'Demo District'
    }
    onLogin(demoUser)
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🇮🇳 NSS AI Survey System</h1>
          <p>National Sample Survey - Digital Platform</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={credentials.username}
              onChange={(e) => setCredentials({...credentials, username: e.target.value})}
              placeholder="NSS Username दर्ज करें"
              className="login-input"
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={credentials.password}
              onChange={(e) => setCredentials({...credentials, password: e.target.value})}
              placeholder="Password दर्ज करें"
              className="login-input"
            />
          </div>

          <div className="form-group">
            <label>Role</label>
            <select
              value={credentials.role}
              onChange={(e) => setCredentials({...credentials, role: e.target.value})}
              className="login-input"
            >
              <option value="enumerator">Enumerator</option>
              <option value="supervisor">Supervisor</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          
          <button type="submit" disabled={isLoading} className="login-btn">
            {isLoading ? 'Login हो रहा है...' : 'Login'}
          </button>
        </form>
        
        <div className="demo-section">
          <p>Demo के लिए:</p>
          <button onClick={handleDemoLogin} className="demo-btn">
            🚀 Demo Login
          </button>
        </div>
        
        <div className="login-features">
          <h3>NSS Digital Features:</h3>
          <ul>
            <li>📋 No-code survey builder</li>
            <li>🆔 Aadhaar/ID based data prepopulation</li>
            <li>🌐 Multi-language support (Hindi/English/Regional)</li>
            <li>📱 WhatsApp & Voice integration</li>
            <li>📍 GPS location tracking</li>
            <li>📊 Real-time validation & monitoring</li>
            <li>🔐 Data privacy & security compliance</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

// Enhanced Survey Builder with NSS Features
const SurveyBuilder = ({ onSurveyCreate, user }) => {
  const [surveyTitle, setSurveyTitle] = useState('')
  const [surveyType, setSurveyType] = useState('household')
  const [questions, setQuestions] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState({ 
    text: '', 
    textHindi: '',
    type: 'text', 
    required: false,
    validationRules: '',
    skipLogic: ''
  })

  const addQuestion = () => {
    if (currentQuestion.text.trim()) {
      setQuestions([...questions, { ...currentQuestion, id: Date.now() }])
      setCurrentQuestion({ 
        text: '', 
        textHindi: '',
        type: 'text', 
        required: false,
        validationRules: '',
        skipLogic: ''
      })
    }
  }

  const createSurvey = () => {
    if (surveyTitle && questions.length > 0) {
      const survey = {
        id: Date.now(),
        title: surveyTitle,
        type: surveyType,
        questions,
        responses: [],
        createdAt: new Date().toISOString(),
        createdBy: user.username,
        zone: user.zone,
        district: user.district,
        status: 'active',
        languages: ['en', 'hi']
      }
      onSurveyCreate(survey)
      setSurveyTitle('')
      setQuestions([])
    }
  }

  const nssQuestionTemplates = [
    { text: "Household Head Name", textHindi: "घर के मुखिया का नाम", type: "text" },
    { text: "Aadhaar Number", textHindi: "आधार संख्या", type: "text" },
    { text: "Monthly Income", textHindi: "मासिक आय", type: "number" },
    { text: "Education Level", textHindi: "शिक्षा का स्तर", type: "multiple-choice" },
    { text: "Employment Status", textHindi: "रोजगार की स्थिति", type: "multiple-choice" }
  ]

  return (
    <div className="survey-builder">
      <h2>NSS Survey Builder</h2>
      
      <div className="form-group">
        <label>Survey Title / सर्वे शीर्षक</label>
        <input
          type="text"
          placeholder="NSS Survey Title"
          value={surveyTitle}
          onChange={(e) => setSurveyTitle(e.target.value)}
          className="survey-input"
        />
      </div>

      <div className="form-group">
        <label>Survey Type / सर्वे प्रकार</label>
        <select
          value={surveyType}
          onChange={(e) => setSurveyType(e.target.value)}
          className="survey-input"
        >
          <option value="household">Household Survey</option>
          <option value="employment">Employment Survey</option>
          <option value="consumption">Consumption Expenditure</option>
          <option value="health">Health Survey</option>
          <option value="education">Education Survey</option>
        </select>
      </div>
      
      <div className="question-builder">
        <h3>Add Questions / प्रश्न जोड़ें</h3>
        
        <div className="template-questions">
          <h4>NSS Standard Questions:</h4>
          {nssQuestionTemplates.map((template, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuestion({...currentQuestion, ...template})}
              className="template-btn"
            >
              {template.text} / {template.textHindi}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Question in English"
          value={currentQuestion.text}
          onChange={(e) => setCurrentQuestion({...currentQuestion, text: e.target.value})}
          className="survey-input"
        />

        <input
          type="text"
          placeholder="प्रश्न हिंदी में"
          value={currentQuestion.textHindi}
          onChange={(e) => setCurrentQuestion({...currentQuestion, textHindi: e.target.value})}
          className="survey-input"
        />
        
        <select
          value={currentQuestion.type}
          onChange={(e) => setCurrentQuestion({...currentQuestion, type: e.target.value})}
          className="survey-select"
        >
          <option value="text">Text / टेक्स्ट</option>
          <option value="number">Number / संख्या</option>
          <option value="voice">Voice / आवाज़</option>
          <option value="multiple-choice">Multiple Choice / बहुविकल्पीय</option>
          <option value="rating">Rating / रेटिंग</option>
          <option value="date">Date / तारीख</option>
          <option value="location">GPS Location / स्थान</option>
        </select>

        <input
          type="text"
          placeholder="Validation Rules (e.g., min:18, max:100)"
          value={currentQuestion.validationRules}
          onChange={(e) => setCurrentQuestion({...currentQuestion, validationRules: e.target.value})}
          className="survey-input"
        />
        
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={currentQuestion.required}
            onChange={(e) => setCurrentQuestion({...currentQuestion, required: e.target.checked})}
          />
          Required / आवश्यक
        </label>
        
        <button onClick={addQuestion} className="add-btn">Add Question / प्रश्न जोड़ें</button>
      </div>

      {questions.length > 0 && (
        <div className="questions-preview">
          <h3>Questions Preview:</h3>
          {questions.map((q, index) => (
            <div key={q.id} className="question-item">
              <span>{index + 1}. {q.text} / {q.textHindi} ({q.type}) {q.required && '*'}</span>
            </div>
          ))}
        </div>
      )}

      <button onClick={createSurvey} className="create-survey-btn" disabled={!surveyTitle || questions.length === 0}>
        Create NSS Survey / सर्वे बनाएं
      </button>
    </div>
  )
}

// Enhanced Survey Response with NSS Features
const SurveyResponse = ({ survey, onSubmitResponse, user }) => {
  const [responses, setResponses] = useState({})
  const [isRecording, setIsRecording] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState('en')
  const [location, setLocation] = useState(null)
  const [startTime] = useState(new Date())
  const [aadhaarData, setAadhaarData] = useState(null)

  // Get current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy
          })
        },
        (error) => console.log('Location access denied')
      )
    }
  }, [])

  const handleInputChange = (questionId, value) => {
    setResponses({ ...responses, [questionId]: value })
  }

  const handleAadhaarLookup = async (aadhaarNumber) => {
    // Simulate Aadhaar data fetch
    if (aadhaarNumber.length === 12) {
      const mockData = {
        name: "राम कुमार",
        age: 35,
        gender: "Male",
        address: "Sample Address, District",
        verified: true
      }
      setAadhaarData(mockData)
      
      // Auto-populate related fields
      survey.questions.forEach(q => {
        if (q.text.toLowerCase().includes('name')) {
          handleInputChange(q.id, mockData.name)
        }
        if (q.text.toLowerCase().includes('age')) {
          handleInputChange(q.id, mockData.age)
        }
      })
    }
  }

  const startVoiceRecording = (questionId) => {
    setIsRecording(questionId)
    setTimeout(() => {
      const mockTranscriptions = {
        'en': "This is a mock voice response in English",
        'hi': "यह हिंदी में एक नकली आवाज़ प्रतिक्रिया है"
      }
      handleInputChange(questionId, mockTranscriptions[currentLanguage])
      setIsRecording(false)
    }, 2000)
  }

  const submitResponse = () => {
    const endTime = new Date()
    const response = {
      id: Date.now(),
      surveyId: survey.id,
      responses,
      timestamp: new Date().toISOString(),
      language: currentLanguage,
      enumerator: user.username,
      zone: user.zone,
      district: user.district,
      location: location,
      paradata: {
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString(),
        duration: Math.round((endTime - startTime) / 1000), // seconds
        deviceType: navigator.userAgent,
        locationAccuracy: location?.accuracy,
        aadhaarVerified: aadhaarData?.verified || false
      }
    }
    onSubmitResponse(response)
    setResponses({})
  }

  const getQuestionText = (question) => {
    return currentLanguage === 'hi' && question.textHindi ? question.textHindi : question.text
  }

  return (
    <div className="survey-response">
      <div className="survey-header">
        <h2>{survey.title}</h2>
        <div className="survey-controls">
          <select
            value={currentLanguage}
            onChange={(e) => setCurrentLanguage(e.target.value)}
            className="language-select"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
          </select>
          {location && (
            <span className="location-info">
              📍 Location: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
            </span>
          )}
        </div>
      </div>

      <div className="aadhaar-section">
        <h3>Aadhaar Verification / आधार सत्यापन</h3>
        <input
          type="text"
          placeholder="Enter 12-digit Aadhaar number"
          maxLength="12"
          onChange={(e) => {
            if (e.target.value.length === 12) {
              handleAadhaarLookup(e.target.value)
            }
          }}
          className="aadhaar-input"
        />
        {aadhaarData && (
          <div className="aadhaar-data">
            <p>✅ Verified: {aadhaarData.name} (Age: {aadhaarData.age})</p>
          </div>
        )}
      </div>

      <div className="questions">
        {survey.questions.map((question) => (
          <div key={question.id} className="question-container">
            <label className="question-label">
              {getQuestionText(question)} {question.required && <span className="required">*</span>}
            </label>
            
            {question.type === 'text' && (
              <input
                type="text"
                value={responses[question.id] || ''}
                onChange={(e) => handleInputChange(question.id, e.target.value)}
                className="response-input"
                placeholder={currentLanguage === 'hi' ? 'उत्तर दर्ज करें' : 'Enter your answer'}
              />
            )}

            {question.type === 'number' && (
              <input
                type="number"
                value={responses[question.id] || ''}
                onChange={(e) => handleInputChange(question.id, e.target.value)}
                className="response-input"
                placeholder={currentLanguage === 'hi' ? 'संख्या दर्ज करें' : 'Enter number'}
              />
            )}
            
            {question.type === 'voice' && (
              <div className="voice-input">
                <button
                  onClick={() => startVoiceRecording(question.id)}
                  disabled={isRecording === question.id}
                  className="voice-btn"
                >
                  {isRecording === question.id ? 
                    (currentLanguage === 'hi' ? '🎤 रिकॉर्डिंग...' : '🎤 Recording...') : 
                    (currentLanguage === 'hi' ? '🎤 आवाज़ रिकॉर्ड करें' : '🎤 Record Voice Answer')
                  }
                </button>
                {responses[question.id] && (
                  <div className="transcription">
                    Transcribed: {responses[question.id]}
                  </div>
                )}
              </div>
            )}

            {question.type === 'location' && (
              <div className="location-capture">
                {location ? (
                  <div className="location-display">
                    📍 Lat: {location.latitude.toFixed(6)}, Long: {location.longitude.toFixed(6)}
                    <button onClick={() => handleInputChange(question.id, `${location.latitude},${location.longitude}`)}>
                      Use Current Location
                    </button>
                  </div>
                ) : (
                  <p>Getting location...</p>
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

            {question.type === 'multiple-choice' && (
              <div className="multiple-choice">
                {['Option 1', 'Option 2', 'Option 3'].map((option, index) => (
                  <label key={index} className="radio-option">
                    <input
                      type="radio"
                      name={`question_${question.id}`}
                      value={option}
                      onChange={(e) => handleInputChange(question.id, e.target.value)}
                    />
                    {option}
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      
      <button onClick={submitResponse} className="submit-btn">
        {currentLanguage === 'hi' ? 'प्रतिक्रिया जमा करें' : 'Submit Response'}
      </button>
    </div>
  )
}

// Enhanced Dashboard with NSS Analytics
const Dashboard = ({ surveys, responses, user }) => {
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
      avgAccuracy: '95.2%', // Mock data
      dataQualityScore: '8.7/10' // Mock data
    }
  }

  const zoneStats = getZoneStats()

  return (
    <div className="dashboard">
      <h2>NSS Survey Dashboard - {user.zone}</h2>
      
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
        <div className="stat-card">
          <h3>Data Quality</h3>
          <div className="stat-number">{zoneStats.dataQualityScore}</div>
        </div>
        <div className="stat-card">
          <h3>GPS Accuracy</h3>
          <div className="stat-number">{zoneStats.avgAccuracy}</div>
        </div>
      </div>

      <div className="surveys-list">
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
                <button className="share-btn">📱 WhatsApp Share</button>
                <button className="analytics-btn">📊 Analytics</button>
                <button className="export-btn">📋 Export Data</button>
              </div>
            </div>
          )
        })}
      </div>

      {responses.length > 0 && (
        <div className="recent-responses">
          <h3>Recent Responses with Paradata</h3>
          {responses.slice(-5).map(response => (
            <div key={response.id} className="response-item">
              <div className="response-main">
                <span>Survey: {response.surveyId}</span>
                <span>Enumerator: {response.enumerator}</span>
                <span>Duration: {response.paradata?.duration}s</span>
              </div>
              <div className="response-meta">
                <span>📍 Location: {response.location ? 'Captured' : 'Not available'}</span>
                <span>🆔 Aadhaar: {response.paradata?.aadhaarVerified ? 'Verified' : 'Not verified'}</span>
                <span>🌐 Language: {response.language}</span>
              </div>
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

  // Load NSS sample data
  useEffect(() => {
    const nssSampleSurveys = [
      {
        id: 1,
        title: 'NSS 79th Round - Household Consumption',
        type: 'consumption',
        questions: [
          { id: 1, text: 'Monthly Household Income', textHindi: 'मासिक घरेलू आय', type: 'number', required: true },
          { id: 2, text: 'Food Expenditure per month', textHindi: 'प्रति माह भोजन पर खर्च', type: 'number', required: true },
          { id: 3, text: 'Household Size', textHindi: 'परिवार का आकार', type: 'number', required: true },
          { id: 4, text: 'Any feedback about survey process?', textHindi: 'सर्वे प्रक्रिया के बारे में कोई प्रतिक्रिया?', type: 'voice', required: false }
        ],
        createdAt: new Date().toISOString(),
        status: 'active',
        languages: ['en', 'hi']
      }
    ]
    setSurveys(nssSampleSurveys)
  }, [])

  const handleSurveyCreate = (survey) => {
    setSurveys([...surveys, survey])
    setCurrentView('dashboard')
  }

  const handleResponseSubmit = (response) => {
    setResponses([...responses, response])
    setCurrentView('dashboard')
    alert('Response submitted successfully! / प्रतिक्रिया सफलतापूर्वक जमा की गई!')
  }

  const startSurvey = (survey) => {
    setSelectedSurvey(survey)
    setCurrentView('response')
  }

  const handleLogin = (userData) => {
    setUser(userData)
    setIsAuthenticated(true)
    localStorage.setItem('nssUser', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    setIsAuthenticated(false)
    setCurrentView('dashboard')
    localStorage.removeItem('nssUser')
  }

  // Check for existing login
  useEffect(() => {
    const savedUser = localStorage.getItem('nssUser')
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        setUser(userData)
        setIsAuthenticated(true)
      } catch (error) {
        localStorage.removeItem('nssUser')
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
          <h1>🇮🇳 NSS AI Survey System</h1>
          <span className="welcome-text">Welcome, {user.name} | {user.zone} | {user.role}</span>
        </div>
        <nav className="nav-buttons">
          <button 
            onClick={() => setCurrentView('dashboard')} 
            className={currentView === 'dashboard' ? 'active' : ''}
          >
            📊 Dashboard
          </button>
          {(user.role === 'admin' || user.role === 'supervisor') && (
            <button 
              onClick={() => setCurrentView('builder')} 
              className={currentView === 'builder' ? 'active' : ''}
            >
              ➕ Create Survey
            </button>
          )}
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
            <Dashboard surveys={surveys} responses={responses} user={user} />
            {surveys.length > 0 && (
              <div className="test-survey">
                <h3>Conduct Survey / सर्वे संचालित करें</h3>
                {surveys.map(survey => (
                  <button 
                    key={survey.id}
                    onClick={() => startSurvey(survey)}
                    className="test-btn"
                  >
                    Start: {survey.title}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
        
        {currentView === 'builder' && (
          <SurveyBuilder onSurveyCreate={handleSurveyCreate} user={user} />
        )}
        
        {currentView === 'response' && selectedSurvey && (
          <SurveyResponse 
            survey={selectedSurvey} 
            onSubmitResponse={handleResponseSubmit}
            user={user}
          />
        )}
      </main>
    </div>
  )
}
