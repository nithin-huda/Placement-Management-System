import "./RecruiterSidebar.css";
import {
  FaHome,
  FaBriefcase,
  FaUsers,
  FaClipboardCheck,
  FaChartBar,
  FaSignOutAlt,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

function RecruiterSidebar() {
  return (
    <aside className="recruiter-sidebar">
      <div className="recruiter-sidebar-logo">
        <h1>PMS</h1>
        <p>Recruiter Portal</p>
      </div>

      <nav>
        <NavLink to="/recruiter-dashboard">
          <FaHome /> Dashboard
        </NavLink>

        <NavLink to="/placements">
          <FaBriefcase /> Placement Drives
        </NavLink>

        <NavLink to="/students">
          <FaUsers /> Students
        </NavLink>

        <NavLink to="/applications">
          <FaClipboardCheck /> Applications
        </NavLink>

        <NavLink to="/reports">
          <FaChartBar /> Reports
        </NavLink>

        <NavLink to="/">
          <FaSignOutAlt /> Logout
        </NavLink>
      </nav>
    </aside>
  );
}

export default RecruiterSidebar;