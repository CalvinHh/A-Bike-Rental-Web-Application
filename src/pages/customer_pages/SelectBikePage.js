import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../css/SelectBikePage.css';
import Header from '../components/Header';

function SelectBikePage() {
    const navigate = useNavigate();
    const { state } = useLocation();  // Destructuring to get state directly
    const [bikes, setBikes] = useState([]);
    const [selectedModel, setSelectedModel] = useState('');

    // Fetch and filter data based on the initial render
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('http://localhost:8001/bikes/');
                const data = await response.json();
                const filteredData = data.filter(bike => 
                    bike.model === selectedModel && bike.location === state.selectedPoint.location // Adjusting the location filtering
                );
                setBikes(filteredData);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        if (selectedModel) {
            fetchData();
        }
    }, [selectedModel, state.selectedPoint.location]); // Ensure the effect runs when these dependencies change

    const handleSelectModel = (model) => {
        setSelectedModel(model);
    };

    const handleSelectBike = (bike) => {
      // Navigate with only the model of the selected bike
      navigate('/customer/confirm', { state: { bikes: bike } });
  };

    return (
        <div className="bike-categories-container">
            <Header />
            <h1>Select Bike Model</h1>
            <div className="category-buttons">
                <button onClick={() => handleSelectModel('City Bike')}>City Bike</button>
                <button onClick={() => handleSelectModel('Electric Bike')}>Electric Bike</button>
            </div>
            <div className="bikes-table-container">
                {selectedModel && bikes.length > 0 ? (
                    <table>
                        <thead>
                            <tr>
                                <th>Bike ID</th>
                                <th>Model</th>
                                <th>Status</th>
                                <th>Location</th>
                                <th>Condition</th>
                                <th>Price per Hour</th>
                                <th>Last Maintenance Date</th>
                                <th>Maintenance History</th>
                            </tr>
                        </thead>
                        <tbody>
                          {bikes.map((bike, index) => (
                            <tr key={index} onClick={() => handleSelectBike(bike)}>
                              <td>{bike.id}</td>
                              <td>{bike.model}</td>
                              <td>{bike.status}</td>
                              <td>{bike.location}</td>
                              <td>{bike.condition}</td>
                              <td>${bike.price_per_hour.toFixed(2)}</td>
                              <td>{bike.last_maintenance_date}</td>
                              <td>{bike.maintenance_history}</td>
                            </tr>
                         ))}
                        </tbody>

                    </table>
                ) : (
                    <p>No bikes available for the selected model and location.</p>
                )}
            </div>
        </div>
    );
}

export default SelectBikePage;
