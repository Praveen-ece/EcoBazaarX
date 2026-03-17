import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const NavBtn = ({ to, children }) => (
    <button
      onClick={() => navigate(to)}
      style={{
        color: location.pathname === to ? '#4ecca3' : '#ccc',
        background: location.pathname === to ? 'rgba(78,204,163,0.15)' : 'none',
        border: 'none', cursor: 'pointer',
        padding: '8px 14px', borderRadius: '6px',
        fontSize: '14px', fontWeight: location.pathname === to ? '600' : '400',
        transition: 'all 0.2s'
      }}
    >
      {children}
    </button>
  );

  return (
    <nav className="navbar">
      <span className="navbar-brand" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
        🌿 EcoBazzer
      </span>
      <div className="nav-links">
        {user ? (
          <>
            <NavBtn to="/dashboard">Dashboard</NavBtn>
            {user.role === 'ADMIN' && <NavBtn to="/admin/users">👥 Users</NavBtn>}
            {user.role === 'ADMIN' && <NavBtn to="/orders">📋 Orders</NavBtn>}
            {(user.role === 'SELLER' || user.role === 'ADMIN') && <NavBtn to="/products">📦 Products</NavBtn>}
            {user.role === 'USER' && <NavBtn to="/shop">🛍️ Shop</NavBtn>}
            {user.role === 'USER' && <NavBtn to="/orders">📋 My Orders</NavBtn>}
            <NavBtn to="/profile">👤 Profile</NavBtn>
            <button
              onClick={onLogout}
              style={{
                background: '#e74c3c', color: 'white', border: 'none',
                padding: '7px 14px', borderRadius: '6px', cursor: 'pointer',
                fontSize: '14px', marginLeft: '4px'
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <NavBtn to="/login">Login</NavBtn>
            <NavBtn to="/register">Register</NavBtn>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
