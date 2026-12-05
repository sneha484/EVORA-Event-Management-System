import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/VendorPayment.css";
import { api } from "../api";

function VendorPayment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [method, setMethod] = useState("upi");
  const [loading, setLoading] = useState(false);

  const booking = JSON.parse(
    localStorage.getItem("vendorBooking") || "{}"
  );

  const handlePayment = async (e) => {
    e.preventDefault();

    setLoading(true);
    try {
      const methodMap = { upi: "UPI", card: "CARD", netbanking: "NET_BANKING" };
      const saved = await api(`/vendor-bookings/${id}/pay/`, { method: "PATCH", body: JSON.stringify({ payment_method: methodMap[method] }) });
      localStorage.setItem("vendorPayment", JSON.stringify(saved));
      navigate("/vendor-booking-success");
    } catch (error) { alert(`Payment could not be saved: ${error.message}`); }
    finally { setLoading(false); }
  };

  return (
    <section className="vendor-payment-page">

      <div className="payment-header">
        <span>EVORA SECURE CHECKOUT</span>

        <h1>Complete Your Booking</h1>

        <p>
          Review your booking details and select your
          preferred payment method.
        </p>
      </div>

      <div className="payment-layout">

        {/* Booking Summary */}
        <div className="payment-summary">

          <h2>Booking Summary</h2>

          <div className="summary-row">
            <span>Customer</span>
            <strong>{booking.name || "Guest User"}</strong>
          </div>

          <div className="summary-row">
            <span>Event Type</span>
            <strong>
              {booking.eventType || "Event"}
            </strong>
          </div>

          <div className="summary-row">
            <span>Event Date</span>
            <strong>
              {booking.eventDate || "Not selected"}
            </strong>
          </div>

          <div className="summary-row">
            <span>Location</span>
            <strong>
              {booking.location || "Not provided"}
            </strong>
          </div>

          <div className="summary-row">
            <span>Guests</span>
            <strong>
              {booking.guests || "Not specified"}
            </strong>
          </div>

          <div className="summary-total">
            <span>Service Booking</span>
            <strong>Vendor Service</strong>
          </div>

        </div>

        {/* Payment */}
        <form
          className="payment-card"
          onSubmit={handlePayment}
        >

          <h2>Payment Method</h2>

          <div className="payment-methods">

            <label
              className={
                method === "upi"
                  ? "payment-option active"
                  : "payment-option"
              }
            >
              <input
                type="radio"
                name="payment"
                value="upi"
                checked={method === "upi"}
                onChange={(e) =>
                  setMethod(e.target.value)
                }
              />

              <div>
                <strong>UPI</strong>
                <span>Google Pay • PhonePe • Paytm</span>
              </div>
            </label>

            <label
              className={
                method === "card"
                  ? "payment-option active"
                  : "payment-option"
              }
            >
              <input
                type="radio"
                name="payment"
                value="card"
                checked={method === "card"}
                onChange={(e) =>
                  setMethod(e.target.value)
                }
              />

              <div>
                <strong>Credit / Debit Card</strong>
                <span>Visa • Mastercard • RuPay</span>
              </div>
            </label>

            <label
              className={
                method === "netbanking"
                  ? "payment-option active"
                  : "payment-option"
              }
            >
              <input
                type="radio"
                name="payment"
                value="netbanking"
                checked={method === "netbanking"}
                onChange={(e) =>
                  setMethod(e.target.value)
                }
              />

              <div>
                <strong>Net Banking</strong>
                <span>All major Indian banks</span>
              </div>
            </label>

          </div>

          {method === "upi" && (
            <div className="payment-input">
              <label>UPI ID</label>

              <input
                type="text"
                placeholder="example@upi"
              />
            </div>
          )}

          {method === "card" && (
            <div className="card-fields">

              <div className="payment-input">
                <label>Card Number</label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                />
              </div>

              <div className="card-small-fields">

                <div className="payment-input">
                  <label>Expiry</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                  />
                </div>

                <div className="payment-input">
                  <label>CVV</label>
                  <input
                    type="password"
                    placeholder="***"
                  />
                </div>

              </div>

            </div>
          )}

          {method === "netbanking" && (
            <div className="payment-input">
              <label>Select Bank</label>

              <select defaultValue="">
                <option value="" disabled>
                  Select your bank
                </option>
                <option>SBI</option>
                <option>HDFC Bank</option>
                <option>ICICI Bank</option>
                <option>Axis Bank</option>
                <option>Bank of Maharashtra</option>
              </select>
            </div>
          )}

          <div className="secure-payment">
            🔒 Secure payment powered by Evora
          </div>

          <button
            type="submit"
            className="pay-btn"
            disabled={loading}
          >
            {loading
              ? "Processing Payment..."
              : "Pay & Confirm Booking"}
          </button>

        </form>

      </div>

    </section>
  );
}

export default VendorPayment;
