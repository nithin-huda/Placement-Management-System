import "./StudentProfile.css";
import { useEffect, useState } from "react";
import {
  FaUserCircle,
  FaEnvelope,
  FaUserGraduate,
  FaIdBadge,
  FaCircle,
} from "react-icons/fa";
import { getStudentByUserId } from "../../../services/StudentService";

const StudentProfile = () => {
  const loggedUser = JSON.parse(localStorage.getItem("user"));

  const [student, setStudent] = useState({
    sid: "",
    userId: "",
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

  const loadStudent = async () => {
    try {
      if (!loggedUser || !loggedUser.userId) return;

      const response = await getStudentByUserId(loggedUser.userId);

      if (response.data) {
        setStudent(response.data);
      }
    } catch (error) {
      console.error("Error loading student:", error);
    }
  };

  useEffect(() => {
    loadStudent();
  }, []);

  return (
    <div className="student-profile-container">
      <div className="student-profile-card">

        <div className="profile-header">
          <FaUserCircle className="profile-avatar" />
          <h2>{student.name}</h2>
          <p className="profile-role">{loggedUser?.role}</p>
        </div>

        <div className="profile-details">

          <div className="profile-item">
            <FaUserCircle className="profile-icon" />
            <div>
              <label>Name</label>
              <p>{student.name}</p>
            </div>
          </div>

          <div className="profile-item">
            <FaEnvelope className="profile-icon" />
            <div>
              <label>Email</label>
              <p>{student.email}</p>
            </div>
          </div>

          <div className="profile-item">
            <FaUserGraduate className="profile-icon" />
            <div>
              <label>Role</label>
              <p>{loggedUser?.role}</p>
            </div>
          </div>

          <div className="profile-item">
            <FaIdBadge className="profile-icon" />
            <div>
              <label>Department</label>
              <p>{student.department}</p>
            </div>
          </div>

          <div className="profile-item">
            <FaIdBadge className="profile-icon" />
            <div>
              <label>College</label>
              <p>{student.collegeName}</p>
            </div>
          </div>

          <div className="profile-item">
            <FaIdBadge className="profile-icon" />
            <div>
              <label>USN</label>
              <p>{student.usn}</p>
            </div>
          </div>

          <div className="profile-item">
            <FaIdBadge className="profile-icon" />
            <div>
              <label>CGPA</label>
              <p>{student.cgpa}</p>
            </div>
          </div>

          <div className="profile-item">
            <FaCircle className="profile-icon status-icon" />
            <div>
              <label>Status</label>
              <p>{student.placementStatus}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StudentProfile;