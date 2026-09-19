"use client";

import { useEffect, useRef, useState } from "react";
import { HiX, HiPaperAirplane } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";
import ChatAvatar from "./ChatAvatar";
import { getReply, getGreeting, waHandoffLink } from "@/lib/chatEngine";

let idCounter = 0;
const nextId = () => `m${Date.now()}_${idCounter++}`;

// Roughly simulate human typing speed so replies don't feel instant/robotic,
// but never make the visitor wait too long.
function typingDelay(text) {
  const base = 450;
  const perChar = 14;
  return Math.min(base + text.length * perChar, 2200);
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const scrollRef = useRef(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, open]);

  useEffect(() => {
    if (open && !initialized.current) {
      initialized.current = true;
      setIsTyping(true);
      const t = setTimeout(() => {
        const greeting = getGreeting();
        setMessages([
          {
            id: nextId(),
            role: "bot",
            text: greeting.text,
            quickReplies: greeting.quickReplies,
          },
        ]);
        setIsTyping(false);
      }, 700);
      return () => clearTimeout(t);
    }
  }, [open]);

  // Subtle proactive nudge after a delay, only once, if the visitor hasn't opened the chat.
  useEffect(() => {
    const t = setTimeout(() => {
      if (!initialized.current) setHasUnread(true);
    }, 15000);
    return () => clearTimeout(t);
  }, []);

  function sendMessage(text) {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg = { id: nextId(), role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const reply = getReply(trimmed, messages);
    const delay = typingDelay(reply.text);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          role: "bot",
          text: reply.text,
          quickReplies: reply.quickReplies,
          whatsapp: reply.whatsapp,
          context: trimmed,
        },
      ]);
    }, delay);
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendMessage(input);
  }

  function toggleOpen() {
    setOpen((v) => !v);
    setHasUnread(false);
  }

  return (
    <>
      {/* Floating launcher */}
      <button
        onClick={toggleOpen}
        aria-label={open ? "Close chat" : "Open chat with Amara"}
        className="fixed bottom-5 right-5 z-[60] w-16 h-16 rounded-full bg-forest shadow-xl shadow-black/20 flex items-center justify-center transition-transform hover:scale-105 border border-gold/40"
      >
        {open ? (
          <HiX className="w-6 h-6 text-cream" />
        ) : (
          <>
            <ChatAvatar className="w-full h-full rounded-full" />
            {hasUnread && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-gold border-2 border-cream animate-pulse" />
            )}
          </>
        )}
      </button>

      {/* Chat panel */}
      <div
        className={`fixed z-[59] bottom-24 right-5 w-[92vw] max-w-sm h-[70vh] max-h-[560px] bg-cream rounded-2xl shadow-2xl shadow-black/30 border border-ink/10 flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right ${
          open ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="bg-forest text-cream px-4 py-4 flex items-center gap-3 shrink-0">
          <ChatAvatar className="w-11 h-11 rounded-full shrink-0" />
          <div className="min-w-0">
            <p className="font-display text-lg leading-tight">Amara</p>
            <p className="text-[11px] text-cream/70 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
              FTM Elite Services · Virtual Concierge
            </p>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-cream">
          {messages.map((m) => (
            <div key={m.id}>
              <div className={`flex items-end gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "bot" && <ChatAvatar className="w-7 h-7 rounded-full shrink-0 mb-1" />}
                <div
                  className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-forest text-cream rounded-br-sm"
                      : "bg-white text-ink rounded-bl-sm border border-ink/10"
                  }`}
                >
                  {m.text}
                </div>
              </div>

              {m.role === "bot" && m.whatsapp && (
                <div className="mt-2 ml-9">
                  <a
                    href={waHandoffLink(m.context)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] text-white text-xs font-medium px-4 py-2.5 rounded-full hover:brightness-95 transition"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    Continue on WhatsApp
                  </a>
                </div>
              )}

              {m.role === "bot" && m.quickReplies && m.quickReplies.length > 0 && (
                <div className="mt-2 ml-9 flex flex-wrap gap-2">
                  {m.quickReplies.map((q) => (
                    <button
                      key={q}
                      onClick={() => sendMessage(q)}
                      className="text-xs px-3 py-1.5 rounded-full border border-gold/50 text-forest hover:bg-gold/10 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex items-end gap-2 justify-start">
              <ChatAvatar className="w-7 h-7 rounded-full shrink-0 mb-1" />
              <div className="bg-white border border-ink/10 rounded-2xl rounded-bl-sm px-4 py-3">
                <span className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone/60 animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-stone/60 animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-stone/60 animate-bounce" />
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="shrink-0 border-t border-ink/10 bg-white px-3 py-3 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message…"
            className="flex-1 text-sm px-3 py-2.5 rounded-full bg-cream border border-ink/10 outline-none focus:border-gold/60 transition-colors"
          />
          <button
            type="submit"
            aria-label="Send message"
            disabled={!input.trim()}
            className="w-10 h-10 rounded-full bg-gold text-forest-dark flex items-center justify-center shrink-0 disabled:opacity-40 hover:bg-gold-light transition-colors"
          >
            <HiPaperAirplane className="w-4 h-4 rotate-90" />
          </button>
        </form>
      </div>
    </>
  );
}
