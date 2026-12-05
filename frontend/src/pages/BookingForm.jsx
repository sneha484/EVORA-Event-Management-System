import "../styles/BookingForm.css";

import marathiDetailsData from "../data/packageDetailsData";
import punjabiDetailsData from "../data/punjabiDetailsData";
import gujaratiDetailsData from "../data/gujaratiDetailsData";
import southIndianDetailsData from "../data/southIndianDetailsData";
import muslimDetailsData from "../data/muslimDetailsData";
import christianDetailsData from "../data/christianDetailsData";
import destinationDetailsData from "../data/destinationDetailsData";
import courtMarriageDetailsData from "../data/courtMarriageDetailsData";
import corporateDetailsData from "../data/corporateDetailsData";
import festivalDetailsData from "../data/festivalDetailsData";
import babyDetailsData from "../data/babyDetailsData";
import specialDetailsData from "../data/specialDetailsData";

import { useParams, useNavigate } from "react-router-dom";

function BookingForm() {
  const { category, id } = useParams();
  const navigate = useNavigate();

  let data = [];

  switch (category) {
    case "marathi":
      data = marathiDetailsData;
      break;

    case "punjabi":
      data = punjabiDetailsData;
      break;

    case "gujarati":
      data = gujaratiDetailsData;
      break;

    case "south":
      data = southIndianDetailsData;
      break;

    case "muslim":
      data = muslimDetailsData;
      break;

    case "christian":
      data = christianDetailsData;
      break;

    case "destination":
      data = destinationDetailsData;
      break;

    case "court":
      data = courtMarriageDetailsData;
      break;

      case "corporate":
  data = corporateDetailsData;
  break;

case "festival":
  data = festivalDetailsData;
  break;

  case "baby":
  data = babyDetailsData;
  break;

  case "special":
  data = specialDetailsData;
  break;

    default:
      data = [];
  }

  const item = data.find((pkg) => pkg.id === Number(id));

  if (!item) {
    return (
      <h1 style={{ textAlign: "center", marginTop: "150px" }}>
        Package Not Found
      </h1>
    );
  }

  return (
    <section className="booking-page">

      <div className="booking-form">

        <h1>Book Your Event</h1>

        <input type="text" placeholder="Full Name" />

        <input type="email" placeholder="Email Address" />

        <input type="tel" placeholder="Mobile Number" />

        <input type="date" />

        <input type="number" placeholder="Number of Guests" />

        <input type="text" placeholder="Event Location" />

        <select defaultValue="">
          <option value="" disabled>
            Select Event Type
          </option>
          <option>Wedding</option>
          <option>Birthday</option>
          <option>Corporate</option>
          <option>Concert</option>
        </select>

        <select defaultValue="">
          <option value="" disabled>
            Select Payment Method
          </option>
          <option>UPI</option>
          <option>Credit Card</option>
          <option>Debit Card</option>
          <option>Net Banking</option>
        </select>

        <textarea
          rows="5"
          placeholder="Special Requirements"
        />

        <button
  onClick={() => {
  let type = "wedding";

  if (category === "birthday") {
    type = "birthday";
  } else if (category === "corporate") {
    type = "corporate";
  } else if (category === "festival") {
    type = "festival";
  } else if (category === "baby") {
    type = "baby";
  } else if (category === "special") {
    type = "special";
  }

  navigate(
    `/payment?type=${type}&category=${category}&id=${item.id}`
  );
}}
>
  Proceed to Payment
</button>
      </div>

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