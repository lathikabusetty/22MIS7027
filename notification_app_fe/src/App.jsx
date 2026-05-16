
import { useEffect, useState } from "react";
import { fetchNotifications } from "./services/api";
import PriorityNotifications from "./components/PriorityNotifications";
import NotificationCard from "./components/NotificationCard";
import FilterBar from "./components/FilterBar";
import "./App.css";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState("All");

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    const data = await fetchNotifications();
    setNotifications(data);
    setLoading(false);
  };

  const filteredNotifications =
    selectedType === "All"
      ? notifications
      : notifications.filter((item) => item.Type === selectedType);

  return (
    <div className="container">
      <h1>Campus Notifications</h1>

      <FilterBar setSelectedType={setSelectedType} />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <PriorityNotifications notifications={notifications} />

          <h2>All Notifications</h2>

          {filteredNotifications.map((notification) => (
            <NotificationCard
              key={notification.ID}
              notification={notification}
            />
          ))}
        </>
      )}
    </div>
  );
}

export default App;
