import "../styles/MarathiWedding.css";
import southIndianPackages from "../data/southIndianPackages";
import { Link } from "react-router-dom";
import WishlistButton from "../components/WishlistButton";
import { useState } from "react";
function SouthIndianWedding() {
  return (
    <section className="marathi-page">

      <h1>South Indian Wedding Packages 💍</h1>

      <p>Select your perfect South Indian wedding package.</p>

      <div className="package-grid">

        {southIndianPackages.map((item) => (

          <div className="package-card" key={item.id}>
            

            <h2>{item.title}</h2>

            <h3>{item.price}</h3>

            <p>👥 {item.guests}</p>

            <p>🌸 {item.decoration}</p>

            <p>🍽 {item.catering}</p>

            <p>📸 {item.photography}</p>

            <p>🎵 {item.music}</p>

<Link to={`/package-details/south/${item.id}`}>
              <button>View Details</button>
            </Link>

          </div>

        ))}

      </div>

    </section>
  );
}

export default SouthIndianWedding;