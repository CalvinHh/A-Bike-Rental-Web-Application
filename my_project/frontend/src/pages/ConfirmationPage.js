import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './css/SelectConfirmationPage.css';

  function SelectConfirmationPage() {
    const navigate = useNavigate();
    const { state } = useLocation();
    
    const handleConfirm = () => {
      navigate('/pay');
    };
  
    return (
      <div className="confirmation-container">
        <h1>Booking Confirmation</h1>
        <div className="confirmation-details">
          <p>Pickup Point: <strong>{state?.selectedPoint?.location || 'Not selected'}</strong></p>
          <p>Bike Category: <strong>{state?.selectedCategory || 'Not selected'}</strong></p>
          <p>Bike: <strong>{state?.selectedBike || 'Not selected'}</strong></p>
        </div>
        <button onClick={handleConfirm}>Confirm and Proceed to Payment</button>
      </div>
    );
}

export default SelectConfirmationPage;
