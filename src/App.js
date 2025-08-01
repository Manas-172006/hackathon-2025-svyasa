import React, { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import Login from './Login';
import Dashboard from './Dashboard';
import About from './About';
import RewardsPage from './RewardsPage';
import ProgressView from './ProgressView';
import UserProfile from './UserProfile';
import SeedCatcherGame from './SeedCatcherGame';
import SignUp from './SignUp'; 
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('login');
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // Check localStorage on initial load
  useEffect(() => {
    const loggedInStatus = JSON.parse(localStorage.getItem('isLoggedIn'));
    if (loggedInStatus) {
      setIsLoggedIn(true);
      setCurrentPage('dashboard');
    }
  }, []);

  const handleLogin = () => {
    localStorage.setItem('isLoggedIn', 'true');
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
    setCurrentPage('login');
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'about':
        return <About onNavigate={handleNavigate} />;
      case 'signup':
        return <SignUp onNavigate={handleNavigate} />;
      case 'contact':
        return <RewardsPage onNavigate={handleNavigate} />;
      case 'progress':
        return <ProgressView onNavigate={handleNavigate} />;
      case 'profile':
        return <UserProfile onNavigate={handleNavigate} />;
      case 'game':
        return <SeedCatcherGame />;
      case 'login':
      default:
        return <Login onLogin={handleLogin} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className={`App ${theme}`}>
      <title>EcoTracker</title>
      <Header 
        isLoggedIn={isLoggedIn} 
        onNavigate={setCurrentPage} 
        onLogout={handleLogout} 
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <main className={`page-container ${['dashboard', 'progress'].includes(currentPage) ? 'full-width' : ''}`}>
        {renderPage()}
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}

export default App;
