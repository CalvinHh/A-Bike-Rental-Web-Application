import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <h1>Welcome to Bike Management System</h1>
      <Link to="/add-bike"><button>Add Bike</button></Link>
      <Link to="/update-bike"><button>Update Bike</button></Link>
    </div>
  );
}

export default Home;
