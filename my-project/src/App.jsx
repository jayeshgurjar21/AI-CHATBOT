import { useState, useEffect, useRef } from "react";

function App() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addMessage = (content, isUser) => {
    setMessages((prev) => [
      ...prev,
      { content, isUser, id: Date.now() + Math.random() },
    ]);
  };

  const sendMessage = async () => {
    const text = inputValue.trim();
    if (!text) return;

    addMessage(text, true);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await window.puter.ai.chat(text, {
        model: "gpt-4o-mini",
        stream: false,
      });

      const reply = response?.message?.content || "(No response)";
      addMessage(reply.trim(), false);
    } catch (err) {
      addMessage("❌ Error: " + err.message, false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] text-white flex flex-col items-center px-4 py-6 font-sans">
      <h1 className="text-4xl font-bold mb-6 text-center drop-shadow-xl">
        🤖 AI Chat Assistant
      </h1>

      <div className="w-full max-w-2xl bg-[#1f1f3b] rounded-2xl shadow-2xl p-4 flex flex-col h-[80vh] border border-gray-700">
        {/* Chat area */}
        <div className="flex-1 overflow-y-auto space-y-4 p-3 mb-4 custom-scrollbar">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`rounded-xl px-4 py-2 max-w-[75%] text-sm whitespace-pre-wrap shadow-md ${
                  msg.isUser
                    ? "bg-blue-500 text-white"
                    : "bg-gray-500 text-white"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="rounded-xl px-4 py-2 bg-green-500 text-white text-sm max-w-[75%]">
                ⏳ Thinking...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="flex gap-2 items-center">
          <textarea
            rows="1"
            className="flex-1 p-3 rounded-full text-black resize-none focus:outline-none  focus:ring-2 focus:ring-blue-400 shadow-inner  bg-gray-800" 
            placeholder="Type your message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKey}
            disabled={isLoading}
          ></textarea>
          <button
            className={`bg-gradient-to-br from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium px-5 py-2 rounded-full shadow-lg transition disabled:opacity-40 disabled:cursor-not-allowed`}
            onClick={sendMessage}
            disabled={isLoading || !inputValue.trim()}
          >
            🚀 Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
