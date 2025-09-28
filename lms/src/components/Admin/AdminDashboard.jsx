import React, { useMemo } from "react";
import DashboardLayout from "./DashboardLayout";
import { useLibrary } from "../../context/LibraryContext";
import { BookOpen, Users, DollarSign } from "lucide-react";

const AdminDashboard = () => {
  const { books = [], students = [], transactions = [] } = useLibrary();

  // Memoize total fines calculation for performance
  const totalFines = useMemo(
    () => transactions.reduce((sum, t) => sum + (t.fine || 0), 0),
    [transactions]
  );

  const stats = [
    {
      title: "Total Books",
      value: books.length,
      icon: <BookOpen className="w-10 h-10 text-blue-500" />,
      bg: "bg-blue-50",
    },
    {
      title: "Total Students",
      value: students.length,
      icon: <Users className="w-10 h-10 text-green-500" />,
      bg: "bg-green-50",
    },
    {
      title: "Total Fines",
      value: `$${totalFines}`,
      icon: <DollarSign className="w-10 h-10 text-red-500" />,
      bg: "bg-red-50",
    },
  ];

  return (
    <DashboardLayout>
      <h2 className="text-3xl font-bold mb-8 text-gray-800">
        Welcome, Admin 👋
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map(({ title, value, icon, bg }) => (
          <div
            key={title}
            className={`${bg} rounded-xl shadow-md p-6 flex items-center gap-4 hover:shadow-lg transition`}
          >
            <div className="p-3 bg-white rounded-full shadow">{icon}</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-600">{title}</h3>
              <p className="text-3xl font-bold text-gray-900">{value}</p>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;