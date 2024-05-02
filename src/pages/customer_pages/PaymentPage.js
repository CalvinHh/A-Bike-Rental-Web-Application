import React from 'react';
import '../css/SelectPaymentPage.css';
import Header from '../components/Header';

function SelectPaymentPage() {
  const handlePayment = (e) => {
    e.preventDefault();
    // Process payment here
    alert('Payment successful! Your booking is confirmed.');
  };

  return (
    <div className="payment-container">
      <Header />
      <h1>Payment</h1>
      <form onSubmit={handlePayment}>
        <div className="form-group">
          <label>Credit Card Number:</label>
          <input type="text" placeholder="1234 5678 9012 3456" required />
        </div>
        <div className="form-group">
          <label>Expiration Date:</label>
          <input type="text" placeholder="MM/YY" required />
        </div>
        <div className="form-group">
          <label>CVV:</label>
          <input type="text" placeholder="123" required />
        </div>
        <button type="submit">Make Payment</button>
      </form>
    </div>
  );
}

export default SelectPaymentPage;
