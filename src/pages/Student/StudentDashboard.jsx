import { useState, useEffect } from "react";
import "./StudentDashboard.css";
import StudentForm from "./StudentForm";
import {
  saveStudent,
  getStudentByUserId,
} from "../../services/StudentService";
import { getAllPlacements } from "../../services/PlacementService";
import {
  saveApplication,
  getApplicationsByUsn,
} from "../../services/ApplicationService";

function StudentDashboard() {
  const [student, setStudent] = useState({
    sid: null,
    userId: null,
    name: "",
    usn: "",
    email: "",
    phoneNo: "",
    collegeName: "",
    department: "",
    year: "",
    cgpa: "",
    placementStatus: "",
  });

  const [placements, setPlacements] = useState([]);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    loadPlacements();
    loadStudentProfile();
  }, []);

  const loadPlacements = async () => {
    try {
      const response = await getAllPlacements();
      setPlacements(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load placement drives.");
    }
  };

  const loadMyApplications = async (usn) => {
    try {
      const response = await getApplicationsByUsn(usn);
      setApplications(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadStudentProfile = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user || !user.userId) return;

      const response = await getStudentByUserId(user.userId);

      if (response.data) {
        setStudent(response.data);
        loadMyApplications(response.data.usn);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleSaveStudent = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      await saveStudent({
        ...student,
        userId: user.userId,
      });

      alert("Student details saved successfully.");
      loadStudentProfile();
    } catch (error) {
      console.error(error);
      alert("Failed to save student details.");
    }
  };

  const handleApply = async (placement) => {
    if (!student.name || !student.usn || !student.cgpa) {
      alert("Please save your student details before applying.");
      return;
    }

    const application = {
      studentName: student.name,
      usn: student.usn,
      cgpa: parseFloat(student.cgpa),
      companyName: placement.companyName,
      jobRole: placement.jobRole,
      applyDate: new Date().toISOString().split("T")[0],
      status: "Pending",
    };

    try {
      await saveApplication(application);
      alert("Application submitted successfully.");
      loadMyApplications(student.usn);
    } catch (error) {
      console.error(error);
      alert("Failed to submit application.");
    }
  };

  const clearForm = () => {
    setStudent({
      sid: null,
      userId: null,
      name: "",
      usn: "",
      email: "",
      phoneNo: "",
      collegeName: "",
      department: "",
      year: "",
      cgpa: "",
      placementStatus: "",
    });
  };

  const isApplied = (companyName) => {
    return applications.some(
      (app) => app.companyName === companyName
    );
  };
    return (
    <div className="student-dashboard">
      <h2>Student Dashboard</h2>

      <p style={{ color: "#555", marginTop: "10px" }}>
        Welcome, <b>{student.name || "Student"}</b>
      </p>

      <div style={{ marginTop: "30px" }}>
        <StudentForm
          student={student}
          setStudent={setStudent}
          saveStudent={handleSaveStudent}
          clearForm={clearForm}
        />
      </div>

      {/* Dashboard Cards */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "30px",
          marginBottom: "30px",
          justifyContent: "space-between",
        }}
      >
        <div className="dashboard-card">
          <h2>{applications.length}</h2>
          <p>Applied</p>
        </div>

        <div className="dashboard-card">
          <h2>
            {applications.filter((a) => a.status === "Approved").length}
          </h2>
          <p>Approved</p>
        </div>

        <div className="dashboard-card">
          <h2>
            {applications.filter((a) => a.status === "Pending").length}
          </h2>
          <p>Pending</p>
        </div>

        <div className="dashboard-card">
          <h2>
            {applications.filter((a) => a.status === "Rejected").length}
          </h2>
          <p>Rejected</p>
        </div>
      </div>

      {/* Placement Drives */}
      <div style={{ marginTop: "40px" }}>
        <h3>Available Placement Drives</h3>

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
              <th>Company</th>
              <th>Job Role</th>
              <th>Package</th>
              <th>Location</th>
              <th>Drive Date</th>
              <th>Eligibility</th>
              <th>Vacancies</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {placements.map((placement) => {
              const applied = isApplied(placement.companyName);

              return (
                <tr key={placement.pid}>
                  <td>{placement.companyName}</td>
                  <td>{placement.jobRole}</td>
                  <td>{placement.packageOffered}</td>
                  <td>{placement.location}</td>
                  <td>{placement.driveDate}</td>
                  <td>{placement.eligibility}</td>
                  <td>{placement.vacancies}</td>
                  <td>{placement.status}</td>

                  <td>
                    <button
                      disabled={applied}
                      onClick={() => handleApply(placement)}
                      style={{
                        padding: "6px 12px",
                        backgroundColor: applied ? "gray" : "#28a745",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: applied ? "not-allowed" : "pointer",
                      }}
                    >
                      {applied ? "Applied" : "Apply"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* My Applications */}
      <div style={{ marginTop: "50px" }}>
        <h3>My Applications</h3>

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
              <th>Company</th>
              <th>Job Role</th>
              <th>Applied Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {applications.length > 0 ? (
              applications.map((app) => (
                <tr key={app.applicationId}>
                  <td>{app.companyName}</td>
                  <td>{app.jobRole}</td>
                  <td>{app.applyDate}</td>
                  <td>{app.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No Applications Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentDashboard;