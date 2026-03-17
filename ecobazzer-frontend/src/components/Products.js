import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productService } from '../services/api';

const Products = () => {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) { navigate('/login'); return; }
    const u = JSON.parse(userData);
    setUser(u);
    fetchProducts();
  }, [navigate]);

  const fetchProducts = async () => {
    try {
      const res = await productService.getAll();
      setProducts(res.data);
    } catch (err) {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await productService.delete(id);
      setProducts(products.filter(p => p.id !== id));
    } catch (err) {
      setError('Failed to delete product');
    }
  };

  if (!user) return null;

  return (
    <div className="main-content">
      <div className="page-header flex-between">
        <div>
          <h1>{user.role === 'ADMIN' ? 'All Products' : 'My Products'}</h1>
          <p>{user.role === 'ADMIN' ? 'Manage all platform products' : 'Manage your listings'}</p>
        </div>
        {(user.role === 'SELLER' || user.role === 'ADMIN') && (
          <button className="btn btn-sm" onClick={() => navigate('/products/add')}>➕ Add Product</button>
        )}
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card">
        <div className="card-title">Products ({products.length})</div>
        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <p style={{ fontSize: '3rem' }}>📦</p>
            <p className="text-muted" style={{ marginTop: '12px' }}>No products yet.</p>
            {user.role === 'SELLER' && (
              <button className="btn btn-sm" style={{ marginTop: '16px' }} onClick={() => navigate('/products/add')}>
                Add your first product
              </button>
            )}
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                {user.role === 'ADMIN' && <th>Seller</th>}
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}>
                  <td>
                    {p.imageUrl
                      ? <img src={p.imageUrl} alt={p.name} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6, border: '1px solid #eee' }} onError={e => { e.target.style.display='none'; }} />
                      : <div style={{ width: 48, height: 48, background: '#f0f2f5', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>📦</div>
                    }
                  </td>
                  <td>
                    <strong>{p.name}</strong>
                    {p.description && <div className="text-muted" style={{ fontSize: 12 }}>{p.description.substring(0, 50)}{p.description.length > 50 ? '...' : ''}</div>}
                  </td>
                  <td>{p.category || '-'}</td>
                  <td>₹{p.price?.toFixed(2)}</td>
                  <td>{p.stock}</td>
                  {user.role === 'ADMIN' && <td>{p.sellerName}</td>}
                  <td>
                    <span className={`badge ${p.active ? 'badge-active' : 'badge-inactive'}`}>
                      {p.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button className="btn btn-sm btn-outline" onClick={() => navigate(`/products/edit/${p.id}`)}>Edit</button>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)}>Delete</button>
                    </div>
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

export default Products;
