import "../styles/BirthdayDetails.css";
import birthdayDetailsData from "../data/birthdayDetailsData";
import { useParams, useNavigate } from "react-router-dom";

function BirthdayDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = birthdayDetailsData.find(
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
<section className="birthday-details-page">
      <h1>{item.title}</h1>

      <p className="package-description">
        {item.description}
      </p>


<div className="birthday-box">
        {/* LEFT IMAGE */}

        <div className="package-image">

          <img
            src={item.image}
            alt={item.title}
          />

        </div>

        {/* RIGHT CONTENT */}

<div className="birthday-content">
          <span className="rating">
            ⭐ {item.rating}
          </span>

          <h2 className="price">
            {item.price}
          </h2>

          <div className="info-grid">

            <div className="info-card">
              <h4>📍 Venue</h4>
              <p>{item.venue}</p>
            </div>

            <div className="info-card">
              <h4>👥 Guests</h4>
              <p>{item.guests}</p>
            </div>

            <div className="info-card">
              <h4>🎉 Duration</h4>
              <p>{item.duration}</p>
            </div>

          </div>

          <div className="section-box">

            <h3>🎈 Included Services</h3>

            <ul>
              {item.services.map((service, index) => (
                <li key={index}>✔ {service}</li>
              ))}
            </ul>

          </div>

          <div className="section-box">

            <h3>❌ Not Included</h3>

            <ul>
              {item.notIncluded.map((service, index) => (
                <li key={index}>❌ {service}</li>
              ))}
            </ul>

          </div>

          <div className="section-box">

            <h3>⭐ Vendors</h3>

            <ul>
              {item.vendors.map((vendor, index) => (
                <li key={index}>⭐ {vendor}</li>
              ))}
            </ul>

          </div>

          <button
            className="book-btn"
            onClick={() =>
navigate(`/birthday-booking/${item.id}`)            }
          >
            Book Birthday Package
          </button>

        </div>

      </div>

    </section>
  );
}

export default BirthdayDetails;