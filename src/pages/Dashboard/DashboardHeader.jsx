function DashboardHeader() {
  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 17
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <header className="dashboard-header">
      <div className="header-content">
        <h1>{greeting}, Admin 👋</h1>
        <h2>Placement Management System</h2>
        <p>
          Monitor students, placements, colleges, certificates, and overall
          placement activities from one centralized dashboard.
        </p>
      </div>
    </header>
  );
}

export default DashboardHeader;