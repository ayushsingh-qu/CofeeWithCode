import React from "react";

const HeatMap = ({ activityMap = {} }) => {
  const months = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec",
  ];

  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();
  const currentDate = today.getDate();

  const getDayCount = (monthIndex, day) => {
    // format YYYY-MM-DD
    const m = String(monthIndex + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    const key = `${currentYear}-${m}-${d}`;
    return activityMap[key] || 0;
  };

  const getCellColor = (count, isToday) => {
    if (isToday) return "#f97316";
    if (count >= 4) return "#10b981";
    if (count >= 2) return "#059669";
    if (count >= 1) return "#047857";
    return "#171d2b";
  };

  return (
    <div className="w-full rounded-2xl p-5 mt-6 border border-(--base-border) bg-(--bg-card1)">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Coding Activity Heatmap</h2>
          <p className="text-xs text-(--text-muted)">Yearly consistency across daily submissions</p>
        </div>

        <div className="flex items-center gap-2 text-xs text-(--text-muted)">
          <span>Less</span>
          <div className="w-3 h-3 rounded-sm bg-[#171d2b]" />
          <div className="w-3 h-3 rounded-sm bg-[#047857]" />
          <div className="w-3 h-3 rounded-sm bg-[#059669]" />
          <div className="w-3 h-3 rounded-sm bg-[#10b981]" />
          <div className="w-3 h-3 rounded-sm bg-[#f97316]" title="Today" />
          <span>More</span>
        </div>
      </div>

      {/* Month scroll */}
      <div className="overflow-x-auto pb-2 no-scrollbar">
        <div className="flex gap-3 w-max">
          {months.map((month, monthIndex) => {
            const daysInMonth = new Date(currentYear, monthIndex + 1, 0).getDate();
            const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

            return (
              <div
                key={monthIndex}
                className="rounded-xl p-3 border border-(--base-border) bg-(--bg-card2)/40 min-w-36"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-medium text-slate-300">{month}</span>
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {days.map((day) => {
                    const count = getDayCount(monthIndex, day);
                    const isToday = monthIndex === currentMonth && day === currentDate;

                    return (
                      <div
                        key={day}
                        title={`${month} ${day}: ${count} submission${count !== 1 ? 's' : ''}${isToday ? ' (Today)' : ''}`}
                        className="w-3.5 h-3.5 rounded-sm transition-all duration-150 hover:scale-125"
                        style={{
                          backgroundColor: getCellColor(count, isToday),
                          border: isToday ? "1px solid #fb923c" : "1px solid rgba(255,255,255,0.04)"
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HeatMap;