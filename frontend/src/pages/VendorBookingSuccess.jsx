import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCheckCircle,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUser,
  FaCreditCard,
} from "react-icons/fa";

import "../styles/VendorBookingSuccess.css";

function VendorBookingSuccess() {
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);

  useEffect(() => {
    const savedBooking = localStorage.getItem("vendorPayment");

    if (savedBooking) {
      setBooking(JSON.parse(savedBooking));
    }
  }, []);

  if (!booking) {
    return (
      <div className="success-empty">
        <h2>No booking information found.</h2>

        <button onClick={() => navigate("/")}>
          Go to Home
        </button>
      </div>
    );
  }

  return (
    <section className="booking-success-page">

      <div className="success-card">

        <div className="success-icon">
          <FaCheckCircle />
        </div>

        <h1>Booking Confirmed!</h1>

        <p className="success-message">
          Your vendor booking has been successfully confirmed.
        </p>

        <div className="booking-id-box">
          <span>Booking ID</span>

          <strong>{booking.booking_code}</strong>
        </div>

        <div className="success-details">

          <h2>Booking Details</h2>

          <div className="detail-row">
            <span>
              <FaUser /> Customer
            </span>

            <strong>
              {booking.name}
            </strong>
          </div>

          <div className="detail-row">
            <span>
              <FaCalendarAlt /> Event Type
            </span>

            <strong>
              {booking.event_type}
            </strong>
          </div>

          <div className="detail-row">
            <span>
              <FaCalendarAlt /> Event Date
            </span>

            <strong>
              {booking.event_date}
            </strong>
          </div>

          <div className="detail-row">
            <span>
              <FaMapMarkerAlt /> Event Location
            </span>

            <strong>
              {booking.location}
            </strong>
          </div>

          <div className="detail-row">
            <span>
              <FaCreditCard /> Payment
            </span>

            <strong className="paid">
              ✓ {booking.payment_status}
            </strong>
          </div>

          <div className="detail-row">
            <span>
              Payment Method
            </span>

            <strong>
              {(booking.payment_method || "UPI").toUpperCase()}
            </strong>
          </div>

        </div>

        <div className="success-note">

          <strong>What's next?</strong>

          <p>
            Our event team will review your booking and
            coordinate with the selected vendor.
          </p>

        </div>

        <div className="success-actions">

          <button
            className="home-btn"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>

          <button
            className="events-btn"
            onClick={() => navigate("/events")}
          >
            Explore More Events
          </button>

        </div>

      </div>

    </section>
  );
}

export default VendorBookingSuccess;
