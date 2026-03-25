"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const updatedMessages: Message[] = [
      ...messages,
      { role: "user", content: input },
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      body: JSON.stringify({ messages: updatedMessages.slice(-10) }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();

    setMessages([
      ...updatedMessages,
      { role: "assistant", content: data.reply },
    ]);

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-800 to-gray-700 text-white p-4 flex items-center gap-2">
          <span className="text-lg font-semibold">🤖 AI Digital Twin</span>
        </div>

        {/* Intro Section */}
        <div className="text-center p-6 border-b">

          <h2 className="text-lg font-semibold" style={{ color: "black" }}>
            Hello! I'm Mohamed Amal's Digital Twin
          </h2>
          <p className="text-gray-500 text-sm">
            Ask me anything about his experience & projects
          </p>
        </div>

        {/* Chat Area */}
        <div className="h-80 overflow-y-auto p-4 space-y-3 bg-gray-50">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-2xl max-w-xs text-sm text-gray-700 ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-white border"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {loading && <p className="text-sm text-gray-400">Typing...</p>}
        </div>

        {/* Input */}
        <div className="p-3 border-t flex gap-2">
          <input
            className="flex-1 border rounded-xl px-4 py-2 outline-none text-gray-700"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            onClick={sendMessage}
            className="bg-gray-800 text-white px-4 rounded-xl hover:bg-gray-700"
          >
            ➤
          </button>
        </div>
      </div>
    </main>
  );
}