import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../../styles/EventCategories.css";

import {
  FaGlassCheers,
  FaBirthdayCake,
  FaBuilding,
  FaMusic,
  FaGifts,
  FaBaby,
} from "react-icons/fa";

function EventCategories() {
  const navigate = useNavigate();

  const [wishlist, setWishlist] = useState([]);

  const categories = [
    {
      icon: <FaGlassCheers />,
      title: "Wedding",
      subtitle: "Marathi • Punjabi • Gujarati",
      link: "/wedding",
    },
    {
      icon: <FaBirthdayCake />,
      title: "Birthday",
      subtitle: "Kids • Surprise • Theme Party",
      link: "/birthday",
    },
    {
      icon: <FaBuilding />,
      title: "Corporate",
      subtitle: "Conference • Seminar • Office Party",
      link: "/corporate",
    },
    {
      icon: <FaMusic />,
      title: "Concert",
      subtitle: "Live Shows • DJ Night • Music Fest",
      link: "/event-concert",
    },
    {
      icon: <FaGifts />,
      title: "Festival",
      subtitle: "Ganpati • Holi • Diwali",
      link: "/festival",
    },
    {
      icon: <FaBaby />,
      title: "Baby Events",
      subtitle: "Baby Shower • Naming Ceremony",
      link: "/baby-events",
    },
    {
      icon: "❤️",
      title: "Special Events",
      subtitle: "Engagement • Anniversary • Reception",
      link: "/special-events",
    },
  ];

  return (
    <section className="evora-event-categories">

      <h1>Explore Event Categories</h1>

      <p>
        Choose your event category and discover amazing experiences.
      </p>

      <div className="evora-category-grid">

        {categories.map((item, index) => (

          <div className="evora-category-card" key={index}>

            <div
  className="evora-wishlist-icon"
  onClick={(e) => {
    e.stopPropagation();

    if (wishlist.includes(index)) {
      setWishlist(wishlist.filter((i) => i !== index));
    } else {
      setWishlist([...wishlist, index]);
    }
  }}
>
              {wishlist.includes(index) ? "❤️" : "🤍"}
            </div>

            <div className="evora-category-icon">
              {item.icon}
            </div>

            <h2>{item.title}</h2>

            <p>{item.subtitle}</p>

            <button
  type="button"
  onClick={() => navigate(item.link)}
>
  Explore
</button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default EventCategories;