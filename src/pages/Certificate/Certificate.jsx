import { useEffect, useState } from "react";
import "./Certificate.css";

import CertificateForm from "./CertificateForm";
import CertificateSearch from "./CertificateSearch";
import CertificateTable from "./CertificateTable";

import {
  getAllCertificates,
  saveCertificate,
  updateCertificate,
  deleteCertificate,
} from "../../services/CertificateService";

function Certificate() {
  const [certificates, setCertificates] = useState([]);
  const [search, setSearch] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [certificate, setCertificate] = useState({
    id: null,
    certificateName: "",
    issuedBy: "",
    issueDate: "",
    expiryDate: "",
    certificateNumber: "",
    studentName: "",
    status: "",
  });

  async function loadCertificates() {
    try {
      setErrorMsg("");

      const response = await getAllCertificates();
      const data = response?.data ?? response;

      if (Array.isArray(data)) {
        setCertificates(data);
      } else {
        console.warn("Expected array but received:", data);
        setCertificates([]);
      }
    } catch (error) {
      console.error("Error loading certificates:", error);
      setErrorMsg("Failed to load certificate data. Please try again.");
      setCertificates([]);
    }
  }

  // Wrapped inside an async function to fix ESLint (react-hooks/set-state-in-effect)
  useEffect(() => {
    const fetchCertificates = async () => {
      await loadCertificates();
    };

    fetchCertificates();
  }, []);

  const handleSave = async () => {
    try {
      setErrorMsg("");

      if (certificate.id === null) {
        await saveCertificate(certificate);
      } else {
        await updateCertificate(certificate.id, certificate);
      }

      await loadCertificates();
      handleClear();
    } catch (error) {
      console.error("Error saving certificate:", error);
      setErrorMsg("Failed to save certificate details. Please try again.");
    }
  };

  const handleEdit = (item) => {
    setCertificate(item);
  };

  const handleDelete = async (id) => {
    try {
      setErrorMsg("");

      if (window.confirm("Delete this certificate?")) {
        await deleteCertificate(id);
        await loadCertificates();
      }
    } catch (error) {
      console.error("Error deleting certificate:", error);
      setErrorMsg("Failed to delete certificate. Please try again.");
    }
  };

  const handleClear = () => {
    setCertificate({
      id: null,
      certificateName: "",
      issuedBy: "",
      issueDate: "",
      expiryDate: "",
      certificateNumber: "",
      studentName: "",
      status: "",
    });
  };

  const filteredCertificates = certificates.filter((item) => {
    const student = item.studentName || "";
    const certificateName = item.certificateName || "";

    return (
      student.toLowerCase().includes(search.toLowerCase()) ||
      certificateName.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="certificate-container">
      <h2 className="page-title">Certificate Management</h2>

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

      <CertificateForm
        certificate={certificate}
        handleChange={(e) =>
          setCertificate({
            ...certificate,
            [e.target.name]: e.target.value,
          })
        }
        handleSave={handleSave}
        handleClear={handleClear}
      />

      <CertificateSearch
        search={search}
        setSearch={setSearch}
        handleRefresh={loadCertificates}
      />

      <CertificateTable
        certificates={filteredCertificates}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
    </div>
  );
}

export default Certificate;