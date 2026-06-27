import { useState, useRef, useEffect } from "react";
import {  X, Send } from "lucide-react";
import { askAI } from "../ai/gemi";

export default function AIChatbot({ isOpen, onClose })  {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "👋 Hi! I'm Sanjana's AI Assistant. Ask me anything about her projects, skills or experience."
    }
  ]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: userMessage,
      },
    ]);

    setInput("");
    setLoading(true);

    try {
      const reply = await askAI(userMessage);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: reply,
        },
      ]);
    } catch  {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "❌ Something went wrong.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}

     

      {/* Chat Window */}

      {isOpen && (
        <div
          className="fixed top-20 right-6
          w-[360px]
          h-[550px]
          rounded-3xl
          bg-[#0b1020]/90
          backdrop-blur-xl
          border border-cyan-500/20
          shadow-2xl
          flex
          flex-col
          overflow-hidden
          z-50"
        >
          {/* Header */}

          <div
            className="p-4
            border-b border-white/10
            bg-gradient-to-r
            from-cyan-500/20
            to-purple-500/20"
          >
           <div className="flex justify-between items-center">

    <div>
        <h2 className="text-white font-bold text-lg">
            🤖 Sanjana AI
        </h2>

        <p className="text-xs text-gray-300">
            Ask me anything...
        </p>
    </div>

    <button
        onClick={onClose}
        className="text-white hover:text-cyan-400"
    >
        <X size={22}/>
    </button>

</div>
          </div>

          {/* Messages */}

          <div className="flex-1 overflow-y-auto p-4 space-y-4">

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  msg.role === "user"
                    ? "ml-auto bg-cyan-500 text-black"
                    : "bg-white/10 text-white"
                }`}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="bg-white/10 text-white p-3 rounded-2xl w-fit">
                AI is typing...
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}

          <div className="p-3 border-t border-white/10 flex gap-2">

            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Ask anything..."
              className="flex-1
              rounded-xl
              bg-white/10
              px-4
              py-2
              text-white
              outline-none"
            />

            <button
              onClick={sendMessage}
              className="w-12 rounded-xl
              bg-cyan-500
              flex justify-center items-center"
            >
              <Send size={18} />
            </button>

          </div>

        </div>
      )}
    </>
  );
}