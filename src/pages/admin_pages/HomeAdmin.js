import React from 'react';
import { Link } from 'react-router-dom';
import '../css/HomeAdmin.css';

function Home() {
  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-overlay">
          <h1>Welcome to Admin System</h1>
          <p>This is a restricted site for the admins of SurreyBikes.com</p>
          
          <Link to="/admin/update-bike" className="btn"><button>Bike Management</button></Link>
          <Link to="/admin/user-list" className="btn"><button>User Management</button></Link>
          <Link to="/admin/create-user" className="btn"><button>Location management</button></Link>
        </div>
      </section>
      {/* Other content sections */}
      <footer className="footer">
        {/* Simplified footer content */}
      </footer>
    </div>
  );
}

export default Home;