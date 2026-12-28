import { Outlet } from "react-router-dom";
import StudentNavbar from "../components/Navbar/StudentNavbar";
import Footer from "../components/Footer/Footer";
import "./Layout.css";

function StudentLayout() {
  return (
    <div className="layout no-sidebar">
      <div className="main-content">
        <StudentNavbar />

        <main className="page-content">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default StudentLayout;