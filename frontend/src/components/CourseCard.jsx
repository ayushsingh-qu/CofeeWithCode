import React from 'react';

const CourseCard = () => {
  const courses = [
    {
      id: 1,
      title: "Data Structures & Algorithms",
      description: "Master problem solving patterns for technical interviews.",
      logo: "⚡",
      price: "₹1,499",
      duration: "8 Weeks",
      students: "1,240 Enrolled",
    },
    {
      id: 2,
      title: "Dynamic Programming Masterclass",
      description: "From recursion to memoization and bottom-up tables.",
      logo: "🧠",
      price: "₹999",
      duration: "4 Weeks",
      students: "850 Enrolled",
    },
    {
      id: 3,
      title: "Graph Algorithms & Trees",
      description: "BFS, DFS, Dijkstra, Union-Find and tree traversals.",
      logo: "🌲",
      price: "₹1,199",
      duration: "5 Weeks",
      students: "920 Enrolled",
    },
    {
      id: 4,
      title: "System Design for Backend Engineers",
      description: "Scalability, caching, message queues and database sharding.",
      logo: "🏗️",
      price: "₹1,999",
      duration: "6 Weeks",
      students: "640 Enrolled",
    },
  ];

  return (
    <div className="flex gap-4 overflow-x-auto no-scrollbar py-1">
      {courses.map((course) => (
        <div
          key={course.id}
          className="w-72 shrink-0 rounded-xl p-4 border border-(--base-border) bg-(--bg-card1) hover:border-slate-700 transition flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl p-2 rounded-lg bg-(--bg-card2)">
                {course.logo}
              </span>
              <span className="text-[11px] text-(--text-muted) px-2 py-0.5 rounded bg-slate-800">
                {course.duration}
              </span>
            </div>

            <h3 className="text-sm font-semibold text-white mb-1.5 line-clamp-1">
              {course.title}
            </h3>

            <p className="text-xs text-(--text-muted) line-clamp-2 leading-relaxed mb-4">
              {course.description}
            </p>
          </div>

          <div className="pt-3 border-t border-(--base-border) flex items-center justify-between">
            <div>
              <p className="text-[10px] text-(--text-muted)">{course.students}</p>
              <p className="text-sm font-bold text-white mt-0.5">{course.price}</p>
            </div>

            <button className="px-3 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-medium transition">
              Enroll
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CourseCard;
