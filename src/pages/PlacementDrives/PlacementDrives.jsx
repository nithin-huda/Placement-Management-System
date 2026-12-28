import "./PlacementDrives.css";

function PlacementDrives() {
  const drives = [
    {
      company: "TCS",
      date: "20 July 2026",
      role: "Software Engineer",
      location: "Bengaluru",
      status: "Upcoming",
    },
    {
      company: "Infosys",
      date: "25 July 2026",
      role: "Systems Engineer",
      location: "Mysuru",
      status: "Upcoming",
    },
    {
      company: "Capgemini",
      date: "30 July 2026",
      role: "Associate Software Engineer",
      location: "Bengaluru",
      status: "Open",
    },
    {
      company: "Accenture",
      date: "05 August 2026",
      role: "Application Developer",
      location: "Hyderabad",
      status: "Registration Open",
    },
    {
      company: "Wipro",
      date: "12 August 2026",
      role: "Project Engineer",
      location: "Bengaluru",
      status: "Upcoming",
    },
  ];

  return (
    <div className="drives-container">
      <div className="drives-header">
        <h1>Placement Drives</h1>
        <p>
          Stay updated with upcoming campus recruitment drives and registration
          details.
        </p>
      </div>

      <div className="drives-grid">
        {drives.map((drive, index) => (
          <div className="drive-card" key={index}>
            <h2>{drive.company}</h2>

            <p><strong>Role:</strong> {drive.role}</p>

            <p><strong>Date:</strong> {drive.date}</p>

            <p><strong>Location:</strong> {drive.location}</p>

            <span className="status">{drive.status}</span>

            <button>Apply Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlacementDrives;