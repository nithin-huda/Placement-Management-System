import { useEffect, useState } from "react";
import {
  getStudents,
  getPlacements,
  getCertificates,
} from "../../services/DashboardService";

function NotificationPanel() {
  const [notifications, setNotifications] = useState([]);

  const loadNotifications = async () => {
    try {
      const [studentsRes, placementsRes, certificatesRes] =
        await Promise.all([
          getStudents(),
          getPlacements(),
          getCertificates(),
        ]);

      const getLength = (res) => {
        const data = res?.data ?? res;
        return Array.isArray(data) ? data.length : 0;
      };

      setNotifications([
        {
          id: 1,
          message: `${getLength(studentsRes)} students are registered in the system.`,
        },
        {
          id: 2,
          message: `${getLength(placementsRes)} placement records are available.`,
        },
        {
          id: 3,
          message: `${getLength(certificatesRes)} certificates have been issued.`,
        },
      ]);
    } catch (error) {
      console.error("Error loading notifications:", error);
    }
  };

  useEffect(() => {
    async function fetchNotifications() {
      await loadNotifications();
    }

    fetchNotifications();
  }, []);

  return (
    <div className="notification-panel">
      <h2>Notifications</h2>

      {notifications.length === 0 ? (
        <p>No notifications available.</p>
      ) : (
        <ul className="notification-list">
          {notifications.map((item) => (
            <li key={item.id}>{item.message}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default NotificationPanel;