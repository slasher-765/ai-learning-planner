import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const layoutStyles = `
  .layout-container {
    min-height: 100vh;
    background: linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 50%, #f0f9ff 100%);
  }
  
  .layout-header {
    position: sticky;
    top: 0;
    z-index: 40;
    backdrop-filter: blur(12px);
    background: rgba(255, 255, 255, 0.8);
    border-bottom: 1px solid rgba(229, 231, 235, 0.5);
  }
  
  .header-content {
    max-width: 1280px;
    margin: 0 auto;
    padding: 1rem 1.5rem;
  }
  
  @media (min-width: 640px) {
    .header-content {
      padding: 1rem 2rem;
    }
  }
  
  .header-inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .logo-section {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    cursor: pointer;
    transition: opacity 0.3s ease;
  }
  
  .logo-section:hover {
    opacity: 0.8;
  }
  
  .logo-icon {
    width: 2.5rem;
    height: 2.5rem;
    background: linear-gradient(135deg, #2563eb, #4f46e5);
    border-radius: 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.25rem;
    font-weight: 700;
  }
  
  .logo-text {
    display: none;
  }
  
  @media (min-width: 640px) {
    .logo-text {
      display: block;
    }
  }
  
  .logo-title {
    font-size: 1.25rem;
    font-weight: 800;
    background: linear-gradient(135deg, #2563eb, #4f46e5);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  
  .logo-subtitle {
    font-size: 0.75rem;
    color: #6b7280;
  }
  
  .user-section {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  
  @media (min-width: 640px) {
    .user-section {
      gap: 1.5rem;
    }
  }
  
  .user-info {
    display: none;
    flex-direction: column;
    align-items: flex-end;
  }
  
  @media (min-width: 640px) {
    .user-info {
      display: flex;
    }
  }
  
  .user-greeting {
    font-size: 0.875rem;
    color: #4b5563;
  }
  
  .user-name {
    font-weight: 600;
    color: #111827;
  }
  
  .user-avatar {
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    background: linear-gradient(135deg, #3b82f6, #4f46e5);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: 700;
    font-size: 0.875rem;
  }
  
  .logout-button {
    padding: 0.5rem 1rem;
    background: white;
    color: #374151;
    border: 2px solid #e5e7eb;
    border-radius: 0.75rem;
    font-weight: 600;
    font-size: 0.875rem;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .logout-button:hover {
    background: #f9fafb;
    border-color: #d1d5db;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
  
  .logout-button:active {
    transform: translateY(0);
  }
  
  .header-gradient {
    height: 2px;
    background: linear-gradient(90deg, #2563eb, #8b5cf6, #4f46e5);
    opacity: 0.3;
  }
`;

export default function Layout({ children }) {
  const navigate = useNavigate();
  const { user, logout, token } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <style>{layoutStyles}</style>
      <div className="layout-container">
        {token && (
          <header className="layout-header">
            <div className="header-content">
              <div className="header-inner">
                {/* Logo Section */}
                <div
                  onClick={() => navigate('/dashboard')}
                  className="logo-section"
                >
                  <div className="logo-icon">🎓</div>
                  <div className="logo-text">
                    <div className="logo-title">AI Learning Planner</div>
                    <div className="logo-subtitle">Personalized Learning</div>
                  </div>
                </div>

                {/* User Section */}
                <div className="user-section">
                  <div className="user-info">
                    <div className="user-greeting">Welcome back,</div>
                    <div className="user-name">{user?.name}</div>
                  </div>

                  <div className="user-avatar">
                    {user?.name?.charAt(0)?.toUpperCase()}
                  </div>

                  <button
                    onClick={handleLogout}
                    className="logout-button"
                  >
                    <span>←</span> Logout
                  </button>
                </div>
              </div>
            </div>

            {/* Gradient underline */}
            <div className="header-gradient"></div>
          </header>
        )}
        {children}
      </div>
    </>
  );
}
