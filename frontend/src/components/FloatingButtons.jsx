import { useState } from "react";
import { FaWhatsapp, FaRobot } from "react-icons/fa";
import AIChat from "./AIChat";
import "../styles/FloatingButtons.css";

function FloatingButtons() {

  const [openChat, setOpenChat] = useState(false);

  return (

    <>

      {openChat && <AIChat />}

      <div className="floating-buttons">

        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noreferrer"
          className="whatsapp-btn"
        >
          <FaWhatsapp />
        </a>

        <button
          className="ai-btn"
          onClick={() => setOpenChat(!openChat)}
        >
          <FaRobot />
        </button>

      </div>

    </>

  );
}

export default FloatingButtons;