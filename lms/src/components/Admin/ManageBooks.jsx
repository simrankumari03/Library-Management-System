import React, { useState } from "react";
import { useLibrary } from "../../context/LibraryContext";

export default function ManageBooks() {
  const { books, setBooks } = useLibrary();
  const [newBook, setNewBook] = useState({ title: "", author: "", quantity: 1 });

  // Unified input handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewBook((prev) => ({
      ...prev,
      [name]: name === "quantity" ? Math.max(1, parseInt(value) || 1) : value,
    }));
  };

  // Add Book
  const handleAddBook = (e) => {
    e.preventDefault();
    if (!newBook.title.trim() || !newBook.author.trim()) return;

    // Prevent duplicate (by title & author)
    const exists = books.some(
      (b) =>
        b.title.trim().toLowerCase() === newBook.title.trim().toLowerCase() &&
        b.author.trim().toLowerCase() === newBook.author.trim().toLowerCase()
    );
    if (exists) return;

    const bookToAdd = {
      id: Date.now(),
      ...newBook,
    };

    setBooks((prev) => [...prev, bookToAdd]);
    setNewBook({ title: "", author: "", quantity: 1 });
  };

  // Delete Book
  const handleDeleteBook = (id) => {
    setBooks((prev) => prev.filter((book) => book.id !== id));
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-indigo-700 mb-4">📚 Manage Books</h2>

      {/* Add Book Form */}
      <form
        onSubmit={handleAddBook}
        className="flex flex-col md:flex-row gap-4 mb-6"
      >
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={newBook.title}
          onChange={handleInputChange}
          className="border p-2 rounded w-full"
          required
        />
        <input
          type="text"
          name="author"
          placeholder="Author"
          value={newBook.author}
          onChange={handleInputChange}
          className="border p-2 rounded w-full"
          required
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={newBook.quantity}
          min="1"
          onChange={handleInputChange}
          className="border p-2 rounded w-24"
          required
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-800"
        >
          ➕ Add
        </button>
      </form>

      {/* Books List */}
      <table className="w-full border-collapse bg-white shadow rounded">
        <thead>
          <tr className="bg-indigo-100 text-left">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Title</th>
            <th className="p-2 border">Author</th>
            <th className="p-2 border">Quantity</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>
        <tbody>
          {books.length > 0 ? (
            books.map((book) => (
              <tr key={book.id} className="hover:bg-gray-100">
                <td className="p-2 border">{book.id}</td>
                <td className="p-2 border">{book.title}</td>
                <td className="p-2 border">{book.author}</td>
                <td className="p-2 border">{book.quantity}</td>
                <td className="p-2 border">
                  <button
                    onClick={() => handleDeleteBook(book.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700"
                  >
                    🗑 Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center p-4 text-gray-500 italic">
                No books available. Add some!
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}