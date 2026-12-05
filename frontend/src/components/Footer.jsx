import "../styles/Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-box">

          <h2>Evora</h2>

          <p>
            Plan weddings, birthdays, concerts and corporate events
            with trusted vendors and AI-powered decoration ideas.
          </p>

          <div className="social-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaTwitter />
            <FaLinkedinIn />
          </div>

        </div>

        <div className="footer-box">

          <h3>Quick Links</h3>

          <a href="#">Home</a>
          <a href="#">Events</a>
          <a href="#">Services</a>
          <a href="#">AI Decoration</a>

        </div>

        <div className="footer-box">

          <h3>Support</h3>

          <a href="#">Help Center</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Contact Us</a>

        </div>

        <div className="footer-box">

          <h3>Contact</h3>

          <p><FaEnvelope /> support@evora.com</p>

          <p><FaPhoneAlt /> +91 98765 43210</p>

          <p><FaMapMarkerAlt /> Pune, Maharashtra</p>

        </div>

      </div>

      <hr />

      <div className="copyright">
        © 2026 Evora. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;