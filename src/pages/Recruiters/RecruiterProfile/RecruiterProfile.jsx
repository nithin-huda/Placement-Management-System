import "./RecruiterProfile.css";
import {
  FaUserCircle,
  FaEnvelope,
  FaBriefcase,
  FaIdBadge,
  FaCircle,
} from "react-icons/fa";

const RecruiterProfile = () => {
  const user = JSON.parse(localStorage.getItem("user")) || {
    name: "Recruiter",
    username: "recruiter",
    email: "recruiter@example.com",
    role: "RECRUITER",
    designation: "Recruiter",
    status: "Active",
  };

  return (
    <div className="recruiter-profile-container">
      <div className="recruiter-profile-card">

        <div className="profile-header">
          <FaUserCircle className="profile-avatar" />
          <h2>{user.name || user.username}</h2>
          <p className="profile-role">{user.role}</p>
        </div>

        <div className="profile-details">

          <div className="profile-item">
            <FaUserCircle className="profile-icon"/>
            <div>
              <label>Name</label>
              <p>{user.name}</p>
            </div>
          </div>

          <div className="profile-item">
            <FaEnvelope className="profile-icon"/>
            <div>
              <label>Email</label>
              <p>{user.email}</p>
            </div>
          </div>

          <div className="profile-item">
            <FaBriefcase className="profile-icon"/>
            <div>
              <label>Role</label>
              <p>{user.role}</p>
            </div>
          </div>

          <div className="profile-item">
            <FaIdBadge className="profile-icon"/>
            <div>
              <label>Designation</label>
              <p>{user.designation}</p>
            </div>
          </div>

          <div className="profile-item">
            <FaCircle className="profile-icon status-icon"/>
            <div>
              <label>Status</label>
              <p>{user.status}</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default RecruiterProfile;