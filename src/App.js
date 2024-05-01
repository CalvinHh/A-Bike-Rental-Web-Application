import './App.css'; 

import React, { createContext, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AddBike from './pages/AddBike';
import UpdateBike from './pages/UpdateBike';

export const BikeContext = createContext();

function App() {
  const [bikes, setBikes] = useState([]);

  const addBike = (bike) => {
    setBikes([...bikes, bike]);
  };

  const updateBike = (id, updatedBike) => {
    setBikes(bikes.map(bike => bike.id === id ? updatedBike : bike));
  };

  return (
    <BikeContext.Provider value={{ bikes, addBike, updateBike }}>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add-bike" element={<AddBike />} />
          
          <Route path="/update-bike" element={<UpdateBike />} />
          
          <Route path="/edit-bike/:bikeId" element={<AddBike />} />

        </Routes>
      </Router>
    </BikeContext.Provider>
  );
}

export default App;
