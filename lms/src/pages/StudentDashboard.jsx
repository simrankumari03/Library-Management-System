import React from "react";
import { useAuth } from "../context/AuthContext";

// sahi path use karo
import IssuedBookList from "../components/Student/IssuedBookList";
import NotificationSetting from "../components/Student/NotificationSetting";

export default function StudentDashboard() {
  const { user, logout } = useAuth();

  const issuedBooks = [
    { id: 1, title: "1984", author: "George Orwell", dueDate: "2025-10-05" },
    { id: 2, title: "The Alchemist", author: "Paulo Coelho", dueDate: "2025-10-10" },
  ];

  return (
    <div className="p-10">
      {/* Header */}
      <header className="flex justify-between items-center mb-10 max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-indigo-800 drop-shadow">
          👋 Welcome, <span className="text-pink-600">{user?.username}</span>
        </h1>
        <button
          onClick={logout}
          className="px-5 py-2 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 shadow transition"
        >
          Logout
        </button>
      </header>

      {/* Notifications */}
      <div className="max-w-7xl mx-auto mb-8">
        <NotificationSetting />
      </div>

      {/* Issued Books */}
      <div className="max-w-7xl mx-auto">
        <IssuedBookList issuedBooks={issuedBooks} />
      </div>
    </div>
  );
}
