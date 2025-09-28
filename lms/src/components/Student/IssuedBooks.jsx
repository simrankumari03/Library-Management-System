import { useState } from "react";
import StudentDashboardLayout from "./StudentDashboardLayout";

const IssuedBooks = () => {
  const [books] = useState([
    {
      id: 1,
      title: "JavaScript: The Good Parts",
      issueDate: "2025-09-01",
      dueDate: "2025-09-15",
      returnDate: null,
    },
    {
      id: 2,
      title: "React in Action",
      issueDate: "2025-08-20",
      dueDate: "2025-09-05",
      returnDate: "2025-09-06",
    },
  ]);

  const calculateFine = (book) => {
    const today = new Date();
    const due = new Date(book.dueDate);
    const returned = book.returnDate ? new Date(book.returnDate) : today;
    const diffTime = returned - due;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays * 1 : 0;
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "Not Returned";
    const date = new Date(dateStr);
    return date.toLocaleDateString();
  };

  return (
    <StudentDashboardLayout>
      <h1 className="text-2xl font-bold mb-6 text-gray-700">Issued Books</h1>

      <div className="bg-white shadow-md rounded-xl p-4 overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left text-gray-600">Title</th>
              <th className="px-4 py-2 text-left text-gray-600">Issue Date</th>
              <th className="px-4 py-2 text-left text-gray-600">Due Date</th>
              <th className="px-4 py-2 text-left text-gray-600">Return Date</th>
              <th className="px-4 py-2 text-left text-gray-600">Fine ($)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {books.map((b) => (
              <tr key={b.id}>
                <td className="px-4 py-2">{b.title}</td>
                <td className="px-4 py-2">{formatDate(b.issueDate)}</td>
                <td className="px-4 py-2">{formatDate(b.dueDate)}</td>
                <td className="px-4 py-2">{formatDate(b.returnDate)}</td>
                <td className="px-4 py-2 text-red-500 font-semibold">
                  {calculateFine(b) > 0 ? `$${calculateFine(b)}` : "$0"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </StudentDashboardLayout>
  );
};

export default IssuedBooks;
