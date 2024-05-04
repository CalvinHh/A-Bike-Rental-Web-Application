import React from 'react';
import '../css/StopRideModal.css';

function StopRideModal({ isVisible, message, onConfirm, onCancel }) {
    if (!isVisible) return null;

    return (
        <div className="stop-modal-backdrop">
            <div className="stop-modal-content">
                <p>{message}</p>
                <button onClick={onConfirm}>Yes</button>
                <button onClick={onCancel}>No</button>
            </div>
        </div>
    );
}

export default StopRideModal;
