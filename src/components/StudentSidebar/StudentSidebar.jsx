import "./StudentSidebar.css";
import {
  FaHome,
  FaUserGraduate,
  FaBriefcase,
  FaClipboardList,
  FaSignOutAlt,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

function StudentSidebar() {
  return (
    <aside className="student-sidebar">
      <div className="student-sidebar-logo">
        <h1>PMS</h1>
        <p>Student Portal</p>
      </div>

      <nav>
        <NavLink to="/student-dashboard">
          <FaHome /> Dashboard
        </NavLink>

        <NavLink to="/student-profile">
          <FaUserGraduate /> Profile
        </NavLink>

        <NavLink to="/student-placements">
          <FaBriefcase /> Placement Drives
        </NavLink>

        <NavLink to="/student-certificates">
          <FaClipboardList /> Certificates
        </NavLink>

        <NavLink to="/">
          <FaSignOutAlt /> Logout
        </NavLink>
      </nav>
    </aside>
  );
}

export default StudentSidebar;