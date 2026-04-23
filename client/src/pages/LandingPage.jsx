import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Partners from '../components/Partners';
import ArchitectedMotion from '../components/ArchitectedMotion';
import Subscribe from '../components/Subscribe';
import Footer from '../components/Footer';

const LandingPage = () => {
  return (
    <div className="app-container">
      <Header />
      <Hero />
      <Partners />
      <ArchitectedMotion />
      <Subscribe />
      <Footer />
    </div>
  );
};

export default LandingPage;
