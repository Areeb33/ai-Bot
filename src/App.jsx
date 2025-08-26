

import React, { useState } from 'react'
import './App.css'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import { SurveyProvider, useSurvey } from './context/SurveyContext.jsx'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './pages/Home.jsx'
import QualityDashboard from './components/dashboard/QualityDashboard.jsx'

// Login Component
const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({ 
    email: '', 
    password: '', 
    confirmPassword: '',
    fullName: '',
    phone: '',
    zone: '',
    district: '',
    role: 'enumerator' 
  })
  const [isLoading, setIsLoading] = useState(false)
  const [showSignUp, setShowSignUp] = useState(false)
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    
    if (!credentials.email) {
      newErrors.email = 'Email is required / ईमेल आवश्यक है'
    } else if (!/\S+@\S+\.\S+/.test(credentials.email)) {
      newErrors.email = 'Invalid email format / गलत ईमेल फॉर्मेट'
    }
    
    if (!credentials.password) {
      newErrors.password = 'Password is required / पासवर्ड आवश्यक है'
    } else if (credentials.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters / पासवर्ड कम से कम 6 अक्षर का होना चाहिए'
    }
    
    if (showSignUp) {
      if (!credentials.fullName) {
        newErrors.fullName = 'Full name is required / पूरा नाम आवश्यक है'
      }
      
      if (!credentials.phone) {
        newErrors.phone = 'Phone number is required / फोन नंबर आवश्यक है'
      } else if (!/^\d{10}$/.test(credentials.phone)) {
        newErrors.phone = 'Phone number must be 10 digits / फोन नंबर 10 अंकों का होना चाहिए'
      }
      
      if (!credentials.zone) {
        newErrors.zone = 'Zone is required / क्षेत्र आवश्यक है'
      }
      
      if (!credentials.district) {
        newErrors.district = 'District is required / जिला आवश्यक है'
      }
      
      if (credentials.password !== credentials.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match / पासवर्ड मेल नहीं खाते'
      }
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setIsLoading(true)
    
    setTimeout(() => {
      if (showSignUp) {
        // Sign up logic
        const newUser = {
          id: Date.now(),
          username: credentials.email.split('@')[0],
          name: credentials.fullName,
          email: credentials.email,
          phone: credentials.phone,
          role: credentials.role,
          zone: credentials.zone,
          district: credentials.district,
          registeredAt: new Date().toISOString()
        }
        
        // Save to localStorage (in real app, this would be API call)
        const existingUsers = JSON.parse(localStorage.getItem('nssUsers') || '[]')
        const userExists = existingUsers.find(u => u.email === credentials.email)
        
        if (userExists) {
          alert('User already exists / उपयोगकर्ता पहले से मौजूद है')
          setIsLoading(false)
          return
        }
        
        existingUsers.push(newUser)
        localStorage.setItem('nssUsers', JSON.stringify(existingUsers))
        
        alert('Account created successfully! / खाता सफलतापूर्वक बनाया गया!')
        onLogin(newUser)
      } else {
        // Login logic
        if (credentials.email && credentials.password) {
          // Check if user exists in localStorage
          const existingUsers = JSON.parse(localStorage.getItem('nssUsers') || '[]')
          const user = existingUsers.find(u => u.email === credentials.email)
          
          if (user) {
            onLogin(user)
          } else {
            // Demo user fallback
            const demoUser = {
              id: Date.now(),
              username: credentials.email.split('@')[0],
              name: credentials.email.split('@')[0].charAt(0).toUpperCase() + credentials.email.split('@')[0].slice(1),
              email: credentials.email,
              role: credentials.role,
              zone: 'Zone-A',
              district: 'Sample District'
            }
            onLogin(demoUser)
          }
        }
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

  const handleGoogleLogin = () => {
    // Google OAuth implementation
    const googleClientId = '629655826582-70o16p8k06jsd5h3lp52jilsgi48dv8j.apps.googleusercontent.com' // Demo client ID
    
    const scope = 'profile email'
    const redirectUri = window.location.origin
    const responseType = 'token'
    
    const googleAuthUrl = `https://accounts.google.com/oauth/authorize?client_id=${googleClientId}&redirect_uri=${redirectUri}&scope=${scope}&response_type=${responseType}`
    
    // Open Google OAuth in popup
    const popup = window.open(
      googleAuthUrl,
      'google-auth',
      'width=500,height=600,scrollbars=yes,resizable=yes'
    )
    
    // Listen for popup close or message
    const checkClosed = setInterval(() => {
      if (popup.closed) {
        clearInterval(checkClosed)
        // Check if we have token in URL hash
        const hash = window.location.hash
        if (hash.includes('access_token')) {
          const token = hash.split('access_token=')[1].split('&')[0]
          fetchGoogleUserInfo(token)
        }
      }
    }, 1000)
    
    // Listen for postMessage from popup
    window.addEventListener('message', (event) => {
      if (event.origin !== window.location.origin) return
      
      if (event.data.type === 'GOOGLE_AUTH_SUCCESS') {
        popup.close()
        fetchGoogleUserInfo(event.data.token)
      }
    })
  }
  
  const fetchGoogleUserInfo = async (token) => {
    try {
      const response = await fetch(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${token}`)
      const userData = await response.json()
      
      if (userData.email) {
        const googleUser = {
          id: userData.id,
          username: userData.email.split('@')[0],
          name: userData.name,
          email: userData.email,
          role: 'enumerator',
          zone: 'Zone-Google',
          district: 'Auto-assigned',
          provider: 'google',
          picture: userData.picture
        }
        
        // Save to localStorage
        const existingUsers = JSON.parse(localStorage.getItem('nssUsers') || '[]')
        const userExists = existingUsers.find(u => u.email === userData.email)
        
        if (!userExists) {
          existingUsers.push(googleUser)
          localStorage.setItem('nssUsers', JSON.stringify(existingUsers))
        }
        
        onLogin(googleUser)
      }
    } catch (error) {
      console.error('Google login error:', error)
      alert('Google login failed / Google लॉगिन असफल')
    }
  }

  return (
    <div className="modern-login-container">
      <div className="login-left-panel">
        <div className="brand-section">
          <div className="brand-icon">🇮🇳</div>
          <h1>Your pathway to NSS Digital Platform</h1>
          <p>National Sample Survey - AI Powered Survey System</p>
        </div>
      </div>
      
      <div className="login-right-panel">
        <div className="login-header-tabs">
          <button 
            className={`tab-btn ${!showSignUp ? 'active' : ''}`}
            onClick={() => setShowSignUp(false)}
          >
            Log In
          </button>
          <button 
            className={`tab-btn ${showSignUp ? 'active' : ''}`}
            onClick={() => setShowSignUp(true)}
          >
            Sign Up
          </button>
        </div>

        <div className="login-form-container">
          <h2>{showSignUp ? 'Create Account' : 'Log in'}</h2>
          
          <form onSubmit={handleSubmit} className="modern-login-form">
            {showSignUp && (
              <div className="form-group">
                <label>Full Name / पूरा नाम</label>
                <input
                  type="text"
                  value={credentials.fullName}
                  onChange={(e) => setCredentials({...credentials, fullName: e.target.value})}
                  placeholder="Enter your full name"
                  className={`modern-input ${errors.fullName ? 'error' : ''}`}
                />
                {errors.fullName && <span className="error-text">{errors.fullName}</span>}
              </div>
            )}
            
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={credentials.email}
                onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                placeholder="Enter your email"
                className={`modern-input ${errors.email ? 'error' : ''}`}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            {showSignUp && (
              <div className="form-group">
                <label>Phone Number / फोन नंबर</label>
                <input
                  type="tel"
                  value={credentials.phone}
                  onChange={(e) => setCredentials({...credentials, phone: e.target.value})}
                  placeholder="Enter 10-digit phone number"
                  className={`modern-input ${errors.phone ? 'error' : ''}`}
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>
            )}
            
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                placeholder="Enter your password"
                className={`modern-input ${errors.password ? 'error' : ''}`}
              />
              {errors.password && <span className="error-text">{errors.password}</span>}
              {!showSignUp && (
                <div className="forgot-password">
                  <a href="#" onClick={(e) => e.preventDefault()}>Forgot password?</a>
                </div>
              )}
            </div>

            {showSignUp && (
              <div className="form-group">
                <label>Confirm Password / पासवर्ड की पुष्टि करें</label>
                <input
                  type="password"
                  value={credentials.confirmPassword}
                  onChange={(e) => setCredentials({...credentials, confirmPassword: e.target.value})}
                  placeholder="Confirm your password"
                  className={`modern-input ${errors.confirmPassword ? 'error' : ''}`}
                />
                {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
              </div>
            )}

            {showSignUp && (
              <>
                <div className="form-group">
                  <label>Zone / क्षेत्र</label>
                  <select
                    value={credentials.zone}
                    onChange={(e) => setCredentials({...credentials, zone: e.target.value})}
                    className={`modern-input ${errors.zone ? 'error' : ''}`}
                  >
                    <option value="">Select Zone</option>
                    <option value="Zone-A">Zone-A (North)</option>
                    <option value="Zone-B">Zone-B (South)</option>
                    <option value="Zone-C">Zone-C (East)</option>
                    <option value="Zone-D">Zone-D (West)</option>
                    <option value="Zone-E">Zone-E (Central)</option>
                  </select>
                  {errors.zone && <span className="error-text">{errors.zone}</span>}
                </div>

                <div className="form-group">
                  <label>District / जिला</label>
                  <input
                    type="text"
                    value={credentials.district}
                    onChange={(e) => setCredentials({...credentials, district: e.target.value})}
                    placeholder="Enter your district"
                    className={`modern-input ${errors.district ? 'error' : ''}`}
                  />
                  {errors.district && <span className="error-text">{errors.district}</span>}
                </div>
              </>
            )}

            <div className="form-group">
              <label>Role / भूमिका</label>
              <select
                value={credentials.role}
                onChange={(e) => setCredentials({...credentials, role: e.target.value})}
                className="modern-input"
              >
                <option value="enumerator">Enumerator / गणनाकर्ता</option>
                <option value="supervisor">Supervisor / पर्यवेक्षक</option>
                <option value="admin">Admin / प्रशासक</option>
              </select>
            </div>
            
            <button type="submit" disabled={isLoading} className="modern-login-btn">
              {isLoading ? 
                (showSignUp ? 'Creating Account...' : 'Logging in...') : 
                (showSignUp ? 'Create Account / खाता बनाएं' : 'Log in / लॉग इन')
              }
            </button>
          </form>

          <div className="signup-prompt">
            <p>
              {showSignUp ? (
                <>Already have an account? <a href="#" onClick={(e) => {e.preventDefault(); setShowSignUp(false)}}>Log in</a></>
              ) : (
                <>Haven't got an account? <a href="#" onClick={(e) => {e.preventDefault(); setShowSignUp(true)}}>Sign up</a></>
              )}
            </p>
          </div>

          <div className="social-login">
            <p>Or sign in with</p>
            <div className="social-buttons">
              <button className="social-btn google" onClick={handleGoogleLogin} title="Login with Google">
                <span>G</span>
              </button>
              <button className="social-btn facebook" onClick={() => alert('Facebook login coming soon! / Facebook लॉगिन जल्द आ रहा है!')}>
                <span>f</span>
              </button>
              <button className="social-btn apple" onClick={() => alert('Apple login coming soon! / Apple लॉगिन जल्द आ रहा है!')}>
                <span>🍎</span>
              </button>
            </div>
          </div>

          <div className="demo-section-modern">
            <button onClick={handleDemoLogin} className="demo-btn-modern">
              🚀 Quick Demo Access
            </button>
          </div>
        </div>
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

  const submitResponse = () => {
    const response = {
      id: Date.now(),
      surveyId: survey.id,
      responses,
      timestamp: new Date().toISOString(),
      enumerator: user.username,
      zone: user.zone,
      district: user.district,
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
    <MainLayout currentView={currentView} onNavigate={setCurrentView}>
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

