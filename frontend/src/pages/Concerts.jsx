import { useNavigate } from "react-router-dom";
import concertMainData from "../data/concertMainData";
import "../styles/Concerts.css";
import WishlistButton from "../components/WishlistButton";

import { useState } from "react";
function Concerts() {

  const navigate = useNavigate();

  return (

    <div className="concert-page">

      {/* Hero Section */}

      <section className="concert-hero">

        <h1>India's Biggest Live Concerts</h1>

        <p>
          Book tickets for Bollywood, Punjabi, Marathi, South Indian,
          International Artists and Live Music Festivals.
        </p>

      </section>

      {/* Search */}

      <section className="concert-search">

        <input
          type="text"
          placeholder="🔍 Search Artist..."
        />

        <select>

          <option>All Cities</option>
          <option>Mumbai</option>
          <option>Delhi</option>
          <option>Pune</option>
          <option>Bangalore</option>
          <option>Hyderabad</option>

        </select>

        <button>Search</button>

      </section>

      {/* Categories */}

      <section className="concert-category">

        <button>Trending</button>
        <button>Bollywood</button>
        <button>Punjabi</button>
        <button>Marathi</button>
        <button>South</button>
        <button>International</button>

      </section>

      {/* Heading */}

      <h2 className="section-title">
        Trending Concerts
      </h2>

      {/* Cards */}

      <div className="concert-grid">

        {concertMainData.map((concert) => (

          <div
            className="concert-card"
key={`concert-${concert.id}-${concert.artist}`}          >
<WishlistButton item={concert} />
            <img
              src={concert.image}
              alt={concert.artist}
              className="concert-image"
            />

            <div className="concert-info">

              <div className="rating">
                ⭐ {concert.rating}
              </div>

              <h2>{concert.artist}</h2>

              <p>📍 {concert.city}</p>

              <p>📅 {concert.date}</p>

              <p>🕒 {concert.time}</p>

              <h3>{concert.price}</h3>

              <span className="seat-badge">
                🔥 Limited Seats
              </span>

              

              <button
                className="book-ticket"
                onClick={() =>
                  navigate(`/artist-details/${concert.id}`)
                }
              >
                View Details →
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Concerts;