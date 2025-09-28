import React from "react";

export default function NotificationBanner({ notifications, onDismiss }) {
  const typeColors = {
    info: "bg-blue-100 text-blue-700 border-blue-300",
    success: "bg-green-100 text-green-700 border-green-300",
    warning: "bg-yellow-100 text-yellow-700 border-yellow-300",
    error: "bg-red-100 text-red-700 border-red-300",
  };

  return (
    <div className="space-y-3">
      {notifications.map((n) => (
        <div
          key={n.id}
          className={`p-4 border rounded-lg flex justify-between items-center shadow-sm ${typeColors[n.type] || "bg-gray-100 text-gray-700 border-gray-300"}`}
        >
          <span>{n.message}</span>
          <button
            onClick={() => onDismiss(n.id)}
            className="ml-4 text-sm font-semibold text-gray-600 hover:text-gray-900"
          >
            ✖
          </button>
        </div>
      ))}
    </div>
  );
}
