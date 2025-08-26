
import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';

const MainLayout = ({ children }) => {
  const { user, logout } = useAuth();

  return (
    <div className="main-layout">
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section">
            <h1>🇮🇳 NSS AI Survey System</h1>
          </div>
          <div className="user-section">
            <div className="user-info">
              <span>Welcome, {user?.name || 'User'}</span>
              <span>Role: {user?.role}</span>
              <span>Zone: {user?.zone}</span>
            </div>
            <button onClick={logout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>
      
      <main className="main-content">
        {children}
      </main>
      
      <footer className="app-footer">
        <p>© 2024 National Sample Survey Office | Government of India</p>
      </footer>
    </div>
  );
};

export default MainLayout;
