import { useEffect, useState } from "react";
import {
  getStudents,
  getPlacements,
  getColleges,
  getUsers,
  getCertificates,
} from "../../services/DashboardService";

function SystemHealth() {
  const [health, setHealth] = useState({
    backend: "Checking...",
    database: "Checking...",
    studentApi: "Checking...",
    placementApi: "Checking...",
    certificateApi: "Checking...",
    userApi: "Checking...",
    collegeApi: "Checking...",
  });

  const checkHealth = async () => {
    try {
      await Promise.all([
        getStudents(),
        getPlacements(),
        getCertificates(),
        getUsers(),
        getColleges(),
      ]);

      setHealth({
        backend: "Online",
        database: "Connected",
        studentApi: "Active",
        placementApi: "Active",
        certificateApi: "Active",
        userApi: "Active",
        collegeApi: "Active",
      });
    } catch (error) {
      console.error(error);

      setHealth({
        backend: "Offline",
        database: "Disconnected",
        studentApi: "Unavailable",
        placementApi: "Unavailable",
        certificateApi: "Unavailable",
        userApi: "Unavailable",
        collegeApi: "Unavailable",
      });
    }
  };

  useEffect(() => {
    async function fetchHealth() {
      await checkHealth();
    }

    fetchHealth();
  }, []);

  return (
    <div className="system-health">
      <h2>System Health</h2>

      <div className="health-grid">
        <div className="health-card">
          <h4>Backend Server</h4>
          <span className={health.backend === "Online" ? "success" : "error"}>
            {health.backend}
          </span>
        </div>

        <div className="health-card">
          <h4>Database</h4>
          <span className={health.database === "Connected" ? "success" : "error"}>
            {health.database}
          </span>
        </div>

        <div className="health-card">
          <h4>Student API</h4>
          <span className={health.studentApi === "Active" ? "success" : "error"}>
            {health.studentApi}
          </span>
        </div>

        <div className="health-card">
          <h4>Placement API</h4>
          <span className={health.placementApi === "Active" ? "success" : "error"}>
            {health.placementApi}
          </span>
        </div>

        <div className="health-card">
          <h4>Certificate API</h4>
          <span className={health.certificateApi === "Active" ? "success" : "error"}>
            {health.certificateApi}
          </span>
        </div>

        <div className="health-card">
          <h4>User API</h4>
          <span className={health.userApi === "Active" ? "success" : "error"}>
            {health.userApi}
          </span>
        </div>

        <div className="health-card">
          <h4>College API</h4>
          <span className={health.collegeApi === "Active" ? "success" : "error"}>
            {health.collegeApi}
          </span>
        </div>
      </div>
    </div>
  );
}

export default SystemHealth;