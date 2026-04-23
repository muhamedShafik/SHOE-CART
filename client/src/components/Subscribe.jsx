import React from 'react';

const Subscribe = () => {
  return (
    <section className="subscribe-section container ">
      <div className="subscribe-card">
        <div className="subscribe-content">
          <h2 className="subscribe-title">Join The Elite</h2>
          <p className="subscribe-desc">
            Early access to limited drops, kinetic events, and exclusive tech sheets.
          </p>
        </div>
        <form className="subscribe-form" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter Email Address" 
            className="subscribe-input"
            required
          />
          <button type="submit" className="btn-subscribe">Subscribe</button>
        </form>
      </div>
    </section>
  );
};

export default Subscribe;
