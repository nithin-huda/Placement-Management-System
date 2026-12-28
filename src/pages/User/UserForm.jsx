import {
  FaPlus,
  FaSyncAlt,
} from "react-icons/fa";

function UserForm({
  user,
  handleChange,
  handleSave,
  handleClear,
}) {
  return (
    <div className="user-card">

      <h2>Add / Update User</h2>

      <div className="user-form">

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={user.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={user.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="designation"
          placeholder="Designation"
          value={user.designation}
          onChange={handleChange}
        />

      </div>

      <div className="button-group">

        <button
          className="save-btn"
          onClick={handleSave}
        >
          <FaPlus />
          {user.id ? " Update" : " Save"}
        </button>

        <button
          className="clear-btn"
          onClick={handleClear}
        >
          <FaSyncAlt />
          Clear
        </button>

      </div>

    </div>
  );
}

export default UserForm;