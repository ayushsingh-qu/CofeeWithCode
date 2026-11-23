import React, { useState, useEffect } from "react";
import { BookOpen, Layers3, Search } from "lucide-react";
import NotesCard from "../components/NotesCard";
import axiosClint from "../utils/AxiosClint";

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState("all");

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        setLoading(true);
        const response = await axiosClint.get('/notes');
        setNotes(response.data.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch notes library");
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  const tags = ["all", "array", "binary-search", "recursion", "dp", "graph", "tree", "linked-list"];

  const filteredNotes = notes.filter((n) => {
    const matchesSearch =
      n.title?.toLowerCase().includes(search.toLowerCase()) ||
      n.description?.toLowerCase().includes(search.toLowerCase());
    const matchesTag =
      selectedTag === "all" || (n.tags && n.tags.includes(selectedTag));
    return matchesSearch && matchesTag;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-(--base-border)">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">DSA Notes & Guides</h1>
          <p className="text-sm text-(--text-muted) mt-0.5">
            Curated concepts, algorithm cheatsheets, and pattern blueprints
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-(--text-muted)" />
          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-(--base-border) bg-(--bg-card1) text-xs text-white placeholder-slate-500 outline-none focus:border-orange-500 transition"
          />
        </div>
      </div>

      {/* Filter tags */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-3 py-1 rounded-lg text-xs font-medium capitalize whitespace-nowrap transition ${
              selectedTag === tag
                ? "bg-orange-500 text-white"
                : "border border-(--base-border) bg-(--bg-card1) text-slate-400 hover:text-white hover:border-slate-700"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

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

      {!loading && !error && filteredNotes.length === 0 && (
        <div className="py-16 text-center text-sm text-(--text-muted) border border-dashed border-(--base-border) rounded-xl">
          No notes found matching your search.
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredNotes.map((note) => (
          <NotesCard key={note._id} note={note} />
        ))}
      </div>
    </div>
  );
};

export default Notes;