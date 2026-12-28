

function AdminDashboard() {
  return (
    <div style={{ padding: "24px" }}>
      <h2 style={{ marginBottom: "8px" }}>Admin Dashboard</h2>
      <p style={{ marginBottom: "20px", color: "#556" }}>
        Monitor placements, manage users, and keep the placement process running smoothly.
      </p>

      <div style={{ display: "grid", gap: "16px", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        <div style={{ background: "#f8fafc", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <h3 style={{ marginBottom: "8px" }}>Overview</h3>
          <p>Quick summary of system activity and admin tasks.</p>
        </div>
        <div style={{ background: "#f8fafc", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <h3 style={{ marginBottom: "8px" }}>Users</h3>
          <p>Manage admin, student, and recruiter accounts.</p>
        </div>
        <div style={{ background: "#f8fafc", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <h3 style={{ marginBottom: "8px" }}>Reports</h3>
          <p>Track placement performance and generate reports.</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
