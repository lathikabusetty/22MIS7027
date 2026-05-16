
import NotificationCard from "./NotificationCard";

function PriorityNotifications({ notifications }) {
  const priorityMap = {
    Placement: 3,
    Result: 2,
    Event: 1,
  };

  const sortedNotifications = [...notifications]
    .sort((a, b) => {
      const priorityDifference =
        priorityMap[b.Type] - priorityMap[a.Type];

      if (priorityDifference !== 0) {
        return priorityDifference;
      }

      return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(0, 10);

  return (
    <div>
      <h2>Top 10 Priority Notifications</h2>

      {sortedNotifications.map((notification) => (
        <NotificationCard
          key={notification.ID}
          notification={notification}
        />
      ))}
    </div>
  );
}

export default PriorityNotifications;
