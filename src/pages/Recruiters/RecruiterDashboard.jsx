import { useState } from "react";
import RecruiterForm from "./RecruiterForm";
import { saveRecruiter } from "../../services/RecruiterService";

function RecruiterDashboard() {

  const [editingRecruiter] = useState(null);

  const handleSaveRecruiter = async (recruiter) => {
    try {
      await saveRecruiter(recruiter);
      alert("Recruiter details saved successfully.");
    } catch (error) {
      console.error(error);
      alert("Failed to save recruiter details.");
    }
  };

  return (
    <div style={{ padding: "24px" }}>
      <h2 style={{ marginBottom: "8px" }}>Recruiter Dashboard</h2>

      <p style={{ marginBottom: "20px", color: "#556" }}>
        Welcome to the Placement Management System.
      </p>

      <RecruiterForm
        onSave={handleSaveRecruiter}
        editingRecruiter={editingRecruiter}
      />
    </div>
  );
}

export default RecruiterDashboard;