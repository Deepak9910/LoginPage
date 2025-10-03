import React, { useState, useEffect } from 'react';
import './Login.scss';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState('');

  // Initialize floating elements
  useEffect(() => {
    createFloatingElements();
    const interval = setInterval(createBubble, 2000);
    return () => clearInterval(interval);
  }, []);

  const createFloatingElements = () => {
    const container = document.querySelector('.floating-elements');
    if (!container) return;

    // Clear existing elements
    container.innerHTML = '';

    // Create various floating shapes
    const shapes = ['circle', 'square', 'triangle', 'star', 'heart'];
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];

    for (let i = 0; i < 15; i++) {
      const element = document.createElement('div');
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      element.className = `floating-element ${shape}`;
      element.style.left = Math.random() * 100 + '%';
      element.style.top = Math.random() * 100 + '%';
      element.style.backgroundColor = color;
      element.style.animationDelay = Math.random() * 10 + 's';
      element.style.animationDuration = (Math.random() * 10 + 5) + 's';
      
      container.appendChild(element);
    }
  };

  const createBubble = () => {
    const container = document.querySelector('.bubbles-container');
    if (!container) return;

    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.style.left = Math.random() * 100 + '%';
    bubble.style.animationDuration = (Math.random() * 3 + 2) + 's';
    
    container.appendChild(bubble);
    
    setTimeout(() => {
      if (bubble.parentNode) {
        bubble.parentNode.removeChild(bubble);
      }
    }, 5000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFocus = (fieldName) => {
    setFocusedField(fieldName);
  };

  const handleBlur = () => {
    setFocusedField('');
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (!isLogin) {
      if (!formData.name) {
        newErrors.name = 'Name is required';
      }
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Add shake animation to form
      const form = document.querySelector('.auth-form');
      form.classList.add('shake');
      setTimeout(() => form.classList.remove('shake'), 600);
      return;
    }
    
    setIsLoading(true);
    setErrors({});
    
    // Simulate API call
    setTimeout(() => {
      console.log(isLogin ? 'Login Data:' : 'Signup Data:', formData);
      setIsLoading(false);
      setShowSuccess(true);
      
      // Confetti effect
      createConfetti();
      
      // Reset after success
      setTimeout(() => {
        setShowSuccess(false);
        setFormData({
          email: '',
          password: '',
          confirmPassword: '',
          name: ''
        });
      }, 3000);
    }, 2000);
  };

  const createConfetti = () => {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
    const container = document.querySelector('.confetti-container');
    
    if (!container) return;
    
    for (let i = 0; i < 50; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.animationDelay = Math.random() * 2 + 's';
      confetti.style.animationDuration = (Math.random() * 2 + 3) + 's';
      
      container.appendChild(confetti);
      
      setTimeout(() => {
        if (confetti.parentNode) {
          confetti.parentNode.removeChild(confetti);
        }
      }, 5000);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      name: ''
    });
    setErrors({});
    setFocusedField('');
  };

  const getInputIcon = (fieldName) => {
    const icons = {
      name: '👤',
      email: '📧',
      password: '🔐',
      confirmPassword: '🔒'
    };
    return icons[fieldName] || '📝';
  };

  return (
    <div className="auth-container">
      {/* Animated Background Elements */}
      <div className="floating-elements"></div>
      <div className="bubbles-container"></div>
      <div className="confetti-container"></div>
      
      <div className="gradient-bg"></div>
      
      {/* Main Content */}
      <div className="auth-content">
        <div className={`auth-form ${isLogin ? 'login-mode' : 'signup-mode'}`}>
          
          {/* Form Header */}
          <div className="form-header">
            <div className="mode-toggle">
              <button
                type="button"
                onClick={toggleMode}
                className={`toggle-btn ${isLogin ? 'active' : ''}`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={toggleMode}
                className={`toggle-btn ${!isLogin ? 'active' : ''}`}
              >
                Sign Up
              </button>
              <div className={`toggle-slider ${isLogin ? 'left' : 'right'}`}></div>
            </div>
            
            <h2 className="form-title">
              <span className="title-text">
                {isLogin ? 'Welcome!' : 'Join Us Today!'}
              </span>
              <span className="title-emoji">
                {isLogin ? '🎉' : '✨'}
              </span>
            </h2>
            
            <p className="form-subtitle">
              {isLogin 
                ? 'Sign in to continue your journey' 
                : 'Create your account and start exploring'
              }
            </p>
          </div>

          {/* Success Message */}
          {showSuccess && (
            <div className="success-message">
              <div className="success-icon">🎊</div>
              <div className="success-text">
                {isLogin ? 'Successfully Logged In!' : 'Account Created Successfully!'}
              </div>
            </div>
          )}

          {/* Form Fields */}
          <div className="form-fields">
            
            {/* Name Field (Signup only) */}
            <div className={`field-group ${!isLogin ? 'visible' : 'hidden'}`}>
              <div className={`input-container ${focusedField === 'name' ? 'focused' : ''} ${errors.name ? 'error' : ''}`}>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus('name')}
                  onBlur={handleBlur}
                  placeholder="Full Name"
                  className="form-input"
                />
                <span className="input-icon">{getInputIcon('name')}</span>
                <div className="input-underline"></div>
              </div>
              {errors.name && (
                <div className="error-message">
                  <span className="error-icon">⚠️</span>
                  {errors.name}
                </div>
              )}
            </div>

            {/* Email Field */}
            <div className="field-group">
              <div className={`input-container ${focusedField === 'email' ? 'focused' : ''} ${errors.email ? 'error' : ''}`}>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus('email')}
                  onBlur={handleBlur}
                  placeholder="Email Address"
                  className="form-input"
                  required
                />
                <span className="input-icon">{getInputIcon('email')}</span>
                <div className="input-underline"></div>
              </div>
              {errors.email && (
                <div className="error-message">
                  <span className="error-icon">⚠️</span>
                  {errors.email}
                </div>
              )}
            </div>

            {/* Password Field */}
            <div className="field-group">
              <div className={`input-container ${focusedField === 'password' ? 'focused' : ''} ${errors.password ? 'error' : ''}`}>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus('password')}
                  onBlur={handleBlur}
                  placeholder="Password"
                  className="form-input"
                  required
                />
                <span className="input-icon">{getInputIcon('password')}</span>
                <div className="input-underline"></div>
              </div>
              {errors.password && (
                <div className="error-message">
                  <span className="error-icon">⚠️</span>
                  {errors.password}
                </div>
              )}
            </div>

            {/* Confirm Password Field (Signup only) */}
            <div className={`field-group ${!isLogin ? 'visible' : 'hidden'}`}>
              <div className={`input-container ${focusedField === 'confirmPassword' ? 'focused' : ''} ${errors.confirmPassword ? 'error' : ''}`}>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus('confirmPassword')}
                  onBlur={handleBlur}
                  placeholder="Confirm Password"
                  className="form-input"
                />
                <span className="input-icon">{getInputIcon('confirmPassword')}</span>
                <div className="input-underline"></div>
              </div>
              {errors.confirmPassword && (
                <div className="error-message">
                  <span className="error-icon">⚠️</span>
                  {errors.confirmPassword}
                </div>
              )}
            </div>

          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className={`submit-btn ${isLoading ? 'loading' : ''}`}
          >
            {isLoading ? (
              <div className="loading-content">
                <div className="spinner"></div>
                <span>{isLogin ? 'Signing In...' : 'Creating Account...'}</span>
              </div>
            ) : (
              <div className="button-content">
                <span className="btn-icon">{isLogin ? '🚀' : '✨'}</span>
                <span className="btn-text">{isLogin ? 'Sign In' : 'Create Account'}</span>
                <div className="btn-ripple"></div>
              </div>
            )}
          </button>

          {/* Social Login */}
          <div className="social-login">
            <div className="divider">
              <span>or continue with</span>
            </div>
            
            <div className="social-buttons">
              <button className="social-btn google">
                <span className="social-icon">G</span>
              </button>
              <button className="social-btn facebook">
                <span className="social-icon">f</span>
              </button>
              <button className="social-btn twitter">
                <span className="social-icon">𝕏</span>
              </button>
              <button className="social-btn github">
                <span className="social-icon">⚡</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}