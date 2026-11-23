import React, { useEffect, useState } from "react";
import axiosClint from "../utils/AxiosClint";
import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2, Edit, Code, FileText, BookOpen, Layers } from "lucide-react";

const LANGS = ["cpp", "java", "python", "javascript"];

const problemSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  difficulty: z.enum(["easy", "medium", "hard"]),
  tags: z.enum(["array", "linkedList", "dp", "graph", "pointer"]),
  visibleTestCases: z.array(z.object({
    input: z.string().min(1, "Input required"),
    output: z.string().min(1, "Output required"),
    explaination: z.string().min(1, "Explanation required"),
  })),
  hiddenTestCases: z.array(z.object({
    input: z.string().min(1, "Input required"),
    output: z.string().min(1, "Output required"),
  })),
  startCode: z.array(z.object({
    language: z.enum(LANGS),
    initialCode: z.string(),
  })),
  solution: z.array(z.object({
    language: z.enum(LANGS),
    fullCode: z.string(),
  })),
});

const AdminPannel = () => {
  const [activeTab, setActiveTab] = useState("problems"); // 'problems' or 'notes'
  const [problems, setProblems] = useState([]);
  const [notes, setNotes] = useState([]);
  const [activeLang, setActiveLang] = useState("cpp");
  const [msg, setMsg] = useState("");

  // Notes form state
  const [noteForm, setNoteForm] = useState({
    title: "",
    description: "",
    content: "",
    tag: "array",
  });

  const { register, control, handleSubmit, reset } = useForm({
    resolver: zodResolver(problemSchema),
    defaultValues: {
      visibleTestCases: [{ input: "", output: "", explaination: "" }],
      hiddenTestCases: [{ input: "", output: "" }],
      startCode: LANGS.map((l) => ({ language: l, initialCode: "" })),
      solution: LANGS.map((l) => ({ language: l, fullCode: "" })),
    },
  });

  const { fields: visibleFields, append: addVisible, remove: removeVisible } = useFieldArray({
    control,
    name: "visibleTestCases",
  });
  const { fields: hiddenFields, append: addHidden, remove: removeHidden } = useFieldArray({
    control,
    name: "hiddenTestCases",
  });
  const { fields: startCodeFields } = useFieldArray({ control, name: "startCode" });
  const { fields: solutionFields } = useFieldArray({ control, name: "solution" });

  const fetchProblems = async () => {
    try {
      const res = await axiosClint.get("/problem/allProblem");
      if (Array.isArray(res.data)) setProblems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchNotes = async () => {
    try {
      const res = await axiosClint.get("/notes");
      if (Array.isArray(res.data?.data)) setNotes(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProblems();
    fetchNotes();
  }, []);

  const onProblemSubmit = async (data) => {
    try {
      await axiosClint.post("/problem/create", data);
      setMsg("Problem created successfully!");
      reset();
      fetchProblems();
      setTimeout(() => setMsg(""), 3000);
    } catch (err) {
      console.error(err);
      setMsg("Failed to create problem: " + (err.response?.data?.Error || err.message));
    }
  };

  const deleteProblem = async (id) => {
    if (!window.confirm("Are you sure you want to delete this problem?")) return;
    try {
      await axiosClint.delete(`/problem/delete/${id}`);
      fetchProblems();
    } catch (err) {
      console.error(err);
    }
  };

  const onNoteSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosClint.post("/notes/create", {
        title: noteForm.title,
        description: noteForm.description,
        content: noteForm.content,
        tags: [noteForm.tag],
      });
      setMsg("Study note created successfully!");
      setNoteForm({ title: "", description: "", content: "", tag: "array" });
      fetchNotes();
      setTimeout(() => setMsg(""), 3000);
    } catch (err) {
      console.error(err);
      setMsg("Failed to create note: " + (err.response?.data?.message || err.message));
    }
  };

  const deleteNote = async (id) => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    try {
      await axiosClint.delete(`/notes/${id}`);
      fetchNotes();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Admin header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-(--base-border)">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Admin Control Center</h1>
          <p className="text-sm text-(--text-muted) mt-0.5">
            Create and maintain DSA problems, test cases, and curriculum notes
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex p-1 rounded-xl bg-(--bg-card1) border border-(--base-border) text-xs">
          <button
            onClick={() => setActiveTab("problems")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-medium transition ${
              activeTab === "problems"
                ? "bg-orange-500 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Code size={14} /> Problems ({problems.length})
          </button>
          <button
            onClick={() => setActiveTab("notes")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-medium transition ${
              activeTab === "notes"
                ? "bg-orange-500 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <BookOpen size={14} /> Notes ({notes.length})
          </button>
        </div>
      </div>

      {msg && (
        <div className="p-3 rounded-lg border border-orange-500/30 bg-orange-500/10 text-orange-400 text-xs">
          {msg}
        </div>
      )}

      {/* PROBLEMS TAB */}
      {activeTab === "problems" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Create Problem Form */}
          <div className="p-5 rounded-xl border border-(--base-border) bg-(--bg-card1) space-y-4">
            <h2 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
              <Plus size={16} className="text-orange-400" /> Create New Problem
            </h2>

            <form onSubmit={handleSubmit(onProblemSubmit)} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Problem Title</label>
                <input
                  {...register("title")}
                  placeholder="e.g. Valid Palindrome"
                  className="w-full px-3 py-2 rounded-lg border border-(--base-border) bg-[#0e121c] text-white outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Description</label>
                <textarea
                  {...register("description")}
                  placeholder="Problem statement, constraints, and requirements..."
                  className="w-full px-3 py-2 rounded-lg border border-(--base-border) bg-[#0e121c] text-white outline-none focus:border-orange-500 h-28 font-mono text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Difficulty</label>
                  <select
                    {...register("difficulty")}
                    className="w-full px-3 py-2 rounded-lg border border-(--base-border) bg-[#0e121c] text-white outline-none focus:border-orange-500 capitalize"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Topic Tag</label>
                  <select
                    {...register("tags")}
                    className="w-full px-3 py-2 rounded-lg border border-(--base-border) bg-[#0e121c] text-white outline-none focus:border-orange-500"
                  >
                    <option value="array">Array</option>
                    <option value="linkedList">LinkedList</option>
                    <option value="dp">DP</option>
                    <option value="graph">Graph</option>
                    <option value="pointer">Pointer</option>
                  </select>
                </div>
              </div>

              {/* Starter code & solutions per language */}
              <div className="pt-2 border-t border-(--base-border) space-y-3">
                <div className="flex gap-2">
                  {LANGS.map((lang) => (
                    <button
                      type="button"
                      key={lang}
                      onClick={() => setActiveLang(lang)}
                      className={`px-2.5 py-1 rounded text-xs capitalize ${
                        activeLang === lang
                          ? "bg-orange-500 text-white font-semibold"
                          : "bg-slate-800 text-slate-400 hover:text-white"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Starter Code ({activeLang})</label>
                  {startCodeFields.map((f, i) =>
                    f.language === activeLang ? (
                      <textarea
                        key={f.id}
                        {...register(`startCode.${i}.initialCode`)}
                        className="w-full px-3 py-2 rounded-lg border border-(--base-border) bg-[#0e121c] text-white outline-none focus:border-orange-500 h-24 font-mono text-xs"
                        placeholder={`// Initial starter function in ${activeLang}`}
                      />
                    ) : null
                  )}
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Full Solution ({activeLang})</label>
                  {solutionFields.map((f, i) =>
                    f.language === activeLang ? (
                      <textarea
                        key={f.id}
                        {...register(`solution.${i}.fullCode`)}
                        className="w-full px-3 py-2 rounded-lg border border-(--base-border) bg-[#0e121c] text-white outline-none focus:border-orange-500 h-24 font-mono text-xs"
                        placeholder={`// Complete working solution in ${activeLang}`}
                      />
                    ) : null
                  )}
                </div>
              </div>

              {/* Visible test cases */}
              <div className="pt-2 border-t border-(--base-border) space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-white">Visible Test Cases</span>
                  <button
                    type="button"
                    onClick={() => addVisible({ input: "", output: "", explaination: "" })}
                    className="text-orange-400 hover:underline text-xs flex items-center gap-1"
                  >
                    <Plus size={12} /> Add Case
                  </button>
                </div>

                {visibleFields.map((item, i) => (
                  <div key={item.id} className="p-2.5 rounded-lg border border-(--base-border) bg-[#0e121c] space-y-1.5">
                    <input
                      {...register(`visibleTestCases.${i}.input`)}
                      placeholder="Input: e.g. nums = [2,7,11,15], target = 9"
                      className="w-full px-2 py-1 rounded border border-(--base-border) bg-slate-900 text-white text-xs outline-none"
                    />
                    <input
                      {...register(`visibleTestCases.${i}.output`)}
                      placeholder="Expected Output: e.g. [0,1]"
                      className="w-full px-2 py-1 rounded border border-(--base-border) bg-slate-900 text-white text-xs outline-none"
                    />
                    <input
                      {...register(`visibleTestCases.${i}.explaination`)}
                      placeholder="Explanation: Because nums[0] + nums[1] == 9..."
                      className="w-full px-2 py-1 rounded border border-(--base-border) bg-slate-900 text-white text-xs outline-none"
                    />
                    {visibleFields.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeVisible(i)}
                        className="text-rose-400 hover:underline text-[10px]"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Hidden test cases */}
              <div className="pt-2 border-t border-(--base-border) space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-white">Hidden Test Cases</span>
                  <button
                    type="button"
                    onClick={() => addHidden({ input: "", output: "" })}
                    className="text-orange-400 hover:underline text-xs flex items-center gap-1"
                  >
                    <Plus size={12} /> Add Hidden Case
                  </button>
                </div>

                {hiddenFields.map((item, i) => (
                  <div key={item.id} className="p-2.5 rounded-lg border border-(--base-border) bg-[#0e121c] space-y-1.5">
                    <input
                      {...register(`hiddenTestCases.${i}.input`)}
                      placeholder="Hidden Input"
                      className="w-full px-2 py-1 rounded border border-(--base-border) bg-slate-900 text-white text-xs outline-none"
                    />
                    <input
                      {...register(`hiddenTestCases.${i}.output`)}
                      placeholder="Hidden Output"
                      className="w-full px-2 py-1 rounded border border-(--base-border) bg-slate-900 text-white text-xs outline-none"
                    />
                    {hiddenFields.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeHidden(i)}
                        className="text-rose-400 hover:underline text-[10px]"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-semibold text-xs transition"
              >
                Save Problem to Database
              </button>
            </form>
          </div>

          {/* Existing Problems List */}
          <div className="p-5 rounded-xl border border-(--base-border) bg-(--bg-card1) space-y-3">
            <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
              Published Problems ({problems.length})
            </h2>

            <div className="space-y-2 max-h-[750px] overflow-y-auto no-scrollbar">
              {problems.map((p) => (
                <div
                  key={p._id}
                  className="p-3 rounded-lg border border-(--base-border) bg-(--bg-card2)/40 flex items-center justify-between text-xs gap-3"
                >
                  <div className="truncate">
                    <h3 className="font-semibold text-white truncate">{p.title}</h3>
                    <p className="text-[11px] text-(--text-muted) capitalize mt-0.5">
                      {p.difficulty} • {p.tags}
                    </p>
                  </div>

                  <button
                    onClick={() => deleteProblem(p._id)}
                    className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/20 shrink-0 transition"
                    title="Delete problem"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* NOTES TAB */}
      {activeTab === "notes" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Create Note Form */}
          <div className="p-5 rounded-xl border border-(--base-border) bg-(--bg-card1) space-y-4">
            <h2 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
              <Plus size={16} className="text-orange-400" /> Create Study Note
            </h2>

            <form onSubmit={onNoteSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Note Title</label>
                <input
                  required
                  value={noteForm.title}
                  onChange={(e) => setNoteForm({ ...noteForm, title: e.target.value })}
                  placeholder="e.g. Sliding Window Pattern Guide"
                  className="w-full px-3 py-2 rounded-lg border border-(--base-border) bg-[#0e121c] text-white outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Short Description</label>
                <input
                  required
                  value={noteForm.description}
                  onChange={(e) => setNoteForm({ ...noteForm, description: e.target.value })}
                  placeholder="Brief summary of concepts covered"
                  className="w-full px-3 py-2 rounded-lg border border-(--base-border) bg-[#0e121c] text-white outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Topic Category</label>
                <select
                  value={noteForm.tag}
                  onChange={(e) => setNoteForm({ ...noteForm, tag: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-(--base-border) bg-[#0e121c] text-white outline-none focus:border-orange-500 capitalize"
                >
                  <option value="array">Array</option>
                  <option value="binary-search">Binary Search</option>
                  <option value="recursion">Recursion</option>
                  <option value="dp">Dynamic Programming</option>
                  <option value="graph">Graph</option>
                  <option value="tree">Tree</option>
                  <option value="stack">Stack</option>
                  <option value="queue">Queue</option>
                  <option value="linked-list">Linked List</option>
                </select>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Detailed Content</label>
                <textarea
                  required
                  value={noteForm.content}
                  onChange={(e) => setNoteForm({ ...noteForm, content: e.target.value })}
                  placeholder="Write comprehensive study content, pseudocode, patterns, and explanations..."
                  className="w-full px-3 py-2 rounded-lg border border-(--base-border) bg-[#0e121c] text-white outline-none focus:border-orange-500 h-48 font-mono text-xs leading-relaxed"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-semibold text-xs transition"
              >
                Publish Note
              </button>
            </form>
          </div>

          {/* Existing Notes List */}
          <div className="p-5 rounded-xl border border-(--base-border) bg-(--bg-card1) space-y-3">
            <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
              Published Notes ({notes.length})
            </h2>

            <div className="space-y-2 max-h-[750px] overflow-y-auto no-scrollbar">
              {notes.map((n) => (
                <div
                  key={n._id}
                  className="p-3 rounded-lg border border-(--base-border) bg-(--bg-card2)/40 flex items-center justify-between text-xs gap-3"
                >
                  <div className="truncate">
                    <h3 className="font-semibold text-white truncate">{n.title}</h3>
                    <p className="text-[11px] text-(--text-muted) truncate mt-0.5">
                      {n.description}
                    </p>
                  </div>

                  <button
                    onClick={() => deleteNote(n._id)}
                    className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/20 shrink-0 transition"
                    title="Delete note"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPannel;