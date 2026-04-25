import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, CalendarSearch, Ticket } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import './Sidebar.css';

export const Sidebar = () => {
  const { currentUser } = useAppContext();

  if (!currentUser) return null;

  const isOrganizer = currentUser.role === 'organizer';

  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-content">
        <div className="sidebar-section">
          <h4 className="sidebar-title">Menu</h4>
          <nav className="sidebar-nav">
            {isOrganizer ? (
              <>
                <NavLink to="/dashboard" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
                  <LayoutDashboard size={20} />
                  <span>Dashboard</span>
                </NavLink>
                <NavLink to="/create-event" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
                  <PlusCircle size={20} />
                  <span>Create Event</span>
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/dashboard" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
                  <CalendarSearch size={20} />
                  <span>Browse Events</span>
                </NavLink>
                <NavLink to="/my-tickets" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
                  <Ticket size={20} />
                  <span>My Tickets</span>
                </NavLink>
              </>
            )}
          </nav>
        </div>
      </div>
    </aside>
  );
};
