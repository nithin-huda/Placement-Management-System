import "./UpcomingEvents.css";

function UpcomingEvents() {
  const events = [
    {
      title: "Resume Building Workshop",
      date: "22 July 2026",
      time: "10:00 AM",
      venue: "Seminar Hall",
      status: "Open",
    },
    {
      title: "Mock Interview Session",
      date: "25 July 2026",
      time: "11:00 AM",
      venue: "Placement Cell",
      status: "Open",
    },
    {
      title: "Aptitude Test Training",
      date: "28 July 2026",
      time: "09:30 AM",
      venue: "Computer Lab",
      status: "Registration Open",
    },
    {
      title: "TCS Pre-Placement Talk",
      date: "02 August 2026",
      time: "02:00 PM",
      venue: "Auditorium",
      status: "Upcoming",
    },
    {
      title: "Career Guidance Program",
      date: "08 August 2026",
      time: "10:30 AM",
      venue: "Conference Hall",
      status: "Upcoming",
    },
  ];

  return (
    <div className="events-container">
      <div className="events-header">
        <h1>Upcoming Events</h1>
        <p>
          Stay informed about placement activities, workshops, training sessions,
          and campus recruitment events.
        </p>
      </div>

      <div className="events-grid">
        {events.map((event, index) => (
          <div className="event-card" key={index}>
            <h2>{event.title}</h2>

            <p><strong>Date:</strong> {event.date}</p>
            <p><strong>Time:</strong> {event.time}</p>
            <p><strong>Venue:</strong> {event.venue}</p>

            <span>{event.status}</span>

            <button>Register</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UpcomingEvents;