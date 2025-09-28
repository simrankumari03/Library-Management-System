import React from "react";
// ✅ Named export import karna hai
import { studentData } from "../../data/studentData";

export default function StudentsPage() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-indigo-700 mb-6">
        👥 Manage Students
      </h1>
      <div className="bg-white shadow-lg rounded-xl p-6">
        {studentData?.length === 0 ? (
          <p className="text-gray-500">No students found</p>
        ) : (
          <ul className="space-y-3">
            {studentData?.map((student) => (
              <li
                key={student.id}
                className="p-4 border rounded-lg hover:bg-indigo-50 transition"
              >
                <span className="font-semibold text-gray-700">
                  {student.name}
                </span>{" "}
                <span className="text-gray-500">
                  Grade: {student.grade ?? "N/A"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}