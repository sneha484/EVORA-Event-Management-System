import "../styles/MarathiWedding.css";
import festivalData from "../data/festivalData";
import { Link } from "react-router-dom";
import WishlistButton from "../components/WishlistButton";

import { useState } from "react";
function Festival() {
  return (
    <section className="marathi-page">

      <h1>Festival Celebrations 🎉</h1>

      <p>
        Celebrate India's most beautiful festivals with premium event management.
      </p>

      <div className="package-grid">

        {festivalData.map((item) => (

          <div className="package-card" key={item.id}>
            

            <img src={item.image} alt={item.title} />

            <WishlistButton />

            <h2>{item.title}</h2>

            <h3>{item.price}</h3>

            <p>📍 {item.location}</p>

            <p>⭐ {item.rating}</p>

            <Link to={`/package-details/festival/${item.id}`}>
              <button>Explore</button>
            </Link>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Festival;