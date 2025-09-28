import React from 'react';
import StudentDashboardLayout from "./StudentDashboardLayout";

const StudentDashboard = () => {
  return (
    <StudentDashboardLayout>
      <h1 className="text-2xl font-bold mb-6 text-gray-700">Welcome, Student!</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
          <h3 className="text-lg font-semibold text-gray-600">Issued Books</h3>
          <p className="text-3xl font-bold text-gray-800 mt-2">3</p>
        </div>

        <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
          <h3 className="text-lg font-semibold text-gray-600">Pending Fines</h3>
          <p className="text-3xl font-bold text-red-500 mt-2">$5</p>
        </div>

        <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
          <h3 className="text-lg font-semibold text-gray-600">Notifications</h3>
          <p className="text-3xl font-bold text-gray-800 mt-2">2</p>
        </div>
      </div>
    </StudentDashboardLayout>
  );
};

export default StudentDashboard;
