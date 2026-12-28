import { useState } from "react";

function HiringHistory() {
  const [history] = useState([
    {
      id: 1,
      companyName: "Infosys",
      jobRole: "Java Full Stack Developer",
      driveDate: "15-07-2026",
      selectedStudents: 12,
      packageOffered: "6.5 LPA",
      status: "Completed",
    },
    {
      id: 2,
      companyName: "TCS",
      jobRole: "Software Engineer",
      driveDate: "05-06-2026",
      selectedStudents: 18,
      packageOffered: "4.2 LPA",
      status: "Completed",
    },
    {
      id: 3,
      companyName: "Capgemini",
      jobRole: "Analyst",
      driveDate: "22-08-2026",
      selectedStudents: 0,
      packageOffered: "5.0 LPA",
      status: "Upcoming",
    },
  ]);

  return (
    <div className="hiring-history">
      <h2>Hiring History</h2>

      <table className="hiring-history-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Company</th>
            <th>Job Role</th>
            <th>Drive Date</th>
            <th>Package</th>
            <th>Selected Students</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {history.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.companyName}</td>
              <td>{item.jobRole}</td>
              <td>{item.driveDate}</td>
              <td>{item.packageOffered}</td>
              <td>{item.selectedStudents}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default HiringHistory;