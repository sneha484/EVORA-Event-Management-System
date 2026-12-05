import "../../styles/Vendors.css";
import { useNavigate } from "react-router-dom";

import {
  FaStar,
  FaCheckCircle,
  FaMapMarkerAlt,
} from "react-icons/fa";

import decorator from "../../images/vendors/decorator.jpg";
import photographer from "../../images/vendors/photographer.jpg";
import catering from "../../images/vendors/caterer.jpg";
import dj from "../../images/vendors/dj.jpg";
import anchor from "../../images/vendors/anchor.jpg";
import makeup from "../../images/vendors/makeup.jpg";
import videographer from "../../images/vendors/videographer.jpg";
import florist from "../../images/vendors/florist.jpg";

function Vendors() {
  const navigate = useNavigate();

  const vendors = [
    {
      id: 1,
      image: decorator,
      name: "Dream Decor Studio",
      service: "Wedding Decoration",
      rating: "4.9",
      exp: "10+ Years",
      city: "Pune",
    },
    {
      id: 2,
      image: photographer,
      name: "Pixel Photography",
      service: "Photography",
      rating: "4.9",
      exp: "8+ Years",
      city: "Mumbai",
    },
    {
      id: 3,
      image: catering,
      name: "Royal Caterers",
      service: "Catering",
      rating: "4.8",
      exp: "12+ Years",
      city: "Nagpur",
    },
    {
      id: 4,
      image: dj,
      name: "DJ Beats",
      service: "DJ & Music",
      rating: "4.7",
      exp: "9+ Years",
      city: "Pune",
    },
    {
      id: 5,
      image: anchor,
      name: "Anchor Pro",
      service: "Event Host",
      rating: "4.8",
      exp: "7+ Years",
      city: "Nashik",
    },
    {
      id: 6,
      image: makeup,
      name: "Glow Makeup",
      service: "Makeup Artist",
      rating: "4.9",
      exp: "11+ Years",
      city: "Mumbai",
    },
    {
      id: 7,
      image: videographer,
      name: "Cinematic Films",
      service: "Videography",
      rating: "5.0",
      exp: "10+ Years",
      city: "Pune",
    },
    {
      id: 8,
      image: florist,
      name: "Flower World",
      service: "Florist",
      rating: "4.8",
      exp: "6+ Years",
      city: "Aurangabad",
    },
  ];

  return (
    <section className="vendors">

      <h2>Featured Vendors</h2>

      <p>
        Discover trusted professionals for your dream event.
      </p>

      <div className="vendor-container">

        {vendors.map((vendor) => (

          <div className="vendor-card" key={vendor.id}>

            <img
              src={vendor.image}
              alt={vendor.name}
            />

            <div className="vendor-content">

              <div className="vendor-top">

                <span className="verified">
                  <FaCheckCircle /> Verified
                </span>

                <span className="rating">
                  <FaStar /> {vendor.rating}
                </span>

              </div>

              <h3>{vendor.name}</h3>

              <h4>{vendor.service}</h4>

              <p>
                <FaMapMarkerAlt /> {vendor.city}
              </p>

              <span className="experience">
                {vendor.exp}
              </span>

              <button
                onClick={() =>
                  navigate(`/vendor-details/${vendor.id}`)
                }
              >
                Book Now
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Vendors;