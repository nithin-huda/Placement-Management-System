import React from "react";

function CollegeDashboard() {
  return (
    <div style={{ padding: "24px" }}>
      <h2 style={{ marginBottom: "8px" }}>College Dashboard</h2>
      <p style={{ marginBottom: "20px", color: "#556" }}>
        Track college placements, student participation, and coordination updates.
      </p>

      <div style={{ display: "grid", gap: "16px", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        <div style={{ background: "#f8fafc", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <h3 style={{ marginBottom: "8px" }}>Students</h3>
          <p>Monitor enrolled students and placement readiness.</p>
        </div>
        <div style={{ background: "#f8fafc", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <h3 style={{ marginBottom: "8px" }}>Placement Records</h3>
          <p>View historical placement results and outcomes.</p>
        </div>
        <div style={{ background: "#f8fafc", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <h3 style={{ marginBottom: "8px" }}>Events</h3>
          <p>Plan and coordinate placement activities.</p>
        </div>
      </div>
    </div>
  );
}

export default CollegeDashboard;
