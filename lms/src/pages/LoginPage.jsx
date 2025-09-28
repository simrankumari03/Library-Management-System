import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useLocation, Navigate } from "react-router-dom";

export default function LoginPage() {
  const { login, user } = useAuth();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [role, setRole] = useState("student"); // default student

  // Landing page se ?role=student/admin aaya toh wahi set karenge
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const roleFromUrl = params.get("role");
    if (roleFromUrl) {
      setRole(roleFromUrl);
    }
  }, [location.search]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    login({ username, role });
  };

  // Agar already logged in hai toh sidha redirect karo
  if (user) {
    return user.role === "admin" ? (
      <Navigate to="/admin/dashboard" replace />
    ) : (
      <Navigate to="/student/dashboard" replace />
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-indigo-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-indigo-700">Login</h2>

        {/* Username */}
        <div className="mb-4">
          <label className="block mb-2 font-medium text-gray-700">
            Username
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* Role */}
        <div className="mb-6">
          <label className="block mb-2 font-medium text-gray-700">Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!username.trim()}
          className={`w-full py-2 rounded-md font-semibold transition ${
            username.trim()
              ? "bg-indigo-600 text-white hover:bg-indigo-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Login
        </button>
      </form>
    </div>
  );
}
