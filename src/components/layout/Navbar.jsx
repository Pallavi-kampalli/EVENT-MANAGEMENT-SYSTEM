import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CalendarDays, LogOut, User } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { Button } from '../ui/Button';
import './Navbar.css';

export const Navbar = () => {
  const { currentUser, logout } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar glass-panel">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <CalendarDays className="logo-icon" />
          <span className="logo-text gradient-text">EventFlow</span>
        </Link>
        
        <div className="navbar-actions">
          {currentUser ? (
            <div className="user-menu">
              <span className="user-greeting">
                <User size={18} /> Hello, {currentUser.name}
              </span>
              <Button variant="secondary" onClick={handleLogout} className="logout-btn">
                <LogOut size={16} /> <span className="hide-mobile">Logout</span>
              </Button>
            </div>
          ) : (
            <div className="auth-links">
              <Link to="/auth" className="btn btn-primary">Login / Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
