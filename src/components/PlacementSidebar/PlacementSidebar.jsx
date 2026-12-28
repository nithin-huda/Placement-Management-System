import "./PlacementSidebar.css";
import {
  FaHome,
  FaBriefcase,
  FaClipboardList,
  FaChartBar,
  FaUsers,
  FaSignOutAlt,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

function PlacementSidebar() {
  return (
    <aside className="placement-sidebar">
      <div className="placement-sidebar-logo">
        <h1>PMS</h1>
        <p>Placement Portal</p>
      </div>

      <nav>
        <NavLink to="/placement-dashboard">
          <FaHome /> Dashboard
        </NavLink>

        <NavLink to="/placements">
          <FaBriefcase /> Placement Drives
        </NavLink>

        <NavLink to="/students">
          <FaUsers /> Students
        </NavLink>

        <NavLink to="/reports">
          <FaChartBar /> Reports
        </NavLink>

        <NavLink to="/certificates">
          <FaClipboardList /> Certificates
        </NavLink>

        <NavLink to="/">
          <FaSignOutAlt /> Logout
        </NavLink>
      </nav>
    </aside>
  );
}

export default PlacementSidebar;