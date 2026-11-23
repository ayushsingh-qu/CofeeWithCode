import React, { useEffect, useState } from 'react';
import axiosClint from '../utils/AxiosClint';
import { Link } from 'react-router';
import { ArrowRight, Layers3, Search, CheckCircle, Code2, Filter } from 'lucide-react';

const Practice = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [tagFilter, setTagFilter] = useState("all");

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        const response = await axiosClint.get('/problem/allProblem');
        setQuestions(response.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch questions");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const diffColors = {
    easy: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    medium: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    hard: "text-rose-400 bg-rose-500/10 border-rose-500/20"
  };

  const filteredQuestions = questions.filter((q) => {
    const matchesSearch = q.title?.toLowerCase().includes(search.toLowerCase());
    const matchesDiff = difficultyFilter === "all" || q.difficulty?.toLowerCase() === difficultyFilter;
    const matchesTag = tagFilter === "all" || (Array.isArray(q.tags) ? q.tags.includes(tagFilter) : q.tags === tagFilter);
    return matchesSearch && matchesDiff && matchesTag;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-(--base-border)">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Practice Problems</h1>
          <p className="text-sm text-(--text-muted) mt-0.5">
            Curated LeetCode-style algorithmic challenges across core topics
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-(--text-muted)" />
          <input
            type="text"
            placeholder="Search problems..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-(--base-border) bg-(--bg-card1) text-xs text-white placeholder-slate-500 outline-none focus:border-orange-500 transition"
          />
        </div>
      </div>

      {/* Filter toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-(--text-muted) text-[11px] uppercase tracking-wider font-semibold mr-1">Difficulty:</span>
          {["all", "easy", "medium", "hard"].map((diff) => (
            <button
              key={diff}
              onClick={() => setDifficultyFilter(diff)}
              className={`px-3 py-1 rounded-lg capitalize font-medium transition ${
                difficultyFilter === diff
                  ? "bg-orange-500 text-white"
                  : "border border-(--base-border) bg-(--bg-card1) text-slate-400 hover:text-white"
              }`}
            >
              {diff}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-(--text-muted) text-[11px] uppercase tracking-wider font-semibold mr-1">Tag:</span>
          {["all", "array", "linkedList", "dp", "graph", "pointer"].map((tag) => (
            <button
              key={tag}
              onClick={() => setTagFilter(tag)}
              className={`px-2.5 py-1 rounded-lg capitalize font-medium transition ${
                tagFilter === tag
                  ? "bg-slate-700 text-white border border-slate-600"
                  : "border border-(--base-border) bg-(--bg-card1) text-slate-400 hover:text-white"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Questions List */}
      {loading && (
        <div className="py-20 flex justify-center">
          <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl border border-red-900/30 bg-red-950/20 text-red-400 text-sm">
          {error}
        </div>
      )}

      {!loading && !error && filteredQuestions.length === 0 && (
        <div className="py-16 text-center text-sm text-(--text-muted) border border-dashed border-(--base-border) rounded-xl">
          No problems found matching the selected filters.
        </div>
      )}

      <div className="space-y-2">
        {!loading && filteredQuestions.map((q, idx) => {
          const diff = (q.difficulty || "easy").toLowerCase();
          const badgeClass = diffColors[diff] || diffColors.easy;

          return (
            <div
              key={q._id}
              className="p-3 sm:p-4 rounded-xl border border-(--base-border) bg-(--bg-card1) hover:border-slate-700 transition flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-xs font-mono text-(--text-muted) w-6 text-right shrink-0">
                  {idx + 1}
                </span>

                <div className="min-w-0">
                  <Link
                    to={`/practice/${q._id}`}
                    className="text-sm font-semibold text-white hover:text-orange-400 transition truncate block"
                  >
                    {q.title}
                  </Link>

                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className={`text-[11px] px-2 py-0.5 rounded-md font-medium border ${badgeClass} capitalize`}>
                      {q.difficulty}
                    </span>

                    {Array.isArray(q.tags) ? (
                      q.tags.map((t, i) => (
                        <span key={i} className="text-[11px] px-1.5 py-0.5 rounded bg-[#182030] text-slate-400 border border-slate-800">
                          {t}
                        </span>
                      ))
                    ) : (
                      q.tags && (
                        <span className="text-[11px] px-1.5 py-0.5 rounded bg-[#182030] text-slate-400 border border-slate-800">
                          {q.tags}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              <Link to={`/practice/${q._id}`} className="shrink-0">
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 border border-orange-500/30 text-xs font-medium transition">
                  Solve <ArrowRight size={14} />
                </button>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Practice;