import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * ProtectedRoute Component
 * - Checks if user is authenticated
 * - Verifies if user has the required role (e.g., 'candidate' or 'recruiter')
 * - Redirects to /login preserving state or to role home if unauthorized
 */
export const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: 'var(--primary)', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div className="spinner" style={{
            width: '24px',
            height: '24px',
            border: '3px solid rgba(99, 102, 241, 0.2)',
            borderTopColor: '#6366f1',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite'
          }}></div>
          <span>Verifying authentication...</span>
        </div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  // Not logged in -> redirect to login with intended destination in state
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Logged in but doesn't have required role
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect recruiter to recruiter dashboard or candidate to applications
    const destination = user.role === 'recruiter' ? '/recruiter/dashboard' : '/candidate/applications';
    return <Navigate to={destination} replace />;
  }

  return children;
};

export default ProtectedRoute;
