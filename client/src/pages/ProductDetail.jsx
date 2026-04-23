import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../api/productApi';
import Header from '../components/Header';
import Footer from '../components/Footer';

// ✅ Put your WhatsApp number in frontend .env as VITE_WHATSAPP_NUMBER=9037135820
const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '9037135820';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    getProductById(id)
      .then((data) => {
        setProduct(data);
        if (data.sizes && data.sizes.length > 0) setSelectedSize(data.sizes[0]);
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="app-container">
        <Header />
        <div className="container section-padding" style={{ flex: 1, textAlign: 'center', paddingTop: '100px', color: '#9ca3af', letterSpacing: '2px', fontSize: '13px' }}>
          LOADING PRODUCT...
        </div>
        <Footer />
      </div>
    );
  }

  if (notFound || !product) {
    return (
      <div className="app-container">
        <Header />
        <div className="container section-padding" style={{ flex: 1, textAlign: 'center' }}>
          <h2>Product Not Found</h2>
          <Link to="/" className="btn btn-outline" style={{ marginTop: '20px', display: 'inline-block' }}>Return Home</Link>
        </div>
        <Footer />
      </div>
    );
  }

  // ✅ SIMPLIFIED — after Cloudinary, only product.image (URL) exists
  const activeImage = product.image || 'https://placehold.co/600x400/151515/d4ff49?text=KINETIC';

  const handleEnquiry = () => {
    const productUrl = window.location.href;
    const message =
      `*ENQUIRY - KINETIC NOIR*\n\n` +
      `*Product:* ${product.name}\n` +
      `*Brand:* ${product.brand}\n` +
      `*Category:* ${product.category}\n` +
      `*Price:* ${product.price}\n` +
      `*Size:* ${selectedSize || 'Not selected'}\n` +
      `*Link:* ${productUrl}\n\n` +
      `Could you provide availability details? Thank you!`;

    // ✅ uses env variable
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="app-container">
      <Header />
      <div className="container section-padding" style={{ flex: 1, paddingTop: '40px' }}>
        <div className="product-detail-grid">

          {/* ✅ SIMPLIFIED — single Cloudinary image, no carousel needed */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="product-img-wrapper" style={{ height: '500px', backgroundColor: '#151515', borderRadius: '8px', padding: '40px', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              {product.isLimited && <span className="tag-limited">Limited</span>}
              <img
                src={activeImage}
                alt={product.name}
                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.8))' }}
              />
            </div>
          </div>

          <div className="product-details-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px' }}>
              <div className="section-subtitle" style={{ margin: 0 }}>{product.brand}</div>
              <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: '#d4ff49' }}></div>
              <div className="section-subtitle" style={{ margin: 0 }}>{product.category}</div>
            </div>

            <h1 className="hero-title" style={{ fontSize: '48px', marginBottom: '20px', letterSpacing: '-1px' }}>{product.name}</h1>
            <div className="product-price" style={{ fontSize: '32px', marginBottom: '30px', color: '#d4ff49' }}>{product.price}</div>

            <p className="hero-desc" style={{ marginBottom: '40px', fontSize: '15px', color: '#9ca3af', lineHeight: '1.7', width: '100%' }}>
              {product.description}
            </p>

            <div style={{ marginBottom: '40px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '15px' }}>
                <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px', color: '#fff', fontWeight: '600' }}>Select Size</div>
                <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: '#9ca3af', textDecoration: 'underline', cursor: 'pointer' }}>Size Guide</div>
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {product.sizes && product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    style={{
                      width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      border: selectedSize === size ? '2px solid #d4ff49' : '1px solid #333',
                      backgroundColor: selectedSize === size ? 'rgba(212,255,73,0.1)' : '#151515',
                      color: selectedSize === size ? '#d4ff49' : '#fff',
                      fontSize: '14px', fontFamily: 'var(--font-display)', fontWeight: '700',
                      borderRadius: '4px', cursor: 'pointer', transition: 'all 0.3s ease'
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <button
              className="btn btn-primary"
              onClick={handleEnquiry}
              style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', padding: '20px 0', fontSize: '14px', letterSpacing: '2px' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              Enquire on WhatsApp
            </button>

            <div style={{ marginTop: '15px', fontSize: '12px', color: '#9ca3af', textAlign: 'center' }}>
              By enquiring, you will be redirected to WhatsApp to confirm details.
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetail;