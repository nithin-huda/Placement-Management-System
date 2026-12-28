import { useEffect, useState } from "react";
import {
  getStudents,
  getPlacements,
  getCertificates,
  getColleges,
} from "../../services/DashboardService";

function KPISection() {
  const [kpi, setKpi] = useState({
    students: 0,
    placements: 0,
    certificates: 0,
    colleges: 0,
  });

  const loadKPI = async () => {
    try {
      const [
        studentsRes,
        placementsRes,
        certificatesRes,
        collegesRes,
      ] = await Promise.all([
        getStudents(),
        getPlacements(),
        getCertificates(),
        getColleges(),
      ]);

      const getLength = (res) => {
        const data = res?.data ?? res;
        return Array.isArray(data) ? data.length : 0;
      };

      setKpi({
        students: getLength(studentsRes),
        placements: getLength(placementsRes),
        certificates: getLength(certificatesRes),
        colleges: getLength(collegesRes),
      });
    } catch (error) {
      console.error("Error loading KPI data:", error);
    }
  };

  useEffect(() => {
    async function fetchKPI() {
      await loadKPI();
    }

    fetchKPI();
  }, []);

  return (
    <div className="kpi-section">

      <div className="kpi-card">
        <h4>Total Students</h4>
        <h2>{kpi.students}</h2>
      </div>

      <div className="kpi-card">
        <h4>Total Placements</h4>
        <h2>{kpi.placements}</h2>
      </div>

      <div className="kpi-card">
        <h4>Total Certificates</h4>
        <h2>{kpi.certificates}</h2>
      </div>

      <div className="kpi-card">
        <h4>Total Colleges</h4>
        <h2>{kpi.colleges}</h2>
      </div>

    </div>
  );
}

export default KPISection;