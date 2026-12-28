import { useEffect, useState } from "react";
import "./College.css";

import CollegeForm from "./CollegeForm";
import CollegeSearch from "./CollegeSearch";
import CollegeTable from "./CollegeTable";

import {
  getAllColleges,
  saveCollege,
  updateCollege,
  deleteCollege,
} from "../../services/CollegeService";

function College() {
  const [colleges, setColleges] = useState([]);
  const [search, setSearch] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [college, setCollege] = useState({
    id: null,
    collegeName: "",
    collegeCode: "",
    university: "",
    location: "",
    city: "",
    state: "",
    phoneNo: "",
    email: "",
    website: "",
  });

  const loadColleges = async () => {
    try {
      setErrorMsg("");
      const response = await getAllColleges();
      
      // Extract data safely whether using Axios (response.data) or Fetch API
      const data = response?.data ?? response;

      if (Array.isArray(data)) {
        setColleges(data);
      } else {
        console.warn("Expected array but received:", data);
        setColleges([]);
      }
    } catch (error) {
      console.error("Error loading colleges:", error);
      setErrorMsg("Failed to load college data. Please try again.");
      setColleges([]);
    }
  };

  useEffect(() => {
    const fetchColleges = async () => {
      await loadColleges();
    };

    fetchColleges();
  }, []);

  const handleSaveCollege = async () => {
    try {
      setErrorMsg("");
      if (college.id === null) {
        await saveCollege(college);
      } else {
        await updateCollege(college.id, college);
      }

      await loadColleges();
      clearForm();
    } catch (error) {
      console.error("Error saving college:", error);
      setErrorMsg("Failed to save college details. Please try again.");
    }
  };

  const editCollege = (selectedCollege) => {
    setCollege(selectedCollege);
  };

  const handleDeleteCollege = async (id) => {
    try {
      setErrorMsg("");
      if (window.confirm("Delete this college?")) {
        await deleteCollege(id);
        await loadColleges();
      }
    } catch (error) {
      console.error("Error deleting college:", error);
      setErrorMsg("Failed to delete college. Please try again.");
    }
  };

  const clearForm = () => {
    setCollege({
      id: null,
      collegeName: "",
      collegeCode: "",
      university: "",
      location: "",
      city: "",
      state: "",
      phoneNo: "",
      email: "",
      website: "",
    });
  };

  const filteredColleges = colleges.filter((c) => {
    const name = c.collegeName || "";
    const code = c.collegeCode || "";

    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      code.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="college-container">
      <h2 className="page-title">College Management</h2>

      {/* Renders an error banner if an API request fails */}
      {errorMsg && (
        <div style={{ color: "#d32f2f", backgroundColor: "#ffebee", padding: "10px 15px", borderRadius: "5px", marginBottom: "15px", fontWeight: "500" }}>
          {errorMsg}
        </div>
      )}

      <CollegeForm
        college={college}
        setCollege={setCollege}
        saveCollege={handleSaveCollege}
        clearForm={clearForm}
      />

      <CollegeSearch
        search={search}
        setSearch={setSearch}
      />

      <CollegeTable
        colleges={filteredColleges}
        editCollege={editCollege}
        deleteCollege={handleDeleteCollege}
      />
    </div>
  );
}

export default College;