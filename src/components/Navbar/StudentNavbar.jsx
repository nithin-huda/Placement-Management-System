import "./Navbar.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBell,
  FaMoon,
  FaSearch,
  FaUserCircle,
  FaUser,
  FaKey,
  FaCog,
  FaSignOutAlt,
  FaChevronDown,
} from "react-icons/fa";

function StudentNavbar() {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")) || {
    username: "Student",
    role: "STUDENT",
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  return (
    <div className="navbar">
      <div className="navbar-left">
        <h2>Placement Management System</h2>
      </div>

      <div className="search-box">
        <FaSearch />
        <input
          type="text"
          placeholder="Search here..."
        />
      </div>

      <div className="navbar-right">

        <div className="icon-circle">
          <FaMoon />
        </div>

        <div className="icon-circle">
          <FaBell />
        </div>

        <div className="profile-dropdown">

          <div
            className="profile"
            onClick={() => setShowMenu(!showMenu)}
          >
            <FaUserCircle className="profile-icon" />

            <div>
              <h4>{user.username}</h4>
              <p>STUDENT</p>
            </div>

            <FaChevronDown className="down-icon" />
          </div>

          {showMenu && (

            <div className="dropdown-menu">

              <div
                className="dropdown-item"
                onClick={() => {
                  setShowMenu(false);
                  navigate("/student-profile");
                }}
              >
                <FaUser />
                My Profile
              </div>

              <div
                className="dropdown-item"
                onClick={() => {
                  setShowMenu(false);
                  navigate("/student-change-password");
                }}
              >
                <FaKey />
                Change Password
              </div>

              <div
                className="dropdown-item"
                onClick={() => {
                  setShowMenu(false);
                  navigate("/student-settings");
                }}
              >
                <FaCog />
                Settings
              </div>

              <div
                className="dropdown-item logout"
                onClick={handleLogout}
              >
                <FaSignOutAlt />
                Logout
              </div>

            </div>

          )}

        </div>

      </div>
    </div>
  );
}

export default StudentNavbar;