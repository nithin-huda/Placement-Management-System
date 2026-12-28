import "./Sidebar.css";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaUserShield,
  FaUsers,
  FaUserGraduate,
  FaUniversity,
  FaBriefcase,
  FaCertificate,
  FaBuilding,
  FaBars,
  FaChevronDown,
  FaChevronRight,
} from "react-icons/fa";

function Sidebar() {
  const location = useLocation();

  const [managementOpen, setManagementOpen] = useState(true);

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <h1>PMS</h1>
        <p>Placement Management System</p>
      </div>

      <nav className="sidebar-menu">

        <Link
          to="/dashboard"
          className={isActive("/dashboard") ? "active" : ""}
        >
          <FaHome />
          <span>Dashboard</span>
        </Link>

        <div
          className="menu-title"
          onClick={() => setManagementOpen(!managementOpen)}
        >
          <span>
            <FaBars />
            Management
          </span>

          {managementOpen ? (
            <FaChevronDown />
          ) : (
            <FaChevronRight />
          )}
        </div>

        {managementOpen && (
          <div className="submenu">

            <Link
              to="/admin"
              className={isActive("/admin") ? "active" : ""}
            >
              <FaUserShield />
              <span>Admin</span>
            </Link>

            <Link
              to="/users"
              className={isActive("/users") ? "active" : ""}
            >
              <FaUsers />
              <span>Users</span>
            </Link>

            <Link
              to="/students"
              className={isActive("/students") ? "active" : ""}
            >
              <FaUserGraduate />
              <span>Students</span>
            </Link>

            <Link
              to="/colleges"
              className={isActive("/colleges") ? "active" : ""}
            >
              <FaUniversity />
              <span>Colleges</span>
            </Link>

            <Link
              to="/placements"
              className={isActive("/placements") ? "active" : ""}
            >
              <FaBriefcase />
              <span>Placements</span>
            </Link>

            <Link
              to="/certificates"
              className={isActive("/certificates") ? "active" : ""}
            >
              <FaCertificate />
              <span>Certificates</span>
            </Link>

            <Link
              to="/recruiters"
              className={isActive("/recruiters") ? "active" : ""}
            >
              <FaBuilding />
              <span>Recruiters</span>
            </Link>

          </div>
        )}

      </nav>

    </aside>
  );
}

export default Sidebar;