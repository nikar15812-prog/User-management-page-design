import React from "react";
import "./Sidebar.css";
import {
  FaTachometerAlt,
  FaUsers,
  FaUserShield,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="logo">
        <h2>Admin</h2>
      </div>

      <ul className="menu">
        <li>
          <FaTachometerAlt className="icon" />
          <span>Dashboard</span>
        </li>

        <li className="active">
          <FaUsers className="icon" />
          <span>User Management</span>
        </li>

        <li>
          <FaUserShield className="icon" />
          <span>Roles</span>
        </li>

        <li>
          <FaCog className="icon" />
          <span>Settings</span>
        </li>
      </ul>

      <button className="logout-btn">
        <FaSignOutAlt />
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;