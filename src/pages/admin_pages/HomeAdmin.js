import React from 'react';
import { Link } from 'react-router-dom';
import '../css/HomeAdmin.css';
import AdminHeader from '../components/AdminHeader';
import RentalStats from './RentalStats';  // Import the RentalStats component

function Home() {
  return (
    <div className="home-container">
      <AdminHeader />
      <section className="hero-section">
        <div className="hero-overlay">
          <h1>Welcome to Admin System</h1>
          <p>This is a restricted site for the admins of SurreyBikes.com</p>
          <Link to="/admin/update-bike" className="btn"><button>Bike Management</button></Link>
          <Link to="/admin/user-list" className="btn"><button>User Management</button></Link>
          <Link className="btn"><button>Location Management</button></Link>
        </div>
      </section>
      <RentalStats />  {/* Add the RentalStats component here */}
      <footer className="footer">
      </footer>
    </div>
  );
}

export default Home;
