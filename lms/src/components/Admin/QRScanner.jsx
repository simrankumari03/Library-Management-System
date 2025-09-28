import { useState } from "react";

const QRScanner = () => {
  const [scannedCode, setScannedCode] = useState("");

  const handleScan = (e) => {
    setScannedCode(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!scannedCode.trim()) {
      alert("Please scan or enter a code.");
      return;
    }
    alert(`Scanned Code: ${scannedCode} processed!`);
    setScannedCode("");
  };

  return (
    <div className="p-6 bg-white shadow-md rounded-xl w-full max-w-md mx-auto mt-10">
      <h2 className="text-xl font-bold mb-4 text-gray-700">QR / Barcode Scanner</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Scan QR / Barcode"
          value={scannedCode}
          onChange={handleScan}
          className="w-full p-3 mb-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
          autoFocus
        />
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition"
        >
          Process
        </button>
      </form>
    </div>
  );
};

export default QRScanner;