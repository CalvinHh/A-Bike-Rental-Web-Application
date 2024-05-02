import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/customer_pages/RegistrationPage';
import HomePage from './pages/customer_pages/HomePage';
import SelectPickupPage from './pages/customer_pages/SelectPickupPage';
import SelectBikePage from './pages/customer_pages/SelectBikePage';
import ConfirmationPage from './pages/customer_pages/ConfirmationPage';
import PaymentPage from './pages/customer_pages/PaymentPage';
import MyBookingsPage from './pages/customer_pages/MyBookingsPage';
import ReviewPage from "./pages/customer_pages/ReviewPage";
import HomeAdmin from './pages/admin_pages/HomeAdmin';
import AddBike from './pages/admin_pages/AddBike';
import UpdateBike from './pages/admin_pages/UpdateBike';
import AdminCreateUser from "./pages/admin_pages/AdminCreateuser";
import AdminEditUser from "./pages/admin_pages/AdminEdituser";
import AdminUserList from "./pages/admin_pages/AdminUserList";

function App() {
  const role = sessionStorage.getItem("role");

  const PrivateRoute = ({ children, allowedRoles }) => {
    return allowedRoles.includes(role) ? children : <Navigate to="/" replace />;
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/customer/register" element={<RegistrationPage />} />
        <Route path="/customer/home-customer" element={<PrivateRoute allowedRoles={['customer']} children={<HomePage />} />} />
        <Route path="/customer/book" element={<PrivateRoute allowedRoles={['customer']} children={<SelectPickupPage />} />} />
        <Route path="/customer/select-bike" element={<PrivateRoute allowedRoles={['customer']} children={<SelectBikePage />} />} />
        <Route path="/customer/confirm" element={<PrivateRoute allowedRoles={['customer']} children={<ConfirmationPage />} />} />
        <Route path="/customer/pay" element={<PrivateRoute allowedRoles={['customer']} children={<PaymentPage />} />} />
        <Route path="/customer/bookings" element={<PrivateRoute allowedRoles={['customer']} children={<MyBookingsPage />} />} />
        <Route path="/customer/reviews" element={<PrivateRoute allowedRoles={['customer']} children={<ReviewPage />} />} />
        <Route path="/admin/home-admin" element={<PrivateRoute allowedRoles={['admin']} children={<HomeAdmin />} />} />
        <Route path="/admin/add-bike" element={<PrivateRoute allowedRoles={['admin']} children={<AddBike />} />} />
        <Route path="/admin/update-bike" element={<PrivateRoute allowedRoles={['admin']} children={<UpdateBike />} />} />
        <Route path="/admin/edit-bike/:bikeId" element={<PrivateRoute allowedRoles={['admin']} children={<AddBike />} />} />
        <Route path="/admin/create-user" element={<PrivateRoute allowedRoles={['admin']} children={<AdminCreateUser />} />} />
        <Route path="/admin/user-list" element={<PrivateRoute allowedRoles={['admin']} children={<AdminUserList />} />} />
        <Route path="/admin/edit-user/:userId" element={<PrivateRoute allowedRoles={['admin']} children={<AdminEditUser />} />} />
        <Route path="*" element={<Navigate replace to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;