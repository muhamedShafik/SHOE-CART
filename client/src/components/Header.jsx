import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="brand">KINETIC NOIR</Link>

        <nav className="nav-links">
          <Link to="/">New Releases</Link>
          <Link to="/">Brands</Link>
          <Link to="/">Shop</Link>
          <Link to="/">About</Link>
        </nav>

        <div className="header-actions">
          <Link to="/admin" className="icon-btn">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
