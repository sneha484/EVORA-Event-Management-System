import "../../styles/Stats.css";

import {
  FaCalendarCheck,
  FaUsers,
  FaStore,
  FaStar,
} from "react-icons/fa";

function Stats() {
  const stats = [
    {
      icon: <FaCalendarCheck />,
      number: "10K+",
      title: "Events Organized",
    },
    {
      icon: <FaUsers />,
      number: "50K+",
      title: "Happy Customers",
    },
    {
      icon: <FaStore />,
      number: "5K+",
      title: "Verified Vendors",
    },
    {
      icon: <FaStar />,
      number: "4.9",
      title: "Average Rating",
    },
  ];

  return (
    <section className="stats">

      <div className="stats-container">

        {stats.map((item, index) => (

          <div className="stat-card" key={index}>

            <div className="stat-icon">
              {item.icon}
            </div>

            <h2>{item.number}</h2>

            <p>{item.title}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Stats;