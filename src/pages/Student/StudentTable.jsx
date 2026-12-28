import "./Student.css";
import { FaEdit, FaTrash } from "react-icons/fa";

function StudentTable({
  students,
  editStudent,
  deleteStudent,
}) {
  return (
    <div className="table-container">

      <table className="student-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>USN</th>
            <th>Email</th>
            <th>Phone</th>
            <th>College</th>
            <th>Department</th>
            <th>Year</th>
            <th>CGPA</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {students.length === 0 ? (

            <tr>
              <td colSpan="11" className="no-data">
                No Student Records Found
              </td>
            </tr>

          ) : (

            students.map((student) => (

              <tr key={student.sid}>

                <td>{student.sid}</td>
                <td>{student.name}</td>
                <td>{student.usn}</td>
                <td>{student.email}</td>
                <td>{student.phoneNo}</td>
                <td>{student.collegeName}</td>
                <td>{student.department}</td>
                <td>{student.year}</td>
                <td>{student.cgpa}</td>

                <td>
                  <span
                    className={
                      student.placementStatus === "Placed"
                        ? "status placed"
                        : student.placementStatus === "In Process"
                        ? "status process"
                        : "status notplaced"
                    }
                  >
                    {student.placementStatus}
                  </span>
                </td>

                <td>

                  <button
                    className="edit-btn"
                    onClick={() => editStudent(student)}
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteStudent(student.sid)}
                  >
                    <FaTrash />
                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}

export default StudentTable;