import "../styles/CorporateEvents.css";
import babyEventsData from "../data/babyEventsData";
import { Link } from "react-router-dom";
import WishlistButton from "../components/WishlistButton";
import { useState } from "react";

function BabyEvents() {
  return (
    <section className="corporate-page">

      <h1>Baby Event Packages 👶</h1>

      <p>
        Celebrate your little one's special moments with our beautiful event packages.
      </p>

      <div className="corporate-grid">
        

        {babyEventsData.map((item) => (

          <div className="corporate-card" key={item.id}>

            <img src={item.image} alt={item.title} />

            <WishlistButton item={item}/>

            <h2>{item.title}</h2>

            <h3>{item.price}</h3>

            <p>👥 {item.guests}</p>

            <p>🎈 {item.decoration}</p>

            <p>🍽 {item.catering}</p>

            <p>📸 {item.photography}</p>

            <p>🎵 {item.music}</p>
            

            <Link to={`/package-details/baby/${item.id}`}>
              <button>Explore</button>
            </Link>

          </div>

        ))}

      </div>

    </section>
  );
}

export default BabyEvents;