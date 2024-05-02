import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../css/AddBike.css';
import AdminHeader from '../components/AdminHeader';

function AddBike() {
  const { bikeId } = useParams();  // Capture the bike ID from URL if available
  const navigate = useNavigate();
  const [form, setForm] = useState({
    model: '',
    status: '',
    location: '',
    condition: '',
    price_per_hour: '',
    last_maintenance_date: '',
    maintenance_history: ''
  });

  // Fetch bike details if bikeId is present
  useEffect(() => {
    if (bikeId) {
      const fetchBikeDetails = async () => {
        try {
          const response = await axios.get(`http://127.0.0.1:8001/bikes/${bikeId}`);
          setForm(response.data);  // Set form state with fetched bike data
        } catch (error) {
          console.error('Failed to fetch bike details:', error);
          alert('Failed to load bike details');
        }
      };
      fetchBikeDetails();
    }
  }, [bikeId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prevForm => ({
      ...prevForm,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = bikeId ? `http://127.0.0.1:8001/bikes/${bikeId}` : 'http://127.0.0.1:8001/bikes/';
    const method = bikeId ? 'PUT' : 'POST';

    try {
      const response = await axios({
        method: method,
        url: url,
        data: form,
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.status === 200 || response.status === 201) {
        navigate('/admin/home-admin'); // Navigate to home or list page on successful operation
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
      <h1>{bikeId ? 'Update Bike' : 'Add New Bike'}</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="model">Model:</label>
          <input
            type="text"
            id="model"
            name="model"
            value={form.model}
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>
        <div className="form-group">
          <label htmlFor="status">Status:</label>
          <input
            type="text"
            id="status"
            name="status"
            value={form.status}
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>
        <div className="form-group">
          <label htmlFor="location">Location:</label>
          <input
            type="text"
            id="location"
            name="location"
            value={form.location}
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>
        <div className="form-group">
          <label htmlFor="condition">Condition:</label>
          <input
            type="text"
            id="condition"
            name="condition"
            value={form.condition}
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>
        <div className="form-group">
          <label htmlFor="price_per_hour">Price Per Hour:</label>
          <input
            type="number"
            id="price_per_hour"
            name="price_per_hour"
            value={form.price_per_hour}
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>
        <div className="form-group">
          <label htmlFor="last_maintenance_date">Last Maintenance Date:</label>
          <input
            type="date"
            id="last_maintenance_date"
            name="last_maintenance_date"
            value={form.last_maintenance_date}
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>
        <div className="form-group">
          <label htmlFor="maintenance_history">Maintenance History:</label>
          <textarea
            type="text"
            id="maintenance_history"
            name="maintenance_history"
            value={form.maintenance_history}
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>
        <button type="submit" className="submit-button">Save Bike</button>
      </form>
    </div>
  );
}

export default AddBike;
