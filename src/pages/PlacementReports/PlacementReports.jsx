import "./PlacementReports.css";

function PlacementReports() {
  const reports = [
    {
      year: "2026",
      placed: 210,
      companies: 38,
      highest: "₹12 LPA",
      average: "₹5.8 LPA",
    },
    {
      year: "2025",
      placed: 185,
      companies: 32,
      highest: "₹10 LPA",
      average: "₹5.2 LPA",
    },
    {
      year: "2024",
      placed: 172,
      companies: 28,
      highest: "₹9 LPA",
      average: "₹4.8 LPA",
    },
    {
      year: "2023",
      placed: 160,
      companies: 25,
      highest: "₹8 LPA",
      average: "₹4.5 LPA",
    },
  ];

  return (
    <div className="reports-container">
      <div className="reports-header">
        <h1>Placement Reports</h1>
        <p>
          View the placement statistics and achievements from previous academic
          years.
        </p>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Year</th>
              <th>Students Placed</th>
              <th>Companies Visited</th>
              <th>Highest Package</th>
              <th>Average Package</th>
            </tr>
          </thead>

          <tbody>
            {reports.map((report, index) => (
              <tr key={index}>
                <td>{report.year}</td>
                <td>{report.placed}</td>
                <td>{report.companies}</td>
                <td>{report.highest}</td>
                <td>{report.average}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="summary">
        <div className="summary-card">
          <h2>📈 Highest Placement</h2>
          <p>₹12 LPA</p>
        </div>

        <div className="summary-card">
          <h2>🏢 Companies</h2>
          <p>38+</p>
        </div>

        <div className="summary-card">
          <h2>🎓 Students Placed</h2>
          <p>210+</p>
        </div>

        <div className="summary-card">
          <h2>📊 Placement Rate</h2>
          <p>92%</p>
        </div>
      </div>
    </div>
  );
}

export default PlacementReports;