import React, { useEffect, useRef, useState, useMemo } from "react";
import {
  Trash2,
  Send,
  Plus,
  MessageSquare,
  Sparkles,
  Bot,
  Copy,
  Check,
  ArrowLeft,
  Menu,
  X,
  Code,
  Flame,
  Lightbulb,
  Cpu,
  Search,
  Download,
  ThumbsUp,
  ThumbsDown,
  Edit2,
  Key,
  AlertTriangle,
  RotateCcw,
  PanelLeftClose,
  PanelLeftOpen
} from "lucide-react";
import { Link } from "react-router";
import { useSelector } from "react-redux";
import AiMessageFormatter from "../components/AiMessageFormatter";
import GeminiApiKeyModal from "../components/GeminiApiKeyModal";
import { getStoredApiKey, getStoredModel, sendGeminiMessage } from "../utils/geminiService";

const SUGGESTIONS = [
  {
    icon: Flame,
    title: "Sliding Window Pattern",
    prompt: "Explain the variable-size sliding window pattern with a clean algorithmic template.",
  },
  {
    icon: Code,
    title: "Two Pointers vs Fast-Slow",
    prompt: "Compare Two Pointers and Fast-Slow Pointers. When should each be chosen in DSA interviews?",
  },
  {
    icon: Cpu,
    title: "Big-O Time Complexity",
    prompt: "How do I systematically analyze the time and space complexity of recursive divide-and-conquer algorithms?",
  },
  {
    icon: Lightbulb,
    title: "Dynamic Programming 101",
    prompt: "What is the step-by-step framework to transition from recursion to memoization and tabulation?",
  },
];

const FOLLOW_UPS = [
  "💡 Can you explain the intuition more simply?",
  "⚡ What is the optimal time and space complexity?",
  "⚠️ What are tricky edge cases to watch out for?",
  "🔄 Show solution in C++ and Python",
];

