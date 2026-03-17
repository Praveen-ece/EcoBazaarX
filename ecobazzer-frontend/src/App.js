import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import './App.css';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './components/Login';
import Register from './components/Register';
import UserRegister from './components/UserRegister';
import SellerRegister from './components/SellerRegister';
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';
import Dashboard from './components/Dashboard';
import Profile from './components/Profile';
import AdminUsers from './components/AdminUsers';
import Products from './components/Products';
import AddProduct from './components/AddProduct';
import Orders from './components/Orders';
import Shop from './components/Shop';

const PUBLIC_PATHS = ['/login', '/register', '/forgot-password', '/reset-password'];

const AppLayout = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) setUser(JSON.parse(userData));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  const handleLogin = () => {
    const userData = localStorage.getItem('user');
    if (userData) setUser(JSON.parse(userData));
  };

  const isPublic = PUBLIC_PATHS.some(p => window.location.pathname.startsWith(p));

  return (
    <>
      {user && !isPublic && <Navbar user={user} onLogout={handleLogout} />}
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register/user" element={<UserRegister />} />
        <Route path="/register/seller" element={<SellerRegister />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* All authenticated */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

        {/* Admin only */}
        <Route path="/admin/users" element={
          <ProtectedRoute allowedRoles={['ADMIN']}><AdminUsers /></ProtectedRoute>
        } />

        {/* Admin + Seller */}
        <Route path="/products" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'SELLER']}><Products /></ProtectedRoute>
        } />
        <Route path="/products/add" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'SELLER']}><AddProduct /></ProtectedRoute>
        } />
        <Route path="/products/edit/:id" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'SELLER']}><AddProduct /></ProtectedRoute>
        } />

        {/* Admin + User (orders) */}
        <Route path="/orders" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'USER', 'SELLER']}><Orders /></ProtectedRoute>
        } />

        {/* Shop - USER only */}
        <Route path="/shop" element={
          <ProtectedRoute allowedRoles={['USER']}><Shop /></ProtectedRoute>
        } />

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
