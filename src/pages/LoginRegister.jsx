import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import './LoginRegister.css';

export const LoginRegister = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'participant'
  });
  const [error, setError] = useState('');
  
  const { login, register } = useAppContext();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password || (!isLogin && !formData.name)) {
      setError('Please fill in all required fields');
      return;
    }

    if (isLogin) {
      const res = login(formData.email, formData.password);
      if (res.success) {
        navigate('/dashboard');
      } else {
        setError(res.message);
      }
    } else {
      const res = register(formData);
      if (res.success) {
        navigate('/dashboard');
      } else {
        setError(res.message);
      }
    }
  };

  return (
    <div className="auth-page animate-fade-in">
      <div className="auth-container glass-panel">
        <h2 className="auth-title gradient-text">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>
        
        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <Input 
              label="Full Name"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
            />
          )}
          
          <Input 
            label="Email Address"
            name="email"
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
          />
          
          <Input 
            label="Password"
            name="password"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
          />

          {!isLogin && (
            <div className="role-selector">
              <label className="form-label">I am a:</label>
              <div className="role-options">
                <button 
                  type="button"
                  className={`role-btn ${formData.role === 'participant' ? 'active' : ''}`}
                  onClick={() => setFormData({ ...formData, role: 'participant' })}
                >
                  Participant
                </button>
                <button 
                  type="button"
                  className={`role-btn ${formData.role === 'organizer' ? 'active' : ''}`}
                  onClick={() => setFormData({ ...formData, role: 'organizer' })}
                >
                  Organizer
                </button>
              </div>
            </div>
          )}

          <Button type="submit" className="w-100 mt-4">
            {isLogin ? 'Sign In' : 'Sign Up'}
          </Button>
        </form>

        <p className="auth-switch">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button className="switch-btn" onClick={() => { setIsLogin(!isLogin); setError(''); }}>
            {isLogin ? 'Register here' : 'Login here'}
          </button>
        </p>
      </div>
    </div>
  );
};
