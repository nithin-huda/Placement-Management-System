import { useEffect, useState } from "react";
import "./Student.css";

import StudentForm from "./StudentForm";
import StudentSearch from "./StudentSearch";
import StudentTable from "./StudentTable";

import {
  getAllStudents,
  saveStudent,
  updateStudent,
  deleteStudent,
} from "../../services/StudentService";

function Student() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [student, setStudent] = useState({
    sid: null,
    name: "",
    usn: "",
    email: "",
    phoneNo: "",
    collegeName: "",
    department: "",
    year: "",
    cgpa: "",
    placementStatus: "",
  });

  const loadStudents = async () => {
    try {
      setErrorMsg("");
      const response = await getAllStudents();

      // Safely extract data whether using Axios (response.data) or Fetch API
      const data = response?.data ?? response;

      if (Array.isArray(data)) {
        setStudents(data);
      } else {
        console.warn("Expected array but received:", data);
        setStudents([]);
      }
    } catch (error) {
      console.error("Error loading students:", error);
      setErrorMsg("Failed to load student data. Please try again.");
      setStudents([]);
    }
  };

  useEffect(() => {
    const fetchStudents = async () => {
      await loadStudents();
    };

    fetchStudents();
  }, []);

  const handleSaveStudent = async () => {
    try {
      setErrorMsg("");
      if (student.sid === null) {
        await saveStudent(student);
      } else {
        await updateStudent(student.sid, student);
      }

      await loadStudents();
      clearForm();
    } catch (error) {
      console.error("Error saving student:", error);
      setErrorMsg("Failed to save student details. Please try again.");
    }
  };

  const editStudent = (selectedStudent) => {
    setStudent(selectedStudent);
  };

  const handleDeleteStudent = async (sid) => {
    try {
      setErrorMsg("");
      if (window.confirm("Delete this student?")) {
        await deleteStudent(sid);
        await loadStudents();
      }
    } catch (error) {
      console.error("Error deleting student:", error);
      setErrorMsg("Failed to delete student. Please try again.");
    }
  };

  const clearForm = () => {
    setStudent({
      sid: null,
      name: "",
      usn: "",
      email: "",
      phoneNo: "",
      collegeName: "",
      department: "",
      year: "",
      cgpa: "",
      placementStatus: "",
    });
  };

  const filteredStudents = students.filter((s) => {
    const name = s.name || "";
    const usn = s.usn || "";

    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      usn.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="student-container">
      <h2 className="page-title">Student Management</h2>

      {/* Renders an error banner if an API request fails */}
      {errorMsg && (
        <div
          style={{
            color: "#d32f2f",
            backgroundColor: "#ffebee",
            padding: "10px 15px",
            borderRadius: "5px",
            marginBottom: "15px",
            fontWeight: "500",
          }}
        >
          {errorMsg}
        </div>
      )}

      <StudentForm
        student={student}
        setStudent={setStudent}
        saveStudent={handleSaveStudent}
        clearForm={clearForm}
      />

      <StudentSearch search={search} setSearch={setSearch} />

      <StudentTable
        students={filteredStudents}
        editStudent={editStudent}
        deleteStudent={handleDeleteStudent}
      />
    </div>
  );
}

export default Student;