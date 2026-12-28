import { useState } from "react";

function PackageDetails() {
  const [packageDetails] = useState({
    companyName: "Infosys",
    jobRole: "Java Full Stack Developer",
    packageOffered: "6.5 LPA",
    location: "Bengaluru",
    employmentType: "Full-Time",
    benefits: "Health Insurance, PF, Bonus, Paid Leave",
    eligibility: "B.E./B.Tech CSE, Minimum 7.0 CGPA",
  });

  return (
    <div className="package-details">
      <h2>Package Details</h2>

      <div className="package-card">
        <div className="detail-row">
          <strong>Company Name:</strong>
          <span>{packageDetails.companyName}</span>
        </div>

        <div className="detail-row">
          <strong>Job Role:</strong>
          <span>{packageDetails.jobRole}</span>
        </div>

        <div className="detail-row">
          <strong>Package Offered:</strong>
          <span>{packageDetails.packageOffered}</span>
        </div>

        <div className="detail-row">
          <strong>Location:</strong>
          <span>{packageDetails.location}</span>
        </div>

        <div className="detail-row">
          <strong>Employment Type:</strong>
          <span>{packageDetails.employmentType}</span>
        </div>

        <div className="detail-row">
          <strong>Benefits:</strong>
          <span>{packageDetails.benefits}</span>
        </div>

        <div className="detail-row">
          <strong>Eligibility:</strong>
          <span>{packageDetails.eligibility}</span>
        </div>
      </div>
    </div>
  );
}

export default PackageDetails;