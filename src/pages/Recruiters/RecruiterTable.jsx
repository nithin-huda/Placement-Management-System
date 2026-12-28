function RecruiterTable({ recruiters, onEdit, onDelete }) {
  return (
    <div className="recruiter-table-container">
      <h2>Recruiter List</h2>

      <table className="recruiter-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Company</th>
            <th>HR Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Industry</th>
            <th>Website</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {recruiters.length > 0 ? (
            recruiters.map((recruiter) => (
              <tr key={recruiter.id}>
                <td>{recruiter.id}</td>
                <td>{recruiter.companyName}</td>
                <td>{recruiter.hrName}</td>
                <td>{recruiter.email}</td>
                <td>{recruiter.phone}</td>
                <td>{recruiter.industry}</td>
                <td>{recruiter.website}</td>
                <td>{recruiter.address}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => onEdit(recruiter)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => onDelete(recruiter.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9">No recruiters found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default RecruiterTable;