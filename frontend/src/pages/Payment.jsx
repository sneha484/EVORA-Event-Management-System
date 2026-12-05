import "../styles/Payment.css";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { api } from "../api";

import marathiDetailsData from "../data/packageDetailsData";
import punjabiDetailsData from "../data/punjabiDetailsData";
import gujaratiDetailsData from "../data/gujaratiDetailsData";
import southIndianDetailsData from "../data/southIndianDetailsData";
import muslimDetailsData from "../data/muslimDetailsData";
import christianDetailsData from "../data/christianDetailsData";
import destinationDetailsData from "../data/destinationDetailsData";
import courtMarriageDetailsData from "../data/courtMarriageDetailsData";
import corporateDetailsData from "../data/corporateDetailsData";

import birthdayDetailsData from "../data/birthdayDetailsData";
import concertDetailsData from "../data/concertDetailsData";
import concertArtistDetailsData from "../data/concertArtistDetailsData";
import babyEventsData from "../data/babyEventsData";
import specialEventsData from "../data/specialEventsData";

function Payment() {

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const type = searchParams.get("type");
  const category = searchParams.get("category");
  const id = searchParams.get("id");

  const concertId = searchParams.get("concertId");
  const ticket = searchParams.get("ticket");
  const quantity = searchParams.get("quantity");
  const amount = searchParams.get("amount");

  let item = null;
  const [method, setMethod] = useState("UPI");
  const [paying, setPaying] = useState(false);

  // Wedding

  if (type === "wedding") {

    const weddingData = {
      marathi: marathiDetailsData,
      punjabi: punjabiDetailsData,
      gujarati: gujaratiDetailsData,
      south: southIndianDetailsData,
      muslim: muslimDetailsData,
      christian: christianDetailsData,
      destination: destinationDetailsData,
      court: courtMarriageDetailsData,
      corporate: corporateDetailsData,
    };

    const selectedData = weddingData[category] || [];

    item = selectedData.find(
      (pkg) => pkg.id === Number(id)
    );

  }

  // Birthday

  if (type === "birthday") {

    item = birthdayDetailsData.find(
      (pkg) => pkg.id === Number(id)
    );

  }
  // Baby Events

if (type === "baby") {
  item = babyEventsData.find(
    (pkg) => pkg.id === Number(id)
  );
}

// Special Events

if (type === "special") {
  item = specialEventsData.find(
    (pkg) => pkg.id === Number(id)
  );
}

  // Event Concert

  if (type === "concert") {

    item = concertDetailsData.find(
      (concert) => concert.id === Number(concertId)
    );

  }

  // Artist Concert

  if (type === "artistConcert") {

    item = concertArtistDetailsData.find(
      (concert) => concert.id === Number(id)
    );

  }

  const savePayment = async () => {
    setPaying(true);
    try {
      const events = await api("/events/");
      if (!events.length) throw new Error("No event data is available. Restart the backend once so demo data can be created.");
      const payment = await api("/checkout/", {
        method: "POST",
        body: JSON.stringify({ event_id: events[0].id, quantity: Math.max(1, Number(quantity || 1)), method }),
      });
      navigate(`/payment-success?${searchParams.toString()}&bookingId=${payment.booking_id}&transaction=${payment.transaction_id}&paidAmount=${payment.amount}`);
    } catch (error) { alert(`Payment could not be saved: ${error.message}`); }
    finally { setPaying(false); }
  };

  return (

    <section className="payment-container">

      {item && (

        <div className="payment-summary">

          <h2>Booking Summary</h2>

          <img
            src={item.image}
            alt={item.title}
          />

          <h3>{item.title}</h3>

          {(type !== "concert" && type !== "artistConcert") && (

            <>

              <p>
                📍 <strong>Venue:</strong> {item.venue}
              </p>

              <p>
                👥 <strong>Guests:</strong> {item.guests}
              </p>

              <p>
                📅 <strong>Duration:</strong> {item.duration}
              </p>

              <p className="payment-price">
                💰 {item.price}
              </p>

            </>

          )}

          {(type === "concert" || type === "artistConcert") && (

            <>

              <p>
                📍 <strong>Venue:</strong> {item.venue}
              </p>

              <p>
                📅 <strong>Date:</strong> {item.date}
              </p>

              <p>
                ⏰ <strong>Time:</strong> {item.time}
              </p>

              {ticket && (

                <p>
                  🎫 <strong>Ticket:</strong> {ticket}
                </p>

              )}

              {quantity && (

                <p>
                  🔢 <strong>Quantity:</strong> {quantity}
                </p>

              )}

              <p className="payment-price">
                💰 Total : ₹
                {Number(amount || 0).toLocaleString("en-IN")}
              </p>

            </>

          )}

        </div>

      )}

      <div className="payment-card">

        <h1>Payment</h1>

        <p>Select your payment method</p>

        <div className="payment-method">
          <input type="radio" name="payment" id="upi" checked={method === "UPI"} onChange={() => setMethod("UPI")} />
          <label htmlFor="upi">📱 UPI</label>
        </div>

        <div className="payment-method">
          <input type="radio" name="payment" id="card" checked={method === "CARD"} onChange={() => setMethod("CARD")} />
          <label htmlFor="card">💳 Credit / Debit Card</label>
        </div>

        <div className="payment-method">
          <input type="radio" name="payment" id="netbanking" checked={method === "NET_BANKING"} onChange={() => setMethod("NET_BANKING")} />
          <label htmlFor="netbanking">🏦 Net Banking</label>
        </div>

        <div className="payment-method">
          <input type="radio" name="payment" id="wallet" checked={method === "UPI"} onChange={() => setMethod("UPI")} />
          <label htmlFor="wallet">👛 Wallet</label>
        </div>

        <button
          onClick={savePayment}
          disabled={paying}
        >
          {paying ? "Saving Payment..." : "Pay Now"}
        </button>

      </div>

    </section>

  );

}

export default Payment;
