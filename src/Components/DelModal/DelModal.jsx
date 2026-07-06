import React from "react";
import "./DelModal.css";

const DelModal = ({ show, onClose, onDelete }) => {

  if (!show) return null;

  return (
    <div className="modal-overlay">
             <div className="modal">
             <h2>Delete User</h2>
            <p> Are you sure you want to delete this user?</p>

        <div className="modal-buttons">

          <button className="cancel" onClick={onClose}>Cancel </button>

          <button className="delete-btn" onClick={onDelete}>Delete</button>

        </div>

      </div>

    </div>
  );
};

export default DelModal;