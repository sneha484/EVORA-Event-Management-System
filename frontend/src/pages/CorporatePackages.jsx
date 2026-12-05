import "../styles/MarathiWedding.css";
import corporatePackages from "../data/corporatePackages";
import { Link } from "react-router-dom";

function CorporatePackages() {
  return (
    <section className="marathi-page">

      <h1>Corporate Event Packages 🏢</h1>

      <p>Select your perfect corporate package.</p>

      <div className="package-grid">

        {corporatePackages.map((item) => (

          <div className="package-card" key={item.id}>

            <h2>{item.title}</h2>

            <h3>{item.price}</h3>

            <p>👥 {item.guests}</p>

            <p>🏢 {item.decoration}</p>

            <p>🍽 {item.catering}</p>

            <p>📸 {item.photography}</p>

            <p>🎤 {item.music}</p>

            <Link to={`/package-details/corporate/${item.id}`}>
              <button>View Details</button>
            </Link>

          </div>

        ))}

      </div>

    </section>
  );
}

export default CorporatePackages;