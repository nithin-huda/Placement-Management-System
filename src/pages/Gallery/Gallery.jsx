import "./Gallery.css";

function Gallery() {
  const gallery = [
    {
      title: "Campus Recruitment Drive",
      image: "https://via.placeholder.com/400x250?text=Recruitment+Drive",
    },
    {
      title: "Technical Workshop",
      image: "https://via.placeholder.com/400x250?text=Technical+Workshop",
    },
    {
      title: "Mock Interview Session",
      image: "https://via.placeholder.com/400x250?text=Mock+Interview",
    },
    {
      title: "Career Guidance Program",
      image: "https://via.placeholder.com/400x250?text=Career+Guidance",
    },
    {
      title: "Placement Orientation",
      image: "https://via.placeholder.com/400x250?text=Orientation",
    },
    {
      title: "Achievement Ceremony",
      image: "https://via.placeholder.com/400x250?text=Success+Celebration",
    },
  ];

  return (
    <div className="gallery-container">
      <div className="gallery-header">
        <h1>Gallery</h1>
        <p>
          Explore memorable moments from placement drives, workshops,
          training sessions, and student achievements.
        </p>
      </div>

      <div className="gallery-grid">
        {gallery.map((item, index) => (
          <div className="gallery-card" key={index}>
            <img src={item.image} alt={item.title} />
            <h3>{item.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;