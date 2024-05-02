import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../css/SelectConfirmationPage.css';
import Header from '../components/Header';

function SelectConfirmationPage() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const handleConfirm = () => {
    navigate('/customer/pay');
  };

  return (
    <div className="confirmation-container">
      <Header />
      <h1>Booking Confirmation</h1>
      <div className="confirmation-details">
        <p>Pickup Point: <strong>{state?.bikes?.location || 'Not selected'}</strong></p>
        <p>Bike Model: <strong>{state?.bikes?.model || 'Not selected'}</strong></p>
        <p>Bike Status: <strong>{state?.bikes?.status || 'Not selected'}</strong></p>
        <p>Bike ID: <strong>{state?.bikes?.id || 'Not selected'}</strong></p>
        <p>Price per Hour: <strong>${state?.bikes?.price_per_hour || 'Not selected'}</strong></p>
      </div>
      <button onClick={handleConfirm}>Confirm and Proceed to Payment</button>
    </div>
  );
}

export default SelectConfirmationPage;

