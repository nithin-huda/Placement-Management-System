import "./Certificate.css";
import { FaEdit, FaTrash } from "react-icons/fa";

function CertificateTable({
  certificates,
  handleEdit,
  handleDelete,
}) {
  return (
    <div className="table-container">

      <table className="certificate-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>Student Name</th>
            <th>Certificate Name</th>
            <th>Certificate Number</th>
            <th>Issued By</th>
            <th>Issue Date</th>
            <th>Expiry Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {certificates.length === 0 ? (
            <tr>
              <td colSpan="9" className="no-data">
                No Certificate Records Found
              </td>
            </tr>
          ) : (
            certificates.map((certificate) => (
              <tr key={certificate.id}>

                <td>{certificate.id}</td>
                <td>{certificate.studentName}</td>
                <td>{certificate.certificateName}</td>
                <td>{certificate.certificateNumber}</td>
                <td>{certificate.issuedBy}</td>
                <td>{certificate.issueDate}</td>
                <td>{certificate.expiryDate}</td>

                <td>
                  <span
                    className={
                      certificate.status === "Active"
                        ? "status active"
                        : certificate.status === "Pending"
                        ? "status pending"
                        : "status expired"
                    }
                  >
                    {certificate.status}
                  </span>
                </td>

                <td>

                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(certificate)}
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(certificate.id)}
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

export default CertificateTable;