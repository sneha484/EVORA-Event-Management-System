import { Link, useNavigate } from "react-router-dom";
import "../../styles/Navbar.css";
import logo from "../../images/logo.jpg";
import { clearSession, getToken } from "../../api";

function Navbar() {
  const navigate = useNavigate();
  const loggedIn = Boolean(getToken());
  return (
    <nav className="navbar">

      {/* LOGO */}
      <Link to="/" className="logo">
        <img src={logo} alt="Evora Logo" />
        <h2>Evora</h2>
      </Link>

      {/* NAVIGATION */}
      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/events">Events</Link>
        </li>

        <li>
          <Link to="/concerts">Concerts</Link>
        </li>

        <li>
          <Link to="/ai-decoration">AI Decoration</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>

        <li>
          <Link to="/wishlist">Wishlist</Link>
        </li>

        {/* NOTIFICATION */}
        <li>
          <Link to="/notifications" className="notification-link">
            🔔
            <span className="notification-badge">3</span>
          </Link>
        </li>

        {/* PROFILE */}
        <li>
          <Link to="/profile">Profile</Link>
        </li>

        {/* LOGIN */}
        <li>
          {loggedIn ? <button className="login-btn" onClick={() => { clearSession(); navigate("/login"); }}>Logout</button> : <Link to="/login" className="login-btn">Login</Link>}
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;
