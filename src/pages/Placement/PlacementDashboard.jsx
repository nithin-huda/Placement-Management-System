import { useState, useEffect } from "react";
import PlacementForm from "./PlacementForm";
import { savePlacement } from "../../services/PlacementService";
import {
  getAllApplications,
  updateApplicationStatus,
} from "../../services/ApplicationService";

function PlacementDashboard() {
  const [placement, setPlacement] = useState({
    pid: null,
    companyName: "",
    jobRole: "",
    packageOffered: "",
    driveDate: "",
    location: "",
    eligibility: "",
    vacancies: "",
    status: "",
  });

  const [applications, setApplications] = useState([]);

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      const response = await getAllApplications();
      setApplications(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    setPlacement({
      ...placement,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      await savePlacement(placement);
      alert("Placement details saved successfully.");
      handleClear();
    } catch (error) {
      console.error(error);
      alert("Failed to save placement details.");
    }
  };

  const handleClear = () => {
    setPlacement({
      pid: null,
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

  // NEW METHOD
  const handleStatus = async (id, status) => {
    try {
      await updateApplicationStatus(id, status);
      alert(`Application ${status} Successfully`);
      loadApplications();
    } catch (error) {
      console.error(error);
      alert("Failed to update application status");
    }
  };

  return (
    <div style={{ padding: "24px" }}>
      <h2>Placement Dashboard</h2>

      <PlacementForm
        placement={placement}
        handleChange={handleChange}
        handleSave={handleSave}
        handleClear={handleClear}
      />

      <h3 style={{ marginTop: "40px" }}>Applied Students</h3>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
          textAlign: "center",
        }}
      >
        <thead>
          <tr>
            <th>Student Name</th>
            <th>USN</th>
            <th>CGPA</th>
            <th>Company</th>
            <th>Job Role</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {applications.length > 0 ? (
            applications.map((app) => (
              <tr key={app.applicationId}>
                <td>{app.studentName}</td>
                <td>{app.usn}</td>
                <td>{app.cgpa}</td>
                <td>{app.companyName}</td>
                <td>{app.jobRole}</td>
                <td>{app.status}</td>

                <td>
                  <button
                    onClick={() =>
                      handleStatus(app.applicationId, "Approved")
                    }
                    style={{
                      backgroundColor: "green",
                      color: "white",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "5px",
                      cursor: "pointer",
                      marginRight: "8px",
                    }}
                  >
                    Approve
                  </button>

                  <button
                    onClick={() =>
                      handleStatus(app.applicationId, "Rejected")
                    }
                    style={{
                      backgroundColor: "red",
                      color: "white",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No Applications Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default PlacementDashboard;