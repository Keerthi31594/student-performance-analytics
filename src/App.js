import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Login from './components/Login';
import StudentDashboard from './components/StudentDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import KidsDashboard from './components/KidsDashboard';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [userData, setUserData] = useState(null);

  const handleLogin = (role, userInfo) => {
    setIsAuthenticated(true);
    setUserRole(role);
    setUserData(userInfo);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    setUserData(null);
  };

  return (
    <Router>
      <div className="App" style={{ backgroundColor: '#ffffff', minHeight: '100vh' }}>
        <Routes>
          {/* Login Route */}
          <Route 
            path="/" 
            element={
              <Login onLogin={handleLogin} />
            } 
          />
          
          {/* Student Dashboard Route */}
          <Route 
            path="/student-dashboard" 
            element={
              isAuthenticated && userRole === 'student' ? 
              <StudentDashboard userData={userData} userRole={userRole} onLogout={handleLogout} /> : 
              <Navigate to="/" />
            } 
          />
          
          {/* Teacher Dashboard Route */}
          <Route 
            path="/teacher-dashboard" 
            element={
              isAuthenticated && userRole === 'teacher' ? 
              <TeacherDashboard userData={userData} userRole={userRole} onLogout={handleLogout} /> : 
              <Navigate to="/" />
            } 
          />
          
          {/* Analytics Dashboard Route */}
          <Route 
            path="/analytics-dashboard" 
            element={
              isAuthenticated && userRole === 'analytics' ? 
              <AnalyticsDashboard userData={userData} userRole={userRole} onLogout={handleLogout} /> : 
              <Navigate to="/" />
            } 
          />
          
          {/* Kids Dashboard Route */}
          <Route 
            path="/kids-dashboard" 
            element={
              isAuthenticated && userRole === 'kids' ? 
              <KidsDashboard userData={userData} userRole={userRole} onLogout={handleLogout} /> : 
              <Navigate to="/" />
            } 
          />

          {/* Catch all route - redirect to login */}
          <Route 
            path="*" 
            element={<Navigate to="/" />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;