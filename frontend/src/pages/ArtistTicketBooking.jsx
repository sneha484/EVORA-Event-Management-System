import "../styles/TicketBooking.css";
import concertArtistDetailsData from "../data/concertArtistDetailsData";
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function ArtistTicketBooking() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [selectedTicket, setSelectedTicket] = useState("Silver");
  const [quantity, setQuantity] = useState(1);

  const concert = concertArtistDetailsData.find(
    item => item.id === Number(id)
  );

  if (!concert) {
  return (
    <h1 style={{ textAlign: "center" }}>
      Concert Not Found
    </h1>
  );
}

  const ticketPrices = {
    Silver: 1999,
    Gold: 3999,
    VIP: 7999,
  };

  const ticketPrice = ticketPrices[selectedTicket];
  const totalAmount = ticketPrice * quantity;

  return (

    <div className="ticket-page">

      <h1>Book Your Concert Ticket 🎫</h1>

      <div className="concert-summary">

        <img
          src={concert.image}
          alt={concert.title}
        />

        <div>

          <h2>{concert.title}</h2>

          <p>📍 {concert.venue}</p>

          <p>📅 {concert.date}</p>

          <p>🕒 {concert.time}</p>

        </div>

      </div>

      <h2>Select Ticket</h2>

      <div className="ticket-options">

        {["Silver","Gold","VIP"].map(ticket=>(

          <button
            key={ticket}
            className={
              selectedTicket===ticket
              ? "ticket-option active"
              : "ticket-option"
            }
            onClick={()=>setSelectedTicket(ticket)}
          >

            {ticket}

          </button>

        ))}

      </div>

      <h2>Quantity</h2>

      <div className="quantity-control">

        <button
          onClick={()=>{
            if(quantity>1){
              setQuantity(quantity-1);
            }
          }}
        >
          -
        </button>

        <span>{quantity}</span>

        <button
          onClick={()=>{
            setQuantity(quantity+1);
          }}
        >
          +
        </button>

      </div>

      <div className="ticket-order-summary">

        <div className="summary-row">

          <span>Total Amount</span>

          <strong>
            ₹{totalAmount.toLocaleString("en-IN")}
          </strong>

        </div>
<button
  className="proceed-payment-btn"
  onClick={() =>
    navigate(
      `/payment?type=artistConcert&id=${concert.id}&ticket=${selectedTicket}&quantity=${quantity}&amount=${totalAmount}`
    )
  }
>
  Proceed To Payment
</button>

      </div>

    </div>

  );

}

export default ArtistTicketBooking;