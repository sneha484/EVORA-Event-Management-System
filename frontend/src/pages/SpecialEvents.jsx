import "../styles/CorporateEvents.css";
import specialEventsData from "../data/specialEventsData";
import { Link } from "react-router-dom";
import WishlistButton from "../components/WishlistButton";
import { useState } from "react";
function SpecialEvents() {
  return (
    <section className="corporate-page">

      <h1>Special Event Packages ✨</h1>

      <p>
        Make every special occasion unforgettable with our premium event packages.
      </p>

      <div className="corporate-grid">

        {specialEventsData.map((item) => (

          <div className="corporate-card" key={item.id}>
            

            <img src={item.image} alt={item.title} />
<WishlistButton item={item} />
            <h2>{item.title}</h2>

            <h3>{item.price}</h3>

            <p>👥 {item.guests}</p>

            <p>🎈 {item.decoration}</p>

            <p>🍽 {item.catering}</p>

            <p>📸 {item.photography}</p>

            <p>🎵 {item.music}</p>

            <Link to={`/package-details/special/${item.id}`}>
              <button>Explore</button>
            </Link>

          </div>

        ))}

      </div>

    </section>
  );
}

export default SpecialEvents;