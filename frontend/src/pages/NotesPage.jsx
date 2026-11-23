import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft, BookOpen, Clock, Tag, CheckCircle, Share2, Copy, Check } from 'lucide-react';
import axiosClint from '../utils/AxiosClint';

const NotesPage = () => {
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const fetchNote = async () => {
      try {
        setLoading(true);
        const res = await axiosClint.get(`/notes/${id}`);
        setNote(res.data.data);
      } catch (err) {
        console.error("Error fetching note:", err);
        setError("Failed to load note content");
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchNote();
  }, [id]);

  const handleCopy = () => {
    if (note?.content) {
      navigator.clipboard.writeText(note.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-(--text-muted)">Loading note...</p>
        </div>
      </div>
    );
  }

  if (error || !note) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="p-6 rounded-xl border border-red-900/40 bg-red-950/20 text-red-400">
          <p className="font-medium">{error || "Note not found"}</p>
          <Link to="/learn" className="inline-flex items-center gap-2 mt-4 text-sm text-orange-400 hover:underline">
            <ArrowLeft size={16} /> Return to Notes Library
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Top breadcrumb & actions */}
      <div className="flex items-center justify-between pb-6 mb-6 border-b border-(--base-border)">
        <Link
          to="/learn"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition"
        >
          <ArrowLeft size={16} />
          Back to Notes
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-(--base-border) bg-(--bg-card1) text-xs text-slate-300 hover:border-slate-600 transition"
          >
            {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            {copied ? "Copied" : "Copy Notes"}
          </button>
          <button
            onClick={() => setIsCompleted(!isCompleted)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              isCompleted
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                : "border border-(--base-border) bg-(--bg-card1) text-slate-300 hover:border-slate-600"
            }`}
          >
            <CheckCircle size={14} className={isCompleted ? "text-emerald-400" : ""} />
            {isCompleted ? "Completed" : "Mark as Read"}
          </button>
        </div>
      </div>

      {/* Note Header */}
      <div className="space-y-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {note.tags?.map((tag, i) => (
            <span
              key={i}
              className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-orange-500/10 text-orange-400 border border-orange-500/20"
            >
              #{tag}
            </span>
          ))}
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          {note.title}
        </h1>

        {note.description && (
          <p className="text-base text-slate-400 leading-relaxed">
            {note.description}
          </p>
        )}

        <div className="flex items-center gap-4 text-xs text-(--text-muted) pt-1">
          <span className="flex items-center gap-1">
            <BookOpen size={14} /> DSA Study Material
          </span>
          {note.createdAt && (
            <span className="flex items-center gap-1">
              <Clock size={14} /> {new Date(note.createdAt).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>

      {/* Note Content */}
      <div className="rounded-xl border border-(--base-border) bg-(--bg-card1) p-6 sm:p-8 space-y-4">
        <div className="prose prose-invert max-w-none text-slate-200 text-sm sm:text-base leading-relaxed whitespace-pre-line font-mono sm:font-sans">
          {note.content}
        </div>
      </div>
    </div>
  );
};

export default NotesPage;
