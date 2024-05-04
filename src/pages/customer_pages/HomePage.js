import React from 'react';
import { Link } from 'react-router-dom';
import '../css/HomePage.css';
import Header from '../components/Header';

function HomePage() {
  return (
    <div className="home-container">
      <Header />
      <section className="hero-section">
        <div className="hero-overlay">
          <h1>Welcome to SurreyBikes.com</h1>
          <p>Your adventure starts here. Find the perfect bike to explore the city.</p>
          <Link to="/customer/bike-select" className="btn btn-primary">Book Now</Link>
          <Link to="/customer/bookings" className="btn btn-secondary">My Bookings</Link>
        </div>
      </section>
      <footer className="footer">
      </footer>
    </div>
  );
}

export default HomePage;
