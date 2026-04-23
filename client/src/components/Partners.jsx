import React from 'react';

const Partners = () => {
  return (
    <section className="partners-section">
      <div className="container section-padding">
        <div className="partners-header">
          <div>
            <div className="section-subtitle">Our Partners</div>
            <h2 className="section-title">Elite Curation</h2>
          </div>
          <p className="partners-desc">
            Collaborating with the world's most aggressive performance houses.
          </p>
        </div>
        
        <div className="partners-grid">
          <div className="partner-card"><span className="partner-name">AURA</span></div>
          <div className="partner-card"><span className="partner-name">SPRINT</span></div>
          <div className="partner-card"><span className="partner-name">SUMMIT</span></div>
          <div className="partner-card"><span className="partner-name">APEX</span></div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
