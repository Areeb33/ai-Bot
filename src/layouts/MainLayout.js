
import React from 'react'
import { useAuth } from '../context/AuthContext'

const MainLayout = ({ children }) => {
  const { user, logout } = useAuth()

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <h1>🇮🇳 NSS AI Survey System</h1>
          <span className="welcome-text">Welcome, {user.name} | {user.zone} | {user.role}</span>
        </div>
        <nav className="nav-buttons">
          <div className="user-menu">
            <span className="user-info">👤 {user?.username}</span>
            <button onClick={logout} className="logout-btn">
              🚪 Logout
            </button>
          </div>
        </nav>
      </header>

      <main className="app-content">
        {children}
      </main>
    </div>
  )
}

export default MainLayout
