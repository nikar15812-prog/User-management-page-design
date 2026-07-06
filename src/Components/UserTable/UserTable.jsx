import React from "react";
import "./UserTable.css";
import {
  FaEye,
  FaEdit,
  FaTrash,
  FaCircle,
} from "react-icons/fa";

const UserTable = ({ onDeleteClick }) => {
  const users = [
    {
      id: 1,
      image: "",
      name: "Smith",
      email: "john@example.com",
      phone: "+91 9876543210",
      role: "Admin",
      status: "Active",
      created: "01 Jul 2026",
      login: "Today, 10:30 AM",
    },
    {
      id: 2,
      image: "",
      name: "Johnson",
      email: "sarah@example.com",
      phone: "+91 9876501234",
      role: "Manager",
      status: "Pending",
      created: "28 Jun 2026",
      login: "Yesterday",
    },
    {
      id: 3,
      image: "",
      name: "Wilson",
      email: "david@example.com",
      phone: "+91 9123456789",
      role: "Employee",
      status: "Inactive",
      created: "20 Jun 2026",
      login: "5 Days Ago",
    },
    {
      id: 4,
      image: "",
      name: "Brown",
      email: "emily@example.com",
      phone: "+91 9988776655",
      role: "Employee",
      status: "Active",
      created: "18 Jun 2026",
      login: "Today, 09:15 AM",
    },
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case "Active":
        return "active";
      case "Inactive":
        return "inactive";
      default:
        return "pending";
    }
  };

  const handleView = (user) => {
    alert(`Viewing ${user.name}`);
  };

  const handleEdit = (user) => {
    alert(`Editing ${user.name}`);
  };

  return (
    <div className="user-table-container">
      <table className="user-table">
        <thead>
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Role</th>
            <th>Status</th>
            <th>Created</th>
            <th>Last Login</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="user-info">
                <img
                  src={user.image || ""}
                  alt={user.name}
                />
                <span>{user.name}</span>
              </td>

              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.role}</td>

              <td>
                <span className={`status ${getStatusClass(user.status)}`}>
                  <FaCircle className="dot" />
                  {user.status}
                </span>
              </td>

              <td>{user.created}</td>
              <td>{user.login}</td>

              <td>
                <div className="action-buttons">
                  <button
                    className="view"
                    onClick={() => handleView(user)}
                    title="View"
                  >
                    <FaEye />
                  </button>

                  <button
                    className="edit"
                    onClick={() => handleEdit(user)}
                    title="Edit"
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="delete"
                    onClick={() => onDeleteClick(user)}
                    title="Delete"
                  >
                    <FaTrash />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;