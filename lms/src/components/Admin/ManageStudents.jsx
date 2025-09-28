import { useState } from "react";
import DashboardLayout from "./AdminDashboard";
import studentsData from "../../data/students.json";

const generateId = () =>
  crypto.randomUUID ? crypto.randomUUID() : Date.now() + Math.random();

const ManageStudent = () => {
  const [students, setStudents] = useState(studentsData);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleAdd = () => {
    if (!name.trim() || !email.trim()) return;
    // Prevent duplicate email
    if (students.some((s) => s.email.toLowerCase() === email.toLowerCase())) return;

    const newStudent = { id: generateId(), name: name.trim(), email: email.trim() };
    setStudents((prev) => [...prev, newStudent]);
    setName("");
    setEmail("");
  };

  const handleDelete = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const handleReset = (id) => {
    alert(`Password for student ID ${id} reset!`);
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6 text-gray-700">Manage Students</h1>

      {/* Add Student Form */}
      <div className="bg-white shadow-md rounded-xl p-4 mb-6">
        <h2 className="text-lg font-semibold mb-3">Add New Student</h2>
        <form
          className="flex flex-col sm:flex-row gap-3"
          onSubmit={e => {
            e.preventDefault();
            handleAdd();
          }}
        >
          <input
            type="text"
            placeholder="Name"
            className="border p-2 rounded flex-1"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="border p-2 rounded flex-1"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Add
          </button>
        </form>
      </div>

      {/* Student Table */}
      <div className="bg-white shadow-md rounded-xl p-4">
        <h2 className="text-lg font-semibold mb-3">Student List</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 text-left text-gray-600">ID</th>
                <th className="px-4 py-2 text-left text-gray-600">Name</th>
                <th className="px-4 py-2 text-left text-gray-600">Email</th>
                <th className="px-4 py-2 text-left text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {students.map((s) => (
                <tr key={s.id}>
                  <td className="px-4 py-2">{s.id}</td>
                  <td className="px-4 py-2">{s.name}</td>
                  <td className="px-4 py-2">{s.email}</td>
                  <td className="px-4 py-2 flex gap-2">
                    <button
                      className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 transition"
                      onClick={() => handleReset(s.id)}
                    >
                      Reset
                    </button>
                    <button
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                      onClick={() => handleDelete(s.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center text-gray-400 py-4">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ManageStudent;