import "../styles/MarathiWedding.css";
import marathiPackages from "../data/marathiPackages";
import { useNavigate } from "react-router-dom";

function MarathiWedding() {
  const navigate = useNavigate();

  return (
    <section className="marathi-wedding-page">

      <h1>Marathi Wedding Packages</h1>

      <p>Select your perfect wedding package.</p>

      <div className="package-grid">

        {marathiPackages.map((item) => (

          <div className="package-card" key={item.id}>

            <h2>{item.title}</h2>

            <h3>{item.price}</h3>

            <p>👥 {item.guests}</p>
            <p>🌸 {item.decoration}</p>
            <p>🍽 {item.catering}</p>
            <p>📸 {item.photography}</p>
            <p>🎵 {item.music}</p>

            <button
              type="button"
onClick={() => navigate(`/package-details/marathi/${item.id}`)}            >
              Explore
            </button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default MarathiWedding;