import { useEffect, useState } from "react";
import "./Admin.css";
import { FaUserShield } from "react-icons/fa";

import AdminForm from "./AdminForm";
import AdminSearch from "./AdminSearch";
import AdminTable from "./AdminTable";

import {
  getAllAdmins,
  saveAdmin,
  updateAdmin,
  deleteAdmin,
} from "../../services/AdminService";

function Admin() {
  const [admins, setAdmins] = useState([]);
  const [search, setSearch] = useState("");
  const [adminId, setAdminId] = useState(null);

  const [admin, setAdmin] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    role: "Administrator",
    status: "Active",
  });

  const loadAdmins = async () => {
    try {
      const response = await getAllAdmins();
      setAdmins(response.data);
    } catch (error) {
      console.error("Load Error:", error);
    }
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setAdmin((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    try {
      console.log("Sending:", admin);

      await saveAdmin({
        name: admin.name,
        username: admin.username,
        email: admin.email,
        phone: admin.phone,
        password: admin.password,
        role: admin.role,
        status: admin.status,
      });

      await loadAdmins();
      handleClear();
    } catch (error) {
      console.error("Save Error:", error.response?.data || error);
    }
  };

  const handleUpdate = async () => {
    try {
      await updateAdmin(adminId, admin);
      await loadAdmins();
      handleClear();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteAdmin(id);
      await loadAdmins();
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = (item) => {
    setAdmin(item);
    setAdminId(item.id);
  };

  const handleClear = () => {
    setAdminId(null);

    setAdmin({
      name: "",
      username: "",
      email: "",
      phone: "",
      password: "",
      role: "Administrator",
      status: "Active",
    });
  };

  const filteredAdmins = admins.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <h1>Admin Management</h1>
          <p>Manage System Administrators</p>
        </div>

        <div className="admin-count">
          <FaUserShield />
          <span>{admins.length} Admins</span>
        </div>
      </div>

      <AdminForm
        admin={admin}
        handleChange={handleChange}
        handleSave={handleSave}
        handleUpdate={handleUpdate}
        handleDelete={() => handleDelete(adminId)}
        handleClear={handleClear}
      />

      <AdminSearch
        search={search}
        setSearch={setSearch}
        handleRefresh={loadAdmins}
      />

      <AdminTable
        admins={filteredAdmins}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
    </div>
  );
}

export default Admin;