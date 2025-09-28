// src/pages/AdminDashboard.jsx
import React, { useState } from "react";

// ✅ Admin Components
import ManageBooks from "../components/admin/ManageBooks.jsx";
import ManageStudents from "../components/admin/ManageStudents.jsx";
import ReportsPage from "../components/admin/ReportsPage.jsx";
import StudentsPage from "../components/admin/StudentsPage.jsx";
import BorrowStats from "../components/charts/BorrowStats.jsx";
import TransactionsPage from "../components/admin/TransactionsPage.jsx";

// ✅ Context
import { useLibrary } from "../context/LibraryContext.jsx";

export default function AdminDashboard() {
  const [activePage, setActivePage] = useState("dashboard");
  const { transactions } = useLibrary(); // ✅ transactions context se

  const renderPage = () => {
    switch (activePage) {
      case "books":
        return <ManageBooks />;
      case "students":
        return <ManageStudents />;
      case "reports":
        return <ReportsPage />;
      case "studentsPage":
        return <StudentsPage />;
      case "stats":
        return <BorrowStats />;
      case "transactions":
        return <TransactionsPage transactions={transactions} />;
      default:
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-indigo-700">
              📊 Admin Dashboard Overview
            </h2>
            <p className="mt-4 text-gray-600">
              Welcome! Use the sidebar to manage books, students, reports,
              transactions, and stats.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-indigo-700 text-white p-6 space-y-6">
        <h1 className="text-2xl font-bold">Admin Panel</h1>
        <nav className="space-y-3">
          {[
            { key: "dashboard", label: "Dashboard" },
            { key: "books", label: "Manage Books" },
            { key: "students", label: "Manage Students" },
            { key: "transactions", label: "Transactions" },
            { key: "reports", label: "Reports" },
            { key: "studentsPage", label: "Students Page" },
            { key: "stats", label: "Borrow Stats" },
          ].map(({ key, label }) => (
            <button
              key={key}
              className={`block w-full text-left px-3 py-2 rounded ${
                activePage === key ? "bg-indigo-900" : "hover:bg-indigo-600"
              }`}
              onClick={() => setActivePage(key)}
            >
              {label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-50 p-6">{renderPage()}</main>
    </div>
  );
}
