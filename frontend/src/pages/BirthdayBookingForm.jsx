import "../styles/BookingForm.css";
import birthdayDetailsData from "../data/birthdayDetailsData";
import { useParams, useNavigate } from "react-router-dom";

function BookingForm() {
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
    <section className="booking-page">

      {/* Left Form */}

      <div className="booking-form">

        <h1>Book Your Event</h1>

        <input type="text" placeholder="Full Name" />

        <input type="email" placeholder="Email Address" />

        <input type="tel" placeholder="Mobile Number" />

        <input type="date" />

        <input type="number" placeholder="Number of Guests" />

        <input type="text" placeholder="Event Location" />

        <select>
          <option>Select Event Type</option>
          <option>Wedding</option>
          <option>Birthday</option>
          <option>Corporate</option>
          <option>Concert</option>
        </select>

        <select>
          <option>Select Payment Method</option>
          <option>UPI</option>
          <option>Credit Card</option>
          <option>Debit Card</option>
          <option>Net Banking</option>
        </select>

        <textarea
          rows="5"
          placeholder="Special Requirements"
        ></textarea>

        <button
  onClick={() =>
    navigate(
      `/payment?type=birthday&id=${item.id}`
    )
  }
>
  Proceed to Payment
</button>

      </div>

      {/* Right Summary */}

      <div className="booking-summary">

        <img src={item.image} alt={item.title} />

        <h2>{item.title}</h2>

        <h3>{item.price}</h3>

        <p>📍 {item.venue}</p>

        <p>👥 {item.guests}</p>

        <p>📅 {item.duration}</p>

        <p>⭐ {item.rating}</p>

      </div>

    </section>
  );
}

export default BookingForm;