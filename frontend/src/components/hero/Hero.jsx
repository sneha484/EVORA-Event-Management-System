import "../../styles/Hero.css";
import heroImage from "../../images/hero.png";

function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="overlay">
        <div className="hero-content">
          <h1>Plan Your Perfect Event</h1>

          <p>
            Weddings • Concerts • Birthday Parties • Corporate Events • Festivals
          </p>

          <div className="hero-buttons">
            <button className="btn-primary">Book Now</button>
            <button className="btn-secondary">Explore Events</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;