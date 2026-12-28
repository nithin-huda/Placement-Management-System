import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar/Sidebar";
import AdminNavbar from "../components/Navbar/AdminNavbar";
import Footer from "../components/Footer/Footer";

import "./Layout.css";

function AdminLayout() {
  return (
    <div className="layout with-sidebar">
      
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="main-content">

        {/* Top Navbar */}
        <AdminNavbar />

        {/* Dashboard Content */}
        <div className="page-content">
          <Outlet />
        </div>

        {/* Footer */}
        <Footer />

      </div>

    </div>
  );
}

export default AdminLayout;