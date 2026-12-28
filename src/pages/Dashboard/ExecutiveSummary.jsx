import { useEffect, useState } from "react";
import {
  getStudents,
  getPlacements,
  getCertificates,
  getColleges,
  getUsers,
} from "../../services/DashboardService";

function ExecutiveSummary() {
  const [summary, setSummary] = useState({
    students: 0,
    placements: 0,
    certificates: 0,
    colleges: 0,
    users: 0,
  });

  const loadSummary = async () => {
    try {
      const [
        studentsRes,
        placementsRes,
        certificatesRes,
        collegesRes,
        usersRes,
      ] = await Promise.all([
        getStudents(),
        getPlacements(),
        getCertificates(),
        getColleges(),
        getUsers(),
      ]);

      const getLength = (res) => {
        const data = res?.data ?? res;
        return Array.isArray(data) ? data.length : 0;
      };

      setSummary({
        students: getLength(studentsRes),
        placements: getLength(placementsRes),
        certificates: getLength(certificatesRes),
        colleges: getLength(collegesRes),
        users: getLength(usersRes),
      });
    } catch (error) {
      console.error("Error loading executive summary:", error);
    }
  };

  useEffect(() => {
    async function fetchSummary() {
      await loadSummary();
    }

    fetchSummary();
  }, []);

  return (
    <div className="executive-summary">
      <h2>Executive Summary</h2>

      <div className="summary-grid">

        <div className="summary-item">
          <h4>Total Students</h4>
          <p>{summary.students}</p>
        </div>

        <div className="summary-item">
          <h4>Total Placements</h4>
          <p>{summary.placements}</p>
        </div>

        <div className="summary-item">
          <h4>Total Certificates</h4>
          <p>{summary.certificates}</p>
        </div>

        <div className="summary-item">
          <h4>Total Colleges</h4>
          <p>{summary.colleges}</p>
        </div>

        <div className="summary-item">
          <h4>Total Users</h4>
          <p>{summary.users}</p>
        </div>

      </div>
    </div>
  );
}

export default ExecutiveSummary;