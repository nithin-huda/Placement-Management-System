function RecruiterCard({ recruiter, onEdit, onDelete }) {
  return (
    <div className="recruiter-card">
      <div className="recruiter-card-header">
        <h3>{recruiter.companyName}</h3>
        <span>{recruiter.industry}</span>
      </div>

      <div className="recruiter-card-body">
        <p><strong>HR Name:</strong> {recruiter.hrName}</p>
        <p><strong>Email:</strong> {recruiter.email}</p>
        <p><strong>Phone:</strong> {recruiter.phone}</p>
        <p>
          <strong>Website:</strong>{" "}
          <a
            href={recruiter.website}
            target="_blank"
            rel="noopener noreferrer"
          >
            {recruiter.website}
          </a>
        </p>
        <p><strong>Address:</strong> {recruiter.address}</p>
      </div>

      <div className="recruiter-card-footer">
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
      </div>
    </div>
  );
}

export default RecruiterCard;