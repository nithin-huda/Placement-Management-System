import React from "react";

function UserDashboard() {
  return (
    <div style={{ padding: "24px" }}>
      <h2 style={{ marginBottom: "8px" }}>User Dashboard</h2>
      <p style={{ marginBottom: "20px", color: "#556" }}>
        View your account activity and access basic placement information.
      </p>

      <div style={{ display: "grid", gap: "16px", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        <div style={{ background: "#f8fafc", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <h3 style={{ marginBottom: "8px" }}>Account</h3>
          <p>Manage your profile and login details.</p>
        </div>
        <div style={{ background: "#f8fafc", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <h3 style={{ marginBottom: "8px" }}>Updates</h3>
          <p>See recent placement and system notifications.</p>
        </div>
        <div style={{ background: "#f8fafc", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <h3 style={{ marginBottom: "8px" }}>Support</h3>
          <p>Access help and contact information.</p>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
