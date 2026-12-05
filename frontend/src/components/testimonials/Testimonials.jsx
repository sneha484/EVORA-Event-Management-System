import "../../styles/Testimonials.css";
import { FaStar } from "react-icons/fa";

function Testimonials() {

  const reviews = [

    {
      name: "Priya Sharma",
      city: "Pune",
      review:
        "Evora made my wedding planning so easy. Everything was perfectly managed.",
    },

    {
      name: "Rahul Patil",
      city: "Mumbai",
      review:
        "AI Decoration suggestions were amazing. Highly recommended!",
    },

    {
      name: "Sneha Joshi",
      city: "Nagpur",
      review:
        "Beautiful UI and trusted vendors. Booking process was super smooth.",
    }

  ];

  return (

    <section className="testimonials">

      <h2>What Our Customers Say</h2>

      <p>
        Thousands of happy customers trust Evora for their special events.
      </p>

      <div className="testimonial-container">

        {reviews.map((item, index) => (

          <div className="testimonial-card" key={index}>

            <div className="stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>

            <p className="review">
              "{item.review}"
            </p>

            <h3>{item.name}</h3>

            <span>{item.city}</span>

          </div>

        ))}

      </div>

    </section>

  );
}

export default Testimonials;