import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import '../../styles/Header.css';

export const Header = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-title">
          <h1>💰 Finance Dashboard</h1>
          <p>Track and manage your financial activity</p>
        </div>
        <button
          className="theme-toggle"
          onClick={toggleDarkMode}
          title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label="Toggle dark mode"
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
};
