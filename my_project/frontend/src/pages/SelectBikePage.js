import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom'; // Import useLocation
import './css/SelectBikePage.css';

function SelectBikePage() {
  const navigate = useNavigate();
  const location = useLocation(); // Using useLocation to access the state
  const [selectedCategory, setSelectedCategory] = useState(null);

  const bikes = {
    Standard: ["Standard Bike 1", "Standard Bike 2", "Standard Bike 3", "Standard Bike 4", "Standard Bike 5"],
    Electric: ["Electric Bike 1", "Electric Bike 2", "Electric Bike 3", "Electric Bike 4", "Electric Bike 5"],
  };

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
  };

  const handleSelectBike = (bike) => {
    console.log(`${bike} selected`);
    // Directly using the state from location
    navigate('/confirm', { state: { ...location.state, selectedBike: bike, selectedCategory: selectedCategory } });
  };

  return (
    <div className="bike-categories-container">
      <h1>Select Bike Category</h1>
      <div className="category-buttons">
        <button onClick={() => handleSelectCategory('Standard')}>Standard</button>
        <button onClick={() => handleSelectCategory('Electric')}>Electric</button>
      </div>
      <div className="bikes-list-container">
        {selectedCategory === 'Standard' && (
          <ul className="bikes-list">
            {bikes.Standard.map((bike, index) => (
              <li key={index} onClick={() => handleSelectBike(bike)}>
                {bike}
              </li>
            ))}
          </ul>
        )}
        {selectedCategory === 'Electric' && (
          <ul className="bikes-list">
            {bikes.Electric.map((bike, index) => (
              <li key={index} onClick={() => handleSelectBike(bike)}>
                {bike}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default SelectBikePage;