import { useState } from "react";
import DashboardLayout from "./DashboardLayout";
import transactionsData from "../../data/transactions.json";

const formatDate = (dateStr) => {
  if (!dateStr) return "Not Returned";
  const date = new Date(dateStr);
  return date.toLocaleDateString();
};

const calculateFine = (transaction) => {
  const today = new Date();
  const due = new Date(transaction.dueDate);
  const returned = transaction.returnDate ? new Date(transaction.returnDate) : today;
  const diffTime = returned - due;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays * 1 : 0; // $1 per day
};

const TransactionsPage = () => {
  const [transactions] = useState(transactionsData);

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6 text-gray-700">Transactions</h1>

      <div className="bg-white shadow-md rounded-xl p-4 overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left text-gray-600">ID</th>
              <th className="px-4 py-2 text-left text-gray-600">Book</th>
              <th className="px-4 py-2 text-left text-gray-600">Student</th>
              <th className="px-4 py-2 text-left text-gray-600">Issue Date</th>
              <th className="px-4 py-2 text-left text-gray-600">Due Date</th>
              <th className="px-4 py-2 text-left text-gray-600">Return Date</th>
              <th className="px-4 py-2 text-left text-gray-600">Fine ($)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center text-gray-500 py-4">
                  No transactions found.
                </td>
              </tr>
            ) : (
              transactions.map((t) => (
                <tr key={t.id}>
                  <td className="px-4 py-2">{t.id}</td>
                  <td className="px-4 py-2">{t.bookTitle}</td>
                  <td className="px-4 py-2">{t.studentName}</td>
                  <td className="px-4 py-2">{formatDate(t.issueDate)}</td>
                  <td className="px-4 py-2">{formatDate(t.dueDate)}</td>
                  <td className="px-4 py-2">{formatDate(t.returnDate)}</td>
                  <td className="px-4 py-2 text-red-500 font-semibold">
                    ${calculateFine(t)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default TransactionsPage;