import React, { useState } from 'react';
import PasscodeModal from './PasscodeModal';
import '../css/ConfirmationModal.css';

function ConfirmationModal({ bike, onClose }) {
    const [showConfirm, setShowConfirm] = useState(true);
    const [showPasscode, setShowPasscode] = useState(false);
    const [isLoading, setIsLoading] = useState(false); // New state for loading

    const handleProceedToPayment = () => {
        setShowConfirm(false);
        setIsLoading(true); // Start loading
        setTimeout(() => {
            setIsLoading(false); // End loading after 2 seconds
            setShowPasscode(true); // Show passcode modal
        }, 2000); // 2 seconds delay
    };

    return (
        <>
            {showConfirm && (
                <div className="modal-backdrop">
                    <div className="modal-content">
                        <h1>Booking Confirmation</h1>
                        <div className="confirmation-details">
                            <p>Pickup Point: <strong>{bike.location}</strong></p>
                            <p>Bike Model: <strong>{bike.model}</strong></p>
                            <p>Bike Status: <strong>{bike.status}</strong></p>
                            <p>Bike ID: <strong>{bike.id}</strong></p>
                            <p>Price per Hour: <strong>${bike.price_per_hour}</strong></p>
                            <p>Wallet Balance: <strong>$50</strong></p>
                            <p>Balance on hold: <strong>$5</strong></p>
                        </div>
                        <button onClick={handleProceedToPayment}>Confirm and Proceed to Payment</button>
                        <button onClick={onClose}>Close</button>
                    </div>
                </div>
            )}
            {isLoading && (
                <div className="loading-backdrop">
                    <div className="loading-content">
                        <img src="/loading-icon.gif" alt="Loading" />
                    </div>
                </div>
            )}
            {showPasscode && <PasscodeModal onClose={onClose} />}
        </>
    );
}

export default ConfirmationModal;
