import React, { useState, useEffect } from "react";
import "./App.css";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import { SurveyProvider, useSurvey } from "./context/SurveyContext.jsx";
import MainLayout from "./layouts/MainLayout.jsx";
import Home from "./pages/Home.jsx";
import QualityDashboard from "./components/dashboard/QualityDashboard.jsx";
import { State, City } from "country-state-city";

// Login Component
const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    phone: "",
    zone: "",
    district: "",
    role: "enumerator",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [errors, setErrors] = useState({});
  const [indianStates, setIndianStates] = useState([]);
  const [cities, setCities] = useState([]);

  useEffect(() => {
    // Load all Indian states on component mount
    try {
      const states = State.getStatesOfCountry("IN");
      setIndianStates(states);
    } catch (error) {
      console.error("Error loading Indian states:", error);
      // Fallback states if API fails
      setIndianStates([
        { isoCode: "MH", name: "Maharashtra" },
        { isoCode: "KA", name: "Karnataka" },
        { isoCode: "TN", name: "Tamil Nadu" },
        { isoCode: "GJ", name: "Gujarat" },
        { isoCode: "RJ", name: "Rajasthan" },
        { isoCode: "PB", name: "Punjab" },
        { isoCode: "HR", name: "Haryana" },
        { isoCode: "KL", name: "Kerala" },
        { isoCode: "OR", name: "Odisha" },
        { isoCode: "WB", name: "West Bengal" },
        { isoCode: "AS", name: "Assam" },
        { isoCode: "BR", name: "Bihar" },
        { isoCode: "UP", name: "Uttar Pradesh" },
        { isoCode: "MP", name: "Madhya Pradesh" },
        { isoCode: "CG", name: "Chhattisgarh" },
      ]);
    }
  }, []);

  const handleStateChange = (stateCode, stateName) => {
    console.log(`State changed to: ${stateName} (${stateCode})`); // Debug

    setCredentials({
      ...credentials,
      zone: stateName,
      district: "", // Reset district when state changes
    });

    // Load cities for selected state
    try {
      const stateCities = City.getCitiesOfState("IN", stateCode);
      console.log(`Raw cities for ${stateName}:`, stateCities); // Debug log

      // Always set fallback cities first, then real ones if available
      const fallbackCities = [
        { name: `${stateName} Central District` },
        { name: `${stateName} North District` },
        { name: `${stateName} South District` },
        { name: `${stateName} East District` },
        { name: `${stateName} West District` },
        { name: `${stateName} Urban Area` },
        { name: `${stateName} Rural Area` },
      ];

      if (stateCities && stateCities.length > 0) {
        console.log(`Found ${stateCities.length} cities for ${stateName}`);
        setCities(stateCities);
      } else {
        console.log(`No cities found, using fallback for ${stateName}`);
        setCities(fallbackCities);
      }
    } catch (error) {
      console.error("Error loading cities:", error);
      // Set fallback cities on error
      const fallbackCities = [
        { name: `${stateName} Central District` },
        { name: `${stateName} District 1` },
        { name: `${stateName} District 2` },
        { name: `${stateName} District 3` },
        { name: `${stateName} District 4` },
      ];
      setCities(fallbackCities);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!credentials.email) {
      newErrors.email = "Email is required / ईमेल आवश्यक है";
    } else if (!/\S+@\S+\.\S+/.test(credentials.email)) {
      newErrors.email = "Invalid email format / गलत ईमेल फॉर्मेट";
    }

    if (!credentials.password) {
      newErrors.password = "Password is required / पासवर्ड आवश्यक है";
    } else if (credentials.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters / पासवर्ड कम से कम 6 अक्षर का होना चाहिए";
    }

    if (showSignUp) {
      if (!credentials.fullName) {
        newErrors.fullName = "Full name is required / पूरा नाम आवश्यक है";
      }

      if (!credentials.phone) {
        newErrors.phone = "Phone number is required / फोन नंबर आवश्यक है";
      } else if (!/^\d{10}$/.test(credentials.phone)) {
        newErrors.phone =
          "Phone number must be 10 digits / फोन नंबर 10 अंकों का होना चाहिए";
      }

      if (!credentials.zone) {
        newErrors.zone = "Zone is required / क्षेत्र आवश्यक है";
      }

      if (!credentials.district) {
        newErrors.district = "District is required / जिला आवश्यक है";
      }

      if (credentials.password !== credentials.confirmPassword) {
        newErrors.confirmPassword =
          "Passwords do not match / पासवर्ड मेल नहीं खाते";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      if (showSignUp) {
        // Sign up logic
        const newUser = {
          id: Date.now(),
          username: credentials.email.split("@")[0],
          name: credentials.fullName,
          email: credentials.email,
          phone: credentials.phone,
          role: credentials.role,
          zone: credentials.zone,
          district: credentials.district,
          registeredAt: new Date().toISOString(),
        };

        // Save to localStorage (in real app, this would be API call)
        const existingUsers = JSON.parse(
          localStorage.getItem("nssUsers") || "[]"
        );
        const userExists = existingUsers.find(
          (u) => u.email === credentials.email
        );

        if (userExists) {
          alert("User already exists / उपयोगकर्ता पहले से मौजूद है");
          setIsLoading(false);
          return;
        }

        existingUsers.push(newUser);
        localStorage.setItem("nssUsers", JSON.stringify(existingUsers));

        alert("Account created successfully! / खाता सफलतापूर्वक बनाया गया!");
        onLogin(newUser);
      } else {
        // Login logic
        if (credentials.email && credentials.password) {
          // Check if user exists in localStorage
          const existingUsers = JSON.parse(
            localStorage.getItem("nssUsers") || "[]"
          );
          const user = existingUsers.find((u) => u.email === credentials.email);

          if (user) {
            onLogin(user);
          } else {
            // Demo user fallback
            const demoUser = {
              id: Date.now(),
              username: credentials.email.split("@")[0],
              name:
                credentials.email.split("@")[0].charAt(0).toUpperCase() +
                credentials.email.split("@")[0].slice(1),
              email: credentials.email,
              role: credentials.role,
              zone: "Zone-A",
              district: "Sample District",
            };
            onLogin(demoUser);
          }
        }
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleDemoLogin = () => {
    const demoUser = {
      id: 1,
      username: "nss_demo",
      name: "NSS Enumerator",
      email: "demo@nss.gov.in",
      role: "admin",
      zone: "Zone-Demo",
      district: "Demo District",
    };
    onLogin(demoUser);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);

    // Simulate loading time for better UX
    setTimeout(() => {
      const googleUser = {
        id: "google_" + Date.now(),
        username: "google_user",
        name: "Google User",
        email: "user@gmail.com",
        role: "enumerator",
        zone: "Zone-Google",
        district: "Auto-assigned",
        provider: "google",
        picture: "🟢", // Using emoji instead of broken image URL
      };

      // Save to localStorage
      const existingUsers = JSON.parse(
        localStorage.getItem("nssUsers") || "[]"
      );
      const userExists = existingUsers.find(
        (u) => u.email === googleUser.email && u.provider === "google"
      );

      if (!userExists) {
        existingUsers.push(googleUser);
        localStorage.setItem("nssUsers", JSON.stringify(existingUsers));
      }

      setIsLoading(false);
      onLogin(googleUser);
    }, 800);
  };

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
            className={`tab-btn ${!showSignUp ? "active" : ""}`}
            onClick={() => setShowSignUp(false)}
          >
            Log In
          </button>
          <button
            className={`tab-btn ${showSignUp ? "active" : ""}`}
            onClick={() => setShowSignUp(true)}
          >
            Sign Up
          </button>
        </div>

        <div className="login-form-container">
          <h2>{showSignUp ? "Create Account" : "Log in"}</h2>

          <form onSubmit={handleSubmit} className="modern-login-form">
            {showSignUp && (
              <div className="form-group">
                <label>Full Name / पूरा नाम</label>
                <input
                  type="text"
                  value={credentials.fullName}
                  onChange={(e) =>
                    setCredentials({ ...credentials, fullName: e.target.value })
                  }
                  placeholder="Enter your full name"
                  className={`modern-input ${errors.fullName ? "error" : ""}`}
                />
                {errors.fullName && (
                  <span className="error-text">{errors.fullName}</span>
                )}
              </div>
            )}

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={credentials.email}
                onChange={(e) =>
                  setCredentials({ ...credentials, email: e.target.value })
                }
                placeholder="Enter your email"
                className={`modern-input ${errors.email ? "error" : ""}`}
              />
              {errors.email && (
                <span className="error-text">{errors.email}</span>
              )}
            </div>

            {showSignUp && (
              <div className="form-group">
                <label>Phone Number / फोन नंबर</label>
                <input
                  type="tel"
                  value={credentials.phone}
                  onChange={(e) =>
                    setCredentials({ ...credentials, phone: e.target.value })
                  }
                  placeholder="Enter 10-digit phone number"
                  className={`modern-input ${errors.phone ? "error" : ""}`}
                />
                {errors.phone && (
                  <span className="error-text">{errors.phone}</span>
                )}
              </div>
            )}

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) =>
                  setCredentials({ ...credentials, password: e.target.value })
                }
                placeholder="Enter your password"
                className={`modern-input ${errors.password ? "error" : ""}`}
              />
              {errors.password && (
                <span className="error-text">{errors.password}</span>
              )}
              {!showSignUp && (
                <div className="forgot-password">
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    Forgot password?
                  </a>
                </div>
              )}
            </div>

            {showSignUp && (
              <div className="form-group">
                <label>Confirm Password / पासवर्ड की पुष्टि करें</label>
                <input
                  type="password"
                  value={credentials.confirmPassword}
                  onChange={(e) =>
                    setCredentials({
                      ...credentials,
                      confirmPassword: e.target.value,
                    })
                  }
                  placeholder="Confirm your password"
                  className={`modern-input ${
                    errors.confirmPassword ? "error" : ""
                  }`}
                />
                {errors.confirmPassword && (
                  <span className="error-text">{errors.confirmPassword}</span>
                )}
              </div>
            )}

            {showSignUp && (
              <>
                <div className="form-group">
                  <label>State / राज्य</label>
                  <select
                    value={credentials.zone}
                    onChange={(e) => {
                      const selectedState = indianStates.find(
                        (state) => state.name === e.target.value
                      );
                      if (selectedState) {
                        handleStateChange(
                          selectedState.isoCode,
                          selectedState.name
                        );
                      }
                    }}
                    className={`modern-input ${errors.zone ? "error" : ""}`}
                  >
                    <option value="">Select State / राज्य चुनें</option>
                    {indianStates.map((state) => (
                      <option key={state.isoCode} value={state.name}>
                        {state.name}
                      </option>
                    ))}
                  </select>
                  {errors.zone && (
                    <span className="error-text">{errors.zone}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>District / जिला</label>
                  <select
                    value={credentials.district}
                    onChange={(e) =>
                      setCredentials({
                        ...credentials,
                        district: e.target.value,
                      })
                    }
                    className={`modern-input ${errors.district ? "error" : ""}`}
                    disabled={!credentials.zone}
                    style={{
                      minHeight: "40px",
                      backgroundColor: credentials.zone ? "#fff" : "#f8f9fa",
                      border: credentials.zone
                        ? "2px solid #e2e8f0"
                        : "1px solid #d1d5db",
                      borderColor: cities.length > 0 ? "#10b981" : "#e2e8f0",
                    }}
                  >
                    <option value="">
                      {!credentials.zone
                        ? "⚠️ First select a state / पहले राज्य चुनें"
                        : cities.length > 0
                        ? `✅ Select District (${cities.length} available) / जिला चुनें`
                        : "⏳ Loading districts... / जिले लोड हो रहे हैं..."}
                    </option>
                    {cities.map((city, index) => (
                      <option key={city.name || index} value={city.name}>
                        📍 {city.name}
                      </option>
                    ))}
                  </select>
                  {errors.district && (
                    <span className="error-text">{errors.district}</span>
                  )}
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#64748b",
                      marginTop: "4px",
                    }}
                  >
                    {credentials.zone && (
                      <span>
                        {cities.length > 0
                          ? `${cities.length} districts found for ${credentials.zone} / ${credentials.zone} के लिए ${cities.length} जिले मिले`
                          : "Loading districts... / जिले लोड हो रहे हैं..."}
                      </span>
                    )}
                  </div>
                </div>
              </>
            )}

            <div className="form-group">
              <label>Role / भूमिका</label>
              <select
                value={credentials.role}
                onChange={(e) =>
                  setCredentials({ ...credentials, role: e.target.value })
                }
                className="modern-input"
              >
                <option value="enumerator">Enumerator / गणनाकर्ता</option>
                <option value="supervisor">Supervisor / पर्यवेक्षक</option>
                <option value="admin">Admin / प्रशासक</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="modern-login-btn"
            >
              {isLoading
                ? showSignUp
                  ? "Creating Account..."
                  : "Logging in..."
                : showSignUp
                ? "Create Account / खाता बनाएं"
                : "Log in / लॉग इन"}
            </button>
          </form>

          <div className="signup-prompt">
            <p>
              {showSignUp ? (
                <>
                  Already have an account?{" "}
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setShowSignUp(false);
                    }}
                  >
                    Log in
                  </a>
                </>
              ) : (
                <>
                  Haven't got an account?{" "}
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setShowSignUp(true);
                    }}
                  >
                    Sign up
                  </a>
                </>
              )}
            </p>
          </div>

          <div className="social-login">
            <p>Or sign in with / या इनसे साइन इन करें</p>
            <div className="social-buttons">
              <button
                className="social-btn google"
                onClick={handleGoogleLogin}
                disabled={isLoading}
                title="Login with Google / Google से लॉगिन करें"
              >
                <span>{isLoading ? "⏳" : "🔴"}</span>
                <span style={{ marginLeft: "5px", fontSize: "12px" }}>
                  Google
                </span>
              </button>
              <button
                className="social-btn facebook"
                onClick={() =>
                  alert(
                    "Facebook login coming soon! / Facebook लॉगिन जल्द आ रहा है!"
                  )
                }
                title="Login with Facebook / Facebook से लॉगिन करें"
              >
                <span>📘</span>
                <span style={{ marginLeft: "5px", fontSize: "12px" }}>
                  Facebook
                </span>
              </button>
              <button
                className="social-btn apple"
                onClick={() =>
                  alert("Apple login coming soon! / Apple लॉगिन जल्द आ रहा है!")
                }
                title="Login with Apple / Apple से लॉगिन करें"
              >
                <span>🍎</span>
                <span style={{ marginLeft: "5px", fontSize: "12px" }}>
                  Apple
                </span>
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
  );
};

// Survey Builder Component
// Survey Builder Component
const SurveyBuilder = ({ onSurveyCreate, user }) => {
  const [surveyTitle, setSurveyTitle] = useState("");
  const [surveyType, setSurveyType] = useState("household");
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState({
    text: "",
    textHindi: "",
    type: "text",
    required: false,
    validationRules: "",
    skipLogic: "",
  });

  const addQuestion = () => {
    if (currentQuestion.text.trim()) {
      setQuestions([...questions, { ...currentQuestion, id: Date.now() }]);
      setCurrentQuestion({
        text: "",
        textHindi: "",
        type: "text",
        required: false,
        validationRules: "",
        skipLogic: "",
      });
    }
  };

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
        status: "active",
        languages: ["en", "hi"],
      };
      onSurveyCreate(survey);
      setSurveyTitle("");
      setQuestions([]);
    }
  };

  const nssQuestionTemplates = [
    {
      text: "Household Head Name",
      textHindi: "घर के मुखिया का नाम",
      type: "text",
    },
    { text: "Aadhaar Number", textHindi: "आधार संख्या", type: "text" },
    { text: "Monthly Income", textHindi: "मासिक आय", type: "number" },
    {
      text: "Education Level",
      textHindi: "शिक्षा का स्तर",
      type: "multiple-choice",
    },
    {
      text: "Employment Status",
      textHindi: "रोजगार की स्थिति",
      type: "multiple-choice",
    },
  ];

  return (
    <div className="survey-builder">
      <h2 className="survey-title">NSS Survey Builder</h2>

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
              onClick={() =>
                setCurrentQuestion({ ...currentQuestion, ...template })
              }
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
          onChange={(e) =>
            setCurrentQuestion({ ...currentQuestion, text: e.target.value })
          }
          className="survey-input"
        />

        <input
          type="text"
          placeholder="प्रश्न हिंदी में"
          value={currentQuestion.textHindi}
          onChange={(e) =>
            setCurrentQuestion({
              ...currentQuestion,
              textHindi: e.target.value,
            })
          }
          className="survey-input"
        />

        <select
          value={currentQuestion.type}
          onChange={(e) =>
            setCurrentQuestion({ ...currentQuestion, type: e.target.value })
          }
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
          placeholder="Validation Rules (e.g., min: 18, max: 100)"
          value={currentQuestion.validationRules}
          onChange={(e) =>
            setCurrentQuestion({
              ...currentQuestion,
              validationRules: e.target.value,
            })
          }
          className="survey-input"
        />

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={currentQuestion.required}
            onChange={(e) =>
              setCurrentQuestion({
                ...currentQuestion,
                required: e.target.checked,
              })
            }
          />
          Required / आवश्यक
        </label>

        <button onClick={addQuestion} className="add-btn">
          Add Question / प्रश्न जोड़ें
        </button>
      </div>

      {questions.length > 0 && (
        <div className="questions-preview">
          <h3>Questions Preview:</h3>
          {questions.map((q, index) => (
            <div key={q.id} className="question-item">
              <span>
                {index + 1}. {q.text} / {q.textHindi} ({q.type}){" "}
                {q.required && "*"}
              </span>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={createSurvey}
        className="create-survey-btn"
        disabled={!surveyTitle || questions.length === 0}
      >
        Create NSS Survey / सर्वे बनाएं
      </button>
    </div>
  );
};

// Survey Response Component (simplified for space)
const SurveyResponse = ({ survey, onSubmitResponse, user }) => {
  const [responses, setResponses] = useState({});

  const submitResponse = () => {
    const response = {
      id: Date.now(),
      surveyId: survey.id,
      responses,
      timestamp: new Date().toISOString(),
      enumerator: user.username,
      zone: user.zone,
      district: user.district,
    };
    onSubmitResponse(response);
    setResponses({});
  };

  return (
    <div className="survey-response">
      <h2>{survey.title}</h2>
      <p>Survey response form will be rendered here with modular components</p>
      <button onClick={submitResponse} className="submit-btn">
        Submit Response
      </button>
    </div>
  );
};

// Main App Content Component
const AppContent = () => {
  const { user, login } = useAuth();
  const { createSurvey, submitResponse, setSelectedSurvey } = useSurvey();
  const [currentView, setCurrentView] = useState("home");
  const [selectedSurvey, setLocalSelectedSurvey] = useState(null);

  const handleSurveyCreate = (survey) => {
    createSurvey(survey);
    setCurrentView("home");
  };

  const handleResponseSubmit = (response) => {
    submitResponse(response);
    setCurrentView("home");
    alert(
      "Response submitted successfully! / प्रतिक्रिया सफलतापूर्वक जमा की गई!"
    );
  };

  const startSurvey = (survey) => {
    setLocalSelectedSurvey(survey);
    setSelectedSurvey(survey);
    setCurrentView("response");
  };

  if (!user) {
    return <Login onLogin={login} />;
  }

  return (
    <MainLayout currentView={currentView} onNavigate={setCurrentView}>
      {currentView === "home" && (
        <Home onNavigate={setCurrentView} onStartSurvey={startSurvey} />
      )}

      {currentView === "builder" && (
        <SurveyBuilder onSurveyCreate={handleSurveyCreate} user={user} />
      )}

      {currentView === "quality" && (
        <QualityDashboard surveys={[]} responses={[]} user={user} />
      )}

      {currentView === "response" && selectedSurvey && (
        <SurveyResponse
          survey={selectedSurvey}
          onSubmitResponse={handleResponseSubmit}
          user={user}
        />
      )}
    </MainLayout>
  );
};

// Root App Component
export default function App() {
  return (
    <AuthProvider>
      <SurveyProvider>
        <AppContent />
      </SurveyProvider>
    </AuthProvider>
  );
}
