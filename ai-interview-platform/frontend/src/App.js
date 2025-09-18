import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import AboutPage from './pages/AboutPage';
import FeaturesPage from './pages/FeaturesPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import MockInterview from './pages/MockInterview';
import InterviewSession from './pages/InterviewSession';
import ResultsPage from './pages/ResultsPage';

import { getUser FromToken } from './utils/auth';

export const AuthContext = React.createContext();

function App() {
  const [user, setUser ] = useState(null);

  useEffect(() => {
    const u = getUser FromToken();
    if (u) setUser (u);
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser  }}>
      <Router>
        <div className="min-h-screen flex flex-col bg-background">
          <Navbar />
          <main className="flex-grow container mx-auto px-4 py-6">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <LoginPage />} />
              <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <RegisterPage />} />
              <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
              <Route path="/mock-interview" element={user ? <MockInterview /> : <Navigate to="/login" />} />
              <Route path="/interview/:interviewId" element={user ? <InterviewSession /> : <Navigate to="/login" />} />
              <Route path="/results/:interviewId" element={user ? <ResultsPage /> : <Navigate to="/login" />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <footer className="bg-gray-100 text-center py-4 text-sm text-gray-600">
            &copy; 2024 AI-Powered Interview Platform
          </footer>
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;