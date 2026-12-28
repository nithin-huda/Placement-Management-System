import { useEffect, useState } from "react";
import "./Placement.css";
import { FaBriefcase } from "react-icons/fa";

import PlacementForm from "./PlacementForm";
import PlacementSearch from "./PlacementSearch";
import PlacementTable from "./PlacementTable";

import {
  getAllPlacements,
  savePlacement,
  updatePlacement,
  deletePlacement,
} from "../../services/PlacementService";

function Placement() {
  const [placements, setPlacements] = useState([]);
  const [search, setSearch] = useState("");
  const [errorMsg, setErrorMsg] = useState(""); // Added error state to show feedback to the user

  const [placement, setPlacement] = useState({
    id: null,
    companyName: "",
    jobRole: "",
    packageOffered: "",
    driveDate: "",
    location: "",
    eligibility: "",
    vacancies: "",
    status: "",
  });

  async function loadPlacements() {
    try {
      setErrorMsg(""); // Clear previous errors on new request
      const response = await getAllPlacements();
      
      // Safely extract data whether using Axios (response.data) or Fetch API (response)
      const data = response?.data ?? response; 

      if (Array.isArray(data)) {
        setPlacements(data);
      } else {
        console.warn("Expected array but received:", data);
        setPlacements([]); // Fallback to empty array to prevent map/filter crashes
      }
    } catch (error) {
      console.error("Error loading placements:", error);
      setErrorMsg("Failed to load placement data. Please try again.");
      setPlacements([]); 
    }
  }
useEffect(() => {
  const fetchPlacements = async () => {
    await loadPlacements();
  };

  fetchPlacements();
}, []);
  const handleChange = (e) => {
    setPlacement({
      ...placement,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      setErrorMsg(""); // Clear previous errors
      if (placement.id === null) {
        await savePlacement(placement);
      } else {
        await updatePlacement(placement.id, placement);
      }

      await loadPlacements();
      handleClear();
    } catch (error) {
      console.error("Error saving placement:", error);
      setErrorMsg("Failed to save placement. Please try again.");
    }
  };

  const handleEdit = (item) => {
    setPlacement(item);
  };

  const handleDelete = async (id) => {
    try {
      setErrorMsg(""); // Clear previous errors
      if (window.confirm("Delete this placement?")) {
        await deletePlacement(id);
        await loadPlacements();
      }
    } catch (error) {
      console.error("Error deleting placement:", error);
      setErrorMsg("Failed to delete placement. Please try again.");
    }
  };

  const handleClear = () => {
    setPlacement({
      id: null,
      companyName: "",
      jobRole: "",
      packageOffered: "",
      driveDate: "",
      location: "",
      eligibility: "",
      vacancies: "",
      status: "",
    });
  };

  const filteredPlacements = placements.filter((item) => {
    const company = item.companyName || "";
    const role = item.jobRole || "";

    return (
      company.toLowerCase().includes(search.toLowerCase()) ||
      role.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="placement-page">
      <div className="placement-header">
        <div>
          <h1>Placement Management</h1>
          <p>Manage placement records</p>
        </div>

        <div className="placement-count">
          <FaBriefcase />
          <span>{placements.length} Placements</span>
        </div>
      </div>

      {/* Renders a simple error banner if an API call fails */}
      {errorMsg && (
        <div style={{ color: "#d32f2f", backgroundColor: "#ffebee", padding: "10px 15px", borderRadius: "5px", marginBottom: "15px", fontWeight: "500" }}>
          {errorMsg}
        </div>
      )}

      <PlacementForm
        placement={placement}
        handleChange={handleChange}
        handleSave={handleSave}
        handleClear={handleClear}
      />

      <PlacementSearch
        search={search}
        setSearch={setSearch}
        handleRefresh={loadPlacements}
      />

      <PlacementTable
        placements={filteredPlacements}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
    </div>
  );
}

export default Placement;