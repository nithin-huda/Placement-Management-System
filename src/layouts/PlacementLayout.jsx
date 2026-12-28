import { Outlet } from "react-router-dom";
import PlacementNavbar from "../components/Navbar/PlacementNavbar";
import Footer from "../components/Footer/Footer";
import "./Layout.css";

function PlacementLayout() {
  return (
    <div className="layout no-sidebar">
      <div className="main-content">
        <PlacementNavbar />

        <main className="page-content">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default PlacementLayout;