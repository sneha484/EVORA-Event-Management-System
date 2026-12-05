import { useParams, useNavigate } from "react-router-dom";
import "../styles/ServiceDetails.css";

function ServiceDetails() {
  const { service } = useParams();
  const navigate = useNavigate();

  const serviceData = {
    decoration: {
      title: "Event Decoration",
      icon: "🎨",
      description:
        "Create a memorable atmosphere with professionally planned event decoration.",
      features: [
        "Wedding & Reception Decoration",
        "Birthday & Theme Decoration",
        "Corporate Event Decoration",
        "Stage & Backdrop Design",
        "Floral Arrangements",
        "Lighting & Ambience",
      ],
    },

    photography: {
      title: "Photography",
      icon: "📸",
      description:
        "Capture your important moments with professional photographers and creative photography styles.",
      features: [
        "Candid Photography",
        "Traditional Photography",
        "Pre-Wedding Photography",
        "Event Photography",
        "Professional Editing",
        "Digital Photo Delivery",
      ],
    },

    catering: {
      title: "Catering",
      icon: "🍽️",
      description:
        "Offer your guests a delicious dining experience with carefully planned menus and professional catering.",
      features: [
        "Indian & International Cuisine",
        "Veg & Non-Veg Menus",
        "Buffet Service",
        "Live Food Counters",
        "Dessert & Beverage Counters",
        "Professional Serving Staff",
      ],
    },

    "dj-and-music": {
      title: "DJ & Music",
      icon: "🎧",
      description:
        "Make your event energetic with professional DJs, live music and high-quality sound systems.",
      features: [
        "Professional DJ",
        "Live Music Bands",
        "Sound System",
        "Dance Floor Setup",
        "Event Music Planning",
        "Professional Lighting",
      ],
    },

    "makeup-artist": {
      title: "Makeup Artist",
      icon: "💄",
      description:
        "Get professional makeup services designed according to your event and personal style.",
      features: [
        "Bridal Makeup",
        "Party Makeup",
        "HD Makeup",
        "Hair Styling",
        "Traditional Looks",
        "Makeup Consultation",
      ],
    },

    anchor: {
      title: "Anchor & Host",
      icon: "🎤",
      description:
        "Professional anchors and hosts to keep your event engaging, organized and entertaining.",
      features: [
        "Wedding Anchors",
        "Corporate Hosts",
        "Birthday Hosts",
        "Games & Activities",
        "Audience Engagement",
        "Event Coordination",
      ],
    },

    videography: {
      title: "Videography",
      icon: "🎥",
      description:
        "Preserve your special moments with cinematic and professionally edited event videos.",
      features: [
        "4K Video Recording",
        "Cinematic Event Films",
        "Wedding Films",
        "Highlight Videos",
        "Professional Editing",
        "Digital Video Delivery",
      ],
    },

    "return-gifts": {
      title: "Return Gifts",
      icon: "🎁",
      description:
        "Choose thoughtful and customized return gifts that your guests will remember.",
      features: [
        "Customized Gifts",
        "Personalized Hampers",
        "Corporate Gifts",
        "Wedding Return Gifts",
        "Birthday Gifts",
        "Premium Packaging",
      ],
    },

    "luxury-transport": {
      title: "Luxury Transport",
      icon: "🚘",
      description:
        "Provide comfortable and premium transportation for hosts, guests and special occasions.",
      features: [
        "Luxury Cars",
        "Wedding Cars",
        "Guest Transportation",
        "Airport Transfers",
        "Professional Drivers",
        "Event Transportation Planning",
      ],
    },

    "venue-booking": {
      title: "Venue Booking",
      icon: "🏨",
      description:
        "Discover suitable venues for weddings, birthdays, corporate events and celebrations.",
      features: [
        "Banquet Halls",
        "Hotels & Resorts",
        "Wedding Venues",
        "Corporate Venues",
        "Party Halls",
        "Venue Planning Assistance",
      ],
    },
  };

  const data = serviceData[service];

  if (!data) {
    return (
      <div className="service-not-found">
        <h2>Service Not Found</h2>

        <button onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <section className="service-details-page">

      <div className="service-details-hero">

        <div className="service-details-icon">
          {data.icon}
        </div>

        <span>EVORA PREMIUM SERVICES</span>

        <h1>{data.title}</h1>

        <p>{data.description}</p>

      </div>

      <div className="service-details-content">

        <h2>What We Offer</h2>

        <p className="service-intro">
          Our professional service solutions are designed to make
          your event planning simple, organized and memorable.
        </p>

        <div className="service-feature-grid">

          {data.features.map((feature, index) => (

            <div
              className="service-feature-card"
              key={index}
            >

              <div className="feature-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3>{feature}</h3>

              <p>
                Professional planning and reliable service
                tailored to your event requirements.
              </p>

            </div>

          ))}

        </div>

        <button
          className="back-home-btn"
          onClick={() => navigate("/")}
        >
          ← Back to Home
        </button>

      </div>

    </section>
  );
}

export default ServiceDetails;