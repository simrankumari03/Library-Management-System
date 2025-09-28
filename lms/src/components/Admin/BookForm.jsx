import { useState, useEffect, useRef } from "react";

const initialState = { title: "", author: "", status: "available" };

const BookForm = ({ book, onSave, onClose }) => {
  const [form, setForm] = useState(initialState);
  const titleRef = useRef(null);

  useEffect(() => {
    setForm(book ? {
      title: book.title || "",
      author: book.author || "",
      status: book.status || "available"
    } : initialState);
    if (titleRef.current) titleRef.current.focus();
  }, [book]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...book, ...form });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl p-6 w-96 shadow-lg">
        <h2 className="text-xl font-bold mb-4">{book ? "Edit Book" : "Add Book"}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            ref={titleRef}
            type="text"
            name="title"
            placeholder="Book Title"
            className="border p-2 rounded"
            value={form.title}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="author"
            placeholder="Author"
            className="border p-2 rounded"
            value={form.author}
            onChange={handleChange}
            required
          />
          <select
            name="status"
            className="border p-2 rounded"
            value={form.status}
            onChange={handleChange}
          >
            <option value="available">Available</option>
            <option value="issued">Issued</option>
          </select>
          <div className="flex justify-end gap-2 mt-2">
            <button
              type="button"
              className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 transition"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookForm;