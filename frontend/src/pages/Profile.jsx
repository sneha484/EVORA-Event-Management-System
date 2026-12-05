import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaHeart,
  FaTicketAlt,
  FaCalendarAlt,
  FaCheckCircle,
  FaUserEdit,
  FaCog,
  FaShieldAlt,
  FaSignOutAlt,
  FaChevronRight,
  FaMapMarkerAlt,
} from "react-icons/fa";

import "../styles/Profile.css";
import { api, clearSession } from "../api";

function Profile() {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/dashboard/user/").then(setDashboard).catch((err) => setError(err.message));
  }, []);

  const handleLogout = () => {
    clearSession();
    navigate("/login");
  };

  if (error) return <div className="profile-page"><div className="profile-header"><h2>Please log in first</h2><p>{error}</p><button onClick={() => navigate("/login")}>Login</button></div></div>;
  if (!dashboard) return <div className="profile-page"><div className="profile-header"><h2>Loading your profile...</h2></div></div>;
  const { profile, counts, bookings } = dashboard;
  const nextBooking = bookings[0];

  return (
    <div className="profile-page">

      {/* Profile Header */}
      <div className="profile-header">

        <div className="profile-heading">

          <div className="profile-avatar-wrapper">
            <img
              src="https://i.pravatar.cc/150?img=5"
              alt="Profile"
              className="profile-avatar"
            />

            <span className="online-dot"></span>
          </div>

          <div>
            <span className="profile-label">
              EVORA ACCOUNT
            </span>

            <h1>{profile.name || "New User"}</h1>

            <p className="profile-role">
              <FaCheckCircle />
              {profile.role === "EVENT_MANAGER" ? "Verified Event Manager" : "Verified Event Explorer"}
            </p>

            <p className="profile-location">
              <FaMapMarkerAlt />
              {profile.city || "Maharashtra, India"}
            </p>
          </div>

        </div>

        <button className="edit-profile-btn">
          <FaUserEdit />
          Edit Profile
        </button>

      </div>


      {/* Account Overview */}
      <div className="section-title">

        <div>
          <span>ACCOUNT OVERVIEW</span>
          <h2>Your Event Activity</h2>
        </div>

      </div>

      <div className="stats-grid">

        <Link to="/wishlist" className="stat-card">

          <div className="stat-icon wishlist-icon">
            <FaHeart />
          </div>

          <div>
            <span>Saved Events</span>
            <h3>{counts.wishlist_items}</h3>
          </div>

          <FaChevronRight className="stat-arrow" />

        </Link>


        <Link to="/booking" className="stat-card">

          <div className="stat-icon booking-icon">
            <FaTicketAlt />
          </div>

          <div>
            <span>Total Bookings</span>
            <h3>{counts.total_bookings}</h3>
          </div>

          <FaChevronRight className="stat-arrow" />

        </Link>


        <div className="stat-card">

          <div className="stat-icon upcoming-icon">
            <FaCalendarAlt />
          </div>

          <div>
            <span>Upcoming Events</span>
            <h3>{counts.confirmed_bookings}</h3>
          </div>

          <FaChevronRight className="stat-arrow" />

        </div>


        <div className="stat-card">

          <div className="stat-icon completed-icon">
            <FaCheckCircle />
          </div>

          <div>
            <span>Completed Events</span>
            <h3>{counts.cancelled_bookings}</h3>
          </div>

          <FaChevronRight className="stat-arrow" />

        </div>

      </div>


      {/* Upcoming Event */}
      <div className="dashboard-grid">

        <div className="upcoming-card">

          <div className="card-top">

            <div>
              <span className="small-label">
                NEXT EVENT
              </span>

              <h2>{nextBooking ? nextBooking.event.title : "No booking yet"}</h2>
            </div>

            <span className="confirmed-badge">
              <FaCheckCircle />
                {nextBooking?.status || "Start exploring"}
            </span>

          </div>

          <div className="event-details">

            <div>
              <FaCalendarAlt />
              <span>
                <small>Date</small>
                {nextBooking ? new Date(nextBooking.event.date).toLocaleDateString() : "—"}
              </span>
            </div>

            <div>
              <FaMapMarkerAlt />
              <span>
                <small>Location</small>
                {nextBooking?.event.location || "—"}
              </span>
            </div>

            <div>
              <FaTicketAlt />
              <span>
                <small>Booking Type</small>
                {nextBooking?.event.category || "—"}
              </span>
            </div>

          </div>

          <button
            className="view-booking-btn"
            onClick={() => navigate("/booking")}
          >
            View Booking
            <FaChevronRight />
          </button>

        </div>


        {/* Quick Actions */}
        <div className="quick-card">

          <div className="card-heading">
            <span>QUICK ACCESS</span>
            <h2>Manage Account</h2>
          </div>

          <Link to="/wishlist" className="quick-action">
            <div>
              <FaHeart />
              <span>
                <strong>My Wishlist</strong>
                <small>View your saved events</small>
              </span>
            </div>

            <FaChevronRight />
          </Link>

          <Link to="/booking" className="quick-action">
            <div>
              <FaTicketAlt />
              <span>
                <strong>My Bookings</strong>
                <small>Track your event bookings</small>
              </span>
            </div>

            <FaChevronRight />
          </Link>

          <button className="quick-action">
            <div>
              <FaCog />
              <span>
                <strong>Account Settings</strong>
                <small>Manage your preferences</small>
              </span>
            </div>

            <FaChevronRight />
          </button>

          <button className="quick-action">
            <div>
              <FaShieldAlt />
              <span>
                <strong>Security & Privacy</strong>
                <small>Manage account security</small>
              </span>
            </div>

            <FaChevronRight />
          </button>

        </div>

      </div>


      {/* Logout */}
      <div className="logout-section">

        <div>
          <h3>Ready to leave Evora?</h3>
          <p>
            You can securely sign out from your account.
          </p>
        </div>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>

      <p className="profile-footer">
        EVORA • Premium Event Management Platform
      </p>

    </div>
  );
}

export default Profile;
