import { useState } from "react";
import StudentDashboardLayout from "./StudentDashboardLayout";
import notificationsData from "../../data/notifications.json";

const Notifications = () => {
  const [notifications] = useState(notificationsData);

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString() + " " + date.toLocaleTimeString();
  };

  return (
    <StudentDashboardLayout>
      <h1 className="text-2xl font-bold mb-6 text-gray-700">Notifications</h1>

      <div className="flex flex-col gap-4">
        {notifications.length === 0 ? (
          <p className="text-gray-500 text-center">No notifications.</p>
        ) : (
          notifications.map((n) => (
            <div
              key={n.id}
              className="bg-white shadow-md rounded-xl p-4 flex justify-between items-center hover:shadow-lg transition"
            >
              <p className="text-gray-700">{n.message}</p>
              <span className="text-gray-400 text-sm">{formatDate(n.date)}</span>
            </div>
          ))
        )}
      </div>
    </StudentDashboardLayout>
  );
};

export default Notifications;