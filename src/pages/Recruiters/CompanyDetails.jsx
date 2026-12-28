import { useState } from "react";

function CompanyDetails() {
  const [company] = useState({
    companyName: "Infosys",
    hrName: "Rahul Sharma",
    email: "rahul.sharma@infosys.com",
    phone: "9876543210",
    industry: "Information Technology",
    website: "https://www.infosys.com",
    address: "Bengaluru, Karnataka",
  });

  return (
    <div className="company-details">
      <h2>Company Details</h2>

      <div className="company-card">
        <div className="detail-row">
          <strong>Company Name:</strong>
          <span>{company.companyName}</span>
        </div>

        <div className="detail-row">
          <strong>HR Name:</strong>
          <span>{company.hrName}</span>
        </div>

        <div className="detail-row">
          <strong>Email:</strong>
          <span>{company.email}</span>
        </div>

        <div className="detail-row">
          <strong>Phone:</strong>
          <span>{company.phone}</span>
        </div>

        <div className="detail-row">
          <strong>Industry:</strong>
          <span>{company.industry}</span>
        </div>

        <div className="detail-row">
          <strong>Website:</strong>
          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
          >
            {company.website}
          </a>
        </div>

        <div className="detail-row">
          <strong>Address:</strong>
          <span>{company.address}</span>
        </div>
      </div>
    </div>
  );
}

export default CompanyDetails;