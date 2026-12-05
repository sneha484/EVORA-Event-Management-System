import { useParams } from "react-router-dom";
import "../styles/EventDetails.css";
import {
  FaStar,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
} from "react-icons/fa";
import eventsData from "../data/eventsData";

function EventDetails() {
  const { id } = useParams();

  const event = eventsData.find(
    (item) => item.id === Number(id)
  );

  if (!event) {
    return <h1 style={{ textAlign: "center" }}>Event Not Found</h1>;
  }

  return (
    <div className="event-details-page">

      <img
        src={event.image}
        alt={event.title}
        className="event-banner"
      />

      <div className="event-content">

        <div className="left-content">

          <span className="status">
            {event.status}
          </span>

          <h1>{event.title}</h1>

          <div className="rating">
            <FaStar />
            <span>{event.rating} Rating</span>
          </div>

          <p>
            <FaMapMarkerAlt />
            {event.venue}, {event.location}
          </p>

          <p>
            <FaCalendarAlt />
            {event.date}
          </p>

          <p>
            <FaClock />
            {event.time}
          </p>

          <p className="description">
            {event.description}
          </p>

        </div>

        <div className="booking-box">

          <h2>{event.price}</h2>

          <p>🎟️ {event.ticketsLeft} Tickets Left</p>

          <p>👤 Organizer</p>

          <h3>{event.organizer}</h3>

          <button>Book Ticket</button>

        </div>

      </div>

      {/* Event Highlights */}

      <section className="highlights">

        <h2>Event Highlights</h2>

        <div className="highlight-grid">

          <div className="highlight-card">🎵 Live Entertainment</div>

          <div className="highlight-card">🍽 Food & Drinks</div>

          <div className="highlight-card">📸 Photography Zone</div>

          <div className="highlight-card">🚗 Parking Available</div>

          <div className="highlight-card">🛡 Safe & Secure</div>

          <div className="highlight-card">🎁 Surprise Gifts</div>

        </div>

      </section>

      {/* Event Gallery */}

      <section className="gallery">

        <h2>Event Gallery</h2>

        <div className="gallery-grid">

          <img src={event.image} alt="" />
          <img src={event.image} alt="" />
          <img src={event.image} alt="" />
          <img src={event.image} alt="" />

        </div>

      </section>

      {/* What's Included */}

      <section className="included">

        <h2>What's Included</h2>

        <ul>

          <li>✔ Entry Pass</li>

          <li>✔ Complimentary Drinks</li>

          <li>✔ Reserved Seating</li>

          <li>✔ Free Parking</li>

          <li>✔ Professional Photography</li>

        </ul>

      </section>

    </div>
  );
}

export default EventDetails;