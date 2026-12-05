import "../../styles/ConcertCard.css";

function ConcertCard({ concert }) {
  return (
    <div className="concert-card">

      <img
        src={concert.image}
        alt={concert.artist}
      />

      <div className="concert-info">

        <h3>{concert.artist}</h3>

        <p>📍 {concert.city}</p>

        <p>🏟 {concert.venue}</p>

        <p>📅 {concert.date}</p>

        <div className="bottom">

          <span>{concert.price}</span>

          <button>Book Ticket</button>

        </div>

      </div>

    </div>
  );
}

export default ConcertCard;