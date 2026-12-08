"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";

type Conversation = {
  id: string;
  email: string;
  name: string;
  subject: string | null;
  created_at: string;
  updated_at: string;
  status: "open" | "closed";
  unread: boolean;
};

type Message = {
  id: string;
  conversation_id: string;
  content: string;
  sender: "client" | "admin";
  created_at: string;
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selected, setSelected] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const fetchConversations = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/conversations", {
        headers: { Authorization: `Bearer ${password}` },
      });
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setConversations(data);
    } catch {
      setError("Failed to load conversations");
    }
    setLoading(false);
  }, [password]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/conversations", {
      headers: { Authorization: `Bearer ${password}` },
    });
    if (res.ok) {
      setAuthenticated(true);
      const data = await res.json();
      setConversations(data);
    } else {
      setError("Invalid password");
    }
  };

  const selectConversation = async (conv: Conversation) => {
    setSelected(conv);
    setMessages([]);
    setReply("");
    try {
      const res = await fetch(`/api/admin/conversations/${conv.id}`, {
        headers: { Authorization: `Bearer ${password}` },
      });
      if (res.ok) {
        const data = await res.json();
        setMessages(data.messages);
        setConversations((prev) =>
          prev.map((c) => (c.id === conv.id ? { ...c, unread: false } : c))
        );
      }
    } catch {
      setError("Failed to load messages");
    }
  };

  const goBack = () => {
    setSelected(null);
    setMessages([]);
    setReply("");
  };

  const sendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !reply.trim()) return;
    setSending(true);
    try {
      const res = await fetch(`/api/admin/conversations/${selected.id}/reply`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${password}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content: reply }),
      });
      if (res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            conversation_id: selected.id,
            content: reply,
            sender: "admin",
            created_at: new Date().toISOString(),
          },
        ]);
        setReply("");
        fetchConversations();
      } else {
        setError("Failed to send reply");
      }
    } catch {
      setError("Failed to send reply");
    }
    setSending(false);
  };

  const toggleStatus = async () => {
    if (!selected) return;
    const newStatus = selected.status === "open" ? "closed" : "open";
    await fetch(`/api/admin/conversations/${selected.id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${password}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status: newStatus }),
    });
    setSelected({ ...selected, status: newStatus });
    setConversations((prev) =>
      prev.map((c) => (c.id === selected.id ? { ...c, status: newStatus } : c))
    );
  };

  useEffect(() => {
    if (authenticated) {
      const interval = setInterval(fetchConversations, 30000);
      return () => clearInterval(interval);
    }
  }, [authenticated, fetchConversations]);

  // Login screen
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold">
              <span className="text-white">Glow</span>
              <span className="bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-500 bg-clip-text text-transparent">
                Give
              </span>
            </h1>
            <p className="text-white/50 mt-2">Admin Dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20"
            />
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-violet-500 rounded-xl text-white font-semibold hover:opacity-90 transition-opacity"
            >
              Login
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  // Dashboard
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col md:flex-row">
      {/* Sidebar - Conversations list */}
      <div
        className={`${
          selected ? "hidden md:flex" : "flex"
        } w-full md:w-80 border-r border-white/10 flex-col h-screen md:h-auto`}
      >
        <div className="p-4 border-b border-white/10">
          <h1 className="text-xl font-bold">
            <span className="text-white">Glow</span>
            <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
              Give
            </span>
            <span className="text-white/50 font-normal ml-2 text-sm">Inbox</span>
          </h1>
        </div>

        <div className="flex-1 overflow-y-auto">
          {loading && conversations.length === 0 ? (
            <div className="p-4 text-white/50">Loading...</div>
          ) : conversations.length === 0 ? (
            <div className="p-4 text-white/50">No conversations yet</div>
          ) : (
            conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => selectConversation(conv)}
                className={`w-full p-4 text-left border-b border-white/5 hover:bg-white/5 transition-colors ${
                  selected?.id === conv.id ? "bg-white/10" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  {conv.unread && (
                    <span className="w-2 h-2 mt-2 rounded-full bg-cyan-400 flex-shrink-0" />
                  )}
                  <div className={conv.unread ? "" : "ml-5"}>
                    <div className="flex items-center gap-2">
                      <span className="font-medium truncate">{conv.name}</span>
                      {conv.status === "closed" && (
                        <span className="text-xs px-1.5 py-0.5 rounded bg-white/10 text-white/50">
                          closed
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-white/50 truncate">
                      {conv.subject || conv.email}
                    </p>
                    <p className="text-xs text-white/30 mt-1">
                      {new Date(conv.updated_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Main - Conversation view */}
      <div
        className={`${
          selected ? "flex" : "hidden md:flex"
        } flex-1 flex-col h-screen md:h-auto`}
      >
        <AnimatePresence mode="wait">
          {selected ? (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col"
            >
              {/* Header */}
              <div className="p-4 border-b border-white/10 flex items-center gap-3">
                {/* Back button (mobile) */}
                <button
                  onClick={goBack}
                  className="md:hidden p-2 -ml-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
                <div className="flex-1 min-w-0">
                  <h2 className="font-semibold truncate">{selected.name}</h2>
                  <p className="text-sm text-white/50 truncate">{selected.email}</p>
                </div>
                <button
                  onClick={toggleStatus}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex-shrink-0 ${
                    selected.status === "open"
                      ? "bg-green-500/20 text-green-400 hover:bg-green-500/30"
                      : "bg-white/10 text-white/50 hover:bg-white/20"
                  }`}
                >
                  <span className="hidden sm:inline">
                    {selected.status === "open" ? "Mark Closed" : "Reopen"}
                  </span>
                  <span className="sm:hidden">
                    {selected.status === "open" ? "Close" : "Open"}
                  </span>
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`max-w-[85%] md:max-w-[70%] ${
                      msg.sender === "admin" ? "ml-auto" : ""
                    }`}
                  >
                    <div
                      className={`p-3 md:p-4 rounded-2xl ${
                        msg.sender === "admin"
                          ? "bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-500/20"
                          : "bg-white/5 border border-white/10"
                      }`}
                    >
                      <p className="whitespace-pre-wrap text-sm md:text-base">{msg.content}</p>
                    </div>
                    <p className="text-xs text-white/30 mt-1 px-2">
                      {msg.sender === "admin" ? "You" : selected.name} •{" "}
                      {new Date(msg.created_at).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>

              {/* Reply form */}
              <form
                onSubmit={sendReply}
                className="p-3 md:p-4 border-t border-white/10"
              >
                <div className="flex gap-2 md:gap-3">
                  <textarea
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    placeholder="Type your reply..."
                    rows={2}
                    className="flex-1 px-3 md:px-4 py-2 md:py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-cyan-500/50 resize-none text-sm md:text-base"
                  />
                  <button
                    type="submit"
                    disabled={sending || !reply.trim()}
                    className="px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-cyan-500 to-violet-500 rounded-xl text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed self-end"
                  >
                    {sending ? "..." : "Send"}
                  </button>
                </div>
              </form>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex items-center justify-center text-white/30"
            >
              <div className="text-center">
                <svg
                  className="w-16 h-16 mx-auto mb-4 opacity-50"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <p>Select a conversation</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {error && (
        <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-auto px-4 py-2 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-sm">
          {error}
          <button onClick={() => setError("")} className="ml-2">
            ×
          </button>
        </div>
      )}
    </div>
  );
}
