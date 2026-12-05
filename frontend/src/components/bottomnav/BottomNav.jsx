import { useLocation, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaCalendarAlt,
  FaPlus,
  FaComments,
  FaUser,
} from "react-icons/fa";

import "../styles/BottomNav.css";

function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="bottom-nav">

      {/* HOME */}
      <button
        className={isActive("/") ? "active" : ""}
        onClick={() => navigate("/")}
      >
        <FaHome />
        <span>Home</span>
      </button>

      {/* EVENTS */}
      <button
        className={isActive("/events") ? "active" : ""}
        onClick={() => navigate("/events")}
      >
        <FaCalendarAlt />
        <span>Events</span>
      </button>

      {/* CREATE */}
      <button
        className="create-button"
        onClick={() => navigate("/booking")}
      >
        <FaPlus />
      </button>

      {/* CHAT */}
      <button
  className={isActive("/chat") ? "active" : ""}
  onClick={() => navigate("/chat")}
>
  <FaComments />
  <span>Chat</span>
</button>

      {/* PROFILE */}
      <button
        className={isActive("/profile") ? "active" : ""}
        onClick={() => navigate("/profile")}
      >
        <FaUser />
        <span>Profile</span>
      </button>

    </div>
  );
}

export default BottomNav;