import { useState } from "react";
import "../../styles/AIDecoration.css";

function AIDecoration() {
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showIdeas, setShowIdeas] = useState(false);

  const [eventType, setEventType] = useState("");
  const [budget, setBudget] = useState("");
  const [color, setColor] = useState("");

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setPreview(URL.createObjectURL(file));
      setShowIdeas(false);
    }
  };

  const generateIdeas = () => {
    if (!preview) {
      alert("Please upload a venue photo.");
      return;
    }

    if (!eventType || !budget || !color) {
      alert("Please select Event Type, Budget and Preferred Color.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setShowIdeas(true);
    }, 2000);
  };

  const ideas = [
    {
      id: 1,
      title: "Royal Wedding Theme",
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?w=600",
      text: "Elegant floral arrangements, warm lighting and a premium royal stage setup.",
    },
    {
      id: 2,
      title: "Luxury Floral Theme",
      image:
        "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600",
      text: "Premium flowers, decorative lights and elegant seating arrangements.",
    },
    {
      id: 3,
      title: "Minimal White Theme",
      image:
        "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=600",
      text: "Clean white decoration with subtle lighting and modern aesthetics.",
    },
    {
      id: 4,
      title: "Purple Premium Theme",
      image:
        "https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=600",
      text: "Luxury purple lighting with premium floral and stage decoration.",
    },
    {
      id: 5,
      title: "Traditional Indian Theme",
      image:
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600",
      text: "Traditional décor elements combined with vibrant flowers and lighting.",
    },
    {
      id: 6,
      title: "Modern Stage Theme",
      image:
        "https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=600",
      text: "Modern stage design with creative lighting and contemporary décor.",
    },
  ];

  return (
    <section className="ai-section">

      {/* LEFT SIDE */}

      <div className="ai-left">

        <span className="ai-tag">
          ✨ AI POWERED
        </span>

        <h2>
          Transform Your Venue
          <br />
          With AI
        </h2>

        <p>
          Upload your venue photo and let Evora's AI
          Decoration Assistant create personalized
          decoration concepts based on your event,
          budget and preferred style.
        </p>

        <div className="ai-form">

          <label className="ai-upload">

            {preview ? (
              <img
                src={preview}
                alt="Venue Preview"
                className="ai-preview"
              />
            ) : (
              <div className="upload-content">
                <span>📸</span>
                <strong>Upload Venue Photo</strong>
                <small>PNG, JPG or JPEG</small>
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              hidden
            />

          </label>

          <div className="ai-selects">

            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
            >
              <option value="">Event Type</option>
              <option>Wedding</option>
              <option>Birthday</option>
              <option>Corporate</option>
              <option>Festival</option>
              <option>Baby Event</option>
              <option>Special Event</option>
            </select>

            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            >
              <option value="">Budget</option>
              <option>₹20,000</option>
              <option>₹50,000</option>
              <option>₹1,00,000</option>
              <option>₹2,00,000+</option>
            </select>

            <select
              value={color}
              onChange={(e) => setColor(e.target.value)}
            >
              <option value="">Preferred Color</option>
              <option>Purple</option>
              <option>White</option>
              <option>Gold</option>
              <option>Pink</option>
              <option>Red</option>
              <option>Blue</option>
            </select>

          </div>

          <button
            className="ai-generate-btn"
            onClick={generateIdeas}
          >
            ✨ Generate AI Ideas
          </button>

        </div>

        {loading && (
          <div className="ai-loading">
            <div className="ai-spinner"></div>
            <span>AI is analyzing your venue...</span>
          </div>
        )}

      </div>

      {/* RIGHT SIDE */}

      <div className="ai-right">

        <div className="before">

          <h3>📸 Your Venue</h3>

          {preview ? (
            <img
              src={preview}
              alt="Uploaded Venue"
            />
          ) : (
            <div className="ai-placeholder">
              <span>🏛️</span>
              <p>Upload a venue photo</p>
              <small>AI will analyze your space</small>
            </div>
          )}

        </div>

        <div className="after">

          <h3>✨ AI Concept</h3>

          {showIdeas ? (
            <img
              src={ideas[0].image}
              alt="AI Decoration Concept"
            />
          ) : (
            <div className="ai-placeholder ai-concept">
              <span>🤖</span>
              <p>AI Decoration Preview</p>
              <small>Your personalized concept will appear here</small>
            </div>
          )}

        </div>

      </div>

      {/* AI RESULTS */}

      {showIdeas && (

        <div className="ideas-section">

          <div className="ideas-heading">

            <span>AI RECOMMENDATIONS</span>

            <h2>
              ✨ Decoration Concepts For You
            </h2>

            <p>
              Based on your venue, event type, budget
              and preferred color.
            </p>

          </div>

          <div className="ideas-grid">

            {ideas.map((item) => (

              <div
                className="idea-card"
                key={item.id}
              >

                <img
                  src={item.image}
                  alt={item.title}
                />

                <div className="idea-info">

                  <h3>{item.title}</h3>

                  <p>{item.text}</p>

                  <button>
                    Select Theme
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

      )}

    </section>
  );
}

export default AIDecoration;