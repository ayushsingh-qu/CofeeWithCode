import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Check } from "lucide-react";

const Todo = () => {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem("cw_daily_todos");
      return saved ? JSON.parse(saved) : [
        { id: 1, text: "Solve Problem of the Day", done: false },
        { id: 2, text: "Review 1 DSA Pattern Note", done: false },
      ];
    } catch {
      return [{ id: 1, text: "Solve Problem of the Day", done: false }];
    }
  });

  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("cw_daily_todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: input.trim(),
      done: false,
    };

    setTodos([newTodo, ...todos]);
    setInput("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="p-5 rounded-xl border border-(--base-border) bg-(--bg-card1) flex flex-col justify-between h-full space-y-3">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
            Daily Study Goals
          </h3>
          <p className="text-xs text-(--text-muted)">Track your personal practice checklist</p>
        </div>
        <span className="text-xs text-(--text-muted)">
          {todos.filter((t) => t.done).length}/{todos.length} done
        </span>
      </div>

      <form onSubmit={addTodo} className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a daily practice goal..."
          className="flex-1 px-3 py-1.5 rounded-lg border border-(--base-border) bg-[#0e121c] text-xs text-white placeholder-slate-500 outline-none focus:border-orange-500 transition"
        />
        <button
          type="submit"
          className="px-3 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-medium transition flex items-center gap-1"
        >
          <Plus size={14} /> Add
        </button>
      </form>

      <div className="space-y-1.5 max-h-48 overflow-y-auto no-scrollbar">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="flex items-center justify-between p-2 rounded-lg border border-(--base-border) bg-(--bg-card2)/40 text-xs transition hover:border-slate-700"
          >
            <button
              onClick={() => toggleTodo(todo.id)}
              className="flex items-center gap-2 text-left flex-1 min-w-0"
            >
              <div
                className={`w-4 h-4 rounded flex items-center justify-center border transition ${
                  todo.done
                    ? "bg-emerald-500 border-emerald-500 text-white"
                    : "border-slate-600 hover:border-orange-400"
                }`}
              >
                {todo.done && <Check size={11} />}
              </div>
              <span className={`truncate text-xs ${todo.done ? "line-through text-slate-500" : "text-slate-200"}`}>
                {todo.text}
              </span>
            </button>

            <button
              onClick={() => deleteTodo(todo.id)}
              className="text-slate-500 hover:text-rose-400 p-1 transition"
              title="Delete goal"
            >
              <Trash2 size={13} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Todo;

