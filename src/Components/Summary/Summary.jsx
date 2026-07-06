import React from "react";
import "./Summary.css";
import {
  FaUsers,
  FaUserCheck,
  FaUserTimes,
  FaUserClock,
} from "react-icons/fa";

const Summary = () => {
  return (
    <div className="summary-container">

      <div className="summary-card total">
        <div className="card-icon">
          <FaUsers />
        </div>

        <div className="card-content">
          <h4>Total Users</h4>
          <h2>250</h2>
        </div>
      </div>

      <div className="summary-card active">
        <div className="card-icon">
          <FaUserCheck />
        </div>

        <div className="card-content">
          <h4>Active Users</h4>
          <h2>20</h2>
        </div>
      </div>

      <div className="summary-card inactive">
        <div className="card-icon">
          <FaUserTimes />
        </div>

        <div className="card-content">
          <h4>Inactive Users</h4>
          <h2>10</h2>
        </div>
      </div>

      <div className="summary-card pending">
        <div className="card-icon">
          <FaUserClock />
        </div>

        <div className="card-content">
          <h4>Pending Users</h4>
          <h2>9</h2>
        </div>
      </div>

    </div>
  );
};

export default Summary;