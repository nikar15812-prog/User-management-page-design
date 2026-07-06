import React from "react";
import "./SearchFilter.css";
import { FaSearch, FaRedo } from "react-icons/fa";

const SearchFilter = () => {
  return (
    <div className="filter-container">

      <div className="search-box">
        <FaSearch className="search-icon" />
        <input type="text"placeholder="Search by Name or Email"/> </div>

      <select>
        <option>All Roles</option>
        <option>Admin</option>
        <option>Manager</option>
        <option>User</option>
      </select>

      <select>
        <option>All Status</option>
        <option>Active</option>
        <option>Inactive</option>
        <option>Pending</option>
      </select>

      <button className="reset-btn">
        <FaRedo />Reset Filters </button>

    </div>
  );
};

export default SearchFilter;