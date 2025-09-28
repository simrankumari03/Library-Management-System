import React from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen } from "lucide-react";

export default function LandingPage() {
  const navigate = useNavigate();

  const handleLogin = (role) => {
    // role ke hisaab se login page pe bhejenge
    navigate(`/login?role=${role}`);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-indigo-50 via-white to-blue-50 px-6 text-center relative overflow-hidden">
      {/* Floating gradient circles for background effect */}
      <div className="absolute top-[-120px] left-[-120px] w-[320px] h-[320px] bg-indigo-300 rounded-full opacity-20 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-[320px] h-[320px] bg-blue-300 rounded-full opacity-20 blur-3xl animate-pulse"></div>

      {/* Logo */}
      <div className="flex items-center justify-center bg-white shadow-xl rounded-3xl p-8 mb-8 animate-fade-in">
        <BookOpen className="h-16 w-16 text-indigo-600" />
      </div>

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-900 mb-6 animate-slide-down drop-shadow-sm">
        Library Management System
      </h1>

      {/* Subtitle */}
      <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-in">
        📚 Browse, borrow, and manage your library books effortlessly. <br />
        <span className="text-indigo-700 font-semibold">
          Login as Student or Admin to continue.
        </span>
      </p>

      {/* Buttons */}
      <div className="flex gap-6 flex-wrap justify-center">
        <button
          onClick={() => handleLogin("student")}
          className="px-10 py-4 bg-indigo-600 text-white text-lg font-semibold rounded-xl shadow-md hover:bg-indigo-700 hover:scale-105 transform transition duration-300 flex items-center gap-2"
        >
          🎓 Login as Student
        </button>
        <button
          onClick={() => handleLogin("admin")}
          className="px-10 py-4 bg-white text-indigo-700 text-lg font-semibold rounded-xl shadow-md border border-indigo-200 hover:bg-indigo-50 hover:scale-105 transform transition duration-300 flex items-center gap-2"
        >
          🛠️ Login as Admin
        </button>
      </div>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm animate-fade-in">
        &copy; {new Date().getFullYear()} Library Management System. All rights reserved.
      </footer>
    </div>
  );
}
