import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import {
  getStudents,
  getUsers,
  getColleges,
  getPlacements,
  getCertificates,
} from "../../services/DashboardService";

function AnalyticsChart() {
  const [chartData, setChartData] = useState([]);

  const loadChartData = async () => {
    try {
      const [
        studentsRes,
        usersRes,
        collegesRes,
        placementsRes,
        certificatesRes,
      ] = await Promise.all([
        getStudents(),
        getUsers(),
        getColleges(),
        getPlacements(),
        getCertificates(),
      ]);

      // Helper to safely read array length whether using Axios or Fetch
      const getLength = (res) => {
        const data = res?.data ?? res;
        return Array.isArray(data) ? data.length : 0;
      };

      setChartData([
        { name: "Students", value: getLength(studentsRes) },
        { name: "Users", value: getLength(usersRes) },
        { name: "Colleges", value: getLength(collegesRes) },
        { name: "Placements", value: getLength(placementsRes) },
        { name: "Certificates", value: getLength(certificatesRes) },
      ]);
    } catch (error) {
      console.error("Error loading analytics data:", error);
    }
  };

  // Wrapped inside an async runner function to fix ESLint (react-hooks/set-state-in-effect)
  useEffect(() => {
    const fetchChartData = async () => {
      await loadChartData();
    };

    fetchChartData();
  }, []);

  return (
    <div className="analytics-chart">
      <h2>System Analytics</h2>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="value" fill="#2563eb" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AnalyticsChart;