import { useEffect, useState } from "react";
import {
  getAllRecruiters,
  saveRecruiter,
  updateRecruiter,
  deleteRecruiter,
} from "../../services/RecruiterService";
import RecruiterForm from "./RecruiterForm";
import RecruiterTable from "./RecruiterTable";
import "./Recruiters.css";

function Recruiters() {
  const [recruiters, setRecruiters] = useState([]);
  const [editingRecruiter, setEditingRecruiter] = useState(null);

  const loadRecruiters = async () => {
    try {
      const response = await getAllRecruiters();
      setRecruiters(response.data);
    } catch (error) {
      console.error("Error loading recruiters:", error);
    }
  };

  useEffect(() => {
    async function fetchRecruiters() {
      await loadRecruiters();
    }

    fetchRecruiters();
  }, []);

  const handleSave = async (recruiter) => {
    try {
      if (editingRecruiter) {
        await updateRecruiter(editingRecruiter.id, recruiter);
        setEditingRecruiter(null);
      } else {
        await saveRecruiter(recruiter);
      }

      loadRecruiters();
    } catch (error) {
      console.error("Error saving recruiter:", error);
    }
  };

  const handleEdit = (recruiter) => {
    setEditingRecruiter(recruiter);
  };

  const handleDelete = async (id) => {
    try {
      await deleteRecruiter(id);
      loadRecruiters();
    } catch (error) {
      console.error("Error deleting recruiter:", error);
    }
  };

  return (
    <div className="recruiters-container">
      <h1>Recruiter Management</h1>

      <RecruiterForm
        onSave={handleSave}
        editingRecruiter={editingRecruiter}
      />

      <RecruiterTable
        recruiters={recruiters}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default Recruiters;