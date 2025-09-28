import { useState, useCallback } from "react";
import DashboardLayout from "./DashboardLayout";
import BookForm from "./BookForm";
import BookCard from "../common/BookCard";
import booksData from "../../data/books.json";

const generateId = () => (
  crypto.randomUUID ? crypto.randomUUID() : Date.now() + Math.random()
);

const AdminBooks = () => {
  const [books, setBooks] = useState(booksData);
  const [editingBook, setEditingBook] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleAdd = useCallback(() => {
    setEditingBook(null);
    setShowForm(true);
  }, []);

  const handleEdit = useCallback((book) => {
    setEditingBook(book);
    setShowForm(true);
  }, []);

  const handleDelete = useCallback((id) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const handleSave = useCallback((book) => {
    setBooks((prev) =>
      editingBook
        ? prev.map((b) => (b.id === book.id ? book : b))
        : [...prev, { ...book, id: generateId() }]
    );
    setShowForm(false);
    setEditingBook(null);
  }, [editingBook]);

  const handleCloseForm = useCallback(() => {
    setShowForm(false);
    setEditingBook(null);
  }, []);

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-700">Manage Books</h1>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded shadow hover:bg-blue-600 transition"
          onClick={handleAdd}
        >
          Add Book
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onEdit={() => handleEdit(book)}
            onDelete={() => handleDelete(book.id)}
          />
        ))}
      </div>

      {showForm && (
        <BookForm
          book={editingBook}
          onSave={handleSave}
          onClose={handleCloseForm}
        />
      )}
    </DashboardLayout>
  );
};

export default AdminBooks;