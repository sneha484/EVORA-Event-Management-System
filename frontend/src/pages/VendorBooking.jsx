import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/VendorBooking.css";
import { api } from "../api";

function VendorBooking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: "",
    eventDate: "",
    location: "",
    guests: "",
    requirements: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.phone ||
      !formData.eventType ||
      !formData.eventDate ||
      !formData.location
    ) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      const saved = await api("/vendor-bookings/", { method: "POST", body: JSON.stringify({
        vendor_id: Number(id), name: formData.name, phone: formData.phone, email: formData.email,
        event_type: formData.eventType, event_date: formData.eventDate, location: formData.location,
        guests: Number(formData.guests || 0), requirements: formData.requirements,
      }) });
      localStorage.setItem("vendorBooking", JSON.stringify(saved));
      navigate(`/vendor-payment/${saved.id}`);
    } catch (error) { alert(`Please log in to save your vendor booking: ${error.message}`); }
  };

  return (
    <section className="vendor-booking-page">

      <div className="booking-header">
        <span>EVORA EVENT MANAGEMENT</span>

        <h1>Book Your Vendor</h1>

        <p>
          Provide your event details and we'll help coordinate
          your selected vendor.
        </p>
      </div>

      <form
        className="vendor-booking-form"
        onSubmit={handleSubmit}
      >

        <h2>Event Information</h2>

        <div className="form-grid">

          <div className="form-group">
            <label>Full Name *</label>

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Phone Number *</label>

            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Event Type *</label>

            <select
              name="eventType"
              value={formData.eventType}
              onChange={handleChange}
            >
              <option value="">Select Event Type</option>
              <option value="Wedding">Wedding</option>
              <option value="Birthday">Birthday</option>
              <option value="Corporate">Corporate</option>
              <option value="Concert">Concert</option>
              <option value="Festival">Festival</option>
              <option value="Baby Event">Baby Event</option>
              <option value="Special Event">Special Event</option>
            </select>
          </div>

          <div className="form-group">
            <label>Event Date *</label>

            <input
              type="date"
              name="eventDate"
              value={formData.eventDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Expected Guests</label>

            <input
              type="number"
              name="guests"
              placeholder="Number of guests"
              min="1"
              value={formData.guests}
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="form-group full-width">
          <label>Event Location *</label>

          <input
            type="text"
            name="location"
            placeholder="Enter event venue / location"
            value={formData.location}
            onChange={handleChange}
          />
        </div>

        <div className="form-group full-width">
          <label>Special Requirements</label>

          <textarea
            name="requirements"
            placeholder="Tell us about your requirements..."
            rows="5"
            value={formData.requirements}
            onChange={handleChange}
          />
        </div>

        <div className="booking-summary">

          <div>
            <span>Booking Type</span>
            <strong>Vendor Service</strong>
          </div>

          <div>
            <span>Vendor ID</span>
            <strong>#{id}</strong>
          </div>

        </div>

        <button
          type="submit"
          className="continue-payment-btn"
        >
          Continue to Payment →
        </button>

      </form>

    </section>
  );
}

export default VendorBooking;
