import { Outlet } from "react-router-dom";
import RecruiterNavbar from "../components/Navbar/RecruiterNavbar";
import Footer from "../components/Footer/Footer";
import "./Layout.css";

function RecruiterLayout() {
  return (
    <div className="layout no-sidebar">
      <div className="main-content">
        <RecruiterNavbar />

        <main className="page-content">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default RecruiterLayout;