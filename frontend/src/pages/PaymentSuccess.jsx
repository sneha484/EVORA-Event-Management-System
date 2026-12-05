import "../styles/PaymentSuccess.css";
import { useSearchParams, useNavigate } from "react-router-dom";

function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const type = searchParams.get("type");
  const category = searchParams.get("category");
  const id = searchParams.get("id");

  const concertId = searchParams.get("concertId");
  const ticket = searchParams.get("ticket");
  const quantity = searchParams.get("quantity");
  const amount = searchParams.get("amount");

  const bookingId = searchParams.get("bookingId") || `EV${Date.now().toString().slice(-8)}`;
  const transaction = searchParams.get("transaction");
  const paidAmount = searchParams.get("paidAmount");

  return (
    <section className="payment-success-page">

      <div className="success-card">

        <div className="success-icon">
          ✓
        </div>

        <h1>Payment Successful!</h1>

        <p className="success-message">
          Your booking has been confirmed successfully.
        </p>

        <div className="booking-id-box">
          <span>Booking ID</span>
          <strong>{bookingId}</strong>
        </div>
        {transaction && <p><strong>Transaction:</strong> {transaction}</p>}
        {paidAmount && <p><strong>Payment saved:</strong> ₹{Number(paidAmount).toLocaleString("en-IN")}</p>}

        {/* Wedding / Birthday / Corporate */}

        {type !== "concert" && (
          <div className="success-details">

            <p>
              <strong>Event Type:</strong>{" "}
              {type === "birthday"
                ? "Birthday"
                : category === "corporate"
                ? "Corporate"
                : "Wedding"}
            </p>

            {category && (
              <p>
                <strong>Category:</strong>{" "}
                {category}
              </p>
            )}

            {id && (
              <p>
                <strong>Package ID:</strong>{" "}
                {id}
              </p>
            )}

          </div>
        )}

        {/* Concert */}

        {type === "concert" && (
          <div className="success-details">

            <p>
              <strong>Event Type:</strong> Concert
            </p>

            <p>
              <strong>Concert ID:</strong>{" "}
              {concertId}
            </p>

            <p>
              <strong>Ticket Type:</strong>{" "}
              {ticket}
            </p>

            <p>
              <strong>Number of Tickets:</strong>{" "}
              {quantity}
            </p>

            <p>
              <strong>Total Amount:</strong>{" "}
              ₹{Number(amount || 0).toLocaleString("en-IN")}
            </p>

          </div>
        )}

        <div className="success-actions">

          <button
            className="home-btn"
            onClick={() => navigate("/")}
          >
            Go to Home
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

export default PaymentSuccess;
