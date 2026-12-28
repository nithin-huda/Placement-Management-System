import "./AdminProfile.css";
import {
  FaUserCircle,
  FaEnvelope,
  FaUserShield,
  FaIdBadge,
  FaCircle,
} from "react-icons/fa";

const AdminProfile = () => {
  const user = JSON.parse(localStorage.getItem("user")) || {
    name: "Administrator",
    username: "admin",
    email: "admin@example.com",
    role: "ADMIN",
    designation: "System Administrator",
    status: "Active",
  };

  return (
    <div className="admin-profile-container">
      <div className="admin-profile-card">

        <div className="profile-header">
          <FaUserCircle className="profile-avatar" />

          <h2>{user.name || user.username}</h2>

          <p className="profile-role">{user.role}</p>
        </div>

        <div className="profile-details">

          <div className="profile-item">
            <FaUserCircle className="profile-icon" />
            <div>
              <label>Name</label>
              <p>{user.name || "Not Available"}</p>
            </div>
          </div>

          <div className="profile-item">
            <FaEnvelope className="profile-icon" />
            <div>
              <label>Email</label>
              <p>{user.email || "Not Available"}</p>
            </div>
          </div>

          <div className="profile-item">
            <FaUserShield className="profile-icon" />
            <div>
              <label>Role</label>
              <p>{user.role || "ADMIN"}</p>
            </div>
          </div>

          <div className="profile-item">
            <FaIdBadge className="profile-icon" />
            <div>
              <label>Designation</label>
              <p>{user.designation || "Administrator"}</p>
            </div>
          </div>

          <div className="profile-item">
            <FaCircle className="profile-icon status-icon" />
            <div>
              <label>Status</label>
              <p>{user.status || "Active"}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminProfile;