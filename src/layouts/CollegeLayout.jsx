import { Outlet } from "react-router-dom";
import CollegeNavbar from "../components/Navbar/CollegeNavbar";
import Footer from "../components/Footer/Footer";
import "./Layout.css";

function CollegeLayout() {
  return (
    <div className="layout no-sidebar">
      <div className="main-content">
        <CollegeNavbar />

        <main className="page-content">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default CollegeLayout;