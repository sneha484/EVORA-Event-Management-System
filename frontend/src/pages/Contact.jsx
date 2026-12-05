import { useState } from "react";
import "../styles/Contact.css";
import { api } from "../api";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      alert("Please fill all the fields.");
      return;
    }

    setLoading(true);
    try {
      await api("/contact/", { method: "POST", body: JSON.stringify(formData) });
      setLoading(false);
      setSent(true);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setTimeout(() => setSent(false), 4000);
    } catch (error) { setLoading(false); alert(`Message could not be saved: ${error.message}`); }
  };

  return (
    <div className="contact-page">

      <h1>Contact Us</h1>

      <p className="contact-subtitle">
        We'd love to hear from you. Get in touch with Evora Team.
      </p>

      <div className="contact-container">

        {/* Contact Information */}
        <div className="contact-info">

          <div className="contact-item">
            <h2>📍 Address</h2>
            <p>Pune, Maharashtra, India</p>
          </div>

          <div className="contact-item">
            <h2>📞 Phone</h2>
            <p>+91 9876543210</p>
          </div>

          <div className="contact-item">
            <h2>📧 Email</h2>
            <p>support@evora.com</p>
          </div>

          <div className="contact-item">
            <h2>🕒 Support Hours</h2>
            <p>Monday – Saturday</p>
            <p>10:00 AM – 7:00 PM</p>
          </div>

        </div>

        {/* Contact Form */}
        <div className="contact-form">

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
            />

            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              rows="6"
            />

            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>

            {sent && (
              <div className="success-message">
                ✓ Your message has been sent successfully!
              </div>
            )}

          </form>

        </div>

      </div>

    </div>
  );
}

export default Contact;
