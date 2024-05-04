import React from 'react';
import '../css/BikeCard.css';  // Ensure you have this CSS file for styling

function ModalBike({ bikes = [], closeModal }) {
    return (
      <div className="modal-backdrop">
        <div className="modal-content">
          <h2>Bike Selection</h2>
          <div className="bike-cards">
            {bikes.map(bike => (  
              <div key={bike.id} className="bike-card">
                <img src={`/images/${bike.model.toLowerCase().replace(' ', '_')}.jpeg`} alt={bike.model} className="bike-image" />
                <div className="bike-details">
                  <h3>Model: {bike.model}</h3>
                  <p>ID: {bike.id}</p>
                  <p>Status: {bike.status}</p>
                  <p>Location: {bike.location}</p>
                  <p>Condition: {bike.condition}</p>
                  <p>Price: ${bike.price}</p>
                  <p>Last Maintenance: {bike.lastMaintenance}</p>
                </div>
              </div>
            ))}
          </div>
          <button onClick={closeModal}>Close</button>
        </div>
      </div>
    );
  }
  

export default ModalBike;
