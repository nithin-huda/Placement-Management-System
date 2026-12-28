import { FaPlus, FaEdit, FaTrash, FaSyncAlt } from "react-icons/fa";

function AdminForm({
  admin,
  handleChange,
  handleSave,
  handleUpdate,
  handleDelete,
  handleClear,
}) {
  return (
    <div className="admin-card">
      <h2>Add / Update Admin</h2>

      <div className="admin-form">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={admin.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={admin.username}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={admin.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={admin.phone}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={admin.password}
          onChange={handleChange}
        />

        <select
          name="role"
          value={admin.role}
          onChange={handleChange}
        >
          <option value="Administrator">Administrator</option>
          <option value="Manager">Manager</option>
          <option value="Staff">Staff</option>
        </select>

        <select
          name="status"
          value={admin.status}
          onChange={handleChange}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="button-group">
        <button className="save-btn" onClick={handleSave}>
          <FaPlus /> Save
        </button>

        <button className="update-btn" onClick={handleUpdate}>
          <FaEdit /> Update
        </button>

        <button className="delete-btn" onClick={handleDelete}>
          <FaTrash /> Delete
        </button>

        <button className="clear-btn" onClick={handleClear}>
          <FaSyncAlt /> Clear
        </button>
      </div>
    </div>
  );
}

export default AdminForm;