import React from 'react'
import { useState } from "react";
import { Plus, Trash2, Flame, CheckCircle, ArrowRight, CircleCheck} from "lucide-react";

const Todo = () => {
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
    <div className=" h-full px-4 py-2 rounded-2xl"
    style={{ background: "var(--bg-card)" }}>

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
        text-(--text-muted) placeholder-[#a68b76]
        outline-none"
      />

      <div className="overflow-y-scroll h-64 no-scrollbar">
        {todos.map(todo => (
          <div
            key={todo.id}
            className="flex items-center justify-between p-3 rounded-xl mt-2 bg-(--bgh) backdrop-blur-xl border border-(--bb) hover:border-(--sc) transition text-sm text-(--text-muted)"
          >

            <div className="flex items-center gap-3">


              <button
                onClick={() => toggleTodo(todo.id)}
                className={` rounded-[50%] border 
                ${todo.done
                    ? "bg-green-100 "
                    : "border-gray-400 p-2 border-2"}`}
              >
               
                {todo.done && <CircleCheck strokeWidth={3} size={20} className='text-green-600'/>}
              </button>

              <span
                className={`text-(--text-main) text-xs ${todo.done ? "line-through opacity-50 " : ""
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

export default Todo

