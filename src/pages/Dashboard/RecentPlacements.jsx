import { useEffect, useState } from "react";
import { getPlacements } from "../../services/DashboardService";

function RecentPlacements() {
  const [placements, setPlacements] = useState([]);

  const loadPlacements = async () => {
    try {
      const response = await getPlacements();
      const data = response?.data ?? response;

      if (Array.isArray(data)) {
        setPlacements(data.slice(0, 5));
      }
    } catch (error) {
      console.error("Error loading placements:", error);
    }
  };

  useEffect(() => {
    async function fetchPlacements() {
      await loadPlacements();
    }

    fetchPlacements();
  }, []);

  return (
    <div className="recent-placements">
      <h2>Recent Placements</h2>

      <table className="dashboard-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Company</th>
            <th>Job Role</th>
            <th>Package</th>
            <th>Drive Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {placements.length > 0 ? (
            placements.map((placement) => (
              <tr key={placement.id}>
                <td>{placement.id}</td>
                <td>{placement.companyName}</td>
                <td>{placement.jobRole}</td>
                <td>{placement.packageOffered}</td>
                <td>{placement.driveDate}</td>
                <td>{placement.status}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No placement records found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default RecentPlacements;