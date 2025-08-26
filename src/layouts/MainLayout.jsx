import React, { useState, useEffect } from 'react'; // Added useEffect and useState imports
import { useAuth } from '../context/AuthContext.jsx';
import { State, City } from 'country-state-city'; // Imported State and City from country-state-city

const MainLayout = ({ children, currentView, onNavigate }) => {
  const { user, logout } = useAuth();

  const [states, setStates] = useState([]); // State to hold Indian states
  const [cities, setCities] = useState([]); // State to hold cities of a selected state
  const [selectedState, setSelectedState] = useState(''); // State to hold the selected state

  // Fetch states when the component mounts
  useEffect(() => {
    const indianStates = State.getStatesOfCountry("IN");
    setStates(indianStates);
  }, []);

  // Fetch cities when the selected state changes
  useEffect(() => {
    if (selectedState) {
      const indianCities = City.getCitiesOfState("IN", selectedState);
      setCities(indianCities);
    }
  }, [selectedState]);

  const navigationItems = [
    { id: 'home', label: 'Dashboard', icon: '📊', roles: ['admin', 'supervisor', 'enumerator'] },
    { id: 'builder', label: 'Create Survey', icon: '➕', roles: ['admin', 'supervisor'] },
    { id: 'quality', label: 'Quality Monitor', icon: '🔍', roles: ['admin', 'supervisor', 'enumerator'] },
    { id: 'analytics', label: 'Analytics', icon: '📈', roles: ['admin', 'supervisor'] },
  ];

  const userInitials = user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'NS';

  // Handler for state selection change
  const handleStateChange = (event) => {
    setSelectedState(event.target.value);
  };

  return (
    <div className="main-layout">
      <div className="sidebar">
        <div className="sidebar-header">
          <h1 className="sidebar-logo">NSS AI</h1>
        </div>

        <nav className="sidebar-nav">
          {navigationItems
            .filter(item => item.roles.includes(user?.role))
            .map(item => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`nav-item ${currentView === item.id ? 'active' : ''}`}
              >
                <span className="nav-item-icon">{item.icon}</span>
                {item.label}
              </button>
            ))}
        </nav>
      </div>

      <div className="main-content-wrapper">
        <header className="app-header">
          <div className="header-left">
            <div className="search-container">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search surveys, responses..."
                className="search-input"
              />
            </div>

            <div className="header-controls">
              <select
                className="country-select"
                value={selectedState}
                onChange={handleStateChange} // Added handler for state change
              >
                <option value="">Select State</option>
                {states.map((state) => (
                  <option key={state.isoCode} value={state.isoCode}>
                    {state.name}
                  </option>
                ))}
              </select>

              <select className="period-select">
                <option>Last Month</option>
                <option>Last 3 Months</option>
                <option>Last 6 Months</option>
                <option>Last Year</option>
              </select>

              <button className="export-btn">
                📄 Export
              </button>
            </div>
          </div>

          <div className="user-section">
            <div className="user-info">
              <div>
                <div style={{fontWeight: 600, fontSize: '0.9rem'}}>{user?.name || 'NSS User'}</div>
                <div style={{fontSize: '0.8rem', color: '#64748b'}}>{user?.role} • {user?.zone}</div>
              </div>
            </div>
            <div className="user-avatar">
              {userInitials}
            </div>
            <button onClick={logout} className="logout-btn">
              🚪
            </button>
          </div>
        </header>

        <main className="main-content">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;