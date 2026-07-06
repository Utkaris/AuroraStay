import React from 'react';
import { Sun, Moon, Hotel } from 'lucide-react';

export default function Header({ currentView, setView, isDark, toggleTheme, isAdmin, setIsAdmin }) {
  return (
    <header className="app-header">
      <div className="container header-container">
        {/* Logo */}
        <div className="logo" style={{ cursor: 'pointer' }} onClick={() => setView('explore')}>
          <Hotel size={28} />
          <div className="logo-text">
            <span>AuroraStay</span>
            <small>Curated escapes</small>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="nav-links">
          <span
            className={`nav-item ${currentView === 'explore' ? 'active' : ''}`}
            onClick={() => setView('explore')}
          >
            Discover Stays
          </span>
          <span
            className={`nav-item ${currentView === 'admin' ? 'active' : ''}`}
            onClick={() => setView('admin')}
          >
            Host Console
          </span>
        </nav>

        {/* Actions (Theme and Admin toggles) */}
        <div className="header-actions">
          {/* Admin Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              {isAdmin ? 'Manager Mode' : 'Customer View'}
            </span>
            <label className="switch">
              <input
                type="checkbox"
                checked={isAdmin}
                onChange={(e) => {
                  const check = e.target.checked;
                  setIsAdmin(check);
                  setView(check ? 'admin' : 'explore');
                }}
              />
              <span className="slider"></span>
            </label>
          </div>

          {/* Theme Toggle Button */}
          <button
            className="btn-icon-only"
            onClick={toggleTheme}
            title="Toggle theme"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
