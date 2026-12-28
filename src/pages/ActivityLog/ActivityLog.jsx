import "./ActivityLog.css";

function ActivityLog() {
  const activities = [
    {
      title: "Campus Drive Conducted",
      description:
        "TCS conducted a campus recruitment drive for final-year students.",
      date: "18 July 2026",
      status: "Completed",
    },
    {
      title: "Resume Workshop",
      description:
        "Professional resume building workshop organized by the Placement Cell.",
      date: "15 July 2026",
      status: "Completed",
    },
    {
      title: "Mock Interview Session",
      description:
        "Students attended technical and HR mock interviews with industry experts.",
      date: "10 July 2026",
      status: "Completed",
    },
    {
      title: "Communication Skills Training",
      description:
        "Interactive session on communication, presentation, and group discussion skills.",
      date: "08 July 2026",
      status: "Completed",
    },
    {
      title: "Placement Orientation Program",
      description:
        "Orientation session explaining the placement process and eligibility criteria.",
      date: "05 July 2026",
      status: "Completed",
    },
    {
      title: "Aptitude Practice Test",
      description:
        "Online aptitude assessment conducted for all eligible students.",
      date: "02 July 2026",
      status: "Completed",
    },
  ];

  return (
    <div className="activity-container">
      <div className="activity-header">
        <h1>Recent Activities</h1>
        <p>
          Keep track of placement cell activities, workshops, campus drives,
          and training sessions.
        </p>
      </div>

      <div className="timeline">
        {activities.map((activity, index) => (
          <div className="timeline-card" key={index}>
            <div className="timeline-date">
              {activity.date}
            </div>

            <div className="timeline-content">
              <h2>{activity.title}</h2>

              <p>{activity.description}</p>

              <span>{activity.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ActivityLog;