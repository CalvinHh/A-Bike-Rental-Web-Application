import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import '../css/AddBike.css';
import AdminHeader from '../components/AdminHeader';

function AddBike({ bike, closeModal }) {
  const { bikeId } = useParams();  // Capture the bike ID from URL if available, not used directly if bike prop is used
  const navigate = useNavigate();
 
  // State for form fields
  const [form, setForm] = useState({
    model: '',
    status: '',
    location: '',
    condition: '',
    price_per_hour: '',
    last_maintenance_date: '',
    maintenance_history: ''
  });
 
  // Effect to set form state when bike prop changes (for editing)
  useEffect(() => {
    if (bike) {
      setForm({
        model: bike.model,
        status: bike.status,
        location: bike.location,
        condition: bike.condition,
        price_per_hour: bike.price_per_hour,
        last_maintenance_date: bike.last_maintenance_date,
        maintenance_history: bike.maintenance_history
      });
    } else {
      setForm({
        model: '',
        status: '',
        location: '',
        condition: '',
        price_per_hour: '',
        last_maintenance_date: '',
        maintenance_history: ''
      });
    }
  }, [bike]);
 
  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prevForm => ({
      ...prevForm,
      [name]: value
    }));
  };
 
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = bike ? `http://127.0.0.1:8001/bikes/${bike.id}` : 'http://127.0.0.1:8001/bikes/';
    const method = bike ? 'PUT' : 'POST';
 
    try {
      const response = await axios({
        method: method,
        url: url,
        data: form,
        headers: { 'Content-Type': 'application/json' },
      });
 
      if (response.status === 200 || response.status === 201) {
        closeModal();  // Close modal on successful operation
        if (!bike) {
          navigate('/admin/bikes'); // Redirect to bikes list after adding new bike
        }
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error submitting form. Please try again.');
    }
  };
 
  return (
    <div className="add-bike-container">
      <AdminHeader />
      <h1>{bike ? 'Update Bike' : 'Add New Bike'}</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="model">Model:</label>
          <input type="text" id="model" name="model" value={form.model} onChange={handleChange} required className="input-field" />
        </div>
        <div className="form-group">
          <label htmlFor="status">Status:</label>
          <input type="text" id="status" name="status" value={form.status} onChange={handleChange} required className="input-field" />
        </div>
        <div className="form-group">
          <label htmlFor="location">Location:</label>
          <input type="text" id="location" name="location" value={form.location} onChange={handleChange} required className="input-field" />
        </div>
        <div className="form-group">
          <label htmlFor="condition">Condition:</label>
          <input type="text" id="condition" name="condition" value={form.condition} onChange={handleChange} required className="input-field" />
        </div>
        <div className="form-group">
          <label htmlFor="price_per_hour">Price Per Hour:</label>
          <input type="number" id="price_per_hour" name="price_per_hour" value={form.price_per_hour} onChange={handleChange} required className="input-field" />
        </div>
        <div className="form-group">
          <label htmlFor="last_maintenance_date">Last Maintenance Date:</label>
          <input type="date" id="last_maintenance_date" name="last_maintenance_date" value={form.last_maintenance_date} onChange={handleChange} required className="input-field" />
        </div>
        <div className="form-group">
          <label htmlFor="maintenance_history">Maintenance History:</label>
          <textarea id="maintenance_history" name="maintenance_history" value={form.maintenance_history} onChange={handleChange} required className="input-field" />
        </div>
        <button type="submit" className="submit-button">Save Bike</button>
        <button type="button" onClick={closeModal} className="cancel-button">Cancel</button>
      </form>
    </div>
  );
}
 
export default AddBike;