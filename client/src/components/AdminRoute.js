// popmarket/client/src/components/AdminRoute.js

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

export default function AdminRoute({ children }) {
  const location = useLocation();
  const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null');

  if (!userInfo) {
    return <Navigate to={`/login?redirect=${location.pathname}`} replace />;
  }
  if (!userInfo.isAdmin) {
    return <Navigate to="/" replace />;
  }
  return children;
}
