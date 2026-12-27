import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSend,
  FiX,
  FiMinus,
  FiTrash2,
  FiAlertCircle,
  FiMaximize2,
} from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi";

const WELCOME_MESSAGE = {
  id: "welcome",
  role: "model",
  text: "Hi! I'm Akib's AI assistant. Feel free to ask me anything about his projects, skills, experience, education, or career journey.",
};

const SUGGESTED_QUESTIONS = [
  "Tell me about your projects.",
  "What is your experience?",
  "What technologies does Akib know?",
  "Tell me about his education.",
  "Is he open to internship opportunities?",
];

function renderInlineBold(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function renderFormattedMessage(text) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1.5">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;

        const bulletMatch = trimmed.match(/^(?:[-*])\s+(.*)$/);
        if (bulletMatch) {
          return (
            <div key={idx} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
              <span className="flex-1">{renderInlineBold(bulletMatch[1])}</span>
            </div>
          );
        }

        return <p key={idx}>{renderInlineBold(line)}</p>;
      })}
    </div>
  );
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showTooltip, setShowTooltip] = useState(false);

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen, isMinimized]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      setTimeout(() => textareaRef.current?.focus(), 180);
    }
  }, [isOpen, isMinimized]);

  const sendMessage = async (rawText) => {
    const trimmed = (rawText ?? input).trim();
    if (!trimmed || isLoading) return;

    if (trimmed.length > 500) {
      setError("Please keep your question under 500 characters.");
      return;
    }

    setError("");
    const userMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    const historyPayload = messages
      .filter((m) => m.id !== "welcome")
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMessage]);
    if (rawText === undefined) setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Unable to get a response right now.");
      }

      const aiMessage = {
        id: `model-${Date.now()}`,
        role: "model",
        text: data.reply,
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      setError(
        err?.message || "Something went wrong. Please try again in a moment."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleClearChat = () => {
    if (isLoading) return;
    setMessages([WELCOME_MESSAGE]);
    setError("");
  };

  const handleToggleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
      setIsMinimized(false);
    } else if (isMinimized) {
      setIsMinimized(false);
    } else {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && !isMinimized && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-x-3 bottom-20 z-50 flex max-h-[75vh] flex-col overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#080a10]/95 shadow-[0_24px_64px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:inset-x-auto sm:bottom-24 sm:right-6 sm:h-[520px] sm:w-[390px]"
            role="dialog"
            aria-label="Akib AI Assistant"
          >
            {/* Header */}
            <div className="relative flex items-center justify-between gap-3 border-b border-white/10 bg-gradient-to-r from-cyan-500/15 via-violet-500/15 to-purple-500/15 px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 via-violet-500 to-purple-600 text-white shadow-[0_0_18px_rgba(34,211,238,0.35)]">
                  <HiOutlineSparkles size={18} />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-sm font-bold text-white [background-image:none]">
                    Akib AI Assistant
                  </h3>
                  <p className="truncate text-[11px] text-cyan-300/90">
                    Ask me anything about my portfolio!
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={handleClearChat}
                  title="Clear chat"
                  aria-label="Clear chat"
                  className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <FiTrash2 size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsMinimized(true)}
                  title="Minimize"
                  aria-label="Minimize chat"
                  className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <FiMinus size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close"
                  aria-label="Close chat"
                  className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <FiX size={16} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex items-end gap-2 ${
                      isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    {!isUser && (
                      <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-cyan-400/30 bg-gradient-to-br from-cyan-400/20 to-violet-500/20 text-cyan-300">
                        <HiOutlineSparkles size={13} />
                      </div>
                    )}
                    <div
                      className={`max-w-[82%] break-words rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                        isUser
                          ? "whitespace-pre-wrap rounded-br-sm border border-cyan-400/35 bg-gradient-to-r from-cyan-500/25 to-violet-500/25 text-white"
                          : "rounded-bl-sm border border-white/10 bg-white/[0.04] text-slate-200"
                      }`}
                    >
                      {isUser ? msg.text : renderFormattedMessage(msg.text)}
                    </div>
                  </div>
                );
              })}

              {/* Suggested Questions */}
              {messages.length === 1 && !isLoading && (
                <div className="pt-1">
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                    Suggested questions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => sendMessage(q)}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-left text-xs text-slate-300 transition-colors hover:border-cyan-400/45 hover:bg-cyan-400/10 hover:text-white"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex items-end gap-2">
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-cyan-400/30 bg-gradient-to-br from-cyan-400/20 to-violet-500/20 text-cyan-300">
                    <HiOutlineSparkles size={13} />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.04] px-4 py-3">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400 [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-400 [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-purple-400" />
                  </div>
                </div>
              )}

              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                  <FiAlertCircle className="mt-0.5 shrink-0" size={14} />
                  <span>{error}</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-white/10 bg-[#07090f]/90 p-3">
              <div className="flex items-end gap-2">
                <textarea
                  ref={textareaRef}
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about Akib's projects, skills..."
                  disabled={isLoading}
                  className="max-h-24 min-h-[40px] flex-1 resize-none rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={() => sendMessage()}
                  disabled={isLoading || !input.trim()}
                  aria-label="Send message"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 via-violet-500 to-purple-600 text-white shadow-[0_0_16px_rgba(34,211,238,0.28)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FiSend size={16} />
                </button>
              </div>
              <p className="mt-1.5 text-[10px] text-slate-500">
                Press Enter to send • Shift+Enter for new line
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimized Pill */}
      <AnimatePresence>
        {isOpen && isMinimized && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-20 right-5 z-50 flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-[#090b12]/95 py-2 pl-3 pr-2 shadow-[0_12px_32px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:bottom-24 sm:right-6"
          >
            <button
              type="button"
              onClick={() => setIsMinimized(false)}
              className="flex items-center gap-2 text-xs font-semibold text-white"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-cyan-400 via-violet-500 to-purple-600 text-white">
                <HiOutlineSparkles size={13} />
              </span>
              <span>Akib AI Assistant</span>
              <FiMaximize2 size={13} className="text-cyan-400" />
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="grid h-6 w-6 place-items-center rounded-full text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <FiX size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button (stacked safely above ScrollToTop at bottom-6 right-6) */}
      {!(isOpen && isMinimized) && (
        <div className="fixed bottom-20 right-5 z-50 flex items-center gap-2.5 sm:right-6">
          <AnimatePresence>
            {showTooltip && !isOpen && (
              <motion.span
                initial={{ opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 6 }}
                className="hidden whitespace-nowrap rounded-lg border border-cyan-400/30 bg-[#090b12]/95 px-3 py-1.5 text-xs font-medium text-cyan-200 shadow-lg backdrop-blur sm:inline-block"
              >
                Chat with AI
              </motion.span>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={handleToggleOpen}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            aria-label="Chat with AI"
            className="group relative grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-cyan-400 via-violet-500 to-purple-600 text-white shadow-[0_0_24px_rgba(139,92,246,0.45)] transition-transform duration-200 hover:scale-105"
          >
            {!isOpen && (
              <span
                aria-hidden="true"
                className="absolute inset-0 animate-ping rounded-full bg-cyan-400/35 [animation-duration:2.6s]"
              />
            )}
            <span className="relative">
              {isOpen && !isMinimized ? (
                <FiX size={20} />
              ) : (
                <HiOutlineSparkles size={22} />
              )}
            </span>
          </button>
        </div>
      )}
    </>
  );
}
