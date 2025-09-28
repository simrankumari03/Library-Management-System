import { useState, useRef } from "react";
import DashboardLayout from "./DashboardLayout";

const BackupRestore = () => {
  const [message, setMessage] = useState("");
  const fileInputRef = useRef(null);

  const handleBackup = () => {
    setMessage("✅ Backup created successfully!");
  };

  const handleRestore = () => {
    const file = fileInputRef.current.files[0];
    if (!file) {
      setMessage("⚠️ Please select a file to restore.");
      return;
    }
    setMessage(`✅ Restored data from ${file.name}`);
    fileInputRef.current.value = "";
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6 text-gray-700">Backup & Restore</h1>
      <div className="bg-white shadow rounded-xl p-6 max-w-xl">
        {/* Backup Section */}
        <div className="mb-6">
          <button
            onClick={handleBackup}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-lg shadow transition"
          >
            Create Backup
          </button>
        </div>

        {/* Restore Section */}
        <div className="mb-6">
          <label className="block text-gray-600 font-medium mb-2" htmlFor="backup-file">
            Upload Backup File
          </label>
          <input
            id="backup-file"
            type="file"
            ref={fileInputRef}
            className="w-full text-sm text-gray-700 border border-gray-300 rounded-lg p-2 cursor-pointer"
            onClick={() => setMessage("")}
          />
          <button
            onClick={handleRestore}
            className="mt-4 w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-4 rounded-lg shadow transition"
          >
            Restore Backup
          </button>
        </div>

        {/* Status Message */}
        {message && (
          <div className="mt-4 text-center text-sm font-medium text-gray-700 bg-gray-50 py-2 px-4 rounded-lg">
            {message}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default BackupRestore;