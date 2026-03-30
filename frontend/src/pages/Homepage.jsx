import React from 'react'
import { useState } from "react";
import { Plus, Trash2, Flame, CheckCircle, ArrowRight, CircleCheck} from "lucide-react";

const Streak = ({ days = 0 }) => {
  return (
    <div className="
      flex items-center gap-4 
      bg-(--bg-head)/80 backdrop-blur-xl
      border-4 border-(--bb)
      px-4 py-2 rounded-2xl 
      shadow-lg hover:shadow-orange-500/20
      text-[#F5EDE6] 
      hover:border-(--sc) transition duration-300
      w-55 h-25
    ">


      <div className="
        flex items-center justify-center
        bg-orange-500/10 
        p-3 rounded-xl
      ">
        <Flame size={28} className="text-orange-500" />
      </div>


      <div className="flex flex-col leading-tight">
        <span className="text-sm text-gray-400">
          Current Streak
        </span>

        <span className="text-2xl font-bold tracking-wide">
          {days} Days
        </span>
      </div>

    </div>
  );
};

const ProblemSolvedCounter = ({ solved = 0 }) => {
  return (
    <div
      className="
      flex items-center gap-4 
      bg-(--bg-head)/80 backdrop-blur-xl
      border-4 border-(--bb)
      px-4 py-2 rounded-2xl 
      shadow-lg hover:shadow-orange-500/20
      text-[#F5EDE6] 
       hover:border-(--sc) transition duration-300
      w-55 h-25
    "
    >

      <div
        className="
        flex items-center justify-center
        bg-green-500/10 
        p-2 rounded-xl
      "
      >
        <CheckCircle size={28} className="text-green-500" />
      </div>

      {/* Text Section */}
      <div className="flex flex-col leading-tight">
        <span className="text-sm text-gray-400">
          Problems Solved
        </span>

        <span className="text-2xl font-bold tracking-wide">
          {solved}
        </span>
      </div>
    </div>
  );
};

const ProblemOfTheDay = () => {
  return (
    <div className="
      w-1/2 h-28
      flex items-center justify-between
      px-6 
      bg-(--bg-head)/80 backdrop-blur-xl
      border-4 border-(--bb)
      rounded-2xl shadow-lg
      hover:shadow-orange-500/20
      hover:border-(--sc) transition duration-300
      text-[#F5EDE6]
    ">


      <div className="flex flex-col">
        <span className="text-sm text-gray-400">
          Problem of the Day
        </span>

        <span className="text-lg font-semibold">
          Two Sum Variant
        </span>
      </div>

      <button className="
        flex items-center gap-2
        bg-orange-500/10 
        hover:bg-orange-500/20
        text-orange-400
        px-4 py-2 rounded-xl
        transition
      ">
        Solve
        <ArrowRight size={18} />
      </button>

    </div>
  );
};

const StickyNotes = () => {
  const [notes, setNotes] = useState([
    { id: 1, text: "Start coding ☕" },
  ]);

  const addNote = () => {
    const newNote = {
      id: Date.now(),
      text: "",
    };
    setNotes([newNote, ...notes]);
  };

  const updateNote = (id, value) => {
    setNotes(notes.map(note =>
      note.id === id ? { ...note, text: value } : note
    ));
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div className="h-100 w-150 backdrop-blur-2xl shadow-2xl border-4 border-(--bb) px-4 py-2  rounded-2xl">


      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold text-(--sc)">
          Sticky Notes
        </h1>

        <button
          onClick={addNote}
          className="flex items-center gap-2 px-4 py-2 rounded-xl 
          bg-(--sc) hover:bg-(--sc)/75 text-white shadow-md transition"
        >
          <Plus size={18} />
          Add Note
        </button>
      </div>

      <div className=" overflow-y-scroll h-80 no-scrollbar">
        {notes.map(note => (
          <div
            key={note.id}
            className="relative p-4 rounded-2xl 
            bg-[#2a1f18]/60 backdrop-blur-xl 
            border-2 border-(--bb) 
            shadow-[0_8px_30px_rgba(0,0,0,0.4)]
            hover:border-(--sc) transition duration-300 mt-2 w-full"
          >

            <button
              onClick={() => deleteNote(note.id)}
              className="absolute top-3 right-3 text-[#d6bfa7] hover:text-red-400"
            >
              <Trash2 size={18} />
            </button>


            <textarea
              value={note.text}
              onChange={(e) => updateNote(note.id, e.target.value)}
              placeholder="Write something..."
              className="w-full h-10 bg-transparent outline-none resize-none 
              text-[#f5e6d3] placeholder-[#a68b76] gap-5"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

const MiniTodo = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: "Solve POTD 🚀", done: false },
  ]);

  const [input, setInput] = useState("");

  const addTodo = () => {
    if (!input.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: input,
      done: false,
    };

    setTodos([newTodo, ...todos]);
    setInput("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="h-100 w-150 backdrop-blur-2xl shadow-2xl border-4 border-(--bb) px-4 py-2 rounded-2xl">

      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold text-(--sc)">
          Todo List
        </h1>

        <button
          onClick={addTodo}
          className="flex items-center gap-2 px-4 py-2 rounded-xl 
          bg-(--sc) hover:bg-(--sc)/75 text-white shadow-md transition"
        >
          <Plus size={18} />
          Add
        </button>
      </div>

      {/* Input */}
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a task..."
        className="w-full mb-3 px-3 py-2 rounded-xl 
        bg-[#2a1f18]/60 border border-(--bb)
        text-[#f5e6d3] placeholder-[#a68b76]
        outline-none"
      />

      <div className="overflow-y-scroll h-64 no-scrollbar">
        {todos.map(todo => (
          <div
            key={todo.id}
            className="flex items-center justify-between
            p-3 rounded-xl mt-2
            bg-[#2a1f18]/60 backdrop-blur-xl 
            border-2 border-(--bb)
            shadow-[0_6px_20px_rgba(0,0,0,0.4)]
            hover:border-(--sc) transition"
          >

            <div className="flex items-center gap-3">


              <button
                onClick={() => toggleTodo(todo.id)}
                className={`p-1 rounded-[50%] border 
                ${todo.done
                    ? "bg-green-500 border-green-500"
                    : "border-gray-400"}`}
              >
               
                {todo.done &&  <CircleCheck size={10}  color="white" className=' text-white'/>}
              </button>

              <span
                className={`text-[#f5e6d3] ${todo.done ? "line-through opacity-50" : ""
                  }`}
              >
                {todo.text}
              </span>
            </div>

            <button
              onClick={() => deleteTodo(todo.id)}
              className="text-[#d6bfa7] hover:text-red-400"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const RecentQuestion = ()=>{
  return(
  <>
    <div className='h-100 mt-10  items-center justify-center mx-auto backdrop-blur-2xl shadow-2xl border-4 border-(--bb) px-4 py-2 rounded-2xl'>
      <div className='flex w-full py-2 px-4'>
         <h1 className=' text-2xl font-semibold text-(--sc)'>Recent Questions</h1>
      </div>
       
    </div>
  </>)
}

const CourseCard = ()=>{
  return(
  <>
  <div className=' h-70 w-70 shrink-0 shadow-sm m-3 p-3 border-4 rounded-3xl border-(--bb) hover:border-(--sc) transition duration-300'>
     
       <h1>hiii</h1>
  </div>
  </>
  )

}

const Explore = ()=>{
  return(
  <>
    <div className='h-100 mt-10  items-center justify-center mx-auto backdrop-blur-2xl shadow-2xl border-4 border-(--bb) px-4 py-2 rounded-2xl'>
      <div className='flex w-full py-2 px-4'>
         <h1 className=' text-2xl font-semibold text-(--sc)'>Featured</h1>
      </div>
       <div className='flex gap-5 overflow-x-scroll no-scrollbar '>
        <CourseCard/>
        <CourseCard/>
        <CourseCard/>
        <CourseCard/>
        <CourseCard/>
        <CourseCard/>
        <CourseCard/>
        <CourseCard/>
        <CourseCard/>
        <CourseCard/>
       </div>
    </div>
  </>)
}

const Homepage = () => {
  return (
    <div>
      <div className=' flex gap-10 justify-between items-center w-full p-5 '>
        <Streak days={10} />
        <ProblemOfTheDay />
        <ProblemSolvedCounter solved={30} />
      </div>
      <div className=' flex justify-evenly '>
        <StickyNotes />
        <MiniTodo />
      </div>

      <div className=' '>
        <RecentQuestion/>
        <Explore/>
      </div>

      <div className=' '>
      
      </div>

    </div>
  )
}

export default Homepage