const AskAi = () => {
  const { user } = useSelector((state) => state.auth);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingChatId, setEditingChatId] = useState(null);
  const [editTitleText, setEditTitleText] = useState("");
  const [copiedId, setCopiedId] = useState(null);
  const [feedbackState, setFeedbackState] = useState({});

  // API Key management
  const [hasApiKey, setHasApiKey] = useState(false);
  const [activeModel, setActiveModel] = useState("gemini-2.5-flash");
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);

  const textareaRef = useRef(null);
  const responseRef = useRef(null);

  // Check stored API key on mount
  useEffect(() => {
    const key = getStoredApiKey();
    setHasApiKey(Boolean(key));
    setActiveModel(getStoredModel());
  }, []);

  // Load chats from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("cg_bulk_chats");
      if (saved) {
        const parsed = JSON.parse(saved);
        setConversations(parsed);
        if (parsed.length > 0) setActiveId(parsed[0].id);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Save chats
  useEffect(() => {
    localStorage.setItem("cg_bulk_chats", JSON.stringify(conversations));
  }, [conversations]);

  // Auto-scroll
  useEffect(() => {
    if (responseRef.current) {
      responseRef.current.scrollTop = responseRef.current.scrollHeight;
    }
  }, [conversations, loading]);

  const activeChat = conversations.find((item) => item.id === activeId);

  // Filter conversations
  const filteredConversations = useMemo(() => {
    if (!searchQuery.trim()) return conversations;
    return conversations.filter((c) =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [conversations, searchQuery]);

  const createNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: "New Conversation",
      messages: [],
      createdAt: new Date().toISOString(),
    };
    setConversations((prev) => [newChat, ...prev]);
    setActiveId(newChat.id);
    setQuestion("");
    setSidebarOpen(false);
  };

  const deleteChat = (id) => {
    const filtered = conversations.filter((c) => c.id !== id);
    setConversations(filtered);
    if (activeId === id) {
      setActiveId(filtered[0]?.id || null);
    }
  };

  const handleSaveTitle = (id) => {
    if (!editTitleText.trim()) {
      setEditingChatId(null);
      return;
    }
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title: editTitleText.trim() } : c))
    );
    setEditingChatId(null);
  };

  const handleCopyMessage = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedId(idx);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleExportChat = () => {
    if (!activeChat || activeChat.messages.length === 0) return;
    const content = activeChat.messages
      .map(
        (m) =>
          `### ${m.role === "user" ? "User" : "CoffeeWithCode AI"}\n\n${m.text}\n`
      )
      .join("\n---\n\n");

    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(activeChat.title || "chat").replace(/[^a-zA-Z0-9]/g, "_")}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFeedback = (idx, type) => {
    setFeedbackState((prev) => ({
      ...prev,
      [idx]: prev[idx] === type ? null : type,
    }));
  };

  const handleAsk = async (customQ) => {
    const msg = (customQ || question).trim();
    if (!msg || loading) return;

    // Check if user has provided API key
    const currentKey = getStoredApiKey();
    if (!currentKey) {
      setIsKeyModalOpen(true);
      return;
    }

    let chatId = activeId;
    if (!chatId) {
      const newChat = {
        id: Date.now(),
        title: msg.length > 28 ? msg.slice(0, 28) + "..." : msg,
        messages: [],
        createdAt: new Date().toISOString(),
      };
      setConversations((prev) => [newChat, ...prev]);
      setActiveId(newChat.id);
      chatId = newChat.id;
    }

    setLoading(true);
    setQuestion("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "42px";
    }

    const currentChat = conversations.find((c) => c.id === chatId);
    const historyPayload = (currentChat?.messages || [])
      .filter((m) => !m.isError)
      .map((m) => ({
        role: m.role,
        content: m.text,
      }));

    // Add user message + AI loading placeholder
    setConversations((prev) =>
      prev.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              title:
                chat.messages.length === 0
                  ? msg.length > 28
                    ? msg.slice(0, 28) + "..."
                    : msg
                  : chat.title,
              messages: [
                ...chat.messages,
                { role: "user", text: msg, createdAt: new Date() },
                { role: "ai", text: "", loading: true, createdAt: new Date() },
              ],
            }
          : chat
      )
    );

    try {
      // Direct call using user's personal key & model — zero backend usage
      const reply = await sendGeminiMessage({
        apiKey: currentKey,
        model: getStoredModel(),
        message: msg,
        history: historyPayload,
        systemInstruction:
          "You are CoffeeWithCode AI, a minimalist and expert DSA tutor. Help the user understand algorithms, solve bugs, and master time/space complexities with clean code snippets.",
      });

      setConversations((prev) =>
        prev.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: chat.messages.map((m, index, arr) =>
                  index === arr.length - 1
                    ? { role: "ai", text: reply, loading: false }
                    : m
                ),
              }
            : chat
        )
      );
    } catch (err) {
      console.error("Gemini Error:", err);

      let errorText =
        "Sorry, I encountered an issue while generating a response. Please check your network or try again.";
      let isQuota = Boolean(err.isQuota);
      let isInvalidKey = Boolean(err.isInvalidKey);

      if (isQuota) {
        errorText =
          "⚠️ Gemini API Limit Exceeded: Aapka Gemini API quota/limit khatam ho chuka hai (Rate limit / Quota Exhausted). Kripya thoda wait karein ya nayi Gemini API key add karein.";
      } else if (isInvalidKey) {
        errorText =
          "⚠️ API Key Invalid / Expired: Di gayi Gemini API key active nahi hai. Kripya Google AI Studio se nayi key enter karein.";
      }

      setConversations((prev) =>
        prev.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: chat.messages.map((m, index, arr) =>
                  index === arr.length - 1
                    ? {
                        role: "ai",
                        text: errorText,
                        loading: false,
                        isError: true,
                        isQuota,
                        isInvalidKey,
                      }
                    : m
                ),
              }
            : chat
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const autoResize = (e) => {
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 140) + "px";
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAsk();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-(--bg-main) text-(--text-main) overflow-hidden font-sans">
      {/* Gemini API Key Modal */}
      <GeminiApiKeyModal
        isOpen={isKeyModalOpen}
        onClose={() => setIsKeyModalOpen(false)}
        onKeySaved={({ key, model }) => {
          setHasApiKey(Boolean(key));
          if (model) setActiveModel(model);
        }}
      />

      {/* Top Navbar */}
      <header className="h-13 border-b border-(--base-border) bg-(--bg-head) px-4 flex items-center justify-between z-20 shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-1.5 rounded-lg border border-(--base-border) text-slate-400 hover:text-white"
            title="Menu"
          >
            <Menu size={15} />
          </button>

          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden md:flex p-1.5 rounded-lg border border-(--base-border) text-slate-400 hover:text-white transition"
            title={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {sidebarCollapsed ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}
          </button>

          <Link
            to="/practice"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition"
          >
            <ArrowLeft size={13} /> Practice
          </Link>

          <div className="h-4 w-[1px] bg-slate-800 hidden sm:block" />

          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center">
              <Sparkles size={13} />
            </div>
            <span className="text-xs font-semibold text-white tracking-wide">
              CoffeeWithCode AI
            </span>
          </div>
        </div>

        {/* Right Nav: API Key Switcher & New Chat */}
        <div className="flex items-center gap-2">
          {/* API Key Status Button */}
          <button
            onClick={() => setIsKeyModalOpen(true)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
              hasApiKey
                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/15"
                : "bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20 animate-pulse"
            }`}
            title="Manage your Gemini API Key & Model"
          >
            <Key size={12} />
            <span className="hidden sm:inline">
              {hasApiKey ? activeModel : "Add Gemini Key"}
            </span>
            <span className={`w-1.5 h-1.5 rounded-full ${hasApiKey ? "bg-emerald-400" : "bg-amber-400"}`} />
          </button>

          {activeChat && activeChat.messages.length > 0 && (
            <button
              onClick={handleExportChat}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-(--base-border) bg-(--bg-card1) hover:bg-(--bg-card2) text-slate-300 hover:text-white text-xs transition"
              title="Export Conversation"
            >
              <Download size={12} />
              <span>Export</span>
            </button>
          )}

          <button
            onClick={createNewChat}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-medium shadow-sm transition active:scale-95"
          >
            <Plus size={13} />
            <span className="hidden sm:inline">New</span>
          </button>
        </div>
      </header>

      {/* Main split */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Mobile backdrop */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 z-30 md:hidden backdrop-blur-xs"
          />
        )}

        {/* Sidebar History */}
        <aside
          className={`fixed md:static inset-y-0 left-0 z-40 border-r border-(--base-border) bg-(--bg-card3) flex flex-col transition-all duration-200 ${
            sidebarCollapsed ? "md:w-0 md:opacity-0 md:pointer-events-none" : "w-64 md:w-64"
          } ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
        >
          {/* Sidebar Top */}
          <div className="p-2.5 border-b border-(--base-border) space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Chats ({conversations.length})
              </span>
              <button
                onClick={() => setSidebarOpen(false)}
                className="md:hidden text-slate-400 hover:text-white p-1"
              >
                <X size={14} />
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search
                size={12}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0c101a] border border-(--base-border) rounded-lg pl-7 pr-2 py-1 text-xs text-slate-200 placeholder-slate-500 outline-none focus:border-orange-500/60"
              />
            </div>
          </div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1 no-scrollbar">
            {filteredConversations.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-500">
                {searchQuery ? "No chats found." : "No past chats."}
              </div>
            ) : (
              filteredConversations.map((chat) => (
                <div
                  key={chat.id}
                  onClick={() => {
                    setActiveId(chat.id);
                    setSidebarOpen(false);
                  }}
                  className={`group relative flex items-center justify-between px-2.5 py-2 rounded-lg cursor-pointer text-xs transition border ${
                    activeId === chat.id
                      ? "bg-[#161c2b] text-white border-orange-500/30"
                      : "text-slate-400 hover:text-slate-200 hover:bg-[#121622] border-transparent"
                  }`}
                >
                  {editingChatId === chat.id ? (
                    <div
                      className="flex items-center gap-1 w-full"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <input
                        type="text"
                        value={editTitleText}
                        onChange={(e) => setEditTitleText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleSaveTitle(chat.id);
                          if (e.key === "Escape") setEditingChatId(null);
                        }}
                        autoFocus
                        className="w-full bg-[#0a0d14] border border-orange-500/50 rounded px-1.5 py-0.5 text-xs text-white outline-none"
                      />
                      <button
                        onClick={() => handleSaveTitle(chat.id)}
                        className="text-emerald-400 hover:text-emerald-300 p-0.5"
                      >
                        <Check size={12} />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 truncate pr-2 flex-1">
                        <MessageSquare
                          size={13}
                          className={`shrink-0 ${
                            activeId === chat.id ? "text-orange-400" : "text-slate-500"
                          }`}
                        />
                        <span className="truncate">{chat.title || "Conversation"}</span>
                      </div>

                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition shrink-0">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingChatId(chat.id);
                            setEditTitleText(chat.title);
                          }}
                          className="p-1 text-slate-500 hover:text-slate-200"
                          title="Rename"
                        >
                          <Edit2 size={11} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteChat(chat.id);
                          }}
                          className="p-1 text-slate-500 hover:text-rose-400"
                          title="Delete"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        </aside>

        {/* Chat Main Area */}
        <div className="flex-1 flex flex-col overflow-hidden bg-[#0a0d14]">
          {/* Missing API Key Alert Banner if not configured */}
          {!hasApiKey && (
            <div className="px-4 py-2 bg-amber-500/10 border-b border-amber-500/20 flex items-center justify-between text-xs text-amber-300 shrink-0">
              <div className="flex items-center gap-2">
                <AlertTriangle size={14} className="shrink-0" />
                <span>
                  Please enter your Gemini API key to activate AI responses directly.
                </span>
              </div>
              <button
                onClick={() => setIsKeyModalOpen(true)}
                className="px-2.5 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/30 text-xs font-medium transition"
              >
                Add Key
              </button>
            </div>
          )}

          {/* Message scroll container */}
          <div ref={responseRef} className="flex-1 overflow-y-auto p-4 sm:p-6 no-scrollbar">
            {!activeChat || activeChat.messages.length === 0 ? (
              /* Minimalist Empty State */
              <div className="max-w-xl mx-auto py-12 space-y-6 text-center">
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center mx-auto">
                    <Sparkles size={18} />
                  </div>
                  <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    CoffeeWithCode AI
                  </h1>
                  <p className="text-xs text-(--text-muted) max-w-sm mx-auto">
                    Minimalist DSA assistant powered directly by your Gemini API key.
                  </p>
                </div>

                {/* Suggestions Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left pt-2">
                  {SUGGESTIONS.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={i}
                        onClick={() => handleAsk(item.prompt)}
                        className="p-3.5 rounded-xl border border-(--base-border) bg-(--bg-card1) hover:border-orange-500/40 hover:bg-[#131826] transition text-left space-y-1 group"
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold text-white group-hover:text-orange-400 transition">
                          <Icon size={14} className="text-orange-400 shrink-0" />
                          <span>{item.title}</span>
                        </div>
                        <p className="text-[11px] text-(--text-muted) line-clamp-2">
                          {item.prompt}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* Message Thread */
              <div className="max-w-3xl mx-auto space-y-5 pb-4">
                {activeChat.messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 ${
                      msg.role === "user" ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    {/* Avatar */}
                    <div
                      className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 text-xs font-bold ${
                        msg.role === "user"
                          ? "bg-orange-500 text-white"
                          : "bg-[#182030] text-orange-400 border border-slate-700/80"
                      }`}
                    >
                      {msg.role === "user" ? (
                        (user?.firstName?.[0] || "U").toUpperCase()
                      ) : (
                        <Bot size={13} />
                      )}
                    </div>

                    {/* Bubble */}
                    <div
                      className={`relative max-w-[88%] sm:max-w-[82%] rounded-2xl px-4 py-3 text-xs sm:text-sm ${
                        msg.role === "user"
                          ? "bg-[#1a2233] border border-slate-700/60 text-white rounded-tr-xs"
                          : msg.isError
                          ? "bg-rose-950/20 border border-rose-500/30 text-rose-200 rounded-tl-xs"
                          : "bg-(--bg-card1) border border-(--base-border) text-slate-200 rounded-tl-xs"
                      }`}
                    >
                      {msg.loading ? (
                        <div className="flex items-center gap-2 py-1 text-slate-400 text-xs">
                          <div className="w-3.5 h-3.5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
                          <span>Generating answer...</span>
                        </div>
                      ) : msg.isError ? (
                        <div className="space-y-2.5">
                          <div className="flex items-start gap-2">
                            <AlertTriangle size={15} className="text-rose-400 shrink-0 mt-0.5" />
                            <p className="text-xs text-rose-300 leading-relaxed">{msg.text}</p>
                          </div>

                          {/* Quick Change API Key Button */}
                          {(msg.isQuota || msg.isInvalidKey) && (
                            <div className="pt-2 border-t border-rose-500/20 flex justify-end">
                              <button
                                onClick={() => setIsKeyModalOpen(true)}
                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-500/30 text-xs font-medium transition"
                              >
                                <Key size={12} />
                                <span>Change / Update API Key</span>
                              </button>
                            </div>
                          )}
                        </div>
                      ) : msg.role === "ai" ? (
                        <div className="space-y-2">
                          <AiMessageFormatter content={msg.text} />

                          {/* Action footer */}
                          <div className="pt-2 border-t border-(--base-border)/50 flex items-center justify-between text-[11px] text-slate-400">
                            <span className="text-[10px] text-slate-500 font-mono">
                              Gemini Direct
                            </span>

                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleFeedback(idx, "up")}
                                className={`p-1 rounded hover:text-white transition ${
                                  feedbackState[idx] === "up" ? "text-emerald-400" : "text-slate-500"
                                }`}
                                title="Helpful"
                              >
                                <ThumbsUp size={11} />
                              </button>
                              <button
                                onClick={() => handleFeedback(idx, "down")}
                                className={`p-1 rounded hover:text-white transition ${
                                  feedbackState[idx] === "down" ? "text-rose-400" : "text-slate-500"
                                }`}
                                title="Not helpful"
                              >
                                <ThumbsDown size={11} />
                              </button>

                              <button
                                onClick={() => handleCopyMessage(msg.text, idx)}
                                className="inline-flex items-center gap-1 hover:text-white transition ml-1 px-1.5 py-0.5 rounded bg-slate-800/40"
                              >
                                {copiedId === idx ? (
                                  <>
                                    <Check size={11} className="text-emerald-400" />
                                    <span className="text-emerald-400">Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy size={11} />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <p className="whitespace-pre-wrap leading-relaxed text-xs sm:text-sm">
                          {msg.text}
                        </p>
                      )}
                    </div>
                  </div>
                ))}

                {/* Follow-up suggestions */}
                {activeChat.messages.length > 0 &&
                  !loading &&
                  activeChat.messages[activeChat.messages.length - 1].role === "ai" &&
                  !activeChat.messages[activeChat.messages.length - 1].isError && (
                    <div className="pt-1 pl-8 flex flex-wrap gap-1.5">
                      {FOLLOW_UPS.map((f, i) => (
                        <button
                          key={i}
                          onClick={() => handleAsk(f)}
                          className="px-2.5 py-1 rounded-lg bg-[#111624] hover:bg-orange-500/10 border border-(--base-border) hover:border-orange-500/30 text-slate-300 hover:text-orange-300 text-xs transition"
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            )}
          </div>

          {/* Prompt Input Bar */}
          <div className="p-3 border-t border-(--base-border) bg-(--bg-head)/90 shrink-0">
            <div className="max-w-3xl mx-auto space-y-1.5">
              <div className="flex items-end gap-2 rounded-xl border border-(--base-border) bg-[#0a0d14] p-1.5 focus-within:border-orange-500/70 transition">
                <textarea
                  ref={textareaRef}
                  rows={1}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onInput={autoResize}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    hasApiKey
                      ? "Ask an algorithmic question, request hints, or debug..."
                      : "Add your Gemini API key above to start chatting..."
                  }
                  className="flex-1 bg-transparent resize-none outline-none text-xs sm:text-sm text-white placeholder-slate-500 max-h-32 py-1 px-2 no-scrollbar leading-relaxed"
                />

                <button
                  onClick={() => handleAsk()}
                  disabled={loading || !question.trim()}
                  className="p-2 rounded-lg bg-orange-500 hover:bg-orange-600 disabled:opacity-40 text-white transition shrink-0 active:scale-95"
                  title="Send"
                >
                  <Send size={14} />
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-(--text-muted) px-1">
                <span>Enter to send • Shift + Enter for newline</span>
                <button
                  onClick={() => setIsKeyModalOpen(true)}
                  className="text-slate-400 hover:text-orange-400 transition underline"
                >
                  {hasApiKey ? "Change API Key" : "Set Gemini Key"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AskAi;