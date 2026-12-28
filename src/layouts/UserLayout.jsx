import { Outlet } from "react-router-dom";
import UserNavbar from "../components/Navbar/UserNavbar";
import Footer from "../components/Footer/Footer";
import "./Layout.css";

function UserLayout() {
  return (
    <div className="layout no-sidebar">
      <div className="main-content">
        <UserNavbar />

        <main className="page-content">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default UserLayout;