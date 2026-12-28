import { useEffect, useState } from "react";
import { getCertificates } from "../../services/DashboardService";

function RecentCertificates() {
  const [certificates, setCertificates] = useState([]);

  const loadCertificates = async () => {
    try {
      const response = await getCertificates();
      const data = response?.data ?? response;

      if (Array.isArray(data)) {
        setCertificates(data.slice(0, 5));
      }
    } catch (error) {
      console.error("Error loading certificates:", error);
    }
  };

  useEffect(() => {
    async function fetchCertificates() {
      await loadCertificates();
    }

    fetchCertificates();
  }, []);

  return (
    <div className="recent-certificates">
      <h2>Recent Certificates</h2>

      <table className="dashboard-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Certificate</th>
            <th>Issued By</th>
            <th>Student</th>
            <th>Issue Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {certificates.length > 0 ? (
            certificates.map((certificate) => (
              <tr key={certificate.id}>
                <td>{certificate.id}</td>
                <td>{certificate.certificateName}</td>
                <td>{certificate.issuedBy}</td>
                <td>{certificate.studentName}</td>
                <td>{certificate.issueDate}</td>
                <td>{certificate.status}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No certificate records found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default RecentCertificates;