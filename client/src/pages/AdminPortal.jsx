import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { addProduct, getProducts, deleteProduct } from '../api/productApi';

const AdminPortal = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);

  const [newProduct, setNewProduct] = useState({
    name: '',
    brand: '',
    category: '',
    price: '',
    description: '',
    sizes: '7, 8, 9, 10',
    isLimited: false,
  });

  // ✅ Store actual File object, not base64
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null); // just for preview UI

  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) return;
    setLoadingProducts(true);
    getProducts()
      .then(setProducts)
      .catch(() => setErrorMsg('Could not load products.'))
      .finally(() => setLoadingProducts(false));
  }, [isAuthenticated]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === '123456') {
      setIsAuthenticated(true);
    } else {
      alert('Invalid credentials');
    }
  };

  // ✅ CHANGED — just store File + make a local preview URL
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file)); // preview only, never sent to DB
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  // ✅ CHANGED — send FormData instead of JSON
  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      setErrorMsg('Please select a product image.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const sizesArray = newProduct.sizes.split(',').map((s) => s.trim());

      // ✅ Build FormData — this is how files are sent to backend
      const formData = new FormData();
      formData.append('name', newProduct.name);
      formData.append('brand', newProduct.brand);
      formData.append('category', newProduct.category);
      formData.append('price', newProduct.price);
      formData.append('description', newProduct.description);
      formData.append('isLimited', newProduct.isLimited);
      formData.append('sizes', JSON.stringify(sizesArray)); // array as JSON string
      formData.append('image', imageFile); // ✅ actual file object

      const created = await addProduct(formData); // ✅ pass formData directly

      setProducts((prev) => [created, ...prev]);
      setSuccessMsg('✅ Product published!');
      setTimeout(() => setSuccessMsg(''), 4000);

      // Reset form
      setNewProduct({
        name: '', brand: '', category: '', price: '',
        description: '', sizes: '7, 8, 9, 10', isLimited: false,
      });
      setImageFile(null);
      setImagePreview(null);

    } catch (err) {
      setErrorMsg(err.message || 'Failed to publish product.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch {
      alert('Failed to delete product.');
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewProduct((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const labelStyle = {
    display: 'block', fontSize: '11px', textTransform: 'uppercase',
    letterSpacing: '2px', color: '#9ca3af', marginBottom: '8px'
  };
  const inputStyle = { width: '100%', boxSizing: 'border-box' };

  return (
    <>
      <Header />
      <div className="container section-padding" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

        {!isAuthenticated ? (
          <div className="subscribe-card" style={{ width: '100%', maxWidth: '500px', flexDirection: 'column', gap: '30px', alignItems: 'flex-start', padding: '60px 20px' }}>
            <h2 className="section-title" style={{ fontSize: '32px' }}>Admin Login</h2>
            <form style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={handleLogin}>
              <div>
                <label style={labelStyle}>Username</label>
                <input type="text" className="subscribe-input" style={inputStyle} value={username} onChange={(e) => setUsername(e.target.value)} required />
              </div>
              <div>
                <label style={labelStyle}>Password</label>
                <input type="password" className="subscribe-input" style={inputStyle} value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>Login</button>
            </form>
          </div>

        ) : (
          <div style={{ width: '100%', maxWidth: '760px', display: 'flex', flexDirection: 'column', gap: '50px' }}>

            <div className="subscribe-card" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '30px', padding: '60px 20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                <h2 className="section-title">Dashboard</h2>
                <button className="btn btn-outline" onClick={() => setIsAuthenticated(false)}>Logout</button>
              </div>

              <div style={{ width: '100%', borderTop: '1px solid #333', paddingTop: '30px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '20px', color: '#d4ff49' }}>Add New Product</h3>

                {successMsg && <div style={{ padding: '15px', backgroundColor: 'rgba(212,255,73,0.1)', color: '#d4ff49', border: '1px solid #d4ff49', borderRadius: '4px', marginBottom: '20px' }}>{successMsg}</div>}
                {errorMsg   && <div style={{ padding: '15px', backgroundColor: 'rgba(255,68,68,0.1)', color: '#ff4444', border: '1px solid #ff4444', borderRadius: '4px', marginBottom: '20px' }}>{errorMsg}</div>}

                <form className="admin-grid" onSubmit={handleAddProduct}>
                  <div style={{ gridColumn: 'span 2' }}>
                    <label style={labelStyle}>Product Name</label>
                    <input type="text" name="name" value={newProduct.name} onChange={handleChange} className="subscribe-input" style={inputStyle} required />
                  </div>

                  <div>
                    <label style={labelStyle}>Brand</label>
                    <input type="text" name="brand" value={newProduct.brand} onChange={handleChange} className="subscribe-input" style={inputStyle} required />
                  </div>

                  <div>
                    <label style={labelStyle}>Category</label>
                    <input type="text" name="category" value={newProduct.category} onChange={handleChange} className="subscribe-input" style={inputStyle} required />
                  </div>

                  <div>
                    <label style={labelStyle}>Price (e.g., $150.00)</label>
                    <input type="text" name="price" value={newProduct.price} onChange={handleChange} className="subscribe-input" style={inputStyle} required />
                  </div>

                  <div>
                    <label style={labelStyle}>Sizes (comma separated)</label>
                    <input type="text" name="sizes" value={newProduct.sizes} onChange={handleChange} className="subscribe-input" style={inputStyle} required />
                  </div>

                  {/* ✅ CHANGED — single image upload with preview */}
                  <div style={{ gridColumn: 'span 2' }}>
                    <label style={labelStyle}>Product Image</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="subscribe-input"
                      style={{ ...inputStyle, color: '#9ca3af' }}
                    />
                    {/* ✅ Preview using local blob URL — no base64 */}
                    {imagePreview && (
                      <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                        <div style={{ position: 'relative', width: '80px', height: '80px', borderRadius: '4px', overflow: 'hidden', border: '1px solid #333' }}>
                          <img src={imagePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          <button
                            type="button"
                            onClick={removeImage}
                            style={{ position: 'absolute', top: 0, right: 0, background: 'rgba(0,0,0,0.8)', color: '#fff', border: 'none', width: '20px', height: '20px', cursor: 'pointer' }}
                          >×</button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div style={{ gridColumn: 'span 2' }}>
                    <label style={labelStyle}>Description</label>
                    <textarea name="description" value={newProduct.description} onChange={handleChange} className="subscribe-input" style={{ ...inputStyle, minHeight: '100px', resize: 'vertical' }} required />
                  </div>

                  <div style={{ gridColumn: 'span 2', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <input type="checkbox" name="isLimited" checked={newProduct.isLimited} onChange={handleChange} id="isLimited" />
                    <label htmlFor="isLimited" style={{ fontSize: '13px', color: '#fff', letterSpacing: '1px' }}>Limited Edition</label>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ gridColumn: 'span 2', marginTop: '10px' }} disabled={isSubmitting}>
                    {isSubmitting ? 'Publishing...' : 'Publish Product'}
                  </button>
                </form>
              </div>
            </div>

            {/* Products list — unchanged */}
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '20px', color: '#fff', fontSize: '18px', letterSpacing: '1px' }}>
                All Products <span style={{ color: '#d4ff49' }}>({products.length})</span>
              </h3>
              {loadingProducts ? (
                <div style={{ color: '#9ca3af', letterSpacing: '2px', fontSize: '12px' }}>LOADING...</div>
              ) : products.length === 0 ? (
                <div style={{ color: '#9ca3af', fontSize: '14px' }}>No products yet. Add one above.</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {products.map((p) => (
                    <div key={p._id} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', backgroundColor: '#151515', borderRadius: '8px', border: '1px solid #222' }}>
                      <img
                        src={p.image || 'https://placehold.co/80x80/111/d4ff49?text=?'}
                        alt={p.name}
                        style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '6px', flexShrink: 0 }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontFamily: 'var(--font-display)', fontWeight: '700', color: '#fff', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</div>
                        <div style={{ fontSize: '12px', color: '#9ca3af' }}>{p.brand} · {p.category}</div>
                      </div>
                      <div style={{ color: '#d4ff49', fontWeight: '700', fontFamily: 'var(--font-display)', flexShrink: 0 }}>{p.price}</div>
                      {p.isLimited && <span className="tag-limited" style={{ position: 'static', flexShrink: 0 }}>Limited</span>}
                      <button
                        onClick={() => handleDelete(p._id)}
                        style={{ flexShrink: 0, background: 'transparent', border: '1px solid #ff444466', color: '#ff4444', borderRadius: '4px', padding: '6px 12px', cursor: 'pointer', fontSize: '12px', letterSpacing: '1px' }}
                      >Delete</button>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}
      </div>
      {!isAuthenticated && <Footer />}
    </>
  );
};

export default AdminPortal;