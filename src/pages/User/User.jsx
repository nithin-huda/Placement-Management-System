import { useEffect, useState } from "react";
import "./User.css";

import { FaUsers } from "react-icons/fa";

import UserForm from "./UserForm";
import UserSearch from "./UserSearch";
import UserTable from "./UserTable";

import {
  getAllUsers,
  saveUser,
  updateUser,
  deleteUser,
} from "../../services/UserService";

function User() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [user, setUser] = useState({
    id: null,
    name: "",
    email: "",
    designation: "",
  });

  async function loadUsers() {
    try {
      setErrorMsg("");

      const response = await getAllUsers();
      const data = response?.data ?? response;

      if (Array.isArray(data)) {
        setUsers(data);
      } else {
        setUsers([]);
      }
    } catch (error) {
      console.error("Error loading users:", error);
      setErrorMsg("Failed to load user data.");
      setUsers([]);
    }
  }

  useEffect(() => {
    const fetchUsers = async () => {
      await loadUsers();
    };

    fetchUsers();
  }, []);

  const handleSave = async () => {
    try {
      setErrorMsg("");

      if (user.id === null) {
        await saveUser(user);
      } else {
        await updateUser(user.id, user);
      }

      await loadUsers();
      handleClear();
    } catch (error) {
      console.error("Error saving user:", error);
      setErrorMsg("Failed to save user.");
    }
  };

  const handleEdit = (selectedUser) => {
    setUser(selectedUser);
  };

  const handleDelete = async (id) => {
    try {
      setErrorMsg("");

      if (window.confirm("Delete this user?")) {
        await deleteUser(id);
        await loadUsers();
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      setErrorMsg("Failed to delete user.");
    }
  };

  const handleClear = () => {
    setUser({
      id: null,
      name: "",
      email: "",
      designation: "",
    });
  };

  const filteredUsers = users.filter((item) => {
    const name = item.name || "";
    const email = item.email || "";

    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      email.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="user-page">

      <div className="user-header">

        <div>
          <h1>User Management</h1>
          <p>Manage all system users</p>
        </div>

        <div className="user-count">
          <FaUsers />
          <span>{users.length} Users</span>
        </div>

      </div>

      {errorMsg && (
        <div
          style={{
            color: "#d32f2f",
            backgroundColor: "#ffebee",
            padding: "10px",
            borderRadius: "5px",
            marginBottom: "15px",
          }}
        >
          {errorMsg}
        </div>
      )}

      <UserForm
        user={user}
        handleChange={(e) =>
          setUser({
            ...user,
            [e.target.name]: e.target.value,
          })
        }
        handleSave={handleSave}
        handleClear={handleClear}
      />

      <UserSearch
        search={search}
        setSearch={setSearch}
        handleRefresh={loadUsers}
      />

      <UserTable
        users={filteredUsers}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />

    </div>
  );
}

export default User;