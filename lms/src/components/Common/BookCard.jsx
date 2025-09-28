const BookCard = ({ book, onEdit, onDelete }) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 flex flex-col justify-between hover:shadow-lg transition">
      <div>
        <h2 className="text-lg font-semibold text-gray-700">{book.title}</h2>
        <p className="text-gray-500">{book.author}</p>
        <p className={book.status === "issued" ? "text-red-500" : "text-green-500"}>
          {book.status.toUpperCase()}
        </p>
      </div>
      <div className="mt-4 flex justify-end gap-2">
        <button
          className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 transition"
          onClick={onEdit}
        >
          Edit
        </button>
        <button
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
          onClick={onDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default BookCard;
