import "./TrainingPrograms.css";

function TrainingPrograms() {
  const programs = [
    {
      title: "Aptitude Training",
      duration: "4 Weeks",
      description:
        "Improve quantitative aptitude, logical reasoning, and verbal ability for placement exams.",
    },
    {
      title: "Technical Training",
      duration: "8 Weeks",
      description:
        "Hands-on training in Java, Spring Boot, React, SQL, DSA, and Web Development.",
    },
    {
      title: "Communication Skills",
      duration: "6 Weeks",
      description:
        "Develop spoken English, presentation skills, group discussions, and interview confidence.",
    },
    {
      title: "Mock Interviews",
      duration: "2 Weeks",
      description:
        "Practice technical and HR interviews with expert feedback and performance analysis.",
    },
    {
      title: "Resume Building",
      duration: "1 Week",
      description:
        "Create professional resumes and optimize LinkedIn profiles for recruiters.",
    },
    {
      title: "Career Guidance",
      duration: "Ongoing",
      description:
        "Career counseling, company guidance, placement preparation, and higher studies support.",
    },
  ];

  return (
    <div className="training-container">
      <div className="training-header">
        <h1>Training Programs</h1>
        <p>
          Our Placement Cell conducts various training programs to enhance
          students' technical, communication, and professional skills.
        </p>
      </div>

      <div className="training-grid">
        {programs.map((program, index) => (
          <div className="training-card" key={index}>
            <h2>{program.title}</h2>
            <span>{program.duration}</span>
            <p>{program.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TrainingPrograms;