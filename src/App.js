import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/customer_pages/CustomerLoginPage';
import RegistrationPage from './pages/customer_pages/RegistrationPage';
import HomePage from './pages/customer_pages/HomePage';
import SelectPickupPage from './pages/customer_pages/SelectPickupPage';
import SelectBikePage from './pages/customer_pages/SelectBikePage';
import ConfirmationPage from './pages/customer_pages/ConfirmationPage';
import PaymentPage from './pages/customer_pages/PaymentPage';
import MyBookingsPage from './pages/customer_pages/MyBookingsPage';
import ReviewPage from "./pages/customer_pages/ReviewPage";
import AdminLoginPage from './pages/admin_pages/AdminLoginPage';
import HomeAdmin from './pages/admin_pages/HomeAdmin';
import AddBike from './pages/admin_pages/AddBike';
import UpdateBike from './pages/admin_pages/UpdateBike';
import AdminCreateUser from "./pages/admin_pages/AdminCreateuser";
import AdminEditUser from "./pages/admin_pages/AdminEdituser";
import AdminUserList from "./pages/admin_pages/AdminUserList";

function App() {
  
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/customer/register" element={<RegistrationPage />} />
        <Route path="/customer/home-customer" element={<HomePage />} />
        <Route path="/customer/book" element={<SelectPickupPage />} />
        <Route path="/customer/select-bike" element={<SelectBikePage />} />
        <Route path="/customer/confirm" element={<ConfirmationPage />} />
        <Route path="/customer/pay" element={<PaymentPage />} />
        <Route path="/customer/bookings" element={<MyBookingsPage />} />
        <Route path="/customer/reviews" element={<ReviewPage />} />
        <Route path="/admin" element={<AdminLoginPage />} />
        <Route path="/admin/home-admin" element={<HomeAdmin />} />
        <Route path="/admin/add-bike" element={<AddBike />} />
        <Route path="/admin/update-bike" element={<UpdateBike />} />
        <Route path="/admin/edit-bike/:bikeId" element={<AddBike />} />
        <Route path="/admin/create-user" element={<AdminCreateUser />} />
        <Route path="/admin/user-list" element={<AdminUserList />} />
        <Route path="/admin/edit-user/:userId" element={<AdminEditUser />} />
      </Routes>
    </Router>
  );
}

export default App;