import { useEffect, useState } from "react";
import {
  getStudents,
  getPlacements,
  getCertificates,
} from "../../services/DashboardService";

function ActivityTimeline() {
  const [activities, setActivities] = useState([]);

  const loadActivities = async () => {
    try {
      const [studentsRes, placementsRes, certificatesRes] =
        await Promise.all([
          getStudents(),
          getPlacements(),
          getCertificates(),
        ]);

      const students = (studentsRes?.data ?? [])
        .slice(0, 3)
        .map((student) => ({
          id: `student-${student.id}`,
          message: `Student "${student.name}" was registered.`,
          type: "Student",
        }));

      const placements = (placementsRes?.data ?? [])
        .slice(0, 3)
        .map((placement) => ({
          id: `placement-${placement.id}`,
          message: `${placement.companyName} placement drive added.`,
          type: "Placement",
        }));

      const certificates = (certificatesRes?.data ?? [])
        .slice(0, 3)
        .map((certificate) => ({
          id: `certificate-${certificate.id}`,
          message: `Certificate "${certificate.certificateName}" issued.`,
          type: "Certificate",
        }));

      setActivities([
        ...students,
        ...placements,
        ...certificates,
      ]);
    } catch (error) {
      console.error("Error loading activities:", error);
    }
  };

  useEffect(() => {
    async function fetchActivities() {
      await loadActivities();
    }

    fetchActivities();
  }, []);

  return (
    <div className="activity-timeline">
      <h2>Activity Timeline</h2>

      {activities.length === 0 ? (
        <p>No recent activities found.</p>
      ) : (
        <div className="timeline">
          {activities.map((activity) => (
            <div className="timeline-item" key={activity.id}>
              <div className="timeline-dot"></div>

              <div className="timeline-content">
                <h4>{activity.type}</h4>
                <p>{activity.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ActivityTimeline;