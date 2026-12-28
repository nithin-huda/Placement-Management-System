import { useNavigate } from "react-router-dom";

function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="quick-actions">

      <h2>Quick Actions</h2>

      <div className="action-grid">

        <button onClick={() => navigate("/students")}>
          Student Management
        </button>

        <button onClick={() => navigate("/placements")}>
          Placement Management
        </button>

        <button onClick={() => navigate("/colleges")}>
          College Management
        </button>

        <button onClick={() => navigate("/certificates")}>
          Certificate Management
        </button>

        <button onClick={() => navigate("/users")}>
          User Management
        </button>

        <button onClick={() => navigate("/admin")}>
          Admin Management
        </button>

      </div>

    </div>
  );
}

export default QuickActions;