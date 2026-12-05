import "../styles/Wedding.css";
import weddingData from "../data/weddingData";
import { Link } from "react-router-dom";
import WishlistButton from "../components/WishlistButton";
import { useState } from "react";
function Wedding() {
  return (
    <section className="wedding-page">

      <h1>Wedding Categories</h1>

      <p>
        Explore beautiful wedding styles and choose your perfect celebration.
      </p>

      <div className="wedding-grid">

        {weddingData.map((item) => (

          <div className="wedding-card" key={item.id}>

  <img src={item.image} alt={item.title} />

  <WishlistButton item={item}  />

  <div className="wedding-info">

              <h2>{item.title}</h2>

              <p>📍 {item.location}</p>

              <span>⭐ {item.rating}</span>

              <h3>{item.price}</h3>


{item.id === 1 && (
  <Link to="/marathi-wedding">
    <button>Explore</button>
  </Link>
)}

{item.id === 2 && (
  <Link to="/punjabi-wedding">
    <button>Explore</button>
  </Link>
)}

{item.id === 3 && (
  <Link to="/gujarati-wedding">
    <button>Explore</button>
  </Link>
)}

{item.id === 4 && (
  <Link to="/south-indian-wedding">
    <button>Explore</button>
  </Link>
)}

{item.id === 5 && (
  <Link to="/muslim-wedding">
    <button>Explore</button>
  </Link>
)}

{item.id === 6 && (
  <Link to="/christian-wedding">
    <button>Explore</button>
  </Link>
)}

{item.id === 7 && (
  <Link to="/destination-wedding">
    <button>Explore</button>
  </Link>
)}

{item.id === 8 && (
  <Link to="/court-marriage">
    <button>Explore</button>
  </Link>
)}
            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Wedding;