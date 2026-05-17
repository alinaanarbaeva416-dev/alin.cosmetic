import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Sparkles, User, Bot, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useLanguage } from "../LanguageContext";

export function AIConsultant() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const { t, language } = useLanguage();

  const handleSend = async () => {
    if (!query.trim()) return;

    const userMessage = query;
    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setQuery("");
    setLoading(true);

    try {
      const response = await fetch("/api/beauty-consultant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: userMessage, lang: language }),
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || t.errorServer);
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "ai", text: data.text || data.error || t.errorGeneric }]);
    } catch (error) {
      let errorMsg = t.errorGeneric;
      if (error instanceof Error) {
        if (error.message.includes("Failed to fetch")) {
          errorMsg = t.errorNetwork;
        } else {
          errorMsg = error.message;
        }
      }
      setMessages((prev) => [...prev, { role: "ai", text: `⚠️ ${errorMsg}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-8 right-8 z-50">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-2xl shadow-rose-500/20 glass border-white/60"
        >
          <Sparkles className="w-8 h-8" />
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-28 right-8 w-[90vw] md:w-[400px] h-[600px] glass rounded-[40px] z-50 flex flex-col overflow-hidden border-white/60"
          >
            <div className="p-6 border-b border-white/40 flex items-center justify-between bg-white/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-rose-600" />
                </div>
                <div>
                  <h3 className="font-display font-black text-rose-950 uppercase tracking-tighter">{t.aiConsultant}</h3>
                  <p className="text-[10px] font-bold text-rose-900/40 uppercase tracking-widest">{t.online}</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-rose-900/40 hover:text-rose-900 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide bg-white/10">
              {messages.length === 0 && (
                <div className="text-center mt-20 space-y-4">
                  <Sparkles className="w-12 h-12 text-rose-500/30 mx-auto" />
                  <p className="text-rose-900/60 font-serif italic text-lg leading-tight">
                    {t.aiPrompt}
                  </p>
                </div>
              )}
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: m.role === "user" ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-4 rounded-[24px] ${
                      m.role === "user" ? "bg-rose-600 text-white rounded-tr-none shadow-lg shadow-rose-200/50" : "bg-white/60 text-rose-950 rounded-tl-none border border-white/80 shadow-sm"
                    }`}
                  >
                    <div className="markdown-body prose prose-rose prose-sm">
                      <ReactMarkdown>{m.text}</ReactMarkdown>
                    </div>
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white/60 p-4 rounded-[24px] rounded-tl-none animate-pulse border border-white/80">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-rose-300 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-rose-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-2 h-2 bg-rose-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 bg-white/20 border-t border-white/40">
              <div className="flex gap-2 bg-white/40 rounded-[24px] p-2 border border-white/60">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder={t.writeQuestion}
                  className="flex-1 bg-transparent border-none focus:ring-0 text-rose-950 placeholder:text-rose-900/30 px-3 py-2 outline-none font-medium"
                />
                <button
                  onClick={handleSend}
                  disabled={loading}
                  className="bg-rose-600 hover:bg-rose-700 p-2 rounded-2xl text-white transition-colors shadow-lg shadow-rose-200/50"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
