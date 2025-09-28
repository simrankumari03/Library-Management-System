// src/context/LibraryContext.jsx
import React, { createContext, useContext, useState } from "react";

const LibraryContext = createContext();

export function LibraryProvider({ children }) {
  // Books state
  const [books, setBooks] = useState([]);

  // Students state
  const [students, setStudents] = useState([]);

  // Transactions state
  const [transactions, setTransactions] = useState([]);

  // Add new book
  const addBook = (book) => {
    setBooks((prev) => [...prev, { id: prev.length + 1, ...book }]);
  };

  // Add new student
  const addStudent = (student) => {
    setStudents((prev) => [...prev, { id: prev.length + 1, ...student }]);
  };

  // Add new transaction
  const addTransaction = (transaction) => {
    setTransactions((prev) => [
      ...prev,
      { id: prev.length + 1, ...transaction },
    ]);
  };

  return (
    <LibraryContext.Provider
      value={{
        books,
        students,
        transactions,
        addBook,
        addStudent,
        addTransaction,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
}

// Custom hook for using context
export function useLibrary() {
  return useContext(LibraryContext);
}
