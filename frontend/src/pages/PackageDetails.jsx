import "../styles/PackageDetails.css";
import marathiDetailsData from "../data/packageDetailsData";
import punjabiDetailsData from "../data/punjabiDetailsData";
import gujaratiDetailsData from "../data/gujaratiDetailsData";
import southIndianDetailsData from "../data/southIndianDetailsData";
import muslimDetailsData from "../data/muslimDetailsData";
import christianDetailsData from "../data/christianDetailsData";
import destinationDetailsData from "../data/destinationDetailsData";
import courtMarriageDetailsData from "../data/courtMarriageDetailsData";
import corporateDetailsData from "../data/corporateDetailsData";
import { useParams, useNavigate } from "react-router-dom";
import festivalDetailsData from "../data/festivalDetailsData";
import babyDetailsData from "../data/babyDetailsData";
import specialDetailsData from "../data/specialDetailsData";

function PackageDetails() {
const { category, id } = useParams();
  const navigate = useNavigate();

  let data = [];

switch (category) {
  case "marathi":
    data = marathiDetailsData;
    break;

  case "punjabi":
    data = punjabiDetailsData;
    break;

  case "gujarati":
    data = gujaratiDetailsData;
    break;

  case "south":
    data = southIndianDetailsData;
    break;

  case "muslim":
    data = muslimDetailsData;
    break;

  case "christian":
    data = christianDetailsData;
    break;

  case "destination":
    data = destinationDetailsData;
    break;

  case "court":
    data = courtMarriageDetailsData;
    break;

    case "corporate":
  data = corporateDetailsData;
  break;

  case "festival":
  data = festivalDetailsData;
  break;

  case "baby":
  data = babyDetailsData;
  break;

  case "special":
  data = specialDetailsData;
  break;

  default:
    data = [];
}

const item = data.find(
  (pkg) => pkg.id === Number(id)
);
  if (!item) {
    return (
      <h1 style={{ textAlign: "center", marginTop: "150px" }}>
        Package Not Found
      </h1>
    );
  }

  return (
    <section className="package-page">

      {/* Hero */}
      <div className="package-hero">

        <img src={item.image} alt={item.title} />

        <div className="overlay"></div>

        <div className="hero-content">

          <span className="rating">
            ⭐ {item.rating}
          </span>

          <h1>{item.title}</h1>

          <h2>{item.price}</h2>

          <p>{item.description}</p>

        </div>

      </div>

      {/* Details */}

      <div className="details-grid">

        {/* Left */}

        <div className="left-card">

          <h2>Package Information</h2>

          <div className="info-box">
            <span>📍 Venue</span>
            <strong>{item.venue}</strong>
          </div>

          <div className="info-box">
            <span>👥 Guests</span>
            <strong>{item.guests}</strong>
          </div>

          <div className="info-box">
            <span>📅 Duration</span>
            <strong>{item.duration}</strong>
          </div>

        </div>

        {/* Right */}

        <div className="right-card">

          <h2>Included Services</h2>

          <ul>
            {item.services.map((service, index) => (
              <li key={index}>✔ {service}</li>
            ))}
          </ul>

          <h2>Not Included</h2>

          <ul className="not-list">
            {item.notIncluded.map((service, index) => (
              <li key={index}>❌ {service}</li>
            ))}
          </ul>

          <h2>Available Vendors</h2>

          <ul>
            {item.vendors.map((vendor, index) => (
              <li key={index}>⭐ {vendor}</li>
            ))}
          </ul>

          <button
            className="book-btn"
            onClick={() =>
navigate(`/booking-form/${category}/${item.id}`)}
          >
            Book Now
          </button>

        </div>

      </div>

    </section>
  );
}

export default PackageDetails;