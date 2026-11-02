import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { checkAdminAuth } from '../../services/adminStore.js';

export const AdminGuard: React.FC = () => {
  const location = useLocation();

  if (!checkAdminAuth()) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
};
