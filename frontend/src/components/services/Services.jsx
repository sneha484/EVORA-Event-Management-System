import "../../styles/Services.css";
import { useNavigate } from "react-router-dom";

import {
  FaCamera,
  FaPaintBrush,
  FaUtensils,
  FaHeadphones,
  FaMagic,
  FaMicrophone,
  FaVideo,
  FaGift,
  FaCarSide,
  FaHotel,
} from "react-icons/fa";

function Services() {
  const navigate = useNavigate();

  const services = [
    {
      icon: <FaPaintBrush />,
      title: "Decoration",
      desc: "Luxury wedding, birthday and corporate decorations.",
    },
    {
      icon: <FaCamera />,
      title: "Photography",
      desc: "Professional photographers and cinematic videography.",
    },
    {
      icon: <FaUtensils />,
      title: "Catering",
      desc: "Delicious food menus from trusted catering partners.",
    },
    {
      icon: <FaHeadphones />,
      title: "DJ & Music",
      desc: "Live DJs, bands and sound systems for every event.",
    },
    {
      icon: <FaMagic />,
      title: "Makeup Artist",
      desc: "Experienced makeup artists for every special occasion.",
    },
    {
      icon: <FaMicrophone />,
      title: "Anchor",
      desc: "Professional hosts and entertainers for your events.",
    },
    {
      icon: <FaVideo />,
      title: "Videography",
      desc: "4K cinematic wedding and event films.",
    },
    {
      icon: <FaGift />,
      title: "Return Gifts",
      desc: "Customized gifts and premium event hampers.",
    },
    {
      icon: <FaCarSide />,
      title: "Luxury Transport",
      desc: "Premium cars and guest transportation.",
    },
    {
      icon: <FaHotel />,
      title: "Venue Booking",
      desc: "Hotels, banquet halls and resorts at one place.",
    },
  ];

  return (
<section className="services">
      <h2>Premium Event Services</h2>

      <p>
        Everything required to organize a world-class event.
      </p>

      <div className="service-container">

        {services.map((service, index) => (

          <div className="service-card" key={index}>

            <div className="icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.desc}</p>

            <button
              onClick={() =>
                navigate(
                  `/service-details/${service.title
                    .toLowerCase()
                    .replaceAll(" ", "-")
                    .replaceAll("&", "and")}`
                )
              }
            >
              Explore
            </button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Services;