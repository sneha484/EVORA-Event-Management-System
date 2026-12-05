import { useParams, useNavigate } from "react-router-dom";
import {
  FaStar,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaBriefcase,
  FaCalendarCheck,
} from "react-icons/fa";

import decorator from "../images/vendors/decorator.jpg";
import photographer from "../images/vendors/photographer.jpg";
import catering from "../images/vendors/caterer.jpg";
import dj from "../images/vendors/dj.jpg";
import anchor from "../images/vendors/anchor.jpg";
import makeup from "../images/vendors/makeup.jpg";
import videographer from "../images/vendors/videographer.jpg";
import florist from "../images/vendors/florist.jpg";

import "../styles/VendorDetails.css";

function VendorDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const vendors = [
    {
      id: 1,
      image: decorator,
      name: "Dream Decor Studio",
      service: "Wedding Decoration",
      rating: "4.9",
      reviews: "328 Reviews",
      exp: "10+ Years",
      city: "Pune",
      description:
        "Dream Decor Studio provides premium wedding and event decoration services with creative themes, elegant stage setups and professional event styling.",
      services: [
        "Wedding Decoration",
        "Stage & Backdrop Setup",
        "Floral Decoration",
        "Theme Decoration",
        "Lighting Setup",
        "Reception Decoration",
      ],
      startingPrice: "₹25,000",
    },

    {
      id: 2,
      image: photographer,
      name: "Pixel Photography",
      service: "Photography",
      rating: "4.9",
      reviews: "286 Reviews",
      exp: "8+ Years",
      city: "Mumbai",
      description:
        "Pixel Photography specializes in professional event photography and creative storytelling to preserve your most important moments.",
      services: [
        "Candid Photography",
        "Wedding Photography",
        "Pre-Wedding Shoots",
        "Traditional Photography",
        "Photo Editing",
        "Event Albums",
      ],
      startingPrice: "₹18,000",
    },

    {
      id: 3,
      image: catering,
      name: "Royal Caterers",
      service: "Catering",
      rating: "4.8",
      reviews: "412 Reviews",
      exp: "12+ Years",
      city: "Nagpur",
      description:
        "Royal Caterers offers professionally managed catering services with customizable menus for weddings, corporate events and celebrations.",
      services: [
        "Veg Catering",
        "Non-Veg Catering",
        "Buffet Service",
        "Live Food Counters",
        "Dessert Counters",
        "Professional Staff",
      ],
      startingPrice: "₹35,000",
    },

    {
      id: 4,
      image: dj,
      name: "DJ Beats",
      service: "DJ & Music",
      rating: "4.7",
      reviews: "245 Reviews",
      exp: "9+ Years",
      city: "Pune",
      description:
        "DJ Beats delivers energetic entertainment with professional DJs, sound systems, lighting and music experiences for every celebration.",
      services: [
        "Professional DJ",
        "Sound System",
        "Dance Floor",
        "DJ Lighting",
        "Wedding Music",
        "Live Event Entertainment",
      ],
      startingPrice: "₹15,000",
    },

    {
      id: 5,
      image: anchor,
      name: "Anchor Pro",
      service: "Event Host",
      rating: "4.8",
      reviews: "198 Reviews",
      exp: "7+ Years",
      city: "Nashik",
      description:
        "Anchor Pro provides professional event hosting and audience engagement services to keep your celebration entertaining and well coordinated.",
      services: [
        "Wedding Anchoring",
        "Corporate Hosting",
        "Birthday Hosting",
        "Games & Activities",
        "Audience Engagement",
        "Event Coordination",
      ],
      startingPrice: "₹10,000",
    },

    {
      id: 6,
      image: makeup,
      name: "Glow Makeup",
      service: "Makeup Artist",
      rating: "4.9",
      reviews: "301 Reviews",
      exp: "11+ Years",
      city: "Mumbai",
      description:
        "Glow Makeup provides professional makeup and styling services for weddings, parties and special occasions.",
      services: [
        "Bridal Makeup",
        "HD Makeup",
        "Party Makeup",
        "Hair Styling",
        "Traditional Looks",
        "Makeup Consultation",
      ],
      startingPrice: "₹12,000",
    },

    {
      id: 7,
      image: videographer,
      name: "Cinematic Films",
      service: "Videography",
      rating: "5.0",
      reviews: "176 Reviews",
      exp: "10+ Years",
      city: "Pune",
      description:
        "Cinematic Films creates high-quality cinematic videos and professional event films that capture every important moment.",
      services: [
        "4K Videography",
        "Cinematic Films",
        "Wedding Videos",
        "Highlight Videos",
        "Drone Shots",
        "Professional Editing",
      ],
      startingPrice: "₹22,000",
    },

    {
      id: 8,
      image: florist,
      name: "Flower World",
      service: "Florist",
      rating: "4.8",
      reviews: "214 Reviews",
      exp: "6+ Years",
      city: "Aurangabad",
      description:
        "Flower World specializes in beautiful floral arrangements and customized flower decorations for memorable events.",
      services: [
        "Wedding Flowers",
        "Stage Flowers",
        "Table Arrangements",
        "Entrance Decoration",
        "Floral Backdrops",
        "Custom Flower Designs",
      ],
      startingPrice: "₹8,000",
    },
  ];

  const vendor = vendors.find(
    (item) => item.id === Number(id)
  );

  if (!vendor) {
    return (
      <div className="vendor-not-found">
        <h2>Vendor Not Found</h2>

        <button onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <section className="vendor-details-page">

      <div className="vendor-details-card">

        <div className="vendor-image-section">
          <img
            src={vendor.image}
            alt={vendor.name}
          />
        </div>

        <div className="vendor-main-info">

          <span className="vendor-verified">
            <FaCheckCircle /> Verified Vendor
          </span>

          <h1>{vendor.name}</h1>

          <h3>{vendor.service}</h3>

          <p className="vendor-location">
            <FaMapMarkerAlt /> {vendor.city}
          </p>

          <div className="vendor-rating">

            <span>
              <FaStar /> {vendor.rating}
            </span>

            <span>
              {vendor.reviews}
            </span>

          </div>

          <div className="vendor-info-row">

            <div>
              <FaBriefcase />
              <strong>{vendor.exp}</strong>
              <span>Experience</span>
            </div>

            <div>
              <FaCalendarCheck />
              <strong>Available</strong>
              <span>Booking Status</span>
            </div>

          </div>

          <div className="vendor-price">

            <span>Starting Service Charge</span>

            <strong>{vendor.startingPrice}</strong>

          </div>

          <button
            className="book-vendor-btn"
            onClick={() =>
              navigate(`/vendor-booking/${vendor.id}`)
            }
          >
            <FaCalendarCheck />
            Book This Vendor
          </button>

        </div>

      </div>

      <div className="vendor-description">

        <h2>About This Vendor</h2>

        <p>{vendor.description}</p>

      </div>

      <div className="vendor-services">

        <h2>Services Provided</h2>

        <div className="vendor-service-grid">

          {vendor.services.map((service, index) => (

            <div
              className="vendor-service-item"
              key={index}
            >
              <FaCheckCircle />

              <span>{service}</span>
            </div>

          ))}

        </div>

      </div>

      <button
        className="vendor-back-btn"
        onClick={() => navigate("/")}
      >
        ← Back to Home
      </button>

    </section>
  );
}

export default VendorDetails;