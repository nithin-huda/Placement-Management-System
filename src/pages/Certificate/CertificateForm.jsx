import "./Certificate.css";

function CertificateForm({
  certificate,
  handleChange,
  handleSave,
  handleClear,
}) {
  return (
    <div className="certificate-form">

      <div className="form-grid">

        <input
          type="text"
          name="studentName"
          placeholder="Student Name"
          value={certificate.studentName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="certificateName"
          placeholder="Certificate Name"
          value={certificate.certificateName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="certificateNumber"
          placeholder="Certificate Number"
          value={certificate.certificateNumber}
          onChange={handleChange}
        />

        <input
          type="text"
          name="issuedBy"
          placeholder="Issued By"
          value={certificate.issuedBy}
          onChange={handleChange}
        />

        <div>
          <label>Issue Date</label>
          <input
            type="date"
            name="issueDate"
            value={certificate.issueDate}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Expiry Date</label>
          <input
            type="date"
            name="expiryDate"
            value={certificate.expiryDate}
            onChange={handleChange}
          />
        </div>

        <select
          name="status"
          value={certificate.status}
          onChange={handleChange}
        >
          <option value="">Select Status</option>
          <option value="Active">Active</option>
          <option value="Expired">Expired</option>
          <option value="Pending">Pending Verification</option>
        </select>

      </div>

      <div className="button-group">

        <button
          type="button"
          className="save-btn"
          onClick={handleSave}
        >
          {certificate.id ? "Update Certificate" : "Save Certificate"}
        </button>

        <button
          type="button"
          className="clear-btn"
          onClick={handleClear}
        >
          Clear
        </button>

      </div>

    </div>
  );
}

export default CertificateForm;