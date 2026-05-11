import React, { useEffect, useRef, useState } from "react";
import {Trash2,Send,Plus,MessageSquare,Zap} from "lucide-react";
import axiosClint from "../utils/AxiosClint";
import Head from "../components/Head";

const AskAi = () => {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  // all conversations list
  const [conversations, setConversations] = useState([]);

  // current opened conversation id
  const [activeId, setActiveId] = useState(null);

  const textareaRef = useRef(null);
  const responseRef = useRef(null);

  const CHIPS = [
    {
      label: "Quicksort complexity",
      q: "Explain time complexity of quicksort",
    },
    {
      label: "BFS vs DFS",
      q: "How does BFS differ from DFS?",
    },
    {
      label: "Dynamic Programming",
      q: "Explain dynamic programming with an example",
    },
    {
      label: "Binary Search Tree",
      q: "What is a binary search tree?",
    },
  ];

  // load all chats
  useEffect(() => {
    const saved = localStorage.getItem("cg_bulk_chats");
    if (saved) {
      setConversations(JSON.parse(saved));
    }
  }, []);

  // save all chats in bulk
  useEffect(() => {
    localStorage.setItem(
      "cg_bulk_chats",
      JSON.stringify(conversations)
    );
  }, [conversations]);

  // auto scroll
  useEffect(() => {
    if (responseRef.current) {
      responseRef.current.scrollTop =
        responseRef.current.scrollHeight;
    }
  }, [conversations, loading]);

  const activeChat = conversations.find(
    (item) => item.id === activeId
  );

  const createNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: "New Chat",
      messages: [],
      createdAt: new Date(),
    };

    setConversations((prev) => [newChat, ...prev]);
    setActiveId(newChat.id);
    setQuestion("");
  };

  const deleteChat = (id) => {
    const filtered = conversations.filter(
      (chat) => chat.id !== id
    );
    setConversations(filtered);

    if (activeId === id) {
      setActiveId(filtered[0]?.id || null);
    }
  };

  const handleAsk = async (customQ) => {
    const msg = (customQ || question).trim();

    if (!msg || loading) return;

    let chatId = activeId;

    // create chat if none selected
    if (!chatId) {
      const newChat = {
        id: Date.now(),
        title: msg.slice(0, 35),
        messages: [],
        createdAt: new Date(),
      };

      setConversations((prev) => [newChat, ...prev]);
      setActiveId(newChat.id);
      chatId = newChat.id;
    }

    setLoading(true);
    setQuestion("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "40px";
    }

    // add user message + temp ai loading
    setConversations((prev) =>
      prev.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              title:
                chat.messages.length === 0
                  ? msg.slice(0, 35)
                  : chat.title,
              messages: [
                ...chat.messages,
                {
                  role: "user",
                  text: msg,
                },
                {
                  role: "ai",
                  text: "...",
                  loading: true,
                },
              ],
            }
          : chat
      )
    );

    try {
      const res = await axiosClint.post("/chat/ask", {
        message: msg,
      });

      const reply =
        res.data.reply || "No response found.";

      setConversations((prev) =>
        prev.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: chat.messages.map(
                  (m, index, arr) =>
                    index === arr.length - 1
                      ? {
                          role: "ai",
                          text: reply,
                        }
                      : m
                ),
              }
            : chat
        )
      );
    } catch (error) {
      setConversations((prev) =>
        prev.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: chat.messages.map(
                  (m, index, arr) =>
                    index === arr.length - 1
                      ? {
                          role: "ai",
                          text: "Something went wrong.",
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
    e.target.style.height =
      Math.min(e.target.scrollHeight, 120) + "px";
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAsk();
    }
  };

  return (
    
   <div>
    <div>
      <Head/>
    </div>
     <div className="h-[92vh] bg-(--bg-card3) text-(--text-body) overflow-hidden grid md:grid-cols-[280px_1fr]">

      {/* Sidebar */}
      <div className="hidden md:flex flex-col bg-(--bg-main)">

        {/* Logo */}
        <div className="px-3 py-2 rounded-2xl my-3 mx-1 border-(--base-border) bg-(--bg-head)">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-(--primary-color) text-black font-bold flex items-center justify-center">
              CG
            </div>

            <div>
              <h2 className="font-bold text-lg">
                CodeGuru
              </h2>
              <p className="text-xs text-(--text-muted)">
                DSA Assistant
              </p>
            </div>
          </div>
        </div>

        {/* New Chat */}
        <div className="p-3">
          <button
            onClick={createNewChat}
            className="w-full flex items-center gap-2 px-4 py-2 rounded-lg border border-(--base-border) hover:bg-(--bg-card1) transition"
          >
            <Plus size={16} />
            New Chat
          </button>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto px-2 pb-3 space-y-1">

          {conversations.length === 0 ? (
            <div className="text-center text-sm text-(--text-muted) mt-8">
              No chats yet
            </div>
          ) : (
            conversations.map((chat) => (
              <div
                key={chat.id}
                onClick={() =>
                  setActiveId(chat.id)
                }
                className={`group flex items-center justify-between px-3 py-3 rounded-lg cursor-pointer transition ${
                  activeId === chat.id
                    ? "bg-(--primary-color)/50"
                    : "bg-(--primary-color)/15"
                }`}
              >
                <div className="truncate text-sm">
                  {chat.title}
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteChat(chat.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 text-(--text-body) hover:text-red-400"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Main */}
      <div className="flex flex-col h-full overflow-y-scroll no-scrollbar">

        {/* Messages */}
        <div
          ref={responseRef}
          className="flex-1 overflow-y-auto p-5 no-scrollbar"
        >
          {!activeChat ? (
            <div className="h-full flex flex-col justify-center items-center text-center">
              <h1 className="text-3xl font-bold mb-3">
                Ask Anything in DSA
              </h1>

              <p className="text-(--text-body) text-sm mb-6">
                Trees · Graph · DP · Recursion ·
                Complexity
              </p>

              <div className="flex flex-wrap gap-2 justify-center max-w-2xl">
                {CHIPS.map((chip) => (
                  <button
                    key={chip.q}
                    onClick={() =>
                      handleAsk(chip.q)
                    }
                    className="px-4 py-2 rounded-full bg-(--bg-card1) hover:bg-(--primary-color)/15 text-sm"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-5">

              {activeChat.messages.map(
                (msg, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      msg.role === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[80%] px-3 py-2 rounded-xl whitespace-pre-wrap text-sm leading-7 ${
                        msg.role === "user"
                          ? "bg-(--primary-color) text-white"
                          : "bg-(--primary-color)/15 text-slate-100"
                      }`}
                    >
                      {msg.loading
                        ? "Thinking..."
                        : msg.text}
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-4 bg-(--bg-head)">
          <div className="max-w-3xl mx-auto flex gap-3 items-end bg-(--bg-card3) rounded-xl px-4 py-1 justify-center">

            <textarea
              ref={textareaRef}
              rows={1}
              value={question}
              onChange={(e) =>
                setQuestion(e.target.value)
              }
              onInput={autoResize}
              onKeyDown={handleKey}
              placeholder="Ask a DSA question..."
              className="flex-1 resize-none outline-none text-sm max-h-30 my-auto py-2 "
            />

            <button
              onClick={() => handleAsk()}
              disabled={
                loading || !question.trim()
              }
              className="h-10 w-10 rounded-lg bg-(--primary-color) text-white flex items-center justify-center disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>

          <div className="max-w-3xl mx-auto text-xs text-(--text-body) mt-2">
            Enter = Send | Shift + Enter =
            New Line
          </div>
        </div>
      </div>
    </div>
   </div>
  );
};

export default AskAi;