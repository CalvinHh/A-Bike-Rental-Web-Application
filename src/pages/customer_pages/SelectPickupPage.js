import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/SelectPickupPoint.css'; // Ensure your CSS path is correct
import Header from '../components/Header';

function SelectPickupPoint() {
  const navigate = useNavigate();

  const pickupPoints = [
    { id: 1, name: "Point 1", location: "AP Plaza" },
    { id: 2, name: "Point 2", location: "Central Distribution Centre" },
    { id: 3, name: "Point 3", location: "IFH Lab" },
    { id: 4, name: "Point 4", location: "Stag Hill Reception" },
    { id: 5, name: "Point 5", location: "Duke of Kent" },
    { id: 6, name: "Point 6", location: "Student Union" }
  ];

  const handleSelectPoint = (pointId) => {
    const point = pickupPoints.find(p => p.id === pointId);
    navigate('/customer/select-bike', { state: { selectedPoint: point } });
  };

  return (
    <div className="select-pickup-container">
      <Header />
      <h1>Select Pickup Point</h1>
      <div className="pickup-points-box">
        {pickupPoints.map((point) => (
          <div
            key={point.id}
            className="pickup-point"
            onClick={() => handleSelectPoint(point.id)}
          >
            {point.name}: {point.location}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SelectPickupPoint;
