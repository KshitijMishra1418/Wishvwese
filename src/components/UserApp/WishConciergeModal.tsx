import React, { useState } from "react";
import {
  Sparkles,
  X,
  Send,
  Bot,
  User,
  Loader2,
  Calendar,
  IndianRupee,
} from "lucide-react";

interface WishConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPresetWish?: (wishText: string) => void;
}

export const WishConciergeModal: React.FC<WishConciergeModalProps> = ({
  isOpen,
  onClose,
  onSelectPresetWish,
}) => {
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([
    {
      role: "assistant",
      content:
        "Namaste! I am your WishVerse AI Concierge. Tell me your dream event or requirement—like 'Meri shaadi hai' or 'Home renovation for 3BHK'—and I will craft a complete multi-service breakdown for you!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput("");
    const newMessages = [...messages, { role: "user" as const, content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const res = await fetch("/api/ai/concierge-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.reply) {
          setMessages([...newMessages, { role: "assistant", content: data.reply }]);
        }
      }
    } catch (err) {
      console.warn("Concierge chat error", err);
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content: "I have prepared your request! Click 'Post as Wish' to publish it to relevant verified sellers on WishVerse.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-purple-800/60 rounded-3xl shadow-2xl overflow-hidden text-white my-8 flex flex-col h-[600px]">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-purple-950 via-indigo-950 to-slate-900 border-b border-purple-800/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600/30 border border-purple-500/50 flex items-center justify-center text-yellow-300">
              <Bot className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-1.5">
                <span>WishVerse AI Concierge</span>
                <span className="text-[10px] font-bold bg-purple-900 px-2 py-0.5 rounded text-purple-300">
                  GEMINI 3.6
                </span>
              </h2>
              <p className="text-xs text-purple-200/80">"Bas wish karo, baaki WishVerse karega."</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-950">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-2.5 max-w-[85%] ${
                m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  m.role === "user"
                    ? "bg-purple-600 text-white"
                    : "bg-gradient-to-tr from-purple-600 to-indigo-600 text-yellow-300"
                }`}
              >
                {m.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                  m.role === "user"
                    ? "bg-purple-600 text-white rounded-tr-none"
                    : "bg-slate-900 border border-purple-900/60 text-slate-200 rounded-tl-none space-y-2"
                }`}
              >
                <p className="whitespace-pre-wrap">{m.content}</p>

                {/* Quick Convert Button if assistant output */}
                {m.role === "assistant" && idx > 0 && onSelectPresetWish && (
                  <button
                    onClick={() => {
                      onSelectPresetWish(messages[idx - 1]?.content || m.content);
                      onClose();
                    }}
                    className="mt-2 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-purple-900/80 hover:bg-purple-800 text-purple-200 text-[11px] font-bold border border-purple-700/60"
                  >
                    <Sparkles className="w-3 h-3 text-yellow-300" />
                    <span>Post this as a WishVerse Request</span>
                  </button>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-purple-300 font-mono p-2">
              <Loader2 className="w-4 h-4 animate-spin text-purple-400" />
              <span>AI Concierge analyzing budget and vendor availability...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-3 bg-slate-900 border-t border-purple-900/40 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type e.g. 'Meri shaadi hai' or 'Need a 2-day Goa trip organizer'..."
            className="flex-1 bg-slate-950 border border-purple-900/60 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all disabled:opacity-50 flex items-center gap-1.5"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Ask AI</span>
          </button>
        </form>

      </div>
    </div>
  );
};
