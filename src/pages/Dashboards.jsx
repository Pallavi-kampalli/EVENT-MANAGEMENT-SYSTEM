import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { EventCard } from '../components/ui/EventCard';
import { Button } from '../components/ui/Button';
import { Input, Textarea } from '../components/ui/Input';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export const Dashboard = () => {
  const { currentUser, events, deleteEvent } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');

  if (!currentUser) return null;

  const isOrganizer = currentUser.role === 'organizer';

  if (isOrganizer) {
    const myEvents = events.filter(e => e.organizerId === currentUser.id);

    return (
      <div className="dashboard-page animate-fade-in">
        <div className="dashboard-header">
          <h2 className="gradient-text">My Events</h2>
          <p>Manage the events you have created.</p>
        </div>
        
        {myEvents.length === 0 ? (
          <div className="empty-state glass-panel">
            <h3>No events found</h3>
            <p>You haven't created any events yet.</p>
          </div>
        ) : (
          <div className="events-grid">
            {myEvents.map(event => (
              <EventCard 
                key={event.id} 
                event={event} 
                actions={
                  <Button variant="danger" onClick={() => deleteEvent(event.id)}>
                    Delete
                  </Button>
                }
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  // Participant View
  const availableEvents = events.filter(e => 
    e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard-page animate-fade-in">
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 className="gradient-text">Discover Events</h2>
          <p>Find and book your next experience.</p>
        </div>
        <div className="search-bar" style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
          <Search size={18} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input 
            type="text" 
            className="form-input" 
            placeholder="Search events..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '35px' }}
          />
        </div>
      </div>
      
      {availableEvents.length === 0 ? (
        <div className="empty-state glass-panel">
          <h3>No events found</h3>
          <p>There are currently no events matching your search.</p>
        </div>
      ) : (
        <div className="events-grid">
          {availableEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
};

export const CreateEvent = () => {
  const { addEvent } = useAppContext();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '', description: '', date: '', time: '', venue: '', price: 0
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addEvent(formData);
    navigate('/dashboard');
  };

  const handleChange = (e) => {
    const value = e.target.name === 'price' ? Number(e.target.value) : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  return (
    <div className="create-event-page animate-fade-in">
      <div className="dashboard-header">
        <h2 className="gradient-text">Create New Event</h2>
        <p>Fill in the details to publish a new event.</p>
      </div>
      
      <form className="glass-panel" style={{ padding: '2rem', maxWidth: '600px' }} onSubmit={handleSubmit}>
        <Input label="Event Title" name="title" required value={formData.title} onChange={handleChange} />
        <Textarea label="Description" name="description" required value={formData.description} onChange={handleChange} />
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <Input type="date" label="Date" name="date" required value={formData.date} onChange={handleChange} />
          <Input type="time" label="Time" name="time" required value={formData.time} onChange={handleChange} />
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
          <Input label="Venue" name="venue" required value={formData.venue} onChange={handleChange} />
          <Input type="number" label="Price (₹)" name="price" min="0" required value={formData.price} onChange={handleChange} />
        </div>
        
        <Button type="submit" style={{ marginTop: '1rem' }}>Create Event</Button>
      </form>
    </div>
  );
};
