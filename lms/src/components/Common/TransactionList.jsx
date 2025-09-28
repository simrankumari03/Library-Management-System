import React from "react";

export default function TransactionList({ transactions }) {
  return (
    <section className="bg-white rounded-xl shadow-lg p-8 max-w-7xl mx-auto">
      <h3 className="text-3xl font-bold text-indigo-700 mb-6 text-center">
        Book Transactions
      </h3>

      {transactions.length === 0 ? (
        <p className="text-gray-600 font-medium text-center">
          No transactions to show.
        </p>
      ) : (
        <div className="space-y-6">
          {transactions.map(({ id, bookTitle, username, type, date, status }) => (
            <div
              key={id}
              className="bg-indigo-50 rounded-lg p-6 shadow-md flex flex-col md:flex-row md:items-center md:justify-between cursor-pointer hover:bg-indigo-100 transition"
            >
              <div className="flex flex-col space-y-1">
                <span className="text-xl font-semibold text-indigo-700">
                  {bookTitle}
                </span>
                <span className="text-gray-600">
                  User: <span className="font-medium">{username}</span>
                </span>
              </div>

              <div className="mt-4 md:mt-0 flex flex-col space-y-1 text-center md:text-right">
                <span className="capitalize font-semibold text-indigo-600">
                  {type}
                </span>
                <span className="text-gray-600">{date}</span>
                <span
                  className={`font-semibold ${
                    status === "completed" ? "text-green-600" : "text-yellow-600"
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
