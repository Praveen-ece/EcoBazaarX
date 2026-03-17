import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { productService } from '../services/api';

const AddProduct = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({
    name: '', description: '', price: '', stock: '', category: '', imageUrl: ''
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) { navigate('/login'); return; }
    const u = JSON.parse(userData);
    if (u.role === 'USER') { navigate('/dashboard'); return; }

    if (isEdit) {
      productService.getById(id).then(res => {
        const p = res.data;
        setForm({
          name: p.name || '', description: p.description || '',
          price: p.price || '', stock: p.stock || '',
          category: p.category || '', imageUrl: p.imageUrl || ''
        });
      }).catch(() => navigate('/products'));
    }
  }, [id, isEdit, navigate]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const payload = { ...form, price: parseFloat(form.price), stock: parseInt(form.stock) };
      if (isEdit) {
        await productService.update(id, payload);
        setSuccess('Product updated successfully!');
      } else {
        await productService.create(payload);
        setSuccess('Product added successfully!');
        setForm({ name: '', description: '', price: '', stock: '', category: '', imageUrl: '' });
      }
      setTimeout(() => navigate('/products'), 1200);
    } catch (err) {
      setError(err.response?.data || 'Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  const categories = ['Electronics', 'Clothing', 'Food', 'Home & Garden', 'Sports', 'Books', 'Eco Products', 'Other'];

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>{isEdit ? 'Edit Product' : 'Add New Product'}</h1>
        <p>{isEdit ? 'Update product details' : 'List a new product for sale'}</p>
      </div>
      <div className="card" style={{ maxWidth: 560 }}>
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Product Name *</label>
            <input name="name" value={form.name} onChange={handleChange} required placeholder="e.g. Bamboo Water Bottle" />
          </div>
          <div className="form-group">
            <label>Description</label>
            <input name="description" value={form.description} onChange={handleChange} placeholder="Brief product description" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label>Price (₹) *</label>
              <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} required placeholder="0.00" />
            </div>
            <div className="form-group">
              <label>Stock *</label>
              <input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} required placeholder="0" />
            </div>
          </div>
          <div className="form-group">
            <label>Category</label>
            <select name="category" value={form.category} onChange={handleChange}>
              <option value="">Select category</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Image URL</label>
            <input name="imageUrl" value={form.imageUrl} onChange={handleChange} placeholder="https://..." />
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
            <button type="submit" className="btn" disabled={loading}>
              {loading ? 'Saving...' : isEdit ? 'Update Product' : 'Add Product'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/products')}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
