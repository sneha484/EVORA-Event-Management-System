import { useEffect, useState } from "react";
import "../styles/Notifications.css";
import { api } from "../api";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  useEffect(() => { api("/notifications/").then(setNotifications).catch(() => setNotifications([])); }, []);

  const markAsRead = async (id) => {
    await api(`/notifications/${id}/read/`, { method: "PATCH", body: JSON.stringify({}) }).catch(() => {});
    setNotifications(
      notifications.map((notification) =>
        notification.id === id
          ? { ...notification, is_read: true }
          : notification
      )
    );
  };

  const markAllAsRead = async () => {
    await api("/notifications/read-all/", { method: "POST", body: JSON.stringify({}) }).catch(() => {});
    setNotifications(
      notifications.map((notification) => ({
        ...notification,
        is_read: true,
      }))
    );
  };

  const unreadCount = notifications.filter((notification) => !notification.is_read).length;

  return (
    <div className="notifications-page">

      <div className="notifications-header">
        <div>
          <span className="notification-label">EVORA UPDATES</span>

          <h1>
            Notifications 🔔
          </h1>

          <p>
            Stay updated with your events, bookings and messages.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            className="mark-all-btn"
            onClick={markAllAsRead}
          >
            Mark all as read
          </button>
        )}
      </div>

      <div className="notification-count">
        {unreadCount > 0
          ? `${unreadCount} unread notification${
              unreadCount > 1 ? "s" : ""
            }`
          : "You're all caught up ✓"}
      </div>

      <div className="notifications-list">

        {notifications.map((notification) => (

          <div
            key={notification.id}
            className={`notification-card ${
              !notification.is_read ? "unread" : ""
            }`}
            onClick={() => markAsRead(notification.id)}
          >

            <div className="notification-icon">
              {notification.icon}
            </div>

            <div className="notification-content">

              <div className="notification-title-row">

                <h3>
                  {notification.title}
                </h3>

                {!notification.is_read && (
                  <span className="unread-dot"></span>
                )}

              </div>

              <p>
                {notification.message}
              </p>

              <small>
                {new Date(notification.created_at).toLocaleString()}
              </small>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Notifications;
