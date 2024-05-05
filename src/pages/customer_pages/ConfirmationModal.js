import React, { useState, useEffect } from 'react';
import PasscodeModal from './PasscodeModal';
import '../css/ConfirmationModal.css';

function ConfirmationModal({ bike, onClose }) {
    const [showConfirm, setShowConfirm] = useState(true);
    const [showPasscode, setShowPasscode] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [walletBalance, setWalletBalance] = useState(0);
    const [lockCode, setLockCode] = useState('');  // State to hold the lock code
    const user_id = sessionStorage.getItem('userId');
    const username = sessionStorage.getItem('username');

    useEffect(() => {
        if (username) {
            fetchWalletBalance(username);
        }
    }, []);

    const fetchWalletBalance = async (username) => {
        setIsLoading(true);
        try {
            const response = await fetch(`http://127.0.0.1:8000/users/${encodeURIComponent(username)}`);
            const userData = await response.json();
            setWalletBalance(userData.wallet_balance);
        } catch (error) {
            console.error('Failed to fetch user data:', error);
            alert('Failed to fetch user data. Please try again.');
        }
        setIsLoading(false);
    };

    const handleProceedToPayment = async () => {
        setShowConfirm(false);
        setIsLoading(true);
    
        // Prepare the POST request payload
        const payload = {
            user_id: parseInt(user_id), // Assuming user_id from sessionStorage is in string format and needs to be converted to integer
            bike_id: bike.id, // Assuming bike.id is already in the appropriate format
            duration_hours: 1, // As specified in your example
            location: bike.location // Using the bike location from props
        };
    
        try {
            const response = await fetch('http://127.0.0.1:8002/book_bike', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });
    
            const responseData = await response.json();
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            // Check if the booking was successful
            if (responseData.message === "Bike booked successfully") {
                console.log('Booking successful:', responseData);
                setLockCode(responseData.lock_code); // Save the lock code from the response
                // Wait 2 seconds after loading, then show the passcode modal
                setTimeout(() => {
                    setIsLoading(false);
                    setShowPasscode(true);
                }, 2000);
            } else {
                throw new Error('Failed to book'); // Throw an error if the message is not what we expect
            }
        } catch (error) {
            console.error('Failed to book bike:', error);
            alert(error.message); // Show a more specific error message depending on the failure
            setIsLoading(false);
            setShowConfirm(true); // Optionally, show the confirm screen again to allow retry
        }
    };
    

    return (
        <>
            {showConfirm && (
                <div className="modal-backdrop">
                    <div className="modal-content">
                        <h1>Booking Confirmation</h1>
                        <div className="confirmation-details">
                        <p>User ID: <strong>{user_id}</strong></p>
                            <p>Username: <strong>{username}</strong></p>
                            <p>Pickup Point: <strong>{bike.location}</strong></p>
                            <p>Bike Model: <strong>{bike.model}</strong></p>
                            <p>Bike Status: <strong>{bike.status}</strong></p>
                            <p>Bike ID: <strong>{bike.id}</strong></p>
                            <p>Price per Hour: <strong>{bike.price_per_hour} credits</strong></p>
                            <p>Duration: <strong>{"1 hour"}</strong></p>
                            <p>Wallet Balance: <strong>{walletBalance} credits</strong></p>
                            <p>Balance on hold: <strong>{bike.price_per_hour * 5} credits</strong></p>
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
            {showPasscode && <PasscodeModal onClose={onClose} lockCode={lockCode} />}
        </>
    );
}

export default ConfirmationModal;

