import "./College.css";
import { FaEdit, FaTrash } from "react-icons/fa";

function CollegeTable({
  colleges,
  editCollege,
  deleteCollege,
}) {
  return (
    <div className="table-container">

      <table className="college-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>College Name</th>
            <th>College Code</th>
            <th>University</th>
            <th>Location</th>
            <th>City</th>
            <th>State</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Website</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {colleges.length === 0 ? (

            <tr>
              <td colSpan="11" className="no-data">
                No College Records Found
              </td>
            </tr>

          ) : (

            colleges.map((college) => (

              <tr key={college.id}>

                <td>{college.id}</td>
                <td>{college.collegeName}</td>
                <td>{college.collegeCode}</td>
                <td>{college.university}</td>
                <td>{college.location}</td>
                <td>{college.city}</td>
                <td>{college.state}</td>
                <td>{college.phoneNo}</td>
                <td>{college.email}</td>
                <td>{college.website}</td>

                <td>

                  <button
                    className="edit-btn"
                    onClick={() => editCollege(college)}
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteCollege(college.id)}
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

export default CollegeTable;