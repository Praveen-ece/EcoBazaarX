import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) { navigate('/login'); return; }
    setUser(JSON.parse(userData));
  }, [navigate]);

  if (!user) return null;

  const roleColor = { ADMIN: 'badge-admin', USER: 'badge-user', SELLER: 'badge-seller' };

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>My Profile</h1>
        <p>View and manage your account details</p>
      </div>
      <div className="card" style={{ maxWidth: 520 }}>
        <div className="profile-header">
          <div className="avatar">{user.username[0].toUpperCase()}</div>
          <div className="profile-info">
            <h3>{user.username}</h3>
            <p>{user.email}</p>
            <span className={`badge ${roleColor[user.role] || 'badge-user'}`}>{user.role}</span>
          </div>
        </div>
        <hr className="divider" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="flex-between">
            <span className="text-muted">User ID</span>
            <strong>#{user.id}</strong>
          </div>
          <div className="flex-between">
            <span className="text-muted">Username</span>
            <strong>{user.username}</strong>
          </div>
          <div className="flex-between">
            <span className="text-muted">Email</span>
            <strong>{user.email}</strong>
          </div>
          <div className="flex-between">
            <span className="text-muted">Role</span>
            <span className={`badge ${roleColor[user.role] || 'badge-user'}`}>{user.role}</span>
          </div>
          <div className="flex-between">
            <span className="text-muted">Account Status</span>
            <span className="badge badge-active">Active</span>
          </div>
        </div>
        <hr className="divider" />
        <button className="btn btn-outline" onClick={() => navigate('/dashboard')}>← Back to Dashboard</button>
      </div>
    </div>
  );
};

export default Profile;
