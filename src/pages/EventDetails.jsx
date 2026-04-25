import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Textarea } from '../components/ui/Input';
import { Calendar, MapPin, Clock, IndianRupee, ArrowLeft, User } from 'lucide-react';
import './Dashboards.css';

export const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, currentUser, bookEvent, comments, addComment } = useAppContext();
  
  const [commentText, setCommentText] = useState('');
  const [bookError, setBookError] = useState('');

  const event = events.find(e => e.id === id);
  const eventComments = comments.filter(c => c.eventId === id);

  if (!event) return <div className="dashboard-page"><h2>Event not found</h2></div>;

  const handleBook = () => {
    if (!currentUser) {
      navigate('/auth');
      return;
    }
    const res = bookEvent(event.id);
    if (res.success) {
      navigate('/my-tickets');
    } else {
      setBookError(res.message);
    }
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(event.id, commentText);
    setCommentText('');
  };

  const isOrganizer = currentUser?.role === 'organizer';

  return (
    <div className="dashboard-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <button className="btn btn-secondary" style={{ marginBottom: '1.5rem' }} onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Back
      </button>

      <div className="glass-panel" style={{ padding: '2.5rem', marginBottom: '2rem' }}>
        <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{event.title}</h1>
        
        <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
            <Calendar size={18} className="meta-icon" />
            <span>{new Date(event.date).toLocaleDateString()}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
            <Clock size={18} className="meta-icon" />
            <span>{event.time}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
            <MapPin size={18} className="meta-icon" />
            <span>{event.venue}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
            <IndianRupee size={18} className="meta-icon" />
            <span style={{ fontWeight: 600, color: event.price > 0 ? 'var(--accent-primary)' : 'var(--success)' }}>
              {event.price > 0 ? event.price : 'Free'}
            </span>
          </div>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '0.5rem' }}>About this event</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
            {event.description}
          </p>
        </div>

        {!isOrganizer && (
          <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)' }}>
            {bookError && <div className="form-error" style={{ marginBottom: '1rem' }}>{bookError}</div>}
            <Button onClick={handleBook} style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}>
              Book Ticket
            </Button>
          </div>
        )}
      </div>

      <div className="glass-panel" style={{ padding: '2.5rem' }}>
        <h3 style={{ marginBottom: '1.5rem' }}>Comments ({eventComments.length})</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          {eventComments.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>No comments yet. Be the first to comment!</p>
          ) : (
            eventComments.map(comment => (
              <div key={comment.id} style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <User size={16} />
                  <span style={{ fontWeight: 600 }}>{comment.userName}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginLeft: 'auto' }}>
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p style={{ color: 'var(--text-secondary)' }}>{comment.text}</p>
              </div>
            ))
          )}
        </div>

        {currentUser ? (
          <form onSubmit={handleComment}>
            <Textarea 
              placeholder="Add a comment..." 
              value={commentText} 
              onChange={(e) => setCommentText(e.target.value)} 
              style={{ minHeight: '80px', marginBottom: '1rem' }}
            />
            <Button type="submit" disabled={!commentText.trim()}>Post Comment</Button>
          </form>
        ) : (
          <p style={{ color: 'var(--text-secondary)' }}>Please log in to post a comment.</p>
        )}
      </div>
    </div>
  );
};
