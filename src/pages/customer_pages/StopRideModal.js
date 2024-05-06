import React from 'react';
import '../css/StopRideModal.css';

function StopRideModal({ isVisible, message, onConfirm, onCancel, bookingId, userId, bikeId }) {
    if (!isVisible) return null;  // Ensures this component is hidden if not active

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
                // If the request was successful, alert the success message including any financial transactions
                alert(`Operation completed! ${data.message}. Amount deducted from wallet: £${data.final_price}`);
                onConfirm();  // Handle any additional actions after confirmation
            } else {
                // If the request was unsuccessful, alert the user of the failure
                alert(`Failed to stop the ride. Please try again or contact Admin. Error: ${data.detail || data.message}`);
            }
        } catch (error) {
            // Handle errors that occur during the fetch operation
            alert(`An error occurred. Please try again. Error: ${error.message}`);
        } finally {
            onCancel();  // Ensure the modal is closed after handling the request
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
