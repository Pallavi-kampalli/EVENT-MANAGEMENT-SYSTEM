import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { Home } from './pages/Home';
import { LoginRegister } from './pages/LoginRegister';
import { Dashboard, CreateEvent } from './pages/Dashboards';
import { EventDetails } from './pages/EventDetails';
import { TicketView } from './pages/TicketView';
import './index.css';

const ProtectedRoute = ({ children, role }) => {
  const { currentUser } = useAppContext();
  
  if (!currentUser) return <Navigate to="/auth" />;
  if (role && currentUser.role !== role) return <Navigate to="/dashboard" />;
  
  return children;
};

const AppContent = () => {
  const { currentUser } = useAppContext();

  return (
    <div className={`app-container ${currentUser ? 'has-sidebar' : ''}`}>
      <Navbar />
      {currentUser && <Sidebar />}
      <main className="dashboard-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<LoginRegister />} />
          <Route path="/event/:id" element={<EventDetails />} />
          
          {/* Protected Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/create-event" element={
            <ProtectedRoute role="organizer">
              <CreateEvent />
            </ProtectedRoute>
          } />
          
          <Route path="/my-tickets" element={
            <ProtectedRoute role="participant">
              <TicketView />
            </ProtectedRoute>
          } />
        </Routes>
      </main>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <Router>
        <AppContent />
      </Router>
    </AppProvider>
  );
}

export default App;
