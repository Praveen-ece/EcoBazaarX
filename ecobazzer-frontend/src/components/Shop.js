import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productService, orderService } from '../services/api';

const Shop = () => {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [ordering, setOrdering] = useState(null);
  const [orderSuccess, setOrderSuccess] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [imgErrors, setImgErrors] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) { navigate('/login'); return; }
    const u = JSON.parse(userData);
    setUser(u);
    fetchProducts();
  }, [navigate]); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchProducts = async () => {
    try {
      const res = await productService.getAll();
      setProducts(res.data.filter(p => p.active));
    } catch {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleOrder = async (product) => {
    setOrdering(product.id);
    setOrderSuccess('');
    setError('');
    try {
      await orderService.place({ productId: product.id, quantity: 1 });
      setOrderSuccess(`✅ Order placed for "${product.name}"!`);
      setTimeout(() => setOrderSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || (typeof err.response?.data === 'string' ? err.response.data : null) || 'Failed to place order');
      setTimeout(() => setError(''), 3000);
    } finally {
      setOrdering(null);
    }
  };

  const categories = [...new Set(products.map(p => p.category).filter(Boolean))];

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.description || '').toLowerCase().includes(search.toLowerCase());
    const matchCat = !category || p.category === category;
    return matchSearch && matchCat;
  });

  if (!user) return null;

  return (
    <div className="main-content">
      <div className="page-header flex-between" style={{ flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1>🌿 Eco Shop</h1>
          <p>Browse and order eco-friendly products</p>
        </div>
        <button className="btn btn-sm btn-outline" onClick={() => navigate('/orders')}>📋 My Orders</button>
      </div>

      {orderSuccess && <div className="alert alert-success">{orderSuccess}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <input
          placeholder="🔍 Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: 200, padding: '9px 14px', border: '1px solid #ddd', borderRadius: 6, fontSize: 14, outline: 'none' }}
        />
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={{ padding: '9px 14px', border: '1px solid #ddd', borderRadius: 6, fontSize: 14, outline: 'none', background: 'white' }}
        >
          <option value="">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {loading ? (
        <p className="text-muted">Loading products...</p>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <p style={{ fontSize: '3rem' }}>🌱</p>
          <p className="text-muted" style={{ marginTop: 12 }}>No products found.</p>
        </div>
      ) : (
        <div className="product-grid">
          {filtered.map(p => (
            <div key={p.id} className="product-card">
              <div className="product-img-wrap">
                {p.imageUrl && !imgErrors[p.id]
                  ? <img src={p.imageUrl} alt={p.name} className="product-img"
                      onError={() => setImgErrors(prev => ({ ...prev, [p.id]: true }))} />
                  : <div className="product-img-placeholder">📦</div>
                }
                {p.category && <span className="product-category-badge">{p.category}</span>}
              </div>
              <div className="product-card-body">
                <div className="product-name">{p.name}</div>
                {p.description && <div className="product-desc">{p.description.substring(0, 70)}{p.description.length > 70 ? '...' : ''}</div>}
                <div className="product-meta">
                  <span className="product-price">₹{p.price?.toFixed(2)}</span>
                  <span className="product-stock" style={{ color: p.stock > 0 ? '#27ae60' : '#e74c3c' }}>
                    {p.stock > 0 ? `${p.stock} in stock` : 'Out of stock'}
                  </span>
                </div>
                {p.sellerName && <div className="text-muted" style={{ fontSize: 11, marginTop: 4 }}>by {p.sellerName}</div>}
                <button
                  className="btn btn-sm"
                  style={{ marginTop: 12, width: '100%' }}
                  disabled={p.stock === 0 || ordering === p.id}
                  onClick={() => handleOrder(p)}
                >
                  {ordering === p.id ? 'Ordering...' : p.stock === 0 ? 'Out of Stock' : '🛒 Order Now'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Shop;

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) { navigate('/login'); return; }
    const u = JSON.parse(userData);
    setUser(u);
    fetchProducts();
  }, [navigate]); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchProducts = async () => {
    try {
      const res = await productService.getAll();
      setProducts(res.data.filter(p => p.active));
    } catch {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleOrder = async (product) => {
    setOrdering(product.id);
    setOrderSuccess('');
    setError('');
    try {
      await orderService.place({ productId: product.id, quantity: 1 });
      setOrderSuccess(`✅ Order placed for "${product.name}"!`);
      setTimeout(() => setOrderSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || (typeof err.response?.data === 'string' ? err.response.data : null) || 'Failed to place order');
      setTimeout(() => setError(''), 3000);
    } finally {
      setOrdering(null);
    }
  };

  const categories = [...new Set(products.map(p => p.category).filter(Boolean))];

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.description || '').toLowerCase().includes(search.toLowerCase());
    const matchCat = !category || p.category === category;
    return matchSearch && matchCat;
  });

  if (!user) return null;

  return (
    <div className="main-content">
      <div className="page-header flex-between" style={{ flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1>🌿 Eco Shop</h1>
          <p>Browse and order eco-friendly products</p>
        </div>
        <button className="btn btn-sm btn-outline" onClick={() => navigate('/orders')}>📋 My Orders</button>
      </div>

      {orderSuccess && <div className="alert alert-success">{orderSuccess}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <input
          placeholder="🔍 Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: 200, padding: '9px 14px', border: '1px solid #ddd', borderRadius: 6, fontSize: 14, outline: 'none' }}
        />
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={{ padding: '9px 14px', border: '1px solid #ddd', borderRadius: 6, fontSize: 14, outline: 'none', background: 'white' }}
        >
          <option value="">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {loading ? (
        <p className="text-muted">Loading products...</p>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <p style={{ fontSize: '3rem' }}>🌱</p>
          <p className="text-muted" style={{ marginTop: 12 }}>No products found.</p>
        </div>
      ) : (
        <div className="product-grid">
          {filtered.map(p => (
            <div key={p.id} className="product-card">
              <div className="product-img-wrap">
                {p.imageUrl
                  ? <img src={p.imageUrl} alt={p.name} className="product-img" onError={e => { e.target.onerror = null; e.target.src = ''; e.target.style.display = 'none'; e.target.parentNode.innerHTML = '<div class="product-img-placeholder">📦</div>'; }} />
                  : <div className="product-img-placeholder">📦</div>
                }
                {p.category && <span className="product-category-badge">{p.category}</span>}
              </div>
              <div className="product-card-body">
                <div className="product-name">{p.name}</div>
                {p.description && <div className="product-desc">{p.description.substring(0, 70)}{p.description.length > 70 ? '...' : ''}</div>}
                <div className="product-meta">
                  <span className="product-price">₹{p.price?.toFixed(2)}</span>
                  <span className="product-stock" style={{ color: p.stock > 0 ? '#27ae60' : '#e74c3c' }}>
                    {p.stock > 0 ? `${p.stock} in stock` : 'Out of stock'}
                  </span>
                </div>
                {p.sellerName && <div className="text-muted" style={{ fontSize: 11, marginTop: 4 }}>by {p.sellerName}</div>}
                <button
                  className="btn btn-sm"
                  style={{ marginTop: 12, width: '100%' }}
                  disabled={p.stock === 0 || ordering === p.id}
                  onClick={() => handleOrder(p)}
                >
                  {ordering === p.id ? 'Ordering...' : p.stock === 0 ? 'Out of Stock' : '🛒 Order Now'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Shop;
