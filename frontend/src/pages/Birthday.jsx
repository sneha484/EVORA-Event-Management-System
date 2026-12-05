import "../styles/Birthday.css";
import birthdayData from "../data/birthdayData";
import { useNavigate } from "react-router-dom";
import WishlistButton from "../components/WishlistButton";
import { useState } from "react";

function Birthday() {
  const navigate = useNavigate();

  return (
    <section className="birthday-page">

      <h1>Birthday Packages 🎂</h1>

      <p>Choose your perfect birthday celebration package.</p>

      <div className="birthday-grid">
        

        {birthdayData.map((item) => (

          <div className="birthday-card" key={item.id}>

            <img src={item.image} alt={item.title} />

              <WishlistButton item={item} />


            <div className="birthday-content">

              <span className="rating">
                ⭐ {item.rating}
              </span>

              <h2>{item.title}</h2>

              <p>📍 {item.location}</p>

              <h3>{item.price}</h3>
              

              <button
  onClick={() => navigate(`/birthday-packages/${item.id}`)}
>
  View Details
</button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Birthday;