// Modal.js
import React from "react";
<<<<<<< HEAD
import "../css/Modal.css"; // Import the CSS styles for the modal
=======
import "./Modal.css"; // Import the CSS styles for the modal
>>>>>>> fb48a003489732a6a604db94f5148619f57bc2c9

function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close-button" onClick={onClose}>
          &times;
        </button>
        {children}
      </div>
    </div>
  );
}

export default Modal;
