import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ isAllowed, children }) {
  // If the user is not allowed (not logged in), redirect to /login
  if (!isAllowed) {
    return <Navigate to="/login" replace />;
  }

  // Otherwise, render the protected content
  return children;
}
