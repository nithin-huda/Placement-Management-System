import "./ContactPlacement.css";

function ContactPlacement() {
  return (
    <div className="contact-container">
      <div className="contact-header">
        <h1>Contact Placement Cell</h1>
        <p>
          Have questions about placements, internships, or training programs?
          Get in touch with our Placement Cell.
        </p>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <h2>Placement Office</h2>

          <p>
            <strong>College:</strong> ACS College of Engineering
          </p>

          <p>
            <strong>Address:</strong> Bengaluru, Karnataka
          </p>

          <p>
            <strong>Email:</strong> placement@acsce.edu.in
          </p>

          <p>
            <strong>Phone:</strong> +91 9876543210
          </p>

          <p>
            <strong>Office Hours:</strong> Monday - Friday, 9:00 AM - 5:00 PM
          </p>
        </div>

        <div className="contact-form">
          <h2>Send a Message</h2>

          <form>
            <input
              type="text"
              placeholder="Enter your name"
            />

            <input
              type="email"
              placeholder="Enter your email"
            />

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="5"
              placeholder="Write your message..."
            ></textarea>

            <button type="submit">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactPlacement;