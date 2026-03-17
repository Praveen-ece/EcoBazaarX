import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderService } from '../services/api';

const statusColors = {
  PENDING: '#f39c12', CONFIRMED: '#3498db',
  SHIPPED: '#9b59b6', DELIVERED: '#27ae60', CANCELLED: '#e74c3c'
};

const Orders = () => {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) { navigate('/login'); return; }
    const u = JSON.parse(userData);
    setUser(u);
    fetchOrders();
  }, [navigate]);

  const fetchOrders = async () => {
    try {
      const res = await orderService.getAll();
      setOrders(res.data);
    } catch (err) {
      setError('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      const res = await orderService.updateStatus(id, status);
      setOrders(orders.map(o => o.id === id ? res.data : o));
    } catch (err) {
      setError('Failed to update status');
    }
  };

  if (!user) return null;

  const statusOptions = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>{user.role === 'ADMIN' ? 'All Orders' : user.role === 'SELLER' ? 'Orders Received' : 'My Orders'}</h1>
        <p>{user.role === 'USER' ? 'Track your order history' : 'Manage and update order statuses'}</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card">
        <div className="card-title">Orders ({orders.length})</div>
        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <p style={{ fontSize: '3rem' }}>🛒</p>
            <p className="text-muted" style={{ marginTop: '12px' }}>No orders found.</p>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Order ID</th>
                {user.role !== 'USER' && <th>Customer</th>}
                <th>Product</th>
                <th>Qty</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                {user.role !== 'USER' && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id}>
                  <td>#{o.id}</td>
                  {user.role !== 'USER' && <td>{o.username}</td>}
                  <td>{o.productName}</td>
                  <td>{o.quantity}</td>
                  <td>₹{o.totalPrice?.toFixed(2)}</td>
                  <td>
                    <span style={{
                      padding: '3px 10px', borderRadius: '12px', fontSize: '12px',
                      fontWeight: 600, background: statusColors[o.status] + '22',
                      color: statusColors[o.status]
                    }}>
                      {o.status}
                    </span>
                  </td>
                  <td>{o.createdAt ? new Date(o.createdAt).toLocaleDateString() : '-'}</td>
                  {user.role !== 'USER' && (
                    <td>
                      <select
                        value={o.status}
                        onChange={(e) => handleStatusUpdate(o.id, e.target.value)}
                        style={{ padding: '4px 8px', borderRadius: '4px', border: '1px solid #ddd', fontSize: '13px' }}
                      >
                        {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Orders;
