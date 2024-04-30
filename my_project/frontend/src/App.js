import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import HomePage from './pages/HomePage';
import SelectPickupPage from './pages/SelectPickupPage';
import SelectBikePage from './pages/SelectBikePage';
import ConfirmationPage from './pages/ConfirmationPage';
import PaymentPage from './pages/PaymentPage';
import MyBookingsPage from './pages/MyBookingsPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/book" element={<SelectPickupPage />} />
        <Route path="/select-bike" element={<SelectBikePage />} />
        <Route path="/confirm" element={<ConfirmationPage />} />
        <Route path="/pay" element={<PaymentPage />} />
        <Route path="/bookings" element={<MyBookingsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
