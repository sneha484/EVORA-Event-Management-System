import { Link } from "react-router-dom";
import "../../styles/Events.css";

import eventsData from "../../data/eventsData";

function Events({ search }) {

  const filteredEvents = eventsData.filter((event) =>
    event.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="events">

      <h2>🔥 Event Categories</h2>

      {filteredEvents.length === 0 && (
        <h3
          style={{
            textAlign: "center",
            marginTop: "40px",
            color: "gray",
          }}
        >
          No Category Found 😔
        </h3>
      )}

      <div className="event-container">

        {filteredEvents.map((item) => (

          <div className="event-card" key={item.id}>

            <img
              src={item.image}
              alt={item.title}
            />

            <div className="event-info">

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>

            <div
              style={{
                padding: "15px",
              }}
            >

              <Link to={item.route}>

                <button>
                  Explore
                </button>

              </Link>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Events;