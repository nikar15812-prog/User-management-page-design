import React from "react";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

const UserRow = ({ user, onDelete }) => {
  return (
    <tr>
      <td>
        <img
          src={`https://i.pravatar.cc/40?img=${user.id}`}
          alt={user.name}
          className="profile-img"
        />
      </td>

      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>{user.phone}</td>
      <td>{user.role}</td>

      <td>
        <span className={`status ${user.status.toLowerCase()}`}>
          {user.status}
        </span>
      </td>

      <td>{user.created}</td>
      <td>{user.login}</td>

      <td>
        <div className="action-buttons">
          <button className="view">
            <FaEye />
          </button>

          <button className="edit">
            <FaEdit />
          </button>

          <button
            className="delete"
            onClick={() => onDelete(user)}
          >
            <FaTrash />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default UserRow;