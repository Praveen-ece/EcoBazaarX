import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminService } from '../services/api';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) { navigate('/login'); return; }
    const u = JSON.parse(userData);
    if (u.role !== 'ADMIN') { navigate('/dashboard'); return; }
    fetchUsers();
  }, [navigate]);

  const fetchUsers = async () => {
    try {
      const res = await adminService.getUsers();
      setUsers(res.data);
    } catch (err) {
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (id) => {
    try {
      await adminService.toggleUser(id);
      setUsers(users.map(u => u.id === id ? { ...u, enabled: !u.enabled } : u));
    } catch (err) {
      setError('Failed to update user');
    }
  };

  const roleColor = { ADMIN: 'badge-admin', USER: 'badge-user', SELLER: 'badge-seller' };

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>User Management</h1>
        <p>View and manage all registered users</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card">
        <div className="card-title">All Users ({users.length})</div>
        {loading ? (
          <p className="text-muted">Loading users...</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>ID</th><th>Username</th><th>Email</th><th>Role</th><th>Status</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>#{u.id}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div className="avatar" style={{ width: 32, height: 32, fontSize: 14 }}>
                        {u.username[0].toUpperCase()}
                      </div>
                      {u.username}
                    </div>
                  </td>
                  <td>{u.email}</td>
                  <td><span className={`badge ${roleColor[u.role] || 'badge-user'}`}>{u.role}</span></td>
                  <td><span className={`badge ${u.enabled ? 'badge-active' : 'badge-inactive'}`}>{u.enabled ? 'Active' : 'Inactive'}</span></td>
                  <td>
                    <button
                      className={`btn btn-sm ${u.enabled ? 'btn-danger' : 'btn-outline'}`}
                      onClick={() => handleToggle(u.id)}
                    >
                      {u.enabled ? 'Disable' : 'Enable'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;
