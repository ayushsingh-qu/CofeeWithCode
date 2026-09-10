import React from "react";
import { BookOpen, ArrowRight, Clock3, User2, Layers3,} from "lucide-react";
import NotesCard from "../components/NotesCard";
import axiosClint from "../utils/AxiosClint";
import { useState,useEffect } from "react";
import { Link } from "react-router";



const Notes = () => {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await axiosClint.get('/notes')
        console.log(response.data)

        // agar response.data direct array hai
        setNotes(response.data.data)

      } catch (err) {
        console.error(err)
        setError("Failed to fetch questions")
      } finally {
        setLoading(false)
      }
    }

    fetchNotes()
  }, [])


  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-10 py-10">
      
   
      <div className="max-w-7xl mx-auto mb-12">
        <div className="flex items-center gap-3 mb-4">
          <Layers3 className="text-(--primary-color)" size={34} />
          <h1 className="text-4xl sm:text-5xl font-black text-(--text-title)">
            Notes Library
          </h1>
        </div>

        <p className="text-zinc-400 text-base sm:text-lg max-w-2xl">
          Master DSA concepts with structured learning notes with progress tracking      
        </p>
      </div>
       

        {loading && <p className="text-[#C89B7B]">Loading...</p>}
        {error && <p className="text-red-400">{error}</p>}

   
      <div className="max-w-7xl mx-auto grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {notes.map((note) => (
          <NotesCard key={note._id} note={note} />
        ))}
      </div>
    </div>
  );
};

export  default Notes;