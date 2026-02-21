import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Login.css';

const Login = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState(null);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const roles = [
    { id: 'student', label: 'Login as Student', icon: '👨‍🎓' },
    { id: 'teacher', label: 'Login as Teacher', icon: '👨‍🏫' },
    { id: 'analytics', label: 'Analytics Dashboard', icon: '📊' },
    { id: 'kids', label: 'Kids Dashboard', icon: '🧸' }
  ];

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setErrors({});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error for this field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // Call onLogin callback
    onLogin(selectedRole, formData);
    
    // Navigate to appropriate dashboard
    switch(selectedRole) {
      case 'student':
        navigate('/student-dashboard');
        break;
      case 'teacher':
        navigate('/teacher-dashboard');
        break;
      case 'analytics':
        navigate('/analytics-dashboard');
        break;
      case 'kids':
        navigate('/kids-dashboard');
        break;
      default:
        navigate('/');
    }
  };

  const handleBack = () => {
    setSelectedRole(null);
    setFormData({ username: '', email: '', password: '' });
    setErrors({});
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Welcome to Student Performance Analytics & Reporting System</h1>
        <p className="subtitle">Please select your role to continue</p>
        
        {!selectedRole ? (
          <div className="role-selection">
            {roles.map((role) => (
              <button
                key={role.id}
                className="role-btn"
                onClick={() => handleRoleSelect(role.id)}
              >
                <span className="role-icon">{role.icon}</span>
                <span className="role-label">{role.label}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="login-form-container">
            <button className="back-btn" onClick={handleBack}>
              ← Back to roles
            </button>
            
            <h2>Login as {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}</h2>
            
            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  placeholder="Enter your username"
                  className={errors.username ? 'error' : ''}
                />
                {errors.username && <span className="error-message">{errors.username}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email"
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter your password"
                  className={errors.password ? 'error' : ''}
                />
                {errors.password && <span className="error-message">{errors.password}</span>}
              </div>
              
              <button type="submit" className="submit-btn">
                Login
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;