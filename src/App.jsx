
import React, { useState } from 'react'
import './App.css'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import { SurveyProvider, useSurvey } from './context/SurveyContext.jsx'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './pages/Home.jsx'
import QualityDashboard from './components/dashboard/QualityDashboard.jsx'

// Login Component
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

// Survey Builder Component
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

// Survey Response Component (simplified for space)
const SurveyResponse = ({ survey, onSubmitResponse, user }) => {
  const [responses, setResponses] = useState({})
  const [isRecording, setIsRecording] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState('en')
  const [location, setLocation] = useState(null)
  const [startTime] = useState(new Date())
  const [aadhaarData, setAadhaarData] = useState(null)

  const handleInputChange = (questionId, value) => {
    setResponses({ ...responses, [questionId]: value })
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
        duration: Math.round((endTime - startTime) / 1000),
        deviceType: navigator.userAgent,
        locationAccuracy: location?.accuracy,
        aadhaarVerified: aadhaarData?.verified || false
      }
    }
    onSubmitResponse(response)
    setResponses({})
  }

  return (
    <div className="survey-response">
      <h2>{survey.title}</h2>
      <p>Survey response form will be rendered here with modular components</p>
      <button onClick={submitResponse} className="submit-btn">
        Submit Response
      </button>
    </div>
  )
}

// Main App Content Component
const AppContent = () => {
  const { user, login } = useAuth()
  const { createSurvey, submitResponse, setSelectedSurvey } = useSurvey()
  const [currentView, setCurrentView] = useState('home')
  const [selectedSurvey, setLocalSelectedSurvey] = useState(null)

  const handleSurveyCreate = (survey) => {
    createSurvey(survey)
    setCurrentView('home')
  }

  const handleResponseSubmit = (response) => {
    submitResponse(response)
    setCurrentView('home')
    alert('Response submitted successfully! / प्रतिक्रिया सफलतापूर्वक जमा की गई!')
  }

  const startSurvey = (survey) => {
    setLocalSelectedSurvey(survey)
    setSelectedSurvey(survey)
    setCurrentView('response')
  }

  if (!user) {
    return <Login onLogin={login} />
  }

  return (
    <MainLayout>
      <div className="app-navigation">
        <nav className="nav-buttons">
          <button 
            onClick={() => setCurrentView('home')} 
            className={currentView === 'home' ? 'active' : ''}
          >
            🏠 Home
          </button>
          {(user.role === 'admin' || user.role === 'supervisor') && (
            <button 
              onClick={() => setCurrentView('builder')} 
              className={currentView === 'builder' ? 'active' : ''}
            >
              ➕ Create Survey
            </button>
          )}
          <button 
            onClick={() => setCurrentView('quality')} 
            className={currentView === 'quality' ? 'active' : ''}
          >
            🔍 Quality Monitor
          </button>
        </nav>
      </div>

      {currentView === 'home' && (
        <Home 
          onNavigate={setCurrentView} 
          onStartSurvey={startSurvey}
        />
      )}
      
      {currentView === 'builder' && (
        <SurveyBuilder onSurveyCreate={handleSurveyCreate} user={user} />
      )}
      
      {currentView === 'quality' && (
        <QualityDashboard surveys={[]} responses={[]} user={user} />
      )}
      
      {currentView === 'response' && selectedSurvey && (
        <SurveyResponse 
          survey={selectedSurvey} 
          onSubmitResponse={handleResponseSubmit}
          user={user}
        />
      )}
    </MainLayout>
  )
}

// Root App Component
export default function App() {
  return (
    <AuthProvider>
      <SurveyProvider>
        <AppContent />
      </SurveyProvider>
    </AuthProvider>
  )
}
