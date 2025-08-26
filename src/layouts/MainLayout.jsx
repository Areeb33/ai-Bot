
import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';

const MainLayout = ({ children, currentView, onNavigate }) => {
  const { user, logout } = useAuth();

  const navigationItems = [
    { id: 'home', label: 'Dashboard', icon: '📊', roles: ['admin', 'supervisor', 'enumerator'] },
    { id: 'builder', label: 'Create Survey', icon: '➕', roles: ['admin', 'supervisor'] },
    { id: 'quality', label: 'Quality Monitor', icon: '🔍', roles: ['admin', 'supervisor', 'enumerator'] },
    { id: 'analytics', label: 'Analytics', icon: '📈', roles: ['admin', 'supervisor'] },
  ];

  const userInitials = user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'NS';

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
              <select className="country-select">
                <option>Select State</option>
                <option>Maharashtra</option>
                <option>Karnataka</option>
                <option>Tamil Nadu</option>
                <option>Gujarat</option>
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
