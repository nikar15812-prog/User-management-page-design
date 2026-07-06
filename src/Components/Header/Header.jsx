import React from "react";
import "./Header.css";
import {
  FaPlus,
  FaFileExport,
  FaFileImport,
  FaChevronRight,
} from "react-icons/fa";

const Header = () => {
  return (
    <header className="header">

      <div className="header-left">
        <h2>User Management</h2>

        <div className="breadcrumb">
          <span>Dashboard</span>

          <FaChevronRight />

          <span>User Management</span>
        </div>
      </div>

      <div className="header-right">

        <button className="export-btn">
          <FaFileExport />Export Users</button>

        <button className="import-btn">
          <FaFileImport /> Import Users </button>

        <button className="add-btn">
          <FaPlus />Add New User </button>

      </div>

    </header>
  );
};

export default Header;