import React from "react";

export default function IssuedBookList({ issuedBooks }) {
  return (
    <section className="bg-white rounded-xl shadow-lg p-8 max-w-7xl mx-auto">
      <h3 className="text-2xl font-bold text-indigo-700 mb-6">
        Your Issued Books
      </h3>

      {issuedBooks.length === 0 ? (
        <p className="text-gray-600 font-medium">
          You currently have no issued books.
        </p>
      ) : (
        <ul className="list-disc list-inside space-y-3 text-gray-700">
          {issuedBooks.map(({ id, title, author, dueDate }) => (
            <li
              key={id}
              className="hover:text-indigo-600 cursor-pointer transition flex flex-col md:flex-row md:justify-between md:items-center"
            >
              <div>
                <span className="font-semibold">{title}</span> by {author}
              </div>
              <div className="mt-1 md:mt-0 text-indigo-600 text-sm font-medium">
                Due Date: <span className="text-pink-600">{dueDate}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
