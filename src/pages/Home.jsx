import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Zap } from 'lucide-react';
import './Home.css';

export const Home = () => {
  return (
    <div className="home-page animate-fade-in">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            The Future of <br/>
            <span className="gradient-text">Event Management</span>
          </h1>
          <p className="hero-subtitle">
            Create, manage, and discover amazing events with our modern, aesthetic platform. Whether you are an organizer or an attendee, we've got you covered.
          </p>
          <div className="hero-actions">
            <Link to="/auth" className="btn btn-primary" style={{ textDecoration: 'none', padding: '1rem 2rem', fontSize: '1rem' }}>
              Get Started Now
            </Link>
          </div>
        </div>
      </div>

      <div className="features-section container">
        <div className="feature-card glass-panel">
          <div className="feature-icon-wrapper">
            <Calendar className="feature-icon" />
          </div>
          <h3>Easy Scheduling</h3>
          <p>Create and manage your events with our intuitive dashboard.</p>
        </div>
        <div className="feature-card glass-panel">
          <div className="feature-icon-wrapper">
            <Users className="feature-icon" />
          </div>
          <h3>Engage Attendees</h3>
          <p>Built-in comments and smooth booking experiences for participants.</p>
        </div>
        <div className="feature-card glass-panel">
          <div className="feature-icon-wrapper">
            <Zap className="feature-icon" />
          </div>
          <h3>Instant Tickets</h3>
          <p>Automatically generate QR-coded tickets for your attendees instantly.</p>
        </div>
      </div>
    </div>
  );
};
