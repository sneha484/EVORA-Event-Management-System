import { useState } from "react";
import "../styles/Booking.css";

function Booking() {
  const [booking, setBooking] = useState({
    name: "",
    email: "",
    phone: "",
    tickets: "",
    date: "",
  });

  const handleChange = (e) => {
    setBooking({
      ...booking,
      [e.target.name]: e.target.value,
    });
  };

  const handleBooking = () => {
    if (
      !booking.name ||
      !booking.email ||
      !booking.phone ||
      !booking.tickets ||
      !booking.date
    ) {
      alert("⚠ Please fill all fields.");
      return;
    }

    alert("🎉 Booking Successful!");
  };

  return (
    <div className="booking-page">
      <div className="booking-card">

        <h1>🎫 Book Your Event</h1>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={booking.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={booking.email}
          onChange={handleChange}
        />

        <input
          type="tel"
          name="phone"
          placeholder="Mobile Number"
          value={booking.phone}
          onChange={handleChange}
        />

        <input
          type="number"
          name="tickets"
          placeholder="Number of Tickets"
          value={booking.tickets}
          onChange={handleChange}
        />

        <input
          type="date"
          name="date"
          value={booking.date}
          onChange={handleChange}
        />

        <button onClick={handleBooking}>
          Confirm Booking
        </button>

      </div>
    </div>
  );
}

export default Booking;