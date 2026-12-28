import "./AboutPlacement.css";

const TeamMembers = () => {
  return (
    <section className="about-card">
      <h3>Placement Cell Team</h3>

      <div className="team-container">
        <div className="team-card">
          <h4>Placement Officer</h4>
          <p>Coordinates placement activities and company interactions.</p>
        </div>

        <div className="team-card">
          <h4>Faculty Coordinators</h4>
          <p>Guide students, organize training sessions, and manage placement events.</p>
        </div>

        <div className="team-card">
          <h4>Student Coordinators</h4>
          <p>Assist in communication, event management, and supporting recruiters during campus drives.</p>
        </div>
      </div>
    </section>
  );
};

export default TeamMembers;