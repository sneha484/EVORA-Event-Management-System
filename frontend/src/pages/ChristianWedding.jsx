import "../styles/MarathiWedding.css";
import christianPackages from "../data/christianPackages";
import { Link } from "react-router-dom";
import WishlistButton from "../components/WishlistButton";

import { useState } from "react";
function ChristianWedding() {
  return (
    <section className="marathi-page">

      <h1>Christian Wedding Packages 💍</h1>

      <p>Select your perfect Christian wedding package.</p>

      <div className="package-grid">

        {christianPackages.map((item) => (

          <div className="package-card" key={item.id}>
            

            <h2>{item.title}</h2>

            <h3>{item.price}</h3>

            <p>👥 {item.guests}</p>

            <p>🌸 {item.decoration}</p>

            <p>🍽 {item.catering}</p>

            <p>📸 {item.photography}</p>

            <p>🎵 {item.music}</p>

            

<Link to={`/package-details/christian/${item.id}`}>       
       <button>View Details</button>
            </Link>

          </div>

        ))}

      </div>

    </section>
  );
}

export default ChristianWedding;