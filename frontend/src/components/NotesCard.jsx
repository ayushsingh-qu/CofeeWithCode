import React from 'react'

const NotesCard = ({ topic }) => {
  const Icon = topic.icon;

  return (
    <div 
     className=" rounded-2xl border-t-8 border-(--primary-color)/20 p-4 transition flex flex-col justify-between"
     style={{ background: "var(--bg-card)" }}>
      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-semibold text-(--text-title)">{topic.name}</h2>
          <Icon className="w-5 h-5 text-(--primary-color)" />
        </div>

        <p className="text-sm text-(--text-muted) mb-2">{topic.description}</p>

        <div className="flex flex-wrap gap-1 mb-3">
          {topic.subtopics.map((sub, i) => (
            <span key={i} className="text-xs bg-(--primary-color)/10 px-2 py-1 rounded">
              {sub}
            </span>
          ))}
        </div>

        {/* Progress */}
        <div className="mb-3">
          <div className="flex justify-between text-sm mb-1">
            <span>Progress</span>
            <span>{topic.progress}%</span>
          </div>
          <div className="w-full bg-(--base-border)/25 h-2 rounded-full">
            <div
              className="bg-(--secondary-color) h-2 rounded-full"
              style={{ width: `${topic.progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      <button
       className="mt-2 bg-(--bg-btn2) text-(--text-main) py-1 rounded hover:bg-(--primary-color)/50 transition w-[40%] cursor-pointer">
        Start Learning →
      </button>
    </div>
  );
};

export default NotesCard
