import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { productService, orderService, adminService } from '../services/api';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) { navigate('/login'); return; }
    const u = JSON.parse(userData);
    setUser(u);
    loadStats(u);
  }, [navigate]);

  const loadStats = async (u) => {
    try {
      if (u.role === 'ADMIN') {
        const [users, products, orders] = await Promise.all([
          adminService.getUsers(), productService.getAll(), orderService.getAll()
        ]);
        const sellers = users.data.filter(x => x.role === 'SELLER').length;
        setStats({ users: users.data.length, sellers, products: products.data.length, orders: orders.data.length });
      } else if (u.role === 'SELLER') {
        const [products, orders] = await Promise.all([productService.getAll(), orderService.getAll()]);
        const revenue = orders.data.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
        setStats({ products: products.data.length, orders: orders.data.length, revenue });
      } else {
        const orders = await orderService.getAll();
        setStats({ orders: orders.data.length });
      }
    } catch (e) {
      // stats not critical
    }
  };

  if (!user) return null;

  const AdminDash = () => (
    <>
      <div className="page-header">
        <h1>Admin Dashboard</h1>
        <p>Manage the entire EcoBazzer platform</p>
      </div>
      <div className="stats-grid">
        <div className="stat-card"><div className="stat-value">{stats.users ?? 0}</div><div className="stat-label">Total Users</div></div>
        <div className="stat-card"><div className="stat-value">{stats.sellers ?? 0}</div><div className="stat-label">Sellers</div></div>
        <div className="stat-card"><div className="stat-value">{stats.products ?? 0}</div><div className="stat-label">Products</div></div>
        <div className="stat-card"><div className="stat-value">{stats.orders ?? 0}</div><div className="stat-label">Orders</div></div>
      </div>
      <div className="card">
        <div className="card-title">Quick Actions</div>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button className="btn btn-sm" onClick={() => navigate('/admin/users')}>👥 Manage Users</button>
          <button className="btn btn-sm btn-secondary" onClick={() => navigate('/products')}>📦 Products</button>
          <button className="btn btn-sm btn-secondary" onClick={() => navigate('/orders')}>📋 Orders</button>
          <button className="btn btn-sm btn-outline" onClick={() => navigate('/profile')}>👤 Profile</button>
        </div>
      </div>
    </>
  );

  const SellerDash = () => (
    <>
      <div className="page-header">
        <h1>Seller Dashboard</h1>
        <p>Manage your products and track sales</p>
      </div>
      <div className="stats-grid">
        <div className="stat-card"><div className="stat-value">{stats.products ?? 0}</div><div className="stat-label">My Products</div></div>
        <div className="stat-card"><div className="stat-value">{stats.orders ?? 0}</div><div className="stat-label">Orders Received</div></div>
        <div className="stat-card"><div className="stat-value">₹{(stats.revenue ?? 0).toFixed(0)}</div><div className="stat-label">Total Revenue</div></div>
      </div>
      <div className="card">
        <div className="card-title">Quick Actions</div>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button className="btn btn-sm" onClick={() => navigate('/products')}>📦 My Products</button>
          <button className="btn btn-sm btn-secondary" onClick={() => navigate('/products/add')}>➕ Add Product</button>
          <button className="btn btn-sm btn-secondary" onClick={() => navigate('/orders')}>📋 Orders</button>
          <button className="btn btn-sm btn-outline" onClick={() => navigate('/profile')}>👤 My Profile</button>
        </div>
      </div>
      <div className="card">
        <div className="card-title">Recent Orders</div>
        <p className="text-muted">Go to <button className="btn btn-sm btn-outline" style={{ display: 'inline', padding: '2px 10px' }} onClick={() => navigate('/orders')}>Orders</button> to manage them.</p>
      </div>
    </>
  );

  const UserDash = () => (
    <>
      <div className="page-header">
        <h1>Welcome, {user.username}!</h1>
        <p>Browse eco-friendly products and manage your orders</p>
      </div>
      <div className="stats-grid">
        <div className="stat-card"><div className="stat-value">{stats.orders ?? 0}</div><div className="stat-label">My Orders</div></div>
      </div>
      <div className="card">
        <div className="card-title">Quick Actions</div>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button className="btn btn-sm" onClick={() => navigate('/shop')}>🛍️ Browse Shop</button>
          <button className="btn btn-sm btn-secondary" onClick={() => navigate('/orders')}>📋 My Orders</button>
          <button className="btn btn-sm btn-outline" onClick={() => navigate('/profile')}>👤 My Profile</button>
        </div>
      </div>
    </>
  );

  return (
    <div className="main-content">
      {user.role === 'ADMIN' && <AdminDash />}
      {user.role === 'SELLER' && <SellerDash />}
      {user.role === 'USER' && <UserDash />}
    </div>
  );
};

export default Dashboard;
