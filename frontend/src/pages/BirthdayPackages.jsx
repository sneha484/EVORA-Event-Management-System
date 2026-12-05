import silver from "../images/birthday/silver.jpg";
import gold from "../images/birthday/gold.jpg";
import premium from "../images/birthday/premium.jpg";

import "../styles/BirthdayPackages.css";
import { Link } from "react-router-dom";

const packages = [
  {
    id: 1,
    image: silver,
    title: "Silver Package",
    price: "₹25,000",
    guests: "50 Guests",
    decoration: "Balloon Decoration",
    catering: "Snacks + Cake",
    photography: "Basic Photography",
    music: "Music System",
  },
  {
    id: 2,
    image: gold,
    title: "Gold Package",
    price: "₹45,000",
    guests: "100 Guests",
    decoration: "Premium Theme Decoration",
    catering: "Lunch + Cake",
    photography: "Professional Photography",
    music: "DJ + Sound",
  },
  {
    id: 3,
    image: premium,
    title: "Premium Package",
    price: "₹75,000",
    guests: "200 Guests",
    decoration: "Luxury Decoration",
    catering: "Unlimited Buffet",
    photography: "Cinematic Shoot",
    music: "Live DJ + Anchor",
  },
];

function BirthdayPackages() {
  return (
    <section className="marathi-page">

      <h1>Birthday Packages 🎂</h1>

      <p>Select your perfect birthday package.</p>

      <div className="package-grid">

        {packages.map((item) => (

          <div className="package-card" key={item.id}>

            <img
              src={item.image}
              alt={item.title}
              className="package-image"
            />

            <h2>{item.title}</h2>

            <h3>{item.price}</h3>

            <p>👥 {item.guests}</p>

            <p>🎈 {item.decoration}</p>

            <p>🍕 {item.catering}</p>

            <p>📸 {item.photography}</p>

            <p>🎵 {item.music}</p>

            <Link to={`/birthday-details/${item.id}`}>
              <button>View Details</button>
            </Link>

          </div>

        ))}

      </div>

    </section>
  );
}

export default BirthdayPackages;