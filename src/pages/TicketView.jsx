import React from 'react';
import { useAppContext } from '../context/AppContext';
import { QRCodeSVG } from 'qrcode.react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import './Dashboards.css';

export const TicketView = () => {
  const { currentUser, bookings, events } = useAppContext();

  if (!currentUser) return null;

  const myBookings = bookings.filter(b => b.userId === currentUser.id);

  return (
    <div className="dashboard-page animate-fade-in">
      <div className="dashboard-header">
        <h2 className="gradient-text">My Tickets</h2>
        <p>View your booked events and tickets.</p>
      </div>

      {myBookings.length === 0 ? (
        <div className="empty-state glass-panel">
          <h3>No tickets found</h3>
          <p>You haven't booked any events yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {myBookings.map(booking => {
            const event = events.find(e => e.id === booking.eventId);
            if (!event) return null;

            return (
              <div key={booking.id} className="glass-panel" style={{ display: 'flex', overflow: 'hidden', flexWrap: 'wrap' }}>
                <div style={{ flex: '1', minWidth: '300px', padding: '2rem', borderRight: '2px dashed rgba(255,255,255,0.1)' }}>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{event.title}</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Ticket ID: <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{booking.id}</span></p>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--text-secondary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Calendar size={18} className="meta-icon" />
                      <span>{new Date(event.date).toLocaleDateString()}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Clock size={18} className="meta-icon" />
                      <span>{event.time}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <MapPin size={18} className="meta-icon" />
                      <span>{event.venue}</span>
                    </div>
                  </div>

                  <div style={{ marginTop: '2rem' }}>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Attendee Name</p>
                    <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>{currentUser.name}</p>
                  </div>
                </div>
                
                <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minWidth: '250px', background: 'rgba(0,0,0,0.2)' }}>
                  <div style={{ padding: '1rem', background: 'white', borderRadius: '8px', marginBottom: '1rem' }}>
                    <QRCodeSVG value={booking.id} size={150} />
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Scan at entrance</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
