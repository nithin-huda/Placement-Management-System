import "./PlacementProfile.css";
import {
  FaUserCircle,
  FaEnvelope,
  FaUserShield,
  FaIdBadge,
  FaCircle,
} from "react-icons/fa";

const PlacementProfile = () => {
  const user = JSON.parse(localStorage.getItem("user")) || {
    name: "Placement",
    username: "placement",
    email: "placement@example.com",
    role: "PLACEMENT",
    designation: "Placement",
    status: "Active",
  };

  return (
    <div className="placement-profile-container">
      <div className="placement-profile-card">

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
              <p>{user.role || "PLACEMENT"}</p>
            </div>
          </div>

          <div className="profile-item">
            <FaIdBadge className="profile-icon" />
            <div>
              <label>Designation</label>
              <p>{user.designation || "Placement"}</p>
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

export default PlacementProfile;