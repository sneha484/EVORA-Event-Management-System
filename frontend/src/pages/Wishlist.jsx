import { useContext } from "react";
import { Link } from "react-router-dom";
import { WishlistContext } from "../context/WishlistContext";
import "../styles/Wishlist.css";

function Wishlist() {
  const { wishlist, removeFromWishlist } = useContext(WishlistContext);

  return (
    <div className="wishlist-page">
      <h1>❤️ My Wishlist</h1>

      {wishlist.length === 0 ? (
        <h2 style={{ textAlign: "center", color: "gray", marginTop: "40px" }}>
          Your Wishlist is Empty ❤️
        </h2>
      ) : (
        <div className="wishlist-container">
          {wishlist.map((event) => (
            <div className="wishlist-card" key={event.id}>

              <img
                src={event.image}
                alt={event.title}
                className="wishlist-image"
              />

              <h2>{event.title}</h2>

              <p>📍 {event.location}</p>

              <h3>{event.price}</h3>

              <div className="wishlist-buttons">

                <Link to="/booking">
                  <button>Book Now</button>
                </Link>

                <button
                  className="remove-btn"
                  onClick={() => removeFromWishlist(event.id)}
                >
                  Remove
                </button>

              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;