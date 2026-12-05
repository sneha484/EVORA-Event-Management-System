import "../styles/ConcertDetails.css";
import concertDetailsData from "../data/concertDetailsData";
import { useParams, useNavigate } from "react-router-dom";

function ConcertDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = concertDetailsData.find(
    (concert) => concert.id === Number(id)
  );

  if (!item) {
    return (
      <h1 style={{ textAlign: "center", marginTop: "150px" }}>
        Concert Not Found
      </h1>
    );
  }

  return (
    <div className="event-concert-details">

      {/* HERO */}
      <section className="event-concert-hero">

        <img
          src={item.image}
          alt={item.title}
          className="event-concert-hero-image"
        />

        <div className="event-concert-overlay"></div>

        <div className="event-concert-hero-content">

          <span className="event-concert-rating">
            ⭐ {item.rating}
          </span>

          <h1>{item.title}</h1>

          <div className="event-concert-price">
            {item.price}
          </div>

          <p>{item.description}</p>

        </div>

      </section>

      {/* EVENT INFORMATION */}
      <section className="event-concert-info-grid">

        <div className="event-concert-info-card">
          <span>📍</span>
          <div>
            <small>Venue</small>
            <strong>{item.venue}</strong>
          </div>
        </div>

        <div className="event-concert-info-card">
          <span>📅</span>
          <div>
            <small>Date</small>
            <strong>{item.date}</strong>
          </div>
        </div>

        <div className="event-concert-info-card">
          <span>⏰</span>
          <div>
            <small>Time</small>
            <strong>{item.time}</strong>
          </div>
        </div>

      </section>

      {/* CONTENT */}
      <section className="event-concert-content-grid">

        {/* INCLUDED */}
        <div className="event-concert-services">

          <h2>What's Included</h2>

          <p className="event-concert-subtitle">
            Everything you need for an unforgettable concert experience.
          </p>

          <ul>
            {item.services.map((service, index) => (
              <li key={index}>
                <span>✓</span>
                {service}
              </li>
            ))}
          </ul>

        </div>

        {/* TICKETS */}
        <div className="event-concert-ticket-card">

          <div className="ticket-heading">
            <span>🎫</span>
            <div>
              <h2>Available Tickets</h2>
              <p>Select your preferred ticket category.</p>
            </div>
          </div>

          <div className="event-ticket-list">

            {item.ticketTypes.map((ticket, index) => (
              <div
                className="event-ticket-item"
                key={index}
              >
                <span>🎟️ {ticket}</span>
                <strong>Available</strong>
              </div>
            ))}

          </div>

          <button
            className="event-concert-book-btn"
            onClick={() =>
              navigate(`/ticket-booking/${item.id}`)
            }
          >
            Book Tickets
            <span>→</span>
          </button>

        </div>

      </section>

    </div>
  );
}

export default ConcertDetails;