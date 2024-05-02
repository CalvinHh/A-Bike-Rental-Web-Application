import React from 'react';
import { Link } from 'react-router-dom';
import '../css/HomeAdmin.css';
import AdminHeader from '../components/AdminHeader';

function Home() {
  return (
    <div className="home-container">
      <AdminHeader />
      <section className="hero-section">
        <div className="hero-overlay">
          <h1>Welcome to Admin System</h1>
          <p>This is a restricted site for the admins of SurreyBikes.com</p>
          <Link to="/admin/add-bike" className="btn"><button>Add Bike</button></Link>
          <Link to="/admin/update-bike" className="btn"><button>Update Bike</button></Link>
          <Link to="/admin/user-list" className="btn"><button>User List</button></Link>
          <Link to="/admin/create-user" className="btn"><button>Create User</button></Link>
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