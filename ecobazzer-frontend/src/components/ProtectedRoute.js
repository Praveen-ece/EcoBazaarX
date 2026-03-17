import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem('token');
  const userData = localStorage.getItem('user');

  if (!token || !userData) {
    return <Navigate to="/login" replace />;
  }

  const user = JSON.parse(userData);

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="access-denied">
        <h2>🚫 Access Denied</h2>
        <p>You don't have permission to view this page.</p>
        <p className="text-muted">Required role: {allowedRoles.join(' or ')}</p>
        <br />
        <button className="btn" style={{ width: 'auto', padding: '10px 24px' }} onClick={() => window.history.back()}>
          Go Back
        </button>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
