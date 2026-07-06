import React, { useState } from "react";
import "./UserManagement.css";

import Sidebar from "../../Components/Sidebar/Sidebar";
import Header from "../../Components/Header/Header";
import SummaryCards from "../../Components/Summary/Summary";
import SearchFilters from "../../Components/SearchFilter/SearchFilter";
import UserTable from "../../Components/UserTable/UserTable";
import Pagination from "../../Components/Pagination/Pagination";
import DelModal from "../../Components/DelModal/DelModal";
import Notification from "../../Components/Notification/Notification";

const UserManagement = () => {
  const [showModal, setShowModal] = useState(false);
  const [notification, setNotification] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const handleDeleteClick = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  const handleDelete = () => {
    console.log("Deleted:", selectedUser);

    setShowModal(false);

    setNotification(
      `${selectedUser?.name} deleted successfully.`
    );

    setTimeout(() => {
      setNotification("");
    }, 3000);
  };

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="dashboard-content">
        <Header />

        <SummaryCards />

        <SearchFilters />

        <UserTable onDeleteClick={handleDeleteClick} />

        <Pagination />
      </div>

      <DelModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onDelete={handleDelete}
      />

      <Notification
        message={notification}
        type="success"
      />
    </div>
  );
};

export default UserManagement;