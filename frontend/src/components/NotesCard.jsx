import React from "react";
import { BookOpen, ArrowRight, Clock3, User2, Layers3,} from "lucide-react";
import { Link } from "react-router";


const NotesCard = ({ note }) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl backdrop-blur-xl px-4 py-3 transition-all duration-300 hover:-translate-y-2  hover:shadow-2xl " style={{ background: "var(--bg-card)" }}>
      

      <div className="absolute inset-0 bg-linear-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

      <div className="relative z-10">
    
        <div className="flex items-start justify-between mb-4">
          <div className="h-14 w-14 rounded-2xl bg-(--primary-color)/5 flex items-center justify-center">
            <BookOpen className="text-(--primary-color)" size={28} />
          </div>

          <div className="flex items-center gap-1 text-zinc-400 text-sm">
            <Clock3 size={16} />
            {note.readTime}
          </div>
        </div>


        <h2 className="text-2xl font-bold text-white mb-3 line-clamp-1">
          {note.title}
        </h2>

     
        <p className="text-zinc-400 text-sm leading-6 mb-5 line-clamp-3">
          {note.description}
        </p>

    
        <div className="flex flex-wrap gap-2 mb-5">
          {note.tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 rounded-full text-xs font-medium bg-(--primary-color)/10 text-(--primary-color)"
            >
              #{tag}
            </span>
          ))}
        </div>


        <div className="mb-5">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-zinc-400">Progress</span>
            <span className="text-(--secondary-color) font-semibold">
              {note.progress}%
            </span>
          </div>

          <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-linear-to-r from-(--primary-color) to-(--secondary-color)"
              style={{ width: `${note.progress}%` }}
            />
          </div>
        </div>

      
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-zinc-400 text-sm">
            <User2 size={16} />
            {note.createdBy}
          </div>
         
     <Link to={`/notes/${note._id}`}>
       <button className="flex items-center gap-2 bg-(--secondary-color) text-black px-4 py-2 rounded-xl font-semibold hover:scale-105 transition-all duration-300">
            Start
            <ArrowRight size={18} />
          </button>
     </Link>
         
        </div> 
      </div>
    </div>
  );
};



export  default NotesCard