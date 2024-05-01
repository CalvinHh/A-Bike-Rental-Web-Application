import React from 'react';
import { Link } from 'react-router-dom';
import '../css/HomePage.css'; // Ensure your CSS path is correct

function HomePage() {
  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-overlay">
          <h1>Welcome to SurreyBikes.com</h1>
          <p>Your adventure starts here. Find the perfect bike to explore the city.</p>
          <Link to="/customer/book" className="btn btn-primary">Book Now</Link>
          <Link to="/customer/bookings" className="btn btn-secondary">My Bookings</Link>
          <Link to="/customer/reviews" className="btn btn-secondary">Customer Reviews</Link>
        </div>
      </section>
      {/* Other content sections */}
      <footer className="footer">
        {/* Simplified footer content */}
      </footer>
    </div>
  );
}

export default HomePage;
