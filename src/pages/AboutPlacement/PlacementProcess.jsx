import "./AboutPlacement.css";

const PlacementProcess = () => {
  return (
    <section className="about-card">
      <h3>Placement Process</h3>

      <div className="process-container">
        <div className="process-step">
          <span>1</span>
          <p>Company Registration</p>
        </div>

        <div className="process-step">
          <span>2</span>
          <p>Student Registration</p>
        </div>

        <div className="process-step">
          <span>3</span>
          <p>Eligibility Verification</p>
        </div>

        <div className="process-step">
          <span>4</span>
          <p>Online Test</p>
        </div>

        <div className="process-step">
          <span>5</span>
          <p>Technical Interview</p>
        </div>

        <div className="process-step">
          <span>6</span>
          <p>HR Interview</p>
        </div>

        <div className="process-step">
          <span>7</span>
          <p>Final Selection & Offer Letter</p>
        </div>
      </div>
    </section>
  );
};

export default PlacementProcess;