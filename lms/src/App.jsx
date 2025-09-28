import React from "react";

import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

// Pages
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";

// Admin Pages
import AdminDashboard from "./components/Admin/AdminDashboard";
import AdminBooks from "./components/Admin/BookPage";
import ManageStudents from "./components/Admin/ManageStudents";
import TransactionsPage from "./components/Admin/TransactionsPage";
import ReportPage from "./components/Admin/ReportsPage";
import QRScanner from "./components/Admin/QRScanner";
import BackupRestore from "./components/Admin/BackupRestore";

// Student Pages
import StudentDashboardLayout from "./components/Student/StudentDashboardLayout";
import StudentBooks from "./components/Student/BookPage";
import IssuedBooks from "./components/Student/IssuedBooks";
import Notifications from "./components/Student/NotificationSetting";
import Chatbot from "./components/Student/Chatbot";

export default function App() {
  const { user, loading } = useAuth();

  // Jab tak user load ho raha hai
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-lg font-semibold text-indigo-600">
        Loading...
      </div>
    );
  }

  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<LandingPage />} />

      {/* Login Page → agar already logged in hai to sidha dashboard me bhejo */}
      <Route
        path="/login"
        element={
          user ? (
            user.role === "admin" ? (
              <Navigate to="/admin/dashboard" replace />
            ) : (
              <Navigate to="/student/dashboard" replace />
            )
          ) : (
            <LoginPage />
          )
        }
      />

      {/* ✅ Admin Protected Routes */}
      <Route
        path="/admin/dashboard"
        element={
          user?.role === "admin" ? (
            <AdminDashboard />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/admin/books"
        element={
          user?.role === "admin" ? (
            <AdminBooks />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/admin/students"
        element={
          user?.role === "admin" ? (
            <ManageStudents />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/admin/transactions"
        element={
          user?.role === "admin" ? (
            <TransactionsPage />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/admin/reports"
        element={
          user?.role === "admin" ? (
            <ReportPage />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/admin/qr-scanner"
        element={
          user?.role === "admin" ? (
            <QRScanner />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/admin/backup-restore"
        element={
          user?.role === "admin" ? (
            <BackupRestore />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* ✅ Student Protected Routes */}
      <Route
        path="/student/dashboard"
        element={
          user?.role === "student" ? (
            <StudentDashboardLayout />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/student/books"
        element={
          user?.role === "student" ? (
            <StudentBooks />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/student/issued"
        element={
          user?.role === "student" ? (
            <IssuedBooks />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/student/notifications"
        element={
          user?.role === "student" ? (
            <Notifications />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/student/chatbot"
        element={
          user?.role === "student" ? (
            <Chatbot />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
