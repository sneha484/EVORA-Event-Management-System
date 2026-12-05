import { useState } from "react";
import "../styles/AIPage.css";
import { api } from "../api";

function AIDecoration() {
  const [image, setImage] = useState(null);
  const [eventType, setEventType] = useState("");
  const [ideas, setIdeas] = useState([]);

  const handleImage = (e) => {
    if (e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const generateIdeas = async () => {
    if (!image) {
      alert("Please upload venue photo");
      return;
    }

    if (!eventType) {
      alert("Please select event type");
      return;
    }

    let result = [];

    switch (eventType) {
      case "Wedding":
        result = [
          "💜 Luxury Purple Floral Decoration",
          "✨ Crystal Stage with LED Lights",
          "🌸 White & Pink Flower Entry",
          "🕯️ Candle Light Aisle",
          "📸 Royal Selfie Booth",
          "🎻 Live Music Corner",
        ];
        break;

      case "Birthday":
        result = [
          "🎈 Balloon Arch",
          "🎂 Cartoon Theme Stage",
          "🍭 Candy Corner",
          "📸 Photo Booth",
          "🎁 Gift Table Decoration",
          "🎉 LED Happy Birthday Sign",
        ];
        break;

      case "Corporate":
        result = [
          "💼 Professional Stage",
          "📺 Large LED Screen",
          "🎤 Conference Setup",
          "🪑 VIP Seating",
          "🌿 Minimal Decoration",
          "☕ Coffee Lounge",
        ];
        break;

      case "Concert":
        result = [
          "🎵 Massive Stage",
          "🔊 Sound System",
          "💡 Laser Lighting",
          "🔥 Smoke Effects",
          "🎆 LED Wall",
          "🎤 VIP Zone",
        ];
        break;

      case "Festival":
        result = [
          "🏵️ Traditional Entrance",
          "🪔 Decorative Lights",
          "🌸 Flower Rangoli",
          "🎭 Theme Decoration",
          "📷 Photo Point",
          "🎶 Cultural Stage",
        ];
        break;

      default:
        result = [];
    }

    try {
      const saved = await api("/ai-decoration/", { method: "POST", body: JSON.stringify({ event_type: eventType, venue_description: "Venue photo selected in Evora frontend", theme: "Suggested theme", guest_count: 100, budget: 50000 }) });
      setIdeas([saved.suggestion, ...result]);
    } catch (error) { alert(`Please log in to save AI ideas: ${error.message}`); }
  };

  return (
    <div className="ai-page">

      <div className="ai-card">

<h1 className="ai-title">🤖 AI Decoration Assistant</h1>
        <p>
          Upload your venue photo and let AI suggest beautiful decoration ideas.
        </p>

        <label className="upload-box">

          {image ? (
            <img
              src={image}
              alt="Preview"
              className="preview-img"
            />
          ) : (
            <>
              <span>📷</span>
              <h3>Click to Upload Venue Photo</h3>
              <p>PNG, JPG or JPEG</p>
            </>
          )}

          <input
            type="file"
            accept="image/*"
            hidden
            onChange={handleImage}
          />

        </label>

        <select
          value={eventType}
          onChange={(e) => setEventType(e.target.value)}
        >
          <option value="">Select Event Type</option>
          <option>Wedding</option>
          <option>Birthday</option>
          <option>Corporate</option>
          <option>Concert</option>
          <option>Festival</option>
        </select>

        <button onClick={generateIdeas}>
          ✨ Generate AI Ideas
        </button>

        {ideas.length > 0 && (

          <div className="ideas-box">

            <h2>AI Decoration Suggestions</h2>

            <ul>
              {ideas.map((idea, index) => (
                <li key={index}>{idea}</li>
              ))}
            </ul>

          </div>

        )}

      </div>

    </div>
  );
}

export default AIDecoration;
