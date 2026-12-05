import { useParams, useNavigate } from "react-router-dom";
import concertArtistDetailsData from "../data/concertArtistDetailsData";
import "../styles/ConcertArtistDetails.css";
function ConcertArtistDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const concert = concertArtistDetailsData.find(
    (item) => item.id === Number(id)
  );

  if (!concert) {
    return <h1 className="not-found">Concert Not Found</h1>;
  }

  return (
    <div className="artist-details-page">

      {/* Hero Image */}
      <div className="artist-hero">
        <img
          src={concert.image}
          alt={concert.title}
        />

        <div className="artist-hero-overlay">
          <span className="live-badge">● LIVE EVENT</span>

          <h1>{concert.title}</h1>

          <p>
            Experience an unforgettable live performance with Evora.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="artist-details-container">

        {/* Left Content */}
        <div className="artist-info-card">

          <div className="artist-heading">
            <div>
              <span className="event-label">CONCERT EXPERIENCE</span>
              <h2>{concert.title}</h2>
            </div>

            <div className="artist-rating">
              ⭐ {concert.rating || "4.8"}
            </div>
          </div>

          <div className="event-info-grid">

            <div className="event-info-item">
              <span>📍</span>
              <div>
                <small>VENUE</small>
                <strong>{concert.venue}</strong>
              </div>
            </div>

            <div className="event-info-item">
              <span>📅</span>
              <div>
                <small>DATE</small>
                <strong>{concert.date}</strong>
              </div>
            </div>

            <div className="event-info-item">
              <span>🕒</span>
              <div>
                <small>TIME</small>
                <strong>{concert.time}</strong>
              </div>
            </div>

            <div className="event-info-item">
              <span>🎫</span>
              <div>
                <small>STARTING FROM</small>
                <strong>{concert.price}</strong>
              </div>
            </div>

          </div>

          <div className="about-event">
            <h3>About This Event</h3>
            <p>{concert.description}</p>
          </div>

          <div className="event-highlights">

            <div>✓ Verified Event</div>
            <div>✓ Secure Booking</div>
            <div>✓ Instant Confirmation</div>

          </div>

        </div>

        {/* Right Booking Card */}
        <div className="artist-booking-card">

          <span className="booking-label">
            TICKET BOOKING
          </span>

          <h3>Ready for the show?</h3>

          <p>
            Select your preferred ticket category and reserve
            your seats now.
          </p>

          <div className="price-box">
            <span>Starting from</span>
            <strong>{concert.price}</strong>
          </div>

          <button
            className="artist-book-btn"
            onClick={() =>
              navigate(`/artist-ticket-booking/${concert.id}`)
            }
          >
            Book Ticket 🎫
          </button>

          <small className="secure-text">
            🔒 Secure & trusted booking
          </small>

        </div>

      </div>

    </div>
  );
}

export default ConcertArtistDetails;