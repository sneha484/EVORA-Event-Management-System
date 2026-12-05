import "../styles/Birthday.css";
import corporateData from "../data/corporateData";
import { useNavigate } from "react-router-dom";
import WishlistButton from "../components/WishlistButton";

import { useState } from "react";
function CorporateEvents() {

  const navigate = useNavigate();

  return (
    <section className="birthday-page">

      <h1>Corporate Events 🏢</h1>

      <p>Choose your perfect corporate event.</p>

      <div className="birthday-grid">

        {corporateData.map((item) => (

          <div className="birthday-card" key={item.id}>
            

            <img src={item.image} alt={item.title} />

              <WishlistButton item={item}  />


            <div className="birthday-content">

              <span className="rating">
                ⭐ {item.rating}
              </span>

              <h2>{item.title}</h2>

              <p>📍 {item.location}</p>

              <h3>{item.price}</h3>

              <button
                onClick={() =>
                  navigate(`/corporate-packages/${item.id}`)
                }
              >
                Explore
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default CorporateEvents;