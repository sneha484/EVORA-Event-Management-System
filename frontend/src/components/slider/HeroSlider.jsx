import { useState, useEffect } from "react";
import "../../styles/HeroSlider.css";

import concert from "../../images/hero.png";
import wedding from "../../images/wedding.jpg";
import birthday from "../../images/birthday.jpg";
import corporate from "../../images/corporate.jpg";
import festival from "../../images/festival.jpg";

const slides = [
  {
    image: concert,
    title: "Experience Live Concerts",
    description: "Book tickets for the biggest music events."
  },
  {
    image: wedding,
    title: "Make Your Dream Wedding",
    description: "Find the best wedding planners and decorators."
  },
  {
    image: birthday,
    title: "Celebrate Every Birthday",
    description: "Create unforgettable birthday memories."
  },
  {
    image: corporate,
    title: "Professional Corporate Events",
    description: "Manage meetings and business events easily."
  },
  {
    image: festival,
    title: "Celebrate Every Festival",
    description: "Plan colorful and joyful festivals."
  }
];

function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  return (
    <section
      className="hero-slider"
      style={{ backgroundImage: `url(${slides[current].image})` }}
    >
      <div className="overlay">
        <h1>{slides[current].title}</h1>

        <p>{slides[current].description}</p>

        <div className="buttons">
          <button className="book-btn">Book Now</button>
<button className="explore-btn">Explore Now</button>        </div>

        <button className="left" onClick={prevSlide}>
          ❮
        </button>

        <button className="right" onClick={nextSlide}>
          ❯
        </button>

        <div className="dots">
          {slides.map((_, index) => (
            <span
              key={index}
              className={current === index ? "active" : ""}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSlider;