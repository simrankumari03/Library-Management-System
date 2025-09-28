import React from "react";

export default function StatsCard({ title, value, color }) {
  return (
    <div
      className={`bg-gradient-to-br ${color} p-6 rounded-xl shadow-md hover:shadow-lg transition`}
    >
      <h3 className="text-gray-700 text-lg font-medium">{title}</h3>
      <p className="text-3xl font-bold text-indigo-800 mt-2">{value}</p>
    </div>
  );
}
