import "./AboutPlacement.css";

const Statistics = () => {
  return (
    <section className="about-card">
      <h3>Placement Statistics</h3>

      <div className="statistics-container">
        <div className="stat-card">
          <h2>250+</h2>
          <p>Students Placed</p>
        </div>

        <div className="stat-card">
          <h2>60+</h2>
          <p>Recruiting Companies</p>
        </div>

        <div className="stat-card">
          <h2>120+</h2>
          <p>Internship Offers</p>
        </div>

        <div className="stat-card">
          <h2>95%</h2>
          <p>Placement Rate</p>
        </div>
      </div>
    </section>
  );
};

export default Statistics;