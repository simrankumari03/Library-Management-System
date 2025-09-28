import { useState } from "react";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! Ask me about available books." }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input) return;
    setMessages([...messages, { from: "user", text: input }, { from: "bot", text: `You asked about "${input}"` }]);
    setInput("");
  };

  return (
    <div className="p-6 bg-white shadow-md rounded-xl w-full max-w-md mx-auto mt-10 flex flex-col">
      <h2 className="text-xl font-bold mb-4 text-gray-700">Book Chatbot</h2>
      <div className="flex-1 mb-4 overflow-y-auto h-64 p-2 border rounded-lg bg-gray-50">
        {messages.map((m, i) => (
          <div key={i} className={`mb-2 ${m.from === "user" ? "text-right" : "text-left"}`}>
            <span className={`inline-block p-2 rounded ${m.from === "user" ? "bg-blue-100" : "bg-gray-200"}`}>
              {m.text}
            </span>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
          placeholder="Type your message..."
        />
        <button onClick={handleSend} className="bg-blue-500 text-white px-4 rounded-lg hover:bg-blue-600 transition">Send</button>
      </div>
    </div>
  );
};

export default Chatbot;
