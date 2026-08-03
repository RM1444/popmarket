// popmarket/client/src/components/ProtectedRoute.js

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

function ProtectedRoute({ children }) {
  const location = useLocation();
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  if (!userInfo) {
    return <Navigate to={`/login?redirect=${location.pathname}`} replace />;
  }
  return children;
}

export default ProtectedRoute;
