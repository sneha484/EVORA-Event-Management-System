import "../styles/TicketBooking.css";
import concertDetailsData from "../data/concertDetailsData";
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function TicketBooking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [selectedTicket, setSelectedTicket] = useState("Silver");
  const [quantity, setQuantity] = useState(1);

  const concert = concertDetailsData.find(
    (item) => item.id === Number(id)
  );

  if (!concert) {
    return (
      <h1 style={{ textAlign: "center", marginTop: "150px" }}>
        Concert Not Found
      </h1>
    );
  }

  const ticketPrices = {
    Silver: 999,
    Gold: 1999,
    VIP: 4999,
  };

  const ticketPrice = ticketPrices[selectedTicket];
  const totalAmount = ticketPrice * quantity;

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const increaseQuantity = () => {
    if (quantity < 10) {
      setQuantity(quantity + 1);
    }
  };

  return (
    <section className="ticket-booking-page">

      <h1>Book Your Concert Tickets 🎫</h1>

      <p className="ticket-subtitle">
        Select your ticket type and number of tickets.
      </p>

      {/* Concert Summary */}

      <div className="concert-summary">

        <img
          src={concert.image}
          alt={concert.title}
        />

        <div className="concert-summary-content">

          <h2>{concert.title}</h2>

          <p>📍 {concert.venue}</p>

          <p>📅 {concert.date}</p>

          <p>⏰ {concert.time}</p>

        </div>

      </div>

      {/* Ticket Selection */}

      <div className="ticket-selection">

        <h2>Select Ticket Type</h2>

        <div className="ticket-options">

          <button
            className={
              selectedTicket === "Silver"
                ? "ticket-option active"
                : "ticket-option"
            }
            onClick={() => {
              setSelectedTicket("Silver");
              setQuantity(1);
            }}
          >
            <span>🥈 Silver</span>
            <strong>₹999</strong>
          </button>

          <button
            className={
              selectedTicket === "Gold"
                ? "ticket-option active"
                : "ticket-option"
            }
            onClick={() => {
              setSelectedTicket("Gold");
              setQuantity(1);
            }}
          >
            <span>🥇 Gold</span>
            <strong>₹1,999</strong>
          </button>

          <button
            className={
              selectedTicket === "VIP"
                ? "ticket-option active"
                : "ticket-option"
            }
            onClick={() => {
              setSelectedTicket("VIP");
              setQuantity(1);
            }}
          >
            <span>💎 VIP</span>
            <strong>₹4,999</strong>
          </button>

        </div>

      </div>

      {/* Quantity */}

      <div className="quantity-section">

        <h2>Number of Tickets</h2>

        <div className="quantity-control">

          <button onClick={decreaseQuantity}>
            −
          </button>

          <span>{quantity}</span>

          <button onClick={increaseQuantity}>
            +
          </button>

        </div>

      </div>

      {/* Order Summary */}

      <div className="ticket-order-summary">

        <h2>Booking Summary</h2>

        <div className="summary-row">
          <span>Concert</span>
          <strong>{concert.title}</strong>
        </div>

        <div className="summary-row">
          <span>Ticket Type</span>
          <strong>{selectedTicket}</strong>
        </div>

        <div className="summary-row">
          <span>Price per Ticket</span>
          <strong>₹{ticketPrice.toLocaleString("en-IN")}</strong>
        </div>

        <div className="summary-row">
          <span>Quantity</span>
          <strong>{quantity}</strong>
        </div>

        <div className="total-row">
          <span>Total Amount</span>
          <strong>
            ₹{totalAmount.toLocaleString("en-IN")}
          </strong>
        </div>

        <button
          className="proceed-payment-btn"
          onClick={() =>
            navigate(`/payment?type=concert&concertId=${concert.id}&ticket=${selectedTicket}&quantity=${quantity}&amount=${totalAmount}`)
          }
        >
          Proceed to Payment
        </button>

      </div>

    </section>
  );
}

export default TicketBooking;