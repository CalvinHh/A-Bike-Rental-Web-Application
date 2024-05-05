import React from 'react';
import { useNavigate } from 'react-router-dom';  // Import useNavigate for navigation
import '../css/StopRideModal.css';

function StopRideModal({ isVisible, message, onConfirm, onCancel, bookingId, userId, bikeId }) {
    const navigate = useNavigate();

    if (!isVisible) return null;

    const handleConfirm = async () => {
        const payload = {
            booking_id: bookingId,
            user_id: userId,
            bike_id: bikeId
        };
    
        try {
            const response = await fetch('http://127.0.0.1:8005/bookings/', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });
    
            const data = await response.json();
    
            if (response.ok) {
                if (data.message === "Booking updated successfully") {
                    // Call the onConfirm prop to notify the parent component
                    onConfirm();
                } else {
                    // Handle unexpected message but request was OK
                    console.error('Unexpected message:', data.message);
                    alert('Operation completed, but check the details: ' + data.message);
                }
            } else {
                // Handle response errors
                console.error('Failed to stop the ride:', data.detail || 'No detail provided');
                alert('Failed to stop the ride. Please try again or contact Admin. Error: ' + data.message);
            }
        } catch (error) {
            console.error('Error stopping the ride:', error);
            alert('An error occurred. Please try again. Error: ' + error.message);
        }
    };    
    
    return (
        <div className="stop-modal-backdrop">
            <div className="stop-modal-content">
                <p>{message}</p>
                <button onClick={handleConfirm}>Yes</button>
                <button onClick={onCancel}>No</button>
            </div>
        </div>
    );
}

export default StopRideModal;
