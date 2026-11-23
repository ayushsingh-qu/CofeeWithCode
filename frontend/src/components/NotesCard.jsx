import React from "react";
import { BookOpen, ArrowRight, Clock3, User2 } from "lucide-react";
import { Link } from "react-router";

const NotesCard = ({ note }) => {
  return (
    <div className="p-5 rounded-xl border border-(--base-border) bg-(--bg-card1) flex flex-col justify-between transition-all duration-200 hover:border-slate-700 hover:-translate-y-0.5">
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="p-2.5 rounded-lg bg-orange-500/10 text-orange-400">
            <BookOpen size={20} />
          </div>
          <span className="text-xs text-(--text-muted) flex items-center gap-1">
            <Clock3 size={12} />
            {note.readTime || "5 min read"}
          </span>
        </div>

        <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1">
          {note.title}
        </h3>

        <p className="text-xs text-(--text-muted) leading-relaxed mb-4 line-clamp-2">
          {note.description || "In-depth conceptual guide with implementation patterns."}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {note.tags?.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-0.5 rounded text-[11px] font-medium bg-[#1a2030] text-slate-300 border border-slate-700/50"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-3 border-t border-(--base-border) flex items-center justify-between">
        <span className="text-xs text-(--text-muted)">
          {note.isPublished ? "Official" : "Study Note"}
        </span>

        <Link
          to={`/notes/${note._id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-400 hover:text-orange-300 transition"
        >
          Read Guide
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default NotesCard;