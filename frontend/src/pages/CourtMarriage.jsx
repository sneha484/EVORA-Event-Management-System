import "../styles/MarathiWedding.css";
import courtMarriagePackages from "../data/courtMarriagePackages";
import { Link } from "react-router-dom";
import WishlistButton from "../components/WishlistButton";

import { useState } from "react";
function CourtMarriage() {
  return (
    <section className="marathi-page">

      <h1>Court Marriage Packages 💍</h1>

      <p>Select your perfect Court Marriage package.</p>

      <div className="package-grid">

        {courtMarriagePackages.map((item) => (

          <div className="package-card" key={item.id}>
            

            <h2>{item.title}</h2>

            <h3>{item.price}</h3>

            <p>👥 {item.guests}</p>

            <p>🌸 {item.decoration}</p>

            <p>🍽 {item.catering}</p>

            <p>📸 {item.photography}</p>

            <p>🎵 {item.music}</p>
            

<Link to={`/package-details/court/${item.id}`}>
              <button>View Details</button>
            </Link>

          </div>

        ))}

      </div>

    </section>
  );
}

export default CourtMarriage;