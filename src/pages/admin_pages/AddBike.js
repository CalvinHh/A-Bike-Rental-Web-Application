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
    <div className="form-container add-bike-form">
      <AdminHeader />
      <h1>{bikeId ? 'Update Bike' : 'Add New Bike'}</h1>
      <form onSubmit={handleSubmit} className="bike-form">
        <label htmlFor="model">Model:</label>
        <input
          id="model"
          type="text"
          name="model"
          value={form.model}
          onChange={handleChange}
          required
        />
        <label htmlFor="status">Status:</label>
        <input
          id="status"
          type="text"
          name="status"
          value={form.status}
          onChange={handleChange}
          required
        />
        <label htmlFor="location">Location:</label>
        <input
          id="location"
          type="text"
          name="location"
          value={form.location}
          onChange={handleChange}
          required
        />
        <label htmlFor="condition">Condition:</label>
        <input
          id="condition"
          type="text"
          name="condition"
          value={form.condition}
          onChange={handleChange}
          required
        />
        <label htmlFor="price_per_hour">Price Per Hour:</label>
        <input
          id="price_per_hour"
          type="number"
          name="price_per_hour"
          value={form.price_per_hour}
          onChange={handleChange}
          required
        />
        <label htmlFor="last_maintenance_date">Last Maintenance Date:</label>
        <input
          id="last_maintenance_date"
          type="date"
          name="last_maintenance_date"
          value={form.last_maintenance_date}
          onChange={handleChange}
          required
        />
        <label htmlFor="maintenance_history">Maintenance History:</label>
        <textarea
          id="maintenance_history"
          name="maintenance_history"
          value={form.maintenance_history}
          onChange={handleChange}
          required
        />
        <button type="submit">Save Bike</button>
      </form>
    </div>
  );
}

export default AddBike;
