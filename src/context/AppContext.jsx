import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('ems_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('ems_users');
    return saved ? JSON.parse(saved) : [];
  });

  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('ems_events');
    return saved ? JSON.parse(saved) : [];
  });

  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('ems_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  const [comments, setComments] = useState(() => {
    const saved = localStorage.getItem('ems_comments');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('ems_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('ems_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('ems_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('ems_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('ems_comments', JSON.stringify(comments));
  }, [comments]);

  const login = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return { success: true };
    }
    return { success: false, message: 'Invalid credentials' };
  };

  const register = (userData) => {
    if (users.find(u => u.email === userData.email)) {
      return { success: false, message: 'Email already exists' };
    }
    const newUser = { ...userData, id: Date.now().toString() };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  // Event Actions
  const addEvent = (eventData) => {
    const newEvent = { 
      ...eventData, 
      id: Date.now().toString(),
      organizerId: currentUser.id,
      createdAt: new Date().toISOString()
    };
    setEvents([...events, newEvent]);
    return newEvent;
  };

  const updateEvent = (id, updatedData) => {
    setEvents(events.map(e => e.id === id ? { ...e, ...updatedData } : e));
  };

  const deleteEvent = (id) => {
    setEvents(events.filter(e => e.id !== id));
    // Also clean up related bookings and comments
    setBookings(bookings.filter(b => b.eventId !== id));
    setComments(comments.filter(c => c.eventId !== id));
  };

  // Booking Actions
  const bookEvent = (eventId) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return { success: false, message: 'Event not found' };
    
    // Check if already booked
    const alreadyBooked = bookings.find(b => b.eventId === eventId && b.userId === currentUser.id);
    if (alreadyBooked) return { success: false, message: 'Already booked this event' };

    const newBooking = {
      id: `TKT-${Date.now().toString().slice(-6)}`,
      eventId,
      userId: currentUser.id,
      bookedAt: new Date().toISOString()
    };
    setBookings([...bookings, newBooking]);
    return { success: true, bookingId: newBooking.id };
  };

  // Comment Actions
  const addComment = (eventId, text) => {
    const newComment = {
      id: Date.now().toString(),
      eventId,
      userId: currentUser.id,
      userName: currentUser.name,
      text,
      createdAt: new Date().toISOString()
    };
    setComments([...comments, newComment]);
  };

  return (
    <AppContext.Provider value={{
      currentUser, users, events, bookings, comments,
      login, register, logout,
      addEvent, updateEvent, deleteEvent,
      bookEvent, addComment
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
