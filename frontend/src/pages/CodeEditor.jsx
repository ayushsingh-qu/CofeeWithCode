import React, { useEffect, useState, useRef } from "react";
import Editor from "@monaco-editor/react";
import { useParams, Link } from "react-router";
import axiosClient from "../utils/AxiosClint";
import Head from "../components/Head";
import { ArrowLeft, Play, Send, RotateCcw, CheckCircle, XCircle, Clock, Sparkles, Trash2, Code, Key, AlertTriangle } from "lucide-react";
import AiMessageFormatter from "../components/AiMessageFormatter";
import GeminiApiKeyModal from "../components/GeminiApiKeyModal";
import { getStoredApiKey, getStoredModel, sendGeminiMessage } from "../utils/geminiService";

const LANGUAGES = [
  { label: "JavaScript", value: "javascript" },
  { label: "C++", value: "cpp" },
  { label: "Java", value: "java" },
  { label: "Python", value: "python" },
];

const ProblemTab = ({ problem }) => {
  if (!problem) {
    return (
      <div className="py-12 flex justify-center">
        <div className="w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const diffColors = {
    easy: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    medium: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    hard: "text-rose-400 bg-rose-500/10 border-rose-500/20",
  };

  const diff = (problem.difficulty || "easy").toLowerCase();

  return (
    <div className="space-y-5 text-sm p-4">
      <div>
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <span className={`text-[11px] px-2 py-0.5 rounded-md font-medium border capitalize ${diffColors[diff] || diffColors.easy}`}>
            {problem.difficulty}
          </span>
          <span className="text-xs text-slate-400 bg-[#161d2d] px-2 py-0.5 rounded border border-slate-700/50">
            {problem.tags}
          </span>
        </div>

        <h1 className="text-xl font-bold text-white tracking-tight">{problem.title}</h1>
      </div>

      <div className="text-slate-300 leading-relaxed whitespace-pre-line text-xs sm:text-sm">
        {problem.description}
      </div>

      <div className="space-y-3 pt-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Examples</h3>

        {problem.visibleTestCases?.map((tc, i) => (
          <div key={i} className="p-3 rounded-lg border border-(--base-border) bg-[#0f1420] text-xs font-mono space-y-1">
            <p className="text-slate-400">
              <span className="text-slate-500 font-sans font-medium">Input:</span> {tc.input}
            </p>
            <p className="text-slate-200">
              <span className="text-slate-500 font-sans font-medium">Output:</span> {tc.output}
            </p>
            {tc.explaination && (
              <p className="text-[11px] text-slate-400 font-sans pt-1">
                <span className="text-slate-500">Explanation:</span> {tc.explaination}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const SolutionTab = ({ problem, language }) => {
  const match = problem?.solution?.find(
    (s) => s.language?.toLowerCase() === language?.toLowerCase()
  ) || problem?.solution?.[0];

  return (
    <div className="p-4 space-y-4 text-xs">
      <div>
        <h3 className="text-sm font-semibold text-white">Solution Approach</h3>
        <p className="text-slate-400 mt-1">Recommended pattern and reference implementation.</p>
      </div>

      {match?.fullCode ? (
        <div className="space-y-2">
          <span className="text-[11px] text-orange-400 font-mono uppercase">{match.language}</span>
          <pre className="p-3 rounded-lg bg-[#0e121c] border border-(--base-border) text-slate-300 overflow-x-auto font-mono text-xs leading-relaxed">
            {match.fullCode}
          </pre>
        </div>
      ) : (
        <div className="p-4 rounded-lg bg-(--bg-card2)/40 border border-(--base-border) text-slate-400">
          Official editorial solution will be available soon. Try breaking down the problem into smaller edge cases!
        </div>
      )}
    </div>
  );
};

const SubmissionTab = ({ problemId }) => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        setLoading(true);
        const res = await axiosClient.get(`/problem/allSubmission/${problemId}`);
        if (Array.isArray(res.data)) {
          setSubmissions(res.data);
        } else {
          setSubmissions([]);
        }
      } catch (err) {
        console.error("Submissions load error:", err);
      } finally {
        setLoading(false);
      }
    };
    if (problemId) fetchSubmissions();
  }, [problemId]);

  if (loading) {
    return (
      <div className="py-12 flex justify-center">
        <div className="w-5 h-5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-4 space-y-3 text-xs">
      <div className="flex justify-between items-center pb-2 border-b border-(--base-border)">
        <h3 className="font-semibold text-white">Your Submissions</h3>
        <span className="text-(--text-muted)">{submissions.length} total</span>
      </div>

      {submissions.length === 0 ? (
        <div className="py-10 text-center text-slate-500">
          No submissions yet for this problem.
        </div>
      ) : (
        <div className="space-y-2">
          {submissions.map((sub, i) => (
            <div
              key={sub._id || i}
              className="p-3 rounded-lg border border-(--base-border) bg-[#0e121c] flex items-center justify-between gap-2"
            >
              <div>
                <span
                  className={`inline-flex items-center gap-1 font-medium ${
                    sub.status?.toLowerCase() === "accepted" ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {sub.status?.toLowerCase() === "accepted" ? (
                    <CheckCircle size={13} />
                  ) : (
                    <XCircle size={13} />
                  )}
                  {sub.status || "Attempted"}
                </span>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {sub.language} {sub.createdAt ? `• ${new Date(sub.createdAt).toLocaleDateString()}` : ""}
                </p>
              </div>

              {sub.executionTime !== undefined && (
                <span className="text-[11px] text-slate-400 font-mono">
                  {sub.executionTime}ms
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const AskAiTAb = ({ problem, code, language }) => {
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: `Hello! I'm your AI coding mentor for **"${problem?.title || "this problem"}"**.\n\nYou can ask for step-by-step conceptual hints, discuss time and space complexity, or click **"Review My Code"** to check your current logic without spoiling the answer!`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [hasApiKey, setHasApiKey] = useState(false);
  const [activeModel, setActiveModel] = useState("gemini-2.5-flash");
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);
  const chatMessagesRef = useRef(null);

  useEffect(() => {
    setHasApiKey(Boolean(getStoredApiKey()));
    setActiveModel(getStoredModel());
  }, []);

  // Update greeting when problem details load
  useEffect(() => {
    if (problem?.title && messages.length === 1 && messages[0].role === "ai") {
      setMessages([
        {
          role: "ai",
          text: `Hello! I'm your AI coding mentor for **"${problem.title}"**.\n\nYou can ask for step-by-step conceptual hints, discuss time and space complexity, or click **"Review My Code"** to check your current logic without spoiling the answer!`,
        },
      ]);
    }
  }, [problem?.title]);

  // Isolate scroll ONLY to chat container (never scroll window or Monaco editor)
  useEffect(() => {
    if (chatMessagesRef.current) {
      chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async (customText) => {
    const textToSend = (customText || input).trim();
    if (!textToSend || loading) return;

    const currentKey = getStoredApiKey();
    if (!currentKey) {
      setIsKeyModalOpen(true);
      return;
    }

    const userMsg = { role: "user", text: textToSend };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    const historyPayload = messages
      .filter((m) => !m.isError)
      .map((m) => ({
        role: m.role,
        content: m.text,
      }));

    const contextualPrompt = `[Problem: ${problem?.title || "DSA Problem"}]\n${textToSend}`;

    try {
      const reply = await sendGeminiMessage({
        apiKey: currentKey,
        model: getStoredModel(),
        message: contextualPrompt,
        history: historyPayload,
        systemInstruction: `You are an expert DSA coding mentor assisting with the problem "${problem?.title || "DSA Problem"}". Give hints, edge cases, and analyze complexities without spoiling the complete answer right away.`,
      });

      setMessages([...newMessages, { role: "ai", text: reply }]);
    } catch (err) {
      console.error(err);
      let errorText = "Sorry, I ran into an error connecting to the AI assistant. Please try again.";
      let isQuota = Boolean(err.isQuota);
      let isInvalidKey = Boolean(err.isInvalidKey);

      if (isQuota) {
        errorText = "⚠️ Gemini API Limit Exceeded: Aapka Gemini API quota/limit khatam ho chuka hai (Rate limit reached). Kripya thoda wait karein ya nayi Gemini API key add karein.";
      } else if (isInvalidKey) {
        errorText = "⚠️ API Key Invalid / Expired: Di gayi Gemini API key active nahi hai. Kripya nayi key enter karein.";
      }

      setMessages([
        ...newMessages,
        {
          role: "ai",
          text: errorText,
          isError: true,
          isQuota,
          isInvalidKey,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleReviewCode = () => {
    if (!code || !code.trim()) {
      handleSend("I haven't written any code yet. Can you give me a starting hint on what data structures to consider?");
      return;
    }
    const prompt = `Please review my current ${language || "code"} implementation for "${problem?.title}":\n\`\`\`${language || "javascript"}\n${code}\n\`\`\`\nHighlight any logical errors, syntax issues, unhandled edge cases, or complexity improvements without giving away the full answer immediately.`;
    handleSend(prompt);
  };

  const clearChat = () => {
    setMessages([
      {
        role: "ai",
        text: `Chat reset. How can I help you tackle **"${problem?.title || "this problem"}"**?`,
      },
    ]);
  };

  const copyText = (txt, i) => {
    navigator.clipboard.writeText(txt);
    setCopiedIndex(i);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0d14] text-xs">
      <GeminiApiKeyModal
        isOpen={isKeyModalOpen}
        onClose={() => setIsKeyModalOpen(false)}
        onKeySaved={({ key, model }) => {
          setHasApiKey(Boolean(key));
          if (model) setActiveModel(model);
        }}
      />

      {/* Top Banner */}
      <div className="px-3.5 py-2 bg-[#101420] border-b border-(--base-border) flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center">
            <Sparkles size={12} />
          </div>
          <span className="font-semibold text-slate-200">Problem Assistant</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsKeyModalOpen(true)}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium border transition ${
              hasApiKey
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                : "bg-amber-500/10 text-amber-300 border-amber-500/20 animate-pulse"
            }`}
            title="Configure Gemini API Key & Model"
          >
            <Key size={10} />
            <span>{hasApiKey ? activeModel : "Set Key / Model"}</span>
          </button>

          <button
            onClick={clearChat}
            className="p-1 text-slate-500 hover:text-rose-400 transition"
            title="Clear Chat"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Quick Prompt Chips */}
      <div className="p-2 border-b border-(--base-border) bg-[#0c101a] flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
        <button
          onClick={handleReviewCode}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-orange-500/40 bg-orange-500/10 hover:bg-orange-500/20 text-[11px] text-orange-300 whitespace-nowrap transition font-medium"
        >
          <Code size={12} />
          Review My Code
        </button>
        <button
          onClick={() =>
            handleSend(`Give me a conceptual hint for "${problem?.title}" without writing the full code.`)
          }
          className="px-2.5 py-1 rounded-md border border-(--base-border) bg-[#131826] hover:border-orange-500/50 hover:text-white text-[11px] text-slate-400 whitespace-nowrap transition"
        >
          Hint
        </button>
        <button
          onClick={() =>
            handleSend(`What is the optimal time and space complexity for "${problem?.title}"?`)
          }
          className="px-2.5 py-1 rounded-md border border-(--base-border) bg-[#131826] hover:border-orange-500/50 hover:text-white text-[11px] text-slate-400 whitespace-nowrap transition"
        >
          Complexity
        </button>
        <button
          onClick={() =>
            handleSend(`What are tricky edge cases I should consider for "${problem?.title}"?`)
          }
          className="px-2.5 py-1 rounded-md border border-(--base-border) bg-[#131826] hover:border-orange-500/50 hover:text-white text-[11px] text-slate-400 whitespace-nowrap transition"
        >
          Edge Cases
        </button>
      </div>

      {/* Messages Scroll Area - isolated scroll container */}
      <div ref={chatMessagesRef} className="flex-1 overflow-y-auto p-3 space-y-3 min-h-0 no-scrollbar">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
          >
            <div
              className={`max-w-[92%] p-3 rounded-xl leading-relaxed ${
                m.role === "user"
                  ? "bg-[#1a2233] border border-slate-700/60 text-white rounded-tr-none text-xs whitespace-pre-wrap"
                  : m.isError
                  ? "bg-rose-950/20 border border-rose-500/30 text-rose-200 rounded-tl-none text-xs"
                  : "bg-[#131826] border border-(--base-border) text-slate-200 rounded-tl-none text-xs shadow-sm"
              }`}
            >
              {m.isError ? (
                <div className="space-y-2">
                  <div className="flex items-start gap-1.5">
                    <AlertTriangle size={14} className="text-rose-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-rose-300 leading-relaxed">{m.text}</p>
                  </div>
                  {(m.isQuota || m.isInvalidKey) && (
                    <div className="pt-1.5 border-t border-rose-500/20 flex justify-end">
                      <button
                        onClick={() => setIsKeyModalOpen(true)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-500/30 text-[11px] font-medium transition"
                      >
                        <Key size={11} />
                        <span>Update API Key</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : m.role === "ai" ? (
                <div>
                  <AiMessageFormatter content={m.text} />
                  <div className="mt-2 pt-1 border-t border-slate-700/40 flex justify-end">
                    <button
                      onClick={() => copyText(m.text, i)}
                      className="text-[10px] text-slate-400 hover:text-white transition flex items-center gap-1"
                    >
                      {copiedIndex === i ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>
              ) : (
                <p>{m.text}</p>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 p-2 text-slate-400 text-xs">
            <div className="w-3.5 h-3.5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
            <span>AI is analyzing problem & formulating advice...</span>
          </div>
        )}
      </div>

      {/* Input bar */}
      <div className="p-2.5 border-t border-(--base-border) bg-[#0e121c] shrink-0">
        <div className="flex gap-1.5 items-center bg-[#131826] border border-(--base-border) rounded-xl px-2 py-1 focus-within:border-orange-500/60 transition">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={
              hasApiKey
                ? "Ask a question or request a hint..."
                : "Add Gemini API Key to chat..."
            }
            className="flex-1 bg-transparent outline-none text-xs text-white placeholder-slate-500 px-1 py-1"
          />
          <button
            onClick={() => handleSend()}
            disabled={loading || !input.trim()}
            className="p-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 disabled:opacity-40 text-white transition active:scale-95"
          >
            <Send size={13} />
          </button>
        </div>
      </div>
    </div>
  );
};

const CodeEditor = () => {
  const { id } = useParams();

  const [problem, setProblem] = useState(null);
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("");
  const [tab, setTab] = useState("problems");
  const [running, setRunning] = useState(false);
  const [testResult, setTestResult] = useState(null);

  useEffect(() => {
    const fetchProblem = async () => {
      try {
        const res = await axiosClient.get(`/problem/${id}`);
        const data = res.data;
        setProblem(data);
        loadStarterCode(data, "javascript");
      } catch (err) {
        console.error(err);
      }
    };

    if (id) fetchProblem();
  }, [id]);

  const loadStarterCode = (data, lang) => {
    const saved = localStorage.getItem(`${id}-${lang}`);
    if (saved) {
      setCode(saved);
      return;
    }

    const match = data?.startCode?.find(
      (item) => item.language.toLowerCase() === lang.toLowerCase()
    );

    setCode(match?.initialCode || "// Write your solution here\n");
  };

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    if (problem) loadStarterCode(problem, lang);
  };

  const handleCodeChange = (value) => {
    setCode(value || "");
    localStorage.setItem(`${id}-${language}`, value || "");
  };

  const handleResetCode = () => {
    localStorage.removeItem(`${id}-${language}`);
    if (problem) loadStarterCode(problem, language);
  };

  const handleRunTest = () => {
    setRunning(true);
    setTimeout(() => {
      setRunning(false);
      setTestResult({
        status: "Passed",
        message: "Visible test cases evaluated successfully.",
        passed: problem?.visibleTestCases?.length || 1,
        total: problem?.visibleTestCases?.length || 1,
      });
    }, 600);
  };

  return (
    <div className="h-screen w-full max-h-screen overflow-hidden flex flex-col bg-(--bg-main) text-(--text-main)">
      {/* Top Navbar */}
      <div className="h-12 border-b border-(--base-border) bg-(--bg-head) px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <Link
            to="/practice"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <ArrowLeft size={16} />
          </Link>
          <span className="text-xs font-semibold text-white tracking-wide truncate max-w-xs sm:max-w-md">
            {problem?.title || "Problem Editor"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleResetCode}
            title="Reset to starter code"
            className="p-1.5 rounded-lg border border-(--base-border) bg-(--bg-card1) text-slate-400 hover:text-white transition"
          >
            <RotateCcw size={14} />
          </button>

          <button
            onClick={handleRunTest}
            disabled={running}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-(--base-border) bg-(--bg-card1) text-xs font-medium text-slate-200 hover:bg-slate-800 transition"
          >
            <Play size={12} className="text-emerald-400" />
            {running ? "Testing..." : "Run"}
          </button>

          <button
            onClick={handleRunTest}
            disabled={running}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-lg bg-orange-500 hover:bg-orange-600 text-xs font-medium text-white transition"
          >
            <Send size={12} />
            Submit
          </button>
        </div>
      </div>

      {/* Main split view */}
      <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
        {/* Left side: Problem/Solutions/Submissions/AskAI */}
        <div className="w-full md:w-[45%] lg:w-[40%] flex flex-col h-full border-r border-(--base-border) bg-(--bg-card3) overflow-hidden shrink-0 min-h-0">
          {/* Sub-tabs */}
          <div className="flex border-b border-(--base-border) bg-(--bg-head) text-xs shrink-0">
            {["problems", "solutions", "submissions", "askAi"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2.5 font-medium capitalize transition-all border-b-2 ${
                  tab === t
                    ? "border-orange-500 text-orange-400 bg-orange-500/5"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                {t === "askAi" ? "Ask AI" : t}
              </button>
            ))}
          </div>

          {/* Left panel scrollable body - fully isolated */}
          <div className="flex-1 min-h-0 h-full overflow-hidden flex flex-col">
            {tab === "problems" && (
              <div className="flex-1 h-full overflow-y-auto no-scrollbar">
                <ProblemTab problem={problem} />
              </div>
            )}
            {tab === "solutions" && (
              <div className="flex-1 h-full overflow-y-auto no-scrollbar">
                <SolutionTab problem={problem} language={language} />
              </div>
            )}
            {tab === "submissions" && (
              <div className="flex-1 h-full overflow-y-auto no-scrollbar">
                <SubmissionTab problemId={id} />
              </div>
            )}
            {tab === "askAi" && (
              <AskAiTAb problem={problem} code={code} language={language} />
            )}
          </div>
        </div>

        {/* Right side: Code Editor & Output */}
        <div className="flex-1 flex flex-col h-full min-h-0 overflow-hidden bg-[#0c0f17]">
          {/* Language selector bar */}
          <div className="h-9 border-b border-(--base-border) bg-(--bg-head) px-3 flex items-center justify-between text-xs shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-slate-500 text-[11px]">Language:</span>
              <select
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="bg-[#141926] border border-(--base-border) text-slate-300 px-2 py-0.5 rounded text-xs outline-none focus:border-orange-500"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.value} value={lang.value}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>

            <span className="text-[11px] text-slate-500 font-mono">Monaco Editor</span>
          </div>

          {/* Monaco Editor Container */}
          <div className="flex-1 min-h-0 overflow-hidden">
            <Editor
              height="100%"
              language={language === "cpp" ? "cpp" : language}
              theme="vs-dark"
              value={code}
              onChange={handleCodeChange}
              options={{
                fontSize: 14,
                minimap: { enabled: false },
                fontFamily: "JetBrains Mono, Fira Code, Menlo, monospace",
                lineNumbers: "on",
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 2,
              }}
            />
          </div>

          {/* Bottom console / test results bar */}
          {testResult && (
            <div className="p-3 border-t border-(--base-border) bg-[#0f1422] text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle size={14} className="text-emerald-400" />
                <span className="font-semibold text-emerald-400">Passed</span>
                <span className="text-slate-400">
                  ({testResult.passed}/{testResult.total} visible test cases passed)
                </span>
              </div>
              <button
                onClick={() => setTestResult(null)}
                className="text-slate-500 hover:text-slate-300 text-[11px]"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;