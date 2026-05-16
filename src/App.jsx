import { useEffect, useState } from "react";

function App() {
  const [notifications, setNotifications] = useState([]);

  const priorityMap = {
    Placement: 3,
    Result: 2,
    Event: 1,
  };

  useEffect(() => {
    fetch("http://4.224.186.213/evaluation-service/notifications", {
      method: "GET",
      headers: {
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJsYXRoaWthYnVzZXR0eUBnbWFpbC5jb20iLCJleHAiOjE3Nzg5MzIxMzEsImlhdCI6MTc3ODkzMTIzMSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjY3ZWRjOTU4LTdmN2EtNDA2Mi04OTc5LTNkNGRjNjEwN2JlMCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImxhdGhpa2FidXNldHR5Iiwic3ViIjoiMTAxNWVhOGQtZDYwMi00MGRiLTg0NDItMjk0ZTEzNGI2ZDk2In0sImVtYWlsIjoibGF0aGlrYWJ1c2V0dHlAZ21haWwuY29tIiwibmFtZSI6ImxhdGhpa2FidXNldHR5Iiwicm9sbE5vIjoiMjJtaXM3MDI3IiwiYWNjZXNzQ29kZSI6IlNmRnVXZyIsImNsaWVudElEIjoiMTAxNWVhOGQtZDYwMi00MGRiLTg0NDItMjk0ZTEzNGI2ZDk2IiwiY2xpZW50U2VjcmV0Ijoibll3QWZUVFdzWHZXeFRqZCJ9.7gpeAXmOGeRz5ZLRnsn4hQwGKKfnF26cAwyzCWeX2bU",
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);

        const notificationsData = data.notifications || [];

        const sorted = notificationsData.sort((a, b) => {
          const priorityDifference =
            priorityMap[b.Type] - priorityMap[a.Type];

          if (priorityDifference !== 0) {
            return priorityDifference;
          }

          return new Date(b.Timestamp) - new Date(a.Timestamp);
        });

        setNotifications(sorted.slice(0, 10));
      })
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="container">
      <h1>Campus Notifications - Stage 1</h1>

      <div className="card">
        <h2>Top 10 Priority Notifications</h2>

        {notifications.map((notification, index) => (
          <div className="notification" key={notification.ID}>
            <h3>
              {index + 1}. {notification.Type}
            </h3>

            <p>{notification.Message}</p>

            <small>{notification.Timestamp}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;