import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productApi';

const ArchitectedMotion = () => {

const [products, setProducts] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section className="products-section container section-padding">
        <div className="products-header">
          <h2 className="section-title">Architected Motion</h2>
        </div>
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#9ca3af', letterSpacing: '2px', fontSize: '13px' }}>
          LOADING COLLECTION...
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="products-section container section-padding">
        <div className="products-header">
          <h2 className="section-title">Architected Motion</h2>
        </div>
        <div style={{ textAlign: 'center', padding: '40px 0', color: '#ff4444' }}>
          Could not load products. Make sure the server is running.
        </div>
      </section>
    );
  }

  return (
    <section className="products-section container section-padding">
      <div className="products-header">
        <h2 className="section-title">Architected Motion</h2>
        <p>Our top-selling silhouettes, refined for the urban landscape and the high-speed track.</p>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <div key={product._id} className="product-card">
            <Link to={`/product/${product._id}`} className="product-img-wrapper" style={{ display: 'flex', textDecoration: 'none' }}>
              {product.isLimited && <span className="tag-limited">Limited</span>}
              <img
                src={product.image || product.images?.[0] || 'https://placehold.co/600x400/151515/d4ff49?text=KINETIC'}
                alt={product.name}
                className="product-img"
              />
            </Link>
            <div className="product-info">
              <div className="product-details">
                <Link to={`/product/${product._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <h3 className="product-name">{product.name}</h3>
                </Link>
                <span className="product-category">{product.category}</span>
              </div>
              <div className="product-action">
                <span className="product-price">{product.price}</span>
                <Link to={`/product/${product._id}`} className="btn-buy" style={{ textDecoration: 'none', display: 'inline-block', textAlign: 'center' }}>
                  Enquiry
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ArchitectedMotion;
