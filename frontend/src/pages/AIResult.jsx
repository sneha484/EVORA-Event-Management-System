import { useLocation } from "react-router-dom";
import "../styles/AIResult.css";

function AIResult() {
  const location = useLocation();

  const eventType = location.state?.eventType;
  const image = location.state?.image;

  const ideas = {
    Wedding: [
      "Royal Floral Entrance",
      "Crystal Stage Decoration",
      "Luxury Mandap",
      "Golden Lighting",
      "Premium Dining Setup",
      "Photo Booth",
    ],

    Birthday: [
      "Balloon Decoration",
      "LED Name Board",
      "Cartoon Theme",
      "Candy Corner",
      "Cake Stage",
      "Kids Play Area",
    ],

    Corporate: [
      "LED Stage",
      "Brand Backdrop",
      "Registration Desk",
      "Conference Seating",
      "Professional Lighting",
      "Networking Lounge",
    ],

    Festival: [
      "Traditional Rangoli",
      "Flower Decoration",
      "Lighting Setup",
      "Cultural Stage",
      "Temple Theme",
      "Food Stalls",
    ],

    Baby: [
      "Pastel Balloon Theme",
      "Baby Photo Booth",
      "Welcome Board",
      "Soft Lighting",
      "Cartoon Decoration",
      "Cake Corner",
    ],

    Concert: [
      "LED Wall",
      "Laser Lights",
      "VIP Zone",
      "DJ Booth",
      "Smoke Effects",
      "Stage Lighting",
    ],

    Special: [
      "Romantic Decoration",
      "Luxury Stage",
      "Premium Lighting",
      "Flower Arch",
      "Photo Booth",
      "Dinner Setup",
    ],
  };

  const list = ideas[eventType] || [];

  return (
    <div className="ai-result">

      <h1>✨ AI Decoration Suggestions</h1>

      {image && (
        <img
          src={image}
          alt=""
          className="venue-image"
        />
      )}

      <h2>{eventType}</h2>

      <div className="ideas-grid">
        {list.map((idea, index) => (
          <div className="idea-card" key={index}>
            {idea}
          </div>
        ))}
      </div>

    </div>
  );
}

export default AIResult;