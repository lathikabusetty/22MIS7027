
import "./NotificationCard.css";

function NotificationCard({ notification }) {
  return (
    <div className="notification-card">
      <h3>{notification.Type}</h3>
      <p>{notification.Message}</p>
      <span>{notification.Timestamp}</span>
    </div>
  );
}

export default NotificationCard;
