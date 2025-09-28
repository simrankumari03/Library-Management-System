import { useState } from "react";
import StudentDashboardLayout from "./StudentDashboardLayout";
import BookCard from "../common/BookCard";
import booksData from "../../data/books.json";

const StudentBooks = () => {
  const [books] = useState(booksData);

  return (
    <StudentDashboardLayout>
      <h1 className="text-2xl font-bold mb-6 text-gray-700">Available Books</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </StudentDashboardLayout>
  );
};

export default StudentBooks;
