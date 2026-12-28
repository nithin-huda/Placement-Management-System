import { useEffect, useState } from "react";
import {
  getStudents,
  getUsers,
  getColleges,
  getPlacements,
  getCertificates,
  getRecruiters,
} from "../../services/DashboardService";
import { getAllApplications } from "../../services/ApplicationService";

function StatisticsCards() {
  const [statistics, setStatistics] = useState({
    students: 0,
    users: 0,
    colleges: 0,
    placements: 0,
    certificates: 0,
    recruiters: 0,
    applications: 0,
    approved: 0,
    pending: 0,
    rejected: 0,
  });

  const loadStatistics = async () => {
    try {
      const [
        studentsRes,
        usersRes,
        collegesRes,
        placementsRes,
        certificatesRes,
        recruitersRes,
        applicationsRes,
      ] = await Promise.all([
        getStudents(),
        getUsers(),
        getColleges(),
        getPlacements(),
        getCertificates(),
        getRecruiters(),
        getAllApplications(),
      ]);

      const getLength = (res) => {
        const data = res?.data ?? res;
        return Array.isArray(data) ? data.length : 0;
      };

      const applications = applicationsRes?.data || [];

      const approved = applications.filter(
        (app) => app.status === "Approved"
      ).length;

      const pending = applications.filter(
        (app) => app.status === "Pending"
      ).length;

      const rejected = applications.filter(
        (app) => app.status === "Rejected"
      ).length;

      setStatistics({
        students: getLength(studentsRes),
        users: getLength(usersRes),
        colleges: getLength(collegesRes),
        placements: getLength(placementsRes),
        certificates: getLength(certificatesRes),
        recruiters: getLength(recruitersRes),
        applications: applications.length,
        approved,
        pending,
        rejected,
      });
    } catch (error) {
      console.error("Error loading dashboard statistics:", error);
    }
  };

  useEffect(() => {
    loadStatistics();
  }, []);

  return (
    <div className="statistics-container">
      <div className="stat-card">
        <h3>Total Students</h3>
        <h2>{statistics.students}</h2>
      </div>

      <div className="stat-card">
        <h3>Total Users</h3>
        <h2>{statistics.users}</h2>
      </div>

      <div className="stat-card">
        <h3>Total Colleges</h3>
        <h2>{statistics.colleges}</h2>
      </div>

      <div className="stat-card">
        <h3>Total Placement Drives</h3>
        <h2>{statistics.placements}</h2>
      </div>

      <div className="stat-card">
        <h3>Total Certificates</h3>
        <h2>{statistics.certificates}</h2>
      </div>

      <div className="stat-card">
        <h3>Total Recruiters</h3>
        <h2>{statistics.recruiters}</h2>
      </div>

      <div className="stat-card">
        <h3>Total Applications</h3>
        <h2>{statistics.applications}</h2>
      </div>

      <div className="stat-card">
        <h3>Approved</h3>
        <h2>{statistics.approved}</h2>
      </div>

      <div className="stat-card">
        <h3>Pending</h3>
        <h2>{statistics.pending}</h2>
      </div>

      <div className="stat-card">
        <h3>Rejected</h3>
        <h2>{statistics.rejected}</h2>
      </div>
    </div>
  );
}
export default StatisticsCards;