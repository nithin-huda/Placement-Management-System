import "./UserSidebar.css";
import {
  FaHome,
  FaUser,
  FaClipboardList,
  FaBell,
  FaInfoCircle,
  FaSignOutAlt,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

function UserSidebar() {
  return (
    <aside className="user-sidebar">
      <div className="user-sidebar-logo">
        <h1>PMS</h1>
        <p>User Portal</p>
      </div>

      <nav>
        <NavLink to="/user-dashboard">
          <FaHome /> Dashboard
        </NavLink>

        <NavLink to="/user-profile">
          <FaUser /> Profile
        </NavLink>

        <NavLink to="/certificates">
          <FaClipboardList /> Certificates
        </NavLink>

        <NavLink to="/notifications">
          <FaBell /> Notifications
        </NavLink>

        <NavLink to="/about-placement">
          <FaInfoCircle /> About Placement
        </NavLink>

        <NavLink to="/">
          <FaSignOutAlt /> Logout
        </NavLink>
      </nav>
    </aside>
  );
}

export default UserSidebar;