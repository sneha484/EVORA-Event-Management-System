import "../styles/ConcertCategory.css";
import concertData from "../data/concertData";
import { useNavigate } from "react-router-dom";
import WishlistButton from "../components/WishlistButton";

function Concert() {
  const navigate = useNavigate();

  return (
    <section className="event-concert-page">

      <div className="event-concert-header">
        <h1>Concert Events 🎤</h1>

        <p>
          Choose your favourite concert and enjoy an unforgettable experience.
        </p>
      </div>

      <div className="event-concert-grid">

        {concertData.map((item) => (
          <div
            className="event-concert-card"
            key={item.id}
          >

            <div className="event-concert-image-wrapper">

              <img
                src={item.image}
                alt={item.title}
                className="event-concert-image"
              />

              <WishlistButton item={item} />

            </div>

            <div className="event-concert-content">

              <span className="event-concert-rating">
                ⭐ {item.rating}
              </span>

              <h2>{item.title}</h2>

              <p>📍 {item.location}</p>

              <h3>{item.price}</h3>

              <button
                className="event-concert-btn"
                onClick={() =>
                  navigate(`/concert-details/${item.id}`)
                }
              >
                Explore →
              </button>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Concert;