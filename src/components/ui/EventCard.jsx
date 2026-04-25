import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, IndianRupee } from 'lucide-react';
import './EventCard.css';

export const EventCard = ({ event, actions }) => {
  return (
    <div className="event-card glass-panel animate-fade-in">
      <div className="event-card-header">
        <h3 className="event-title">{event.title}</h3>
        <span className="event-price">
          {event.price > 0 ? (
            <span className="price-tag"><IndianRupee size={14} />{event.price}</span>
          ) : (
            <span className="price-tag free">Free</span>
          )}
        </span>
      </div>
      
      <p className="event-desc">{event.description.length > 100 ? event.description.substring(0, 100) + '...' : event.description}</p>
      
      <div className="event-meta">
        <div className="meta-item">
          <Calendar size={16} className="meta-icon" />
          <span>{new Date(event.date).toLocaleDateString()}</span>
        </div>
        <div className="meta-item">
          <Clock size={16} className="meta-icon" />
          <span>{event.time}</span>
        </div>
        <div className="meta-item">
          <MapPin size={16} className="meta-icon" />
          <span>{event.venue}</span>
        </div>
      </div>
      
      <div className="event-actions">
        <Link to={`/event/${event.id}`} className="btn btn-primary" style={{flex: 1, textDecoration: 'none'}}>
          View Details
        </Link>
        {actions}
      </div>
    </div>
  );
};
