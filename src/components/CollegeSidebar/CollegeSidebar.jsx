import "./CollegeSidebar.css";
import {
  FaHome,
  FaUniversity,
  FaUserGraduate,
  FaBriefcase,
  FaClipboardList,
  FaSignOutAlt,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

function CollegeSidebar() {
  return (
    <aside className="college-sidebar">
      <div className="college-sidebar-logo">
        <h1>PMS</h1>
        <p>College Portal</p>
      </div>

      <nav>
        <NavLink to="/college-dashboard">
          <FaHome /> Dashboard
        </NavLink>

        <NavLink to="/students">
          <FaUserGraduate /> Students
        </NavLink>

        <NavLink to="/placements">
          <FaBriefcase /> Placement Drives
        </NavLink>

        <NavLink to="/certificates">
          <FaClipboardList /> Certificates
        </NavLink>

        <NavLink to="/colleges">
          <FaUniversity /> College Profile
        </NavLink>

        <NavLink to="/">
          <FaSignOutAlt /> Logout
        </NavLink>
      </nav>
    </aside>
  );
}

export default CollegeSidebar;