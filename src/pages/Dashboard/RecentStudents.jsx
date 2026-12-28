import { useEffect, useState } from "react";
import { getStudents } from "../../services/DashboardService";

function RecentStudents() {
  const [students, setStudents] = useState([]);

  const loadStudents = async () => {
    try {
      const response = await getStudents();
      const data = response?.data ?? response;

      if (Array.isArray(data)) {
        setStudents(data.slice(0, 5));
      }
    } catch (error) {
      console.error("Error loading students:", error);
    }
  };

  useEffect(() => {
    async function fetchStudents() {
      await loadStudents();
    }

    fetchStudents();
  }, []);

  return (
    <div className="recent-students">
      <h2>Recent Students</h2>

      <table className="dashboard-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>USN</th>
            <th>Email</th>
            <th>Department</th>
            <th>CGPA</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {students.length > 0 ? (
            students.map((student) => (
              <tr key={student.sid}>
                <td>{student.sid}</td>
                <td>{student.name}</td>
                <td>{student.usn}</td>
                <td>{student.email}</td>
                <td>{student.department}</td>
                <td>{student.cgpa}</td>
                <td>{student.placementStatus}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No student records found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default RecentStudents;