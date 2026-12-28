import "./SuccessStories.css";

function SuccessStories() {
  const stories = [
    {
      name: "Rahul Kumar",
      company: "TCS",
      role: "Software Engineer",
      quote:
        "The Placement Cell helped me improve my technical and communication skills. Mock interviews boosted my confidence.",
    },
    {
      name: "Priya Sharma",
      company: "Infosys",
      role: "Systems Engineer",
      quote:
        "Regular aptitude training and coding sessions played a major role in helping me secure my dream job.",
    },
    {
      name: "Arjun Reddy",
      company: "Capgemini",
      role: "Associate Software Engineer",
      quote:
        "The guidance from mentors and placement coordinators helped me prepare effectively for interviews.",
    },
    {
      name: "Sneha Patil",
      company: "Accenture",
      role: "Application Developer",
      quote:
        "Resume building workshops and mock interviews gave me the confidence to perform well during recruitment.",
    },
  ];

  return (
    <div className="stories-container">
      <div className="stories-header">
        <h1>Success Stories</h1>
        <p>
          Meet our successful alumni who achieved their career goals through
          campus placements.
        </p>
      </div>

      <div className="stories-grid">
        {stories.map((story, index) => (
          <div className="story-card" key={index}>
            <div className="avatar">
              {story.name.charAt(0)}
            </div>

            <h2>{story.name}</h2>

            <h4>{story.company}</h4>

            <span>{story.role}</span>

            <p>"{story.quote}"</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SuccessStories;